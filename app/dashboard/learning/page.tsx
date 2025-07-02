import type { Metadata } from "next"
import { LearningPortal } from "@/components/dashboard/learning-portal"

export const metadata: Metadata = {
  title: "Learning - Ghana Digital Apprenticeship Platform",
  description: "Access learning resources, courses, and skill development programs",
}

export default function LearningPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Learning Hub</h2>
      </div>
      <LearningPortal />
    </div>
  )
}
