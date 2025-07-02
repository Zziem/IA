"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "apprentice" | "employer" | "institution" | "admin"

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  organization?: string
  phone?: string
  location?: string
  createdAt: string
  bio?: string
  website?: string
  linkedin?: string
  skills?: string
  experience?: string
  education?: string
  certifications?: string
}

interface UserContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (userData: RegisterData) => Promise<void>
  updateProfile: (data: Partial<User>) => Promise<void>
  logout: () => void
  setUserRole: (role: UserRole) => void
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: UserRole
  organization?: string
  phone: string
  location: string
}

const UserContext = createContext<UserContextType | undefined>(undefined)

// Sample user data for demonstration
const sampleUsers: Record<UserRole, User> = {
  apprentice: {
    id: "user-1",
    name: "John Doe",
    email: "john@example.com",
    role: "apprentice",
    avatar: "/placeholder.svg?height=32&width=32",
    phone: "+233 24 123 4567",
    location: "Accra, Ghana",
    createdAt: "2024-01-15T10:00:00Z",
    bio: "Aspiring web developer passionate about creating innovative digital solutions for Ghana's growing tech industry.",
    skills: "JavaScript, HTML, CSS, React, Node.js",
    education: "HND Computer Science - Accra Technical University",
    experience: "2 years of freelance web development projects",
  },
  employer: {
    id: "user-2",
    name: "Ghana Tech Solutions",
    email: "hr@ghanatechsolutions.com",
    role: "employer",
    avatar: "/placeholder.svg?height=32&width=32",
    organization: "Ghana Tech Solutions Ltd.",
    phone: "+233 30 234 5678",
    location: "Tema, Ghana",
    createdAt: "2024-01-10T14:30:00Z",
    bio: "Leading technology company in Ghana, committed to developing local talent through comprehensive apprenticeship programs.",
    website: "https://ghanatechsolutions.com",
    linkedin: "linkedin.com/company/ghana-tech-solutions",
  },
  institution: {
    id: "user-3",
    name: "Accra Technical Training Center",
    email: "admin@attc.edu.gh",
    role: "institution",
    avatar: "/placeholder.svg?height=32&width=32",
    organization: "Accra Technical Training Center",
    phone: "+233 21 345 6789",
    location: "Accra, Ghana",
    createdAt: "2024-01-05T09:15:00Z",
    bio: "Premier technical training institution providing world-class vocational education and apprenticeship programs.",
    website: "https://attc.edu.gh",
    certifications: "NVTI Accredited, ISO 9001:2015 Certified",
  },
  admin: {
    id: "user-4",
    name: "Admin User",
    email: "admin@apprenticeship.gov.gh",
    role: "admin",
    avatar: "/placeholder.svg?height=32&width=32",
    phone: "+233 50 456 7890",
    location: "Accra, Ghana",
    createdAt: "2024-01-01T08:00:00Z",
    bio: "System administrator for the Ghana National Apprenticeship Program platform.",
  },
}

export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  // Simulate loading user from storage on initial load
  useEffect(() => {
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  // Save user to storage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user))
    } else {
      localStorage.removeItem("user")
    }
  }, [user])

  const login = async (email: string, password: string) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // For demo purposes, determine role from email
      let role: UserRole = "apprentice"
      if (email.includes("employer")) role = "employer"
      if (email.includes("institution")) role = "institution"
      if (email.includes("admin")) role = "admin"

      setUser(sampleUsers[role])
    } catch (error) {
      console.error("Login failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (userData: RegisterData) => {
    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500))

      // Create new user based on registration data
      const newUser: User = {
        id: `user-${Date.now()}`,
        name: userData.name,
        email: userData.email,
        role: userData.role,
        avatar: "/placeholder.svg?height=32&width=32",
        organization: userData.organization,
        phone: userData.phone,
        location: userData.location,
        createdAt: new Date().toISOString(),
      }

      setUser(newUser)
    } catch (error) {
      console.error("Registration failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = async (data: Partial<User>) => {
    if (!user) return

    setIsLoading(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      const updatedUser = { ...user, ...data }
      setUser(updatedUser)
    } catch (error) {
      console.error("Profile update failed:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  // For demo purposes - allows switching between roles
  const setUserRole = (role: UserRole) => {
    setUser(sampleUsers[role])
  }

  return (
    <UserContext.Provider value={{ user, isLoading, login, register, updateProfile, logout, setUserRole }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}
