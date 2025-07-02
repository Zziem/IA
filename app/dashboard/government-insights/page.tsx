import type { Metadata } from "next"
import { GovernmentInsightsDashboard } from "@/components/dashboard/government-insights-dashboard"

export const metadata: Metadata = {
  title: "Government Insights & Policy Alignment | Ghana National Apprenticeship Program",
  description: "Advanced analytics and insights for government policy makers and stakeholders",
}

export default function GovernmentInsightsPage() {
  return <GovernmentInsightsDashboard />
}
