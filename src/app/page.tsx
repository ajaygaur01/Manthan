'use client'

import React, { useState, useEffect } from 'react'
import Link from "next/link"

// Mock auth context for demo - replace with your actual auth implementation
const mockUser = {
  name: "Shadow Coder",
  email: "shadow@codeforge.dev",
  level: 42,
  title: "Master Architect",
  xp: 70,
  streak: 85
}

export default function Home() {
  // Replace these with your actual auth context
  const [user, setUser] = useState<typeof mockUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showAuthModal, setShowAuthModal] = useState(false)

  // Simulate authentication for demo
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAuthenticated(true)
      setUser(mockUser)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const logout = () => {
    setIsAuthenticated(false)
    setUser(null)
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!loading && !isAuthenticated) {
        setShowAuthModal(true)
      }
    }, 2000)
    return () => clearTimeout(timer)
  }, [loading, isAuthenticated])

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Animated Particle Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-radial from-gray-900 via-black to-black"></div>
        <div className="absolute inset-0 opacity-20">
          {[...Array(50)].map((_, i) => (
            <div
              key={i}
              className={`absolute w-1 h-1 rounded-full animate-pulse ${
                i % 3 === 0 ? 'bg-cyan-400' : i % 3 === 1 ? 'bg-purple-400' : 'bg-orange-400'
              }`}
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
        {/* Circuit Pattern Overlay */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `
              linear-gradient(90deg, transparent 98%, #00ffff 100%),
              linear-gradient(180deg, transparent 98%, #00ffff 100%)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Header - Command Console */}
      <header className="relative z-50 bg-gradient-to-r from-gray-900 via-slate-800 to-gray-900 border-b-2 border-cyan-400 shadow-2xl">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-purple-400/5 to-orange-400/10"></div>
        <div className="relative flex items-center justify-between px-6 py-4 max-w-7xl mx-auto">
          {/* Logo */}
          <div className="flex items-center">
            <div className="bg-gradient-to-r from-slate-700 to-slate-600 rounded-lg px-6 py-3 border border-cyan-400/50 shadow-lg">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-mono font-black text-2xl tracking-wider">
                CODE FORGE
              </span>
            </div>
          </div>

          {/* Navigation - Holographic Style */}
          <div className="hidden md:flex items-center space-x-8">
            {['Dashboard', 'Courses', 'Store', 'Profile'].map((item, index) => (
              <Link
                key={item}
                href={item === 'Dashboard' ? '/dashboard' : `/${item.toLowerCase()}`}
                className={`relative px-4 py-2 font-medium transition-all duration-300 cursor-pointer group ${
                  item === 'Courses' 
                    ? 'text-orange-400 shadow-orange-400/50' 
                    : 'text-gray-300 hover:text-cyan-400'
                }`}
              >
                {item}
                <div className={`absolute inset-0 rounded border transition-all duration-300 ${
                  item === 'Courses'
                    ? 'border-orange-400/50 shadow-lg shadow-orange-400/20'
                    : 'border-transparent group-hover:border-cyan-400/30 group-hover:shadow-md group-hover:shadow-cyan-400/10'
                }`}></div>
              </Link>
            ))}
          </div>

          {/* User Status Orb */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                {/* Status Orb */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 p-0.5 animate-pulse">
                    <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                      <span className="text-xs font-mono font-bold text-cyan-400">
                        {user?.level || 42}
                      </span>
                    </div>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-gradient-to-r from-orange-400 to-red-500 flex items-center justify-center text-xs font-bold">
                    🔥
                  </div>
                </div>

                {/* XP and Streak Bars */}
                <div className="hidden lg:block space-y-2">
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono text-cyan-400 w-12">XP</span>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full shadow-lg shadow-cyan-400/30 transition-all duration-1000"
                        style={{ width: `${user?.xp || 70}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-cyan-400">{user?.xp || 70}%</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-xs font-mono text-orange-400 w-12">STRK</span>
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full shadow-lg shadow-orange-400/30 transition-all duration-1000"
                        style={{ width: `${user?.streak || 85}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-orange-400">{user?.streak || 85}d</span>
                  </div>
                </div>

                {/* User Info */}
                <div className="text-right text-sm">
                  <div className="text-white font-medium">Level {user?.level}: {user?.title}</div>
                  <div className="text-gray-400 text-xs">{user?.email}</div>
                </div>

                <button
                  onClick={logout}
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-4 py-2 rounded border border-red-500/50 text-sm font-medium transition-all duration-300 shadow-lg shadow-red-500/20"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-6 py-3 rounded-lg font-bold border border-purple-500/50 transition-all duration-300 shadow-lg shadow-purple-500/30"
              >
                Initialize Connection
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-6 py-16">
        {/* Hero Section - Quest Dossier */}
        <div className="text-center mb-20 relative">
          {/* Background Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-transparent to-cyan-400/20 blur-3xl"></div>
          
          <div className="relative bg-slate-800/50 backdrop-blur-sm border border-cyan-400/30 rounded-2xl p-12 shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-transparent to-cyan-900/20 rounded-2xl"></div>
            
            <h1 className="relative text-7xl font-black mb-8 font-mono">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-orange-400 animate-pulse">
                FORGE YOUR ARTIFACT
              </span>
            </h1>
            
            <div className="relative mb-8">
              <h2 className="text-2xl text-gray-300 mb-4 font-light">
                Begin the
                <span className="text-orange-400 font-bold ml-2 font-mono">PYTHON TRIAL</span>
              </h2>
              <p className="text-lg text-gray-400 max-w-3xl mx-auto leading-relaxed">
                Master the arcane arts of programming through interactive trials, hands-on artifacts, and legendary challenges. 
                Your coding odyssey awaits, chosen one.
              </p>
            </div>
            
            {isAuthenticated ? (
              <div className="space-y-6">
                <div className="flex items-center justify-center space-x-3">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                  <p className="text-emerald-400 text-xl font-medium">
                    Welcome back, {user?.title} {user?.name}! ⚡
                  </p>
                </div>
                <Link
                  href="/courses"
                  className="inline-block relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-gradient-to-r from-purple-600 to-cyan-600 text-white px-12 py-4 rounded-xl font-bold text-xl border border-purple-400/50 hover:border-cyan-400/50 transition-all duration-300 shadow-lg">
                    Continue Your Quest
                  </div>
                </Link>
              </div>
            ) : (
              <div className="space-y-6">
                <p className="text-gray-400 font-mono">Initialize neural link to track progress and unlock all artifacts</p>
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="relative group inline-block"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-gradient-to-r from-orange-600 to-purple-600 text-white px-12 py-4 rounded-xl font-bold text-xl border border-orange-400/50 hover:border-purple-400/50 transition-all duration-300 shadow-lg">
                    BEGIN INITIALIZATION
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Skill Tree - Data Shards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {[
            { icon: '⚡', title: 'Interactive Trials', desc: 'Master the craft through hands-on coding trials and real-time neural feedback.', color: 'cyan' },
            { icon: '📜', title: 'Ancient Codex', desc: 'From apprentice to grandmaster, unlock knowledge across all skill trees.', color: 'purple' },
            { icon: '🏆', title: 'Progress Tracking', desc: 'Monitor your ascension with detailed progression matrices and legendary achievements.', color: 'orange' }
          ].map((feature, index) => (
            <div key={index} className="group relative">
              <div className="absolute inset-0 bg-gradient-to-r from-slate-600/20 to-slate-700/20 rounded-2xl blur-sm group-hover:blur-none transition-all duration-300"></div>
              <div className={`relative bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 border transition-all duration-300 shadow-xl ${
                feature.color === 'cyan' 
                  ? 'border-cyan-400/30 hover:border-cyan-400/60 hover:shadow-cyan-400/20'
                  : feature.color === 'purple'
                  ? 'border-purple-400/30 hover:border-purple-400/60 hover:shadow-purple-400/20'
                  : 'border-orange-400/30 hover:border-orange-400/60 hover:shadow-orange-400/20'
              }`}>
                <div className="text-6xl mb-6 filter drop-shadow-lg">{feature.icon}</div>
                <h3 className={`text-2xl font-bold mb-4 font-mono ${
                  feature.color === 'cyan' 
                    ? 'text-cyan-400' 
                    : feature.color === 'purple'
                    ? 'text-purple-400'
                    : 'text-orange-400'
                }`}>
                  {feature.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">
                  {feature.desc}
                </p>
                
                {/* Progress indicator */}
                <div className="mt-6 w-full h-1 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 delay-${index * 200} ${
                      feature.color === 'cyan' 
                        ? 'bg-gradient-to-r from-cyan-400 to-emerald-400 shadow-lg shadow-cyan-400/30'
                        : feature.color === 'purple'
                        ? 'bg-gradient-to-r from-purple-400 to-pink-400 shadow-lg shadow-purple-400/30'
                        : 'bg-gradient-to-r from-orange-400 to-red-400 shadow-lg shadow-orange-400/30'
                    }`}
                    style={{ width: `${60 + index * 15}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section - Final Quest */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-cyan-600/20 blur-2xl"></div>
          <div className="relative bg-slate-800/60 backdrop-blur-sm rounded-3xl p-12 border border-purple-400/30 shadow-2xl text-center">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-900/30 via-transparent to-cyan-900/30 rounded-3xl"></div>
            
            <div className="relative">
              <h2 className="text-5xl font-black mb-6 font-mono">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  Ready to Ascend?
                </span>
              </h2>
              <p className="text-xl mb-10 text-gray-300 max-w-2xl mx-auto">
                Join thousands of legendary developers who are already forging their destiny with CODE FORGE
              </p>
              
              {isAuthenticated ? (
                <Link
                  href="/courses"
                  className="inline-block relative group"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white text-slate-800 px-12 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all duration-300 shadow-lg border-2 border-white">
                    Enter the Forge
                  </div>
                </Link>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="relative group inline-block"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white to-gray-200 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                  <div className="relative bg-white text-slate-800 px-12 py-4 rounded-xl font-bold text-xl hover:bg-gray-100 transition-all duration-300 shadow-lg border-2 border-white">
                    Forge Your Destiny
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Auth Modal Placeholder */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-800 border border-cyan-400/50 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
            <h3 className="text-2xl font-bold text-cyan-400 mb-4 font-mono">Initialize Neural Link</h3>
            <p className="text-gray-300 mb-6">Connect to the CODE FORGE mainframe to begin your ascension.</p>
            <div className="flex gap-4">
              <button 
                onClick={() => setShowAuthModal(false)}
                className="flex-1 bg-gradient-to-r from-gray-600 to-gray-700 text-white px-4 py-2 rounded border border-gray-500/50"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  setShowAuthModal(false)
                  setIsAuthenticated(true)
                  setUser(mockUser)
                }}
                className="flex-1 bg-gradient-to-r from-cyan-600 to-purple-600 text-white px-4 py-2 rounded border border-cyan-500/50"
              >
                Initialize
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}