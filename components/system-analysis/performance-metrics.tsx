"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import {
  Zap,
  Clock,
  Download,
  Smartphone,
  HardDrive,
  Wifi,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
} from "lucide-react"

interface PerformanceMetric {
  name: string
  current: string | number
  target: string | number
  unit: string
  status: "good" | "fair" | "poor" | "critical"
  trend: "up" | "down" | "stable"
  description: string
}

const performanceMetrics: PerformanceMetric[] = [
  {
    name: "First Contentful Paint",
    current: 2.1,
    target: 1.5,
    unit: "seconds",
    status: "fair",
    trend: "stable",
    description: "Time until first content appears",
  },
  {
    name: "Largest Contentful Paint",
    current: 3.8,
    target: 2.5,
    unit: "seconds",
    status: "poor",
    trend: "down",
    description: "Time until largest content element loads",
  },
  {
    name: "Time to Interactive",
    current: 4.1,
    target: 2.0,
    unit: "seconds",
    status: "poor",
    trend: "down",
    description: "Time until page becomes fully interactive",
  },
  {
    name: "Bundle Size",
    current: 1.2,
    target: 0.5,
    unit: "MB",
    status: "critical",
    trend: "up",
    description: "Total JavaScript bundle size",
  },
  {
    name: "Cumulative Layout Shift",
    current: 0.15,
    target: 0.1,
    unit: "score",
    status: "fair",
    trend: "stable",
    description: "Visual stability metric",
  },
  {
    name: "Memory Usage",
    current: 45,
    target: 30,
    unit: "MB",
    status: "fair",
    trend: "up",
    description: "Runtime memory consumption",
  },
]

const lighthouseScores = [
  { category: "Performance", score: 67, target: 90, color: "text-orange-600" },
  { category: "Accessibility", score: 72, target: 95, color: "text-yellow-600" },
  { category: "Best Practices", score: 58, target: 90, color: "text-red-600" },
  { category: "SEO", score: 83, target: 95, color: "text-green-600" },
]

const networkMetrics = [
  { connection: "Fast 3G", fcp: "3.2s", lcp: "5.1s", tti: "6.8s" },
  { connection: "Slow 3G", fcp: "8.7s", lcp: "12.3s", tti: "15.2s" },
  { connection: "4G", fcp: "1.8s", lcp: "2.9s", tti: "3.4s" },
  { connection: "WiFi", fcp: "1.2s", lcp: "2.1s", tti: "2.6s" },
]

const optimizationOpportunities = [
  {
    issue: "Large JavaScript bundles",
    impact: "High",
    savings: "~600KB",
    solution: "Implement code splitting and tree shaking",
  },
  {
    issue: "Unused CSS",
    impact: "Medium",
    savings: "~120KB",
    solution: "Remove unused Tailwind classes and optimize CSS",
  },
  {
    issue: "Unoptimized images",
    impact: "Medium",
    savings: "~200KB",
    solution: "Implement next/image with WebP format",
  },
  {
    issue: "No caching strategy",
    impact: "High",
    savings: "~80% repeat visits",
    solution: "Implement service worker caching",
  },
]

export function PerformanceMetrics() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-600"
      case "fair":
        return "text-yellow-600"
      case "poor":
        return "text-orange-600"
      case "critical":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-100 text-green-800"
      case "fair":
        return "bg-yellow-100 text-yellow-800"
      case "poor":
        return "bg-orange-100 text-orange-800"
      case "critical":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up":
        return <TrendingUp className="h-3 w-3 text-red-500" />
      case "down":
        return <TrendingDown className="h-3 w-3 text-green-500" />
      default:
        return <div className="h-3 w-3 rounded-full bg-gray-400" />
    }
  }

  const averageLighthouseScore = Math.round(
    lighthouseScores.reduce((sum, score) => sum + score.score, 0) / lighthouseScores.length,
  )

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lighthouse Score</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{averageLighthouseScore}</div>
            <Progress value={averageLighthouseScore} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Average across all categories</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Load Time</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">4.1s</div>
            <Progress value={30} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Time to Interactive (Target: 2s)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bundle Size</CardTitle>
            <Download className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">1.2MB</div>
            <Progress value={20} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">JavaScript bundle (Target: 500KB)</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Mobile Score</CardTitle>
            <Smartphone className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">45</div>
            <Progress value={45} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Mobile performance score</p>
          </CardContent>
        </Card>
      </div>

      {/* Core Web Vitals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Core Web Vitals
          </CardTitle>
          <CardDescription>Key performance metrics that impact user experience and SEO rankings</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1">{getTrendIcon(metric.trend)}</div>
                  <div>
                    <h4 className="font-medium">{metric.name}</h4>
                    <p className="text-sm text-muted-foreground">{metric.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getStatusColor(metric.status)}`}>
                    {metric.current}
                    {metric.unit}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">
                      Target: {metric.target}
                      {metric.unit}
                    </span>
                    <Badge variant="outline" className={getStatusBadgeColor(metric.status)}>
                      {metric.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Lighthouse Scores */}
      <Card>
        <CardHeader>
          <CardTitle>Lighthouse Audit Results</CardTitle>
          <CardDescription>Detailed performance audit scores across different categories</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {lighthouseScores.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{item.category}</h4>
                  <p className="text-sm text-muted-foreground">Target: {item.target}</p>
                </div>
                <div className="text-right">
                  <div className={`text-2xl font-bold ${item.color}`}>{item.score}</div>
                  <Progress value={item.score} className="w-20 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Network Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wifi className="h-5 w-5" />
            Network Performance
          </CardTitle>
          <CardDescription>Performance across different network conditions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Connection</th>
                  <th className="text-left p-2">First Contentful Paint</th>
                  <th className="text-left p-2">Largest Contentful Paint</th>
                  <th className="text-left p-2">Time to Interactive</th>
                </tr>
              </thead>
              <tbody>
                {networkMetrics.map((metric, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2 font-medium">{metric.connection}</td>
                    <td className="p-2">{metric.fcp}</td>
                    <td className="p-2">{metric.lcp}</td>
                    <td className="p-2">{metric.tti}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Opportunities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Optimization Opportunities
          </CardTitle>
          <CardDescription>Identified areas for performance improvements with potential impact</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {optimizationOpportunities.map((opportunity, index) => (
              <Alert key={index}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="flex items-center gap-2">
                  {opportunity.issue}
                  <Badge
                    variant="outline"
                    className={
                      opportunity.impact === "High"
                        ? "bg-red-100 text-red-800"
                        : opportunity.impact === "Medium"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-blue-100 text-blue-800"
                    }
                  >
                    {opportunity.impact} Impact
                  </Badge>
                </AlertTitle>
                <AlertDescription className="mt-2">
                  <div className="space-y-1">
                    <p>
                      <strong>Potential Savings:</strong> {opportunity.savings}
                    </p>
                    <p>
                      <strong>Solution:</strong> {opportunity.solution}
                    </p>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Budget */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDrive className="h-5 w-5" />
            Performance Budget
          </CardTitle>
          <CardDescription>Resource allocation and budget constraints for optimal performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-red-600">1.2MB</div>
                <div className="text-sm text-muted-foreground">Current JS Bundle</div>
                <div className="text-xs text-red-600 mt-1">140% over budget</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">320KB</div>
                <div className="text-sm text-muted-foreground">CSS Bundle</div>
                <div className="text-xs text-yellow-600 mt-1">60% over budget</div>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-green-600">45KB</div>
                <div className="text-sm text-muted-foreground">Image Assets</div>
                <div className="text-xs text-green-600 mt-1">Within budget</div>
              </div>
            </div>
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Budget Exceeded</AlertTitle>
              <AlertDescription>
                Current bundle size exceeds performance budget by 140%. Consider implementing code splitting, tree
                shaking, and lazy loading to reduce initial bundle size.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
