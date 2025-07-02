"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, XCircle, AlertTriangle, Clock, Shield, Database, Zap, Users, Server } from "lucide-react"

interface FeatureStatus {
  name: string
  status: "implemented" | "partial" | "missing" | "critical"
  description: string
  impact: "high" | "medium" | "low"
}

const currentFeatures: FeatureStatus[] = [
  {
    name: "Multi-role Registration",
    status: "implemented",
    description: "Users can register as Apprentice, Employer, or Institution",
    impact: "high",
  },
  {
    name: "Form Validation",
    status: "implemented",
    description: "Client-side validation with Zod schema",
    impact: "medium",
  },
  {
    name: "Role-based Dashboards",
    status: "implemented",
    description: "Different dashboard views for each user role",
    impact: "high",
  },
  {
    name: "Profile Management",
    status: "partial",
    description: "Basic profile editing with limited fields",
    impact: "medium",
  },
  {
    name: "Password Security",
    status: "critical",
    description: "Passwords stored in plain text - SECURITY RISK",
    impact: "high",
  },
  {
    name: "Database Integration",
    status: "missing",
    description: "No backend database - using mock data only",
    impact: "high",
  },
  {
    name: "Email Verification",
    status: "missing",
    description: "No email verification system implemented",
    impact: "medium",
  },
  {
    name: "Session Management",
    status: "critical",
    description: "Using localStorage - vulnerable to XSS attacks",
    impact: "high",
  },
]

const securityIssues = [
  {
    severity: "critical",
    issue: "Plain text password storage",
    impact: "User credentials completely exposed",
    solution: "Implement bcrypt/argon2 password hashing",
  },
  {
    severity: "critical",
    issue: "localStorage session management",
    impact: "Vulnerable to XSS attacks and session hijacking",
    solution: "Use HTTP-only cookies with JWT tokens",
  },
  {
    severity: "high",
    issue: "No rate limiting",
    impact: "Vulnerable to brute force attacks",
    solution: "Implement rate limiting middleware",
  },
  {
    severity: "high",
    issue: "Client-side only validation",
    impact: "Data integrity cannot be guaranteed",
    solution: "Add server-side validation",
  },
]

const performanceMetrics = [
  { metric: "Bundle Size", current: "1.2MB", target: "< 500KB", status: "poor" },
  { metric: "First Load Time", current: "3.2s", target: "< 1.5s", status: "poor" },
  { metric: "Time to Interactive", current: "4.1s", target: "< 2s", status: "poor" },
  { metric: "Lighthouse Score", current: "67", target: "> 90", status: "fair" },
]

export function RegistrationSystemOverview() {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case "implemented":
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case "partial":
        return <Clock className="h-4 w-4 text-yellow-500" />
      case "missing":
        return <XCircle className="h-4 w-4 text-red-500" />
      case "critical":
        return <AlertTriangle className="h-4 w-4 text-red-600" />
      default:
        return <XCircle className="h-4 w-4 text-gray-400" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "implemented":
        return "bg-green-100 text-green-800"
      case "partial":
        return "bg-yellow-100 text-yellow-800"
      case "missing":
        return "bg-red-100 text-red-800"
      case "critical":
        return "bg-red-200 text-red-900"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "critical":
        return "bg-red-100 border-red-500 text-red-900"
      case "high":
        return "bg-orange-100 border-orange-500 text-orange-900"
      case "medium":
        return "bg-yellow-100 border-yellow-500 text-yellow-900"
      default:
        return "bg-blue-100 border-blue-500 text-blue-900"
    }
  }

  const implementedCount = currentFeatures.filter((f) => f.status === "implemented").length
  const totalFeatures = currentFeatures.length
  const completionRate = (implementedCount / totalFeatures) * 100

  return (
    <div className="space-y-6">
      {/* System Health Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Implementation Status</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(completionRate)}%</div>
            <Progress value={completionRate} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">
              {implementedCount} of {totalFeatures} features complete
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Score</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">25%</div>
            <Progress value={25} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Critical security issues present</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Production Ready</CardTitle>
            <Server className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">15%</div>
            <Progress value={15} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Major blockers prevent deployment</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Performance</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">67</div>
            <Progress value={67} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-2">Lighthouse performance score</p>
          </CardContent>
        </Card>
      </div>

      {/* Critical Security Issues */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            Critical Security Issues
          </CardTitle>
          <CardDescription>
            These security vulnerabilities must be addressed before production deployment
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {securityIssues.map((issue, index) => (
              <Alert key={index} className={getSeverityColor(issue.severity)}>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle className="flex items-center gap-2">
                  <Badge variant="outline" className={getSeverityColor(issue.severity)}>
                    {issue.severity.toUpperCase()}
                  </Badge>
                  {issue.issue}
                </AlertTitle>
                <AlertDescription className="mt-2">
                  <div className="space-y-1">
                    <p>
                      <strong>Impact:</strong> {issue.impact}
                    </p>
                    <p>
                      <strong>Solution:</strong> {issue.solution}
                    </p>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Feature Implementation Status */}
      <Card>
        <CardHeader>
          <CardTitle>Feature Implementation Status</CardTitle>
          <CardDescription>Current state of registration system features and capabilities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {currentFeatures.map((feature, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  {getStatusIcon(feature.status)}
                  <div>
                    <h4 className="font-medium">{feature.name}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className={`${getStatusColor(feature.status)} text-xs`}>
                    {feature.status}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={
                      feature.impact === "high"
                        ? "bg-red-50 text-red-700"
                        : feature.impact === "medium"
                          ? "bg-yellow-50 text-yellow-700"
                          : "bg-green-50 text-green-700"
                    }
                  >
                    {feature.impact} impact
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Performance Metrics
          </CardTitle>
          <CardDescription>Current performance indicators and optimization targets</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            {performanceMetrics.map((metric, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{metric.metric}</h4>
                  <p className="text-sm text-muted-foreground">Target: {metric.target}</p>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{metric.current}</div>
                  <Badge
                    variant="outline"
                    className={
                      metric.status === "good"
                        ? "bg-green-100 text-green-800"
                        : metric.status === "fair"
                          ? "bg-yellow-100 text-yellow-800"
                          : "bg-red-100 text-red-800"
                    }
                  >
                    {metric.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* System Architecture Limitations */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5" />
            Architecture Limitations
          </CardTitle>
          <CardDescription>Current system constraints and required improvements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-3">
              <h4 className="font-medium text-red-600">Critical Limitations</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  No backend database integration
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  Client-side only architecture
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  No API endpoints or server logic
                </li>
                <li className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  Mock data with no persistence
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-yellow-600">Integration Gaps</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  No external service connections
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  No email/SMS verification
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  No payment gateway integration
                </li>
                <li className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-yellow-500" />
                  No third-party API support
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
