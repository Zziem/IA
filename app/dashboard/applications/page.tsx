import type { Metadata } from "next"
import { ApplicationsPortal } from "@/components/dashboard/applications-portal"

export const metadata: Metadata = {
  title: "Applications - Ghana Digital Apprenticeship Platform",
  description: "Track and manage your apprenticeship applications",
}

export default function ApplicationsPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">My Applications</h2>
      </div>
      <ApplicationsPortal />
    </div>
  )
}
