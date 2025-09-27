'use client'

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface StoreItem {
  id: string
  name: string
  description: string
  price: number
  type: string
  rarity: string
  icon: string
  color: string
  isActive: boolean
  createdAt: string
  updatedAt: string
}

interface Course {
  id: number
  title: string
  type: string
  lessons: number
  rating: string
  enrolled: string
  duration: string
  lastUpdated: string
  icon: string
  iconBg: string
  description?: string
  price?: number
  isFree: boolean
  isOwned: boolean
  canAccess: boolean
}

interface UserProfile {
  coinBalance: number
}

export default function StorePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [items, setItems] = useState<StoreItem[]>([])
  const [courses, setCourses] = useState<Course[]>([])
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [purchasing, setPurchasing] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'items' | 'courses'>('items')
  const [filter, setFilter] = useState<{ type: string; rarity: string }>({
    type: '',
    rarity: ''
  })

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      fetchStoreItems()
      fetchCourses()
      fetchUserProfile()
    }
  }, [status, router])

  const fetchStoreItems = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filter.type) params.append('type', filter.type)
      if (filter.rarity) params.append('rarity', filter.rarity)
      
      const response = await fetch(`/api/store?${params.toString()}`)
      
      if (!response.ok) {
        throw new Error('Failed to fetch store items')
      }

      const data = await response.json()
      setItems(data.items)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const fetchCourses = async () => {
    try {
      const response = await fetch('/api/courses')
      
      if (!response.ok) {
        throw new Error('Failed to fetch courses')
      }

      const data = await response.json()
      setCourses(data)
    } catch (err) {
      console.error('Failed to fetch courses:', err)
    }
  }

  const fetchUserProfile = async () => {
    try {
      const response = await fetch('/api/profile')
      
      if (!response.ok) {
        throw new Error('Failed to fetch user profile')
      }

      const data = await response.json()
      setUserProfile({ coinBalance: data.coinBalance })
    } catch (err) {
      console.error('Failed to fetch user profile:', err)
    }
  }

  const handlePurchase = async (itemId: string, price: number) => {
    if (!userProfile) return
    
    if (userProfile.coinBalance < price) {
      alert('Insufficient coins!')
      return
    }

    try {
      setPurchasing(itemId)
      const response = await fetch('/api/store/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          itemId,
          quantity: 1
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Purchase failed')
      }

      const data = await response.json()
      
      // Update user profile
      setUserProfile(prev => prev ? { ...prev, coinBalance: data.remainingCoins } : null)
      
      // Show success message
      alert(`Successfully purchased ${data.item.name}!`)
      
      // Refresh store items to update availability
      await fetchStoreItems()
      
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Purchase failed')
    } finally {
      setPurchasing(null)
    }
  }

  const handleCoursePurchase = async (courseId: number, price: number) => {
    if (!userProfile) return
    
    if (userProfile.coinBalance < price) {
      alert('Insufficient coins!')
      return
    }

    try {
      setPurchasing(`course-${courseId}`)
      const response = await fetch('/api/courses/purchase', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          courseId
        })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Purchase failed')
      }

      const data = await response.json()
      
      // Update user profile
      setUserProfile(prev => prev ? { ...prev, coinBalance: data.remainingCoins } : null)
      
      // Update course status
      setCourses(prev => prev.map(course => 
        course.id === courseId 
          ? { ...course, isOwned: true, canAccess: true }
          : course
      ))
      
      // Show success message
      alert(`Successfully purchased ${data.course.title}!`)
      
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Purchase failed')
    } finally {
      setPurchasing(null)
    }
  }

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 border-gray-400'
      case 'rare': return 'text-blue-400 border-blue-400'
      case 'epic': return 'text-purple-400 border-purple-400'
      case 'legendary': return 'text-yellow-400 border-yellow-400'
      default: return 'text-gray-400 border-gray-400'
    }
  }

  const getRarityBg = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-800/50'
      case 'rare': return 'bg-blue-900/20'
      case 'epic': return 'bg-purple-900/20'
      case 'legendary': return 'bg-yellow-900/20'
      default: return 'bg-gray-800/50'
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'badge': return '🏆'
      case 'title': return '👑'
      default: return '📦'
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading store...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-4">Error: {error}</p>
          <button 
            onClick={fetchStoreItems}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 border-b-2 border-cyan-400">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-cyan-400 font-mono">
              CODE FORGE
            </Link>
            <div className="flex items-center space-x-4">
              {/* User Coins */}
              {userProfile && (
                <div className="flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-lg border border-cyan-400/30">
                  <span className="text-cyan-400">💰</span>
                  <span className="text-white font-bold">{userProfile.coinBalance}</span>
                  <span className="text-gray-400 text-sm">coins</span>
                </div>
              )}
              <Link 
                href="/profile"
                className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Profile
              </Link>
              <Link 
                href="/courses"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Courses
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Store Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 mb-4">
            CODE FORGE STORE
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Purchase exclusive badges, titles, courses, and collectibles with your earned coins
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center space-x-4 mb-8">
          <button
            onClick={() => setActiveTab('items')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'items'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            Store Items ({items.length})
          </button>
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'courses'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            Courses ({courses.filter(c => !c.isFree).length})
          </button>
        </div>

        {/* Filters */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-6 mb-8">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <label className="text-gray-400">Type:</label>
              <select
                value={filter.type}
                onChange={(e) => setFilter(prev => ({ ...prev, type: e.target.value }))}
                className="bg-slate-700 text-white px-3 py-2 rounded border border-gray-600"
              >
                <option value="">All Types</option>
                <option value="badge">Badges</option>
                <option value="title">Titles</option>
              </select>
            </div>
            
            <div className="flex items-center space-x-2">
              <label className="text-gray-400">Rarity:</label>
              <select
                value={filter.rarity}
                onChange={(e) => setFilter(prev => ({ ...prev, rarity: e.target.value }))}
                className="bg-slate-700 text-white px-3 py-2 rounded border border-gray-600"
              >
                <option value="">All Rarities</option>
                <option value="common">Common</option>
                <option value="rare">Rare</option>
                <option value="epic">Epic</option>
                <option value="legendary">Legendary</option>
              </select>
            </div>
            
            <button
              onClick={fetchStoreItems}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded font-medium transition-all duration-300"
            >
              Apply Filters
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'items' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {items.map((item) => (
            <div
              key={item.id}
              className={`relative bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-105 ${getRarityColor(item.rarity)}`}
            >
              <div className={`absolute inset-0 rounded-2xl ${getRarityBg(item.rarity)}`}></div>
              
              <div className="relative">
                {/* Item Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{item.icon}</div>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm">{getTypeIcon(item.type)}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getRarityColor(item.rarity)}`}>
                      {item.rarity.toUpperCase()}
                    </span>
                  </div>
                </div>
                
                {/* Item Info */}
                <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{item.description}</p>
                
                {/* Price and Purchase */}
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-cyan-400">
                    {item.price} 💰
                  </div>
                  
                  <button
                    onClick={() => handlePurchase(item.id, item.price)}
                    disabled={purchasing === item.id || (userProfile && userProfile.coinBalance < item.price)}
                    className={`px-4 py-2 rounded text-sm font-medium transition-all duration-300 ${
                      purchasing === item.id
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : userProfile && userProfile.coinBalance < item.price
                        ? 'bg-red-600 text-white cursor-not-allowed'
                        : 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white'
                    }`}
                  >
                    {purchasing === item.id ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Buying...</span>
                      </div>
                    ) : userProfile && userProfile.coinBalance < item.price ? (
                      'Insufficient Coins'
                    ) : (
                      'Purchase'
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
          </div>
        )}

        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.filter(course => !course.isFree).map((course) => (
              <div
                key={course.id}
                className="bg-slate-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 shadow-xl hover:border-cyan-400/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${course.iconBg} rounded-lg flex items-center justify-center`}>
                    <span className="text-2xl">{course.icon}</span>
                  </div>
                  {course.isOwned && (
                    <div className="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold">
                      ✓ PURCHASED
                    </div>
                  )}
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{course.lessons} lessons</span>
                  <span>{course.duration}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="text-cyan-400 font-bold text-lg">
                    {course.price} 💰
                  </div>
                  
                  <button
                    onClick={() => course.price && handleCoursePurchase(course.id, course.price)}
                    disabled={purchasing === `course-${course.id}` || course.isOwned || (userProfile && userProfile.coinBalance < (course.price || 0))}
                    className={`px-4 py-2 rounded text-sm font-medium transition-all duration-300 ${
                      purchasing === `course-${course.id}`
                        ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        : course.isOwned
                        ? 'bg-green-600 text-white cursor-not-allowed'
                        : userProfile && userProfile.coinBalance < (course.price || 0)
                        ? 'bg-red-600 text-white cursor-not-allowed'
                        : 'bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white'
                    }`}
                  >
                    {purchasing === `course-${course.id}` ? (
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        <span>Buying...</span>
                      </div>
                    ) : course.isOwned ? (
                      'Purchased'
                    ) : userProfile && userProfile.coinBalance < (course.price || 0) ? (
                      'Insufficient Coins'
                    ) : (
                      'Purchase'
                    )}
                  </button>
                </div>
              </div>
            ))}
            
            {courses.filter(course => !course.isFree).length === 0 && (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-white mb-2">No Premium Courses Available</h3>
                <p className="text-gray-400 mb-6">Check back later for new premium courses!</p>
              </div>
            )}
          </div>
        )}

        {/* Empty State for Items */}
        {activeTab === 'items' && items.length === 0 && !loading && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🏪</div>
            <h3 className="text-xl font-bold text-white mb-2">No Items Found</h3>
            <p className="text-gray-400 mb-6">Try adjusting your filters or check back later for new items!</p>
            <button
              onClick={() => setFilter({ type: '', rarity: '' })}
              className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
            >
              Clear Filters
            </button>
          </div>
        )}

        {/* How to Earn Coins */}
        <div className="mt-16 bg-slate-800/50 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-center text-purple-400 mb-6">
            How to Earn Coins
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl mb-4">📚</div>
              <h3 className="text-lg font-bold text-white mb-2">Complete Courses</h3>
              <p className="text-gray-400">Earn coins by completing chapters and courses</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-lg font-bold text-white mb-2">Correct Answers</h3>
              <p className="text-gray-400">Get coins for answering questions correctly</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🏆</div>
              <h3 className="text-lg font-bold text-white mb-2">Achievements</h3>
              <p className="text-gray-400">Unlock special achievements for bonus coins</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
