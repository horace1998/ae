"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

export interface User {
  id: string
  username: string
  displayName: string
  avatar: string
  platform: "instagram" | "threads" | "google"
  email?: string
  followers?: number
  bio?: string
  violations?: number
  isSuspended?: boolean
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (platform: "instagram" | "threads" | "google") => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data for demo
const mockUsers: Record<string, User> = {
  instagram: {
    id: "ig_123456",
    username: "synk_my_official",
    displayName: "SYNK MY",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SYNK&backgroundColor=D7FF00&textColor=000000",
    platform: "instagram",
    followers: 12500,
    bio: "Official SYNK MY fandom account | MY since 2020"
  },
  threads: {
    id: "th_789012",
    username: "aespa_universe",
    displayName: "aespa Universe",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=AU&backgroundColor=D7FF00&textColor=000000",
    platform: "threads",
    followers: 8700,
    bio: "Spreading aespa love on Threads"
  },
  google: {
    id: "g_345678",
    username: "synk_my",
    displayName: "SYNK MY Fan",
    email: "synkmy@gmail.com",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=MY&backgroundColor=D7FF00&textColor=000000",
    platform: "google",
    violations: 0,
    isSuspended: false
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const login = useCallback(async (platform: "instagram" | "threads" | "google") => {
    setIsLoading(true)
    // Simulate OAuth flow delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    setUser(mockUsers[platform])
    setIsLoading(false)
  }, [])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ 
      user, 
      isAuthenticated: !!user, 
      isLoading,
      login, 
      logout 
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
