'use client'

import React, { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

interface UserProfile {
  id: string
  name: string
  email: string
  image: string
  coinBalance: number
  totalSpent: number
  badges: Array<{
    id: string
    item: {
      id: string
      name: string
      description: string
      icon: string
      color: string
      rarity: string
      type: string
    }
    isEquipped: boolean
    createdAt: string
  }>
  purchases: Array<{
    id: string
    item: {
      id: string
      name: string
      description: string
      icon: string
      color: string
      rarity: string
      type: string
    }
    quantity: number
    totalCost: number
    createdAt: string
  }>
  createdAt: string
  updatedAt: string
}

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [profile, setProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'badges' | 'purchases'>('badges')

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
      return
    }

    if (status === 'authenticated') {
      fetchProfile()
    }
  }, [status, router])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/profile')
      
      if (!response.ok) {
        throw new Error('Failed to fetch profile')
      }

      const data = await response.json()
      setProfile(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const toggleBadgeEquip = async (badgeId: string, isEquipped: boolean) => {
    try {
      const response = await fetch('/api/badges', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          badgeId,
          isEquipped: !isEquipped
        })
      })

      if (!response.ok) {
        throw new Error('Failed to update badge')
      }

      // Refresh profile data
      await fetchProfile()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update badge')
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
          <p className="text-gray-400">Loading profile...</p>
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
            onClick={fetchProfile}
            className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400">Profile not found</p>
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
                href="/store"
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Store
              </Link>
              <Link 
                href="/courses"
                className="bg-gradient-to-r from-cyan-600 to-cyan-700 hover:from-cyan-700 hover:to-cyan-800 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
              >
                Courses
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        {/* Profile Header */}
        <div className="bg-slate-800/50 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-8 mb-8 shadow-2xl">
          <div className="flex items-center space-x-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5">
                <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                  {profile.image ? (
                    <img 
                      src={profile.image} 
                      alt={profile.name || 'User'} 
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-cyan-400">
                      {profile.name?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-sm">
                💎
              </div>
            </div>

            {/* User Info */}
            <div className="flex-1">
              <h1 className="text-3xl font-bold text-white mb-2">
                {profile.name || 'Anonymous Coder'}
              </h1>
              <p className="text-gray-400 mb-4">{profile.email}</p>
              
              {/* Stats */}
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-2xl font-bold text-cyan-400">{profile.coinBalance}</div>
                  <div className="text-sm text-gray-400">Coins</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-orange-400">{profile.totalSpent}</div>
                  <div className="text-sm text-gray-400">Spent</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">{profile.badges.length}</div>
                  <div className="text-sm text-gray-400">Badges</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{profile.purchases.length}</div>
                  <div className="text-sm text-gray-400">Purchases</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex space-x-4 mb-6">
          <button
            onClick={() => setActiveTab('badges')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'badges'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            My Badges ({profile.badges.length})
          </button>
          <button
            onClick={() => setActiveTab('purchases')}
            className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
              activeTab === 'purchases'
                ? 'bg-cyan-600 text-white'
                : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
            }`}
          >
            Purchase History ({profile.purchases.length})
          </button>
        </div>

        {/* Content */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.badges.map((badge) => (
              <div
                key={badge.id}
                className={`relative bg-slate-800/50 backdrop-blur-sm border rounded-2xl p-6 shadow-xl transition-all duration-300 hover:scale-105 ${
                  badge.isEquipped 
                    ? 'border-cyan-400 shadow-cyan-400/20' 
                    : getRarityColor(badge.item.rarity)
                }`}
              >
                <div className={`absolute inset-0 rounded-2xl ${getRarityBg(badge.item.rarity)}`}></div>
                
                <div className="relative">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-4xl">{badge.item.icon}</div>
                    {badge.isEquipped && (
                      <div className="bg-cyan-600 text-white px-2 py-1 rounded text-xs font-bold">
                        EQUIPPED
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-2">{badge.item.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{badge.item.description}</p>
                  
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${getRarityColor(badge.item.rarity)}`}>
                      {badge.item.rarity.toUpperCase()}
                    </span>
                    
                    <button
                      onClick={() => toggleBadgeEquip(badge.id, badge.isEquipped)}
                      className={`px-4 py-2 rounded text-sm font-medium transition-all duration-300 ${
                        badge.isEquipped
                          ? 'bg-gray-600 hover:bg-gray-700 text-white'
                          : 'bg-cyan-600 hover:bg-cyan-700 text-white'
                      }`}
                    >
                      {badge.isEquipped ? 'Unequip' : 'Equip'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {profile.badges.length === 0 && (
              <div className="col-span-full text-center py-12">
                <div className="text-6xl mb-4">🏪</div>
                <h3 className="text-xl font-bold text-white mb-2">No Badges Yet</h3>
                <p className="text-gray-400 mb-6">Visit the store to purchase your first badge!</p>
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

        {activeTab === 'purchases' && (
          <div className="space-y-4">
            {profile.purchases.map((purchase) => (
              <div
                key={purchase.id}
                className="bg-slate-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{purchase.item.icon}</div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{purchase.item.name}</h3>
                      <p className="text-gray-400 text-sm">{purchase.item.description}</p>
                      <p className="text-xs text-gray-500">
                        Purchased on {new Date(purchase.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg font-bold text-cyan-400">{purchase.totalCost} coins</div>
                    <div className="text-sm text-gray-400">Qty: {purchase.quantity}</div>
                  </div>
                </div>
              </div>
            ))}
            
            {profile.purchases.length === 0 && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🛒</div>
                <h3 className="text-xl font-bold text-white mb-2">No Purchases Yet</h3>
                <p className="text-gray-400 mb-6">Start your collection by visiting the store!</p>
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
      </main>
    </div>
  )
}
