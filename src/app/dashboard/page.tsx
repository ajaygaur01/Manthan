'use client'

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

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
  purchasedAt: string
}

interface StoreItem {
  id: string
  name: string
  description: string
  icon: string
  color: string
  rarity: string
  type: string
  quantity: number
  totalCost: number
  purchasedAt: string
}

interface UserProfile {
  coinBalance: number
  totalSpent: number
}

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [courses, setCourses] = useState<Course[]>([])
  const [storeItems, setStoreItems] = useState<StoreItem[]>([])
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'courses' | 'items'>('courses')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      fetchDashboardData()
    }
  }, [status, router])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      
      // Fetch all data in parallel
      const [coursesResponse, profileResponse] = await Promise.all([
        fetch('/api/courses/owned'),
        fetch('/api/profile')
      ])

      if (!coursesResponse.ok || !profileResponse.ok) {
        throw new Error('Failed to fetch dashboard data')
      }

      const coursesData = await coursesResponse.json()
      const profileData = await profileResponse.json()

      setCourses(coursesData.courses.map((c: any) => ({
        ...c.course,
        purchasedAt: c.purchasedAt
      })))
      
      setStoreItems(profileData.purchases.map((p: any) => ({
        ...p.item,
        quantity: p.quantity,
        totalCost: p.totalCost,
        purchasedAt: p.createdAt
      })))

      setProfile({
        coinBalance: profileData.coinBalance,
        totalSpent: profileData.totalSpent
      })

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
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

  if (status === 'loading' || loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400 mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard...</p>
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
            onClick={fetchDashboardData}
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
              <Link 
                href="/courses"
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Courses
              </Link>
              <Link 
                href="/store"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Store
              </Link>
              <Link 
                href="/profile"
                className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Profile
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Dashboard Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 mb-4">
            MY DASHBOARD
          </h1>
          <p className="text-xl text-gray-400">
            Your learning journey and collection overview
          </p>
        </div>

        {/* Stats Overview */}
        {profile && (
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-cyan-400 mb-2">{profile.coinBalance}</div>
              <div className="text-gray-400">Available Coins</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-orange-400/30 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-orange-400 mb-2">{profile.totalSpent}</div>
              <div className="text-gray-400">Total Spent</div>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-6 text-center">
              <div className="text-3xl font-bold text-purple-400 mb-2">{courses.length + storeItems.length}</div>
              <div className="text-gray-400">Total Items</div>
            </div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('courses')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'courses'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            Purchased Courses ({courses.length})
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'items'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            Store Items ({storeItems.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'courses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-slate-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl p-6 shadow-xl hover:border-cyan-400/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 ${course.iconBg} rounded-lg flex items-center justify-center`}>
                    <span className="text-2xl">{course.icon}</span>
                  </div>
                  <div className="bg-green-600 text-white px-2 py-1 rounded text-xs font-bold">
                    ✓ PURCHASED
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{course.title}</h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{course.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <span>{course.lessons} lessons</span>
                  <span>{course.duration}</span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    Purchased: {new Date(course.purchasedAt).toLocaleDateString()}
                  </span>
                  <Link
                    href={`/courses/${course.id}`}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded text-sm font-medium transition-all duration-300"
                  >
                    View Course
                  </Link>
                </div>
              </div>
            ))}
            
            {courses.length === 0 && (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-bold text-white mb-2">No Courses Purchased</h3>
                <p className="text-gray-400 mb-6">Start your learning journey by purchasing courses!</p>
                <Link 
                  href="/courses"
                  className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                >
                  Browse Courses
                </Link>
              </div>
            )}
          </div>
        )}

        {activeTab === 'items' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {storeItems.map((item) => (
              <div
                key={item.id}
                className={`relative bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-105 ${getRarityColor(item.rarity)}`}
              >
                <div className={`absolute inset-0 rounded-2xl ${getRarityBg(item.rarity)}`}></div>
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{item.icon}</div>
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getRarityColor(item.rarity)}`}>
                      {item.rarity.toUpperCase()}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{item.description}</p>
                  
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-cyan-400 font-bold">
                      {item.totalCost} coins
                    </span>
                    <span className="text-gray-500">
                      Qty: {item.quantity}
                    </span>
                  </div>
                  
                  <div className="text-xs text-gray-500 mt-2">
                    Purchased: {new Date(item.purchasedAt).toLocaleDateString()}
                  </div>
                </div>
              </div>
            ))}
            
            {storeItems.length === 0 && (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">🏪</div>
                <h3 className="text-xl font-bold text-white mb-2">No Store Items Purchased</h3>
                <p className="text-gray-400 mb-6">Visit the store to purchase badges and collectibles!</p>
                <Link 
                  href="/store"
                  className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300"
                >
                  Visit Store
                </Link>
              </div>
            )}
          </div>
        )}

        {/* Quick Actions */}
        <div className="mt-16 bg-slate-800/50 backdrop-blur-sm border border-purple-400/30 rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-center text-purple-400 mb-6">
            Quick Actions
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            <Link 
              href="/courses"
              className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white px-6 py-4 rounded-lg font-medium transition-all duration-300 text-center"
            >
              Browse All Courses
            </Link>
            <Link 
              href="/store"
              className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-4 rounded-lg font-medium transition-all duration-300 text-center"
            >
              Visit Store
            </Link>
            <Link 
              href="/profile"
              className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white px-6 py-4 rounded-lg font-medium transition-all duration-300 text-center"
            >
              View Profile
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
