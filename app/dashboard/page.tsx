"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { ApprenticeDashboard } from "@/components/dashboard/apprentice-dashboard"
import { useUser } from "@/contexts/user-context"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const { user, isLoading } = useUser()
  const router = useRouter()

  useEffect(() => {
    // Redirect users to their role-specific dashboard if they're not already there
    if (user && !isLoading) {
      const currentPath = window.location.pathname

      switch (user.role) {
        case "employer":
          if (currentPath === "/dashboard") {
            router.push("/dashboard/employer")
            return
          }
          break
        case "institution":
          if (currentPath === "/dashboard") {
            router.push("/dashboard/institution")
            return
          }
          break
        case "admin":
          if (currentPath === "/dashboard") {
            router.push("/dashboard/admin")
            return
          }
          break
        // Apprentices stay on /dashboard
      }
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="flex flex-col gap-6">
        <Skeleton className="h-10 w-[250px]" />
        <div className="grid gap-4 md:grid-cols-4">
          <Skeleton className="h-[120px] rounded-lg" />
          <Skeleton className="h-[120px] rounded-lg" />
          <Skeleton className="h-[120px] rounded-lg" />
          <Skeleton className="h-[120px] rounded-lg" />
        </div>
        <Skeleton className="h-[400px] rounded-lg" />
      </div>
    )
  }

  if (!user) {
    router.push("/login")
    return null
  }

  // Only render apprentice dashboard on this route
  if (user.role === "apprentice") {
    return <ApprenticeDashboard />
  }

  // For other roles, this component will redirect them to their specific dashboard
  return null
}
