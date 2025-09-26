'use client'

import { SessionProvider } from "next-auth/react"
import { AuthProvider } from "@/contexts/AuthContext"

interface ClientWrapperProps {
  children: React.ReactNode
}

export default function ClientWrapper({ children }: ClientWrapperProps) {
  return (
    <SessionProvider>
      <AuthProvider>
        {children}
      </AuthProvider>
    </SessionProvider>
  )
}
