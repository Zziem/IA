"use client"

import type React from "react"

import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { DashboardHeader } from "@/components/dashboard/header"
import { RoleDashboardSidebar } from "@/components/dashboard/role-sidebar"
import { SidebarProvider } from "@/components/ui/sidebar"
import { KeyboardFocusManager } from "@/components/a11y/keyboard-focus"
import { useOfflineSync } from "@/hooks/use-offline-sync"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { manualSync } = useOfflineSync()

  // Sync offline data when coming back online
  useEffect(() => {
    const handleOnline = () => {
      manualSync()
    }

    window.addEventListener("online", handleOnline)

    return () => {
      window.removeEventListener("online", handleOnline)
    }
  }, [manualSync])

  return (
    <SidebarProvider>
      <div className="flex min-h-screen flex-col">
        <DashboardHeader />
        <div className="flex flex-1">
          <RoleDashboardSidebar />
          <main id="main-content" className="flex-1 p-4 md:p-6">
            {children}
          </main>
        </div>
      </div>
      <KeyboardFocusManager />
    </SidebarProvider>
  )
}
