import type { Metadata } from "next"
import { ApprenticeshipsList } from "@/components/dashboard/apprenticeships-list"

export const metadata: Metadata = {
  title: "Apprenticeships - Ghana National Apprenticeship Program",
  description: "Browse available apprenticeship opportunities",
}

export default function ApprenticeshipPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Apprenticeships</h1>
      </div>
      <p className="text-muted-foreground">Browse and apply for apprenticeship opportunities across Ghana.</p>
      <ApprenticeshipsList />
    </div>
  )
}
