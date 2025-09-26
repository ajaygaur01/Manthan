'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'

interface User {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

interface AuthContextType {
  user: User | null
  loading: boolean
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const { data: session, status } = useSession()
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'loading') {
      setLoading(true)
    } else if (status === 'authenticated') {
      setUser({
        id: session.user?.id || '',
        name: session.user?.name,
        email: session.user?.email,
        image: session.user?.image,
      })
      
      // Store user data in localStorage
      localStorage.setItem('user', JSON.stringify({
        id: session.user?.id || '',
        name: session.user?.name,
        email: session.user?.email,
        image: session.user?.image,
      }))
      
      setLoading(false)
    } else {
      setUser(null)
      localStorage.removeItem('user')
      setLoading(false)
    }
  }, [session, status])

  const login = () => {
    window.location.href = '/api/auth/signin'
  }

  const logout = () => {
    localStorage.removeItem('user')
    window.location.href = '/api/auth/signout'
  }

  const value: AuthContextType = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
