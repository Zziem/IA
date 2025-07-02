import type { Metadata } from "next"
import { RegistrationSystemOverview } from "@/components/system-analysis/registration-system-overview"
import { TechnicalDebtTracker } from "@/components/system-analysis/technical-debt-tracker"
import { PerformanceMetrics } from "@/components/system-analysis/performance-metrics"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const metadata: Metadata = {
  title: "System Analysis - Ghana National Apprenticeship Program",
  description: "Comprehensive analysis of the registration system capabilities and limitations",
}

export default function SystemAnalysisPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">System Analysis</h1>
          <p className="text-muted-foreground">
            Comprehensive overview of current system capabilities, limitations, and improvement areas
          </p>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">System Overview</TabsTrigger>
          <TabsTrigger value="technical-debt">Technical Debt</TabsTrigger>
          <TabsTrigger value="performance">Performance Analysis</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <RegistrationSystemOverview />
        </TabsContent>

        <TabsContent value="technical-debt" className="space-y-4">
          <TechnicalDebtTracker />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <PerformanceMetrics />
        </TabsContent>
      </Tabs>
    </div>
  )
}
