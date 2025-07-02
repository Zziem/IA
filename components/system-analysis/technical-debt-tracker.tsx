"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Clock, Code, FileText, GitBranch, Bug, Wrench, Target } from "lucide-react"

interface TechnicalDebtItem {
  category: string
  title: string
  description: string
  severity: "critical" | "high" | "medium" | "low"
  effort: string
  impact: string
  priority: number
}

const technicalDebtItems: TechnicalDebtItem[] = [
  {
    category: "Security",
    title: "Implement Password Hashing",
    description: "Replace plain text password storage with bcrypt/argon2 hashing",
    severity: "critical",
    effort: "1-2 days",
    impact: "Prevents credential theft",
    priority: 1,
  },
  {
    category: "Security",
    title: "Replace localStorage with HTTP-only Cookies",
    description: "Implement secure session management with JWT tokens",
    severity: "critical",
    effort: "3-5 days",
    impact: "Prevents XSS attacks",
    priority: 2,
  },
  {
    category: "Architecture",
    title: "Database Integration",
    description: "Replace mock data with PostgreSQL/MongoDB backend",
    severity: "critical",
    effort: "2-3 weeks",
    impact: "Enables data persistence",
    priority: 3,
  },
  {
    category: "Architecture",
    title: "API Layer Implementation",
    description: "Create RESTful API endpoints for all operations",
    severity: "high",
    effort: "1-2 weeks",
    impact: "Enables proper client-server architecture",
    priority: 4,
  },
  {
    category: "Performance",
    title: "Code Splitting Implementation",
    description: "Split large bundle into smaller chunks for faster loading",
    severity: "high",
    effort: "3-5 days",
    impact: "Improves initial load time",
    priority: 5,
  },
  {
    category: "Validation",
    title: "Server-side Validation",
    description: "Add comprehensive server-side validation for all inputs",
    severity: "high",
    effort: "1 week",
    impact: "Ensures data integrity",
    priority: 6,
  },
  {
    category: "Testing",
    title: "Test Suite Implementation",
    description: "Add unit, integration, and e2e tests",
    severity: "medium",
    effort: "2-3 weeks",
    impact: "Prevents regressions",
    priority: 7,
  },
  {
    category: "Monitoring",
    title: "Logging and Error Tracking",
    description: "Implement comprehensive logging and error monitoring",
    severity: "medium",
    effort: "1 week",
    impact: "Enables debugging and monitoring",
    priority: 8,
  },
]

const codeQualityMetrics = [
  { metric: "Code Coverage", current: "0%", target: "> 80%", status: "critical" },
  { metric: "ESLint Issues", current: "47", target: "0", status: "high" },
  { metric: "TypeScript Errors", current: "12", target: "0", status: "medium" },
  { metric: "Security Vulnerabilities", current: "8", target: "0", status: "critical" },
  { metric: "Performance Budget", current: "1.2MB", target: "< 500KB", status: "high" },
  { metric: "Accessibility Score", current: "72%", target: "> 95%", status: "medium" },
]

export function TechnicalDebtTracker() {
  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Security":
        return <AlertTriangle className="h-4 w-4" />
      case "Architecture":
        return <GitBranch className="h-4 w-4" />
      case "Performance":
        return <Target className="h-4 w-4" />
      case "Validation":
        return <Bug className="h-4 w-4" />
      case "Testing":
        return <FileText className="h-4 w-4" />
      case "Monitoring":
        return <Code className="h-4 w-4" />
      default:
        return <Wrench className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical":
        return "text-red-600"
      case "high":
        return "text-orange-600"
      case "medium":
        return "text-yellow-600"
      default:
        return "text-blue-600"
    }
  }

  const criticalItems = technicalDebtItems.filter((item) => item.severity === "critical").length
  const highItems = technicalDebtItems.filter((item) => item.severity === "high").length
  const totalItems = technicalDebtItems.length

  return (
    <div className="space-y-6">
      {/* Technical Debt Summary */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Debt Items</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalItems}</div>
            <p className="text-xs text-muted-foreground">Items requiring attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{criticalItems}</div>
            <p className="text-xs text-muted-foreground">Must fix before production</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High Priority</CardTitle>
            <Clock className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{highItems}</div>
            <p className="text-xs text-muted-foreground">High impact items</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estimated Effort</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8-12w</div>
            <p className="text-xs text-muted-foreground">Total development time</p>
          </CardContent>
        </Card>
      </div>

      {/* Technical Debt Items */}
      <Card>
        <CardHeader>
          <CardTitle>Technical Debt Backlog</CardTitle>
          <CardDescription>Prioritized list of technical improvements needed for production readiness</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {technicalDebtItems
              .sort((a, b) => a.priority - b.priority)
              .map((item, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(item.category)}
                      <Badge variant="outline" className="text-xs">
                        {item.category}
                      </Badge>
                      <Badge variant="outline" className={getSeverityColor(item.severity)}>
                        {item.severity}
                      </Badge>
                      <span className="text-sm text-muted-foreground">Priority #{item.priority}</span>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {item.effort}
                    </Badge>
                  </div>
                  <h4 className="font-medium mb-1">{item.title}</h4>
                  <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                  <p className="text-sm">
                    <strong>Impact:</strong> {item.impact}
                  </p>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>

      {/* Code Quality Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Code Quality Metrics</CardTitle>
          <CardDescription>Current code quality indicators and improvement targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {codeQualityMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{metric.metric}</h4>
                  <p className="text-sm text-muted-foreground">Target: {metric.target}</p>
                </div>
                <div className="text-right">
                  <div className={`text-lg font-bold ${getStatusColor(metric.status)}`}>{metric.current}</div>
                  <Badge variant="outline" className={getSeverityColor(metric.status)}>
                    {metric.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Development Roadmap */}
      <Card>
        <CardHeader>
          <CardTitle>Development Roadmap</CardTitle>
          <CardDescription>Recommended implementation timeline for addressing technical debt</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="border-l-4 border-red-500 pl-4">
              <h4 className="font-medium text-red-600">Phase 1: Critical Security (Week 1-2)</h4>
              <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                <li>• Implement password hashing</li>
                <li>• Replace localStorage with secure cookies</li>
                <li>• Add basic rate limiting</li>
              </ul>
            </div>
            <div className="border-l-4 border-orange-500 pl-4">
              <h4 className="font-medium text-orange-600">Phase 2: Core Architecture (Week 3-5)</h4>
              <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                <li>• Database integration</li>
                <li>• API layer implementation</li>
                <li>• Server-side validation</li>
              </ul>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <h4 className="font-medium text-yellow-600">Phase 3: Performance & Quality (Week 6-8)</h4>
              <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                <li>• Code splitting and optimization</li>
                <li>• Test suite implementation</li>
                <li>• Monitoring and logging</li>
              </ul>
            </div>
            <div className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-medium text-blue-600">Phase 4: Enhancement (Week 9-12)</h4>
              <ul className="text-sm text-muted-foreground mt-1 space-y-1">
                <li>• Advanced features</li>
                <li>• Integration improvements</li>
                <li>• Documentation and deployment</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
