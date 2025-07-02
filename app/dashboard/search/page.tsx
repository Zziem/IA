import type { Metadata } from "next"
import { SearchPortal } from "@/components/dashboard/search-portal"

export const metadata: Metadata = {
  title: "Search - Ghana Digital Apprenticeship Platform",
  description: "Search for apprenticeships, jobs, courses, and more",
}

export default function SearchPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Search</h2>
      </div>
      <SearchPortal />
    </div>
  )
}
