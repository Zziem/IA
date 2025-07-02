import type { Metadata } from "next"
import { AIEnhancedMatchingSystem } from "@/components/dashboard/ai-enhanced-matching-system"

export const metadata: Metadata = {
  title: "AI-Enhanced Matching System | Ghana National Apprenticeship Program",
  description: "Advanced AI-powered matching with predictive analytics and future skills forecasting",
}

export default function AIEnhancedMatchingPage() {
  return <AIEnhancedMatchingSystem />
}
