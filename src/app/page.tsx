'use client'

import React, { useState, useEffect } from 'react'
import Image from "next/image"
import Link from "next/link"
import { useAuth } from '@/contexts/AuthContext'
import AuthModal from '@/components/AuthModal'

export default function Home() {
  const { user, loading, isAuthenticated, logout } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)

  useEffect(() => {
    // Show auth modal after 2 seconds if user is not authenticated
    const timer = setTimeout(() => {
      if (!loading && !isAuthenticated) {
        setShowAuthModal(true)
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [loading, isAuthenticated])

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="bg-gray-700 rounded-lg px-4 py-2 border border-gray-600">
            <span className="text-white font-bold text-lg">BOOT.DEV</span>
          </div>

          {/* Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <span className="text-gray-300">Dashboard</span>
            <span className="text-yellow-400">Courses</span>
            <span className="text-gray-300">Training</span>
            <span className="text-gray-300">Pricing</span>
            <span className="text-gray-300">Community</span>
            <span className="text-gray-300">Leaderboard</span>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-3">
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
                <div className="text-right text-sm">
                  <div className="text-white">{user?.name || 'User'}</div>
                  <div className="text-gray-400">{user?.email}</div>
                </div>
                <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                  {user?.image ? (
                    <img src={user.image} alt="Profile" className="w-8 h-8 rounded-full" />
                  ) : (
                    <span className="text-sm font-bold">
                      {user?.name?.charAt(0) || 'U'}
                    </span>
                  )}
                </div>
                <button
                  onClick={logout}
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded font-medium"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Learn Programming
          </h1>
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Master programming with interactive courses, hands-on projects, and real-world challenges. 
            Start your coding journey today!
          </p>
          
          {isAuthenticated ? (
            <div className="space-y-4">
              <p className="text-green-400 text-lg">Welcome back, {user?.name}! 🎉</p>
              <Link
                href="/courses"
                className="inline-block bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-bold text-lg transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-gray-400">Sign in to track your progress and access all features</p>
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-8 py-3 rounded-lg font-bold text-lg transition-colors"
              >
                Get Started
              </button>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">Interactive Learning</h3>
            <p className="text-gray-400">
              Learn by doing with our hands-on coding exercises and real-time feedback.
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-4xl mb-4">📚</div>
            <h3 className="text-xl font-bold mb-2">Comprehensive Courses</h3>
            <p className="text-gray-400">
              From beginner to advanced, we have courses for every skill level.
            </p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <div className="text-4xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2">Track Progress</h3>
            <p className="text-gray-400">
              Monitor your learning journey with detailed progress tracking and achievements.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Coding?</h2>
          <p className="text-xl mb-6 opacity-90">
            Join thousands of developers who are already learning with Boot.dev
          </p>
          {isAuthenticated ? (
            <Link
              href="/courses"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              View Courses
            </Link>
          ) : (
            <button
              onClick={() => setShowAuthModal(true)}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors"
            >
              Sign Up Free
            </button>
          )}
        </div>
      </main>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={showAuthModal} 
        onClose={() => setShowAuthModal(false)} 
      />
    </div>
  )
}