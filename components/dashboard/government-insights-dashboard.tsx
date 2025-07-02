"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { TrendingUp, Target, Brain, AlertTriangle, CheckCircle, Clock, MapPin, BarChart3, Activity } from "lucide-react"

// Advanced analytics data
const nationalSkillsGapData = [
  { sector: "Technology", demand: 85, supply: 45, gap: 40, priority: "Critical" },
  { sector: "Healthcare", demand: 70, supply: 55, gap: 15, priority: "High" },
  { sector: "Agriculture", demand: 60, supply: 40, gap: 20, priority: "Medium" },
  { sector: "Manufacturing", demand: 75, supply: 50, gap: 25, priority: "High" },
  { sector: "Construction", demand: 65, supply: 60, gap: 5, priority: "Low" },
  { sector: "Education", demand: 55, supply: 65, gap: -10, priority: "Surplus" },
]

const economicImpactData = [
  { year: "2020", gdpContribution: 2.1, employmentRate: 68, youthEmployment: 45 },
  { year: "2021", gdpContribution: 2.8, employmentRate: 71, youthEmployment: 52 },
  { year: "2022", gdpContribution: 3.5, employmentRate: 74, youthEmployment: 58 },
  { year: "2023", gdpContribution: 4.2, employmentRate: 77, youthEmployment: 65 },
  { year: "2024", gdpContribution: 5.1, employmentRate: 80, youthEmployment: 72 },
]

const policyAlignmentData = [
  { policy: "Ghana Beyond Aid", alignment: 92, implementation: 78, impact: 85 },
  { policy: "Digital Ghana Agenda", alignment: 88, implementation: 82, impact: 79 },
  { policy: "One District One Factory", alignment: 85, implementation: 75, impact: 81 },
  { policy: "Planting for Food and Jobs", alignment: 78, implementation: 85, impact: 83 },
  { policy: "Free SHS", alignment: 95, implementation: 90, impact: 88 },
]

const regionalPerformanceData = [
  { region: "Greater Accra", apprentices: 1250, completion: 85, employment: 78, satisfaction: 4.2 },
  { region: "Ashanti", apprentices: 980, completion: 82, employment: 75, satisfaction: 4.1 },
  { region: "Western", apprentices: 650, completion: 79, employment: 72, satisfaction: 4.0 },
  { region: "Eastern", apprentices: 580, completion: 81, employment: 74, satisfaction: 4.1 },
  { region: "Central", apprentices: 520, completion: 77, employment: 70, satisfaction: 3.9 },
  { region: "Northern", apprentices: 420, completion: 75, employment: 68, satisfaction: 3.8 },
  { region: "Volta", apprentices: 380, completion: 80, employment: 73, satisfaction: 4.0 },
  { region: "Upper East", apprentices: 280, completion: 76, employment: 69, satisfaction: 3.9 },
  { region: "Upper West", apprentices: 250, completion: 74, employment: 67, satisfaction: 3.8 },
  { region: "Brong-Ahafo", apprentices: 340, completion: 78, employment: 71, satisfaction: 3.9 },
]

const futureProjectionsData = [
  { year: "2025", apprentices: 8500, employers: 1200, institutions: 180, gdpImpact: 6.2 },
  { year: "2026", apprentices: 12000, employers: 1800, institutions: 250, gdpImpact: 8.1 },
  { year: "2027", apprentices: 16500, employers: 2500, institutions: 320, gdpImpact: 10.5 },
  { year: "2028", apprentices: 22000, employers: 3200, institutions: 400, gdpImpact: 13.2 },
  { year: "2029", apprentices: 28500, employers: 4000, institutions: 480, gdpImpact: 16.8 },
  { year: "2030", apprentices: 35000, employers: 5000, institutions: 600, gdpImpact: 21.0 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82ca9d"]

export function GovernmentInsightsDashboard() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("yearly")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Government Insights & Policy Alignment</h1>
          <p className="text-muted-foreground">
            Advanced analytics and strategic insights for policy makers and government stakeholders
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={selectedTimeframe} onValueChange={setSelectedTimeframe}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Timeframe" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="yearly">Yearly</SelectItem>
              <SelectItem value="5year">5-Year Plan</SelectItem>
            </SelectContent>
          </Select>
          <Select value={selectedRegion} onValueChange={setSelectedRegion}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Regions</SelectItem>
              <SelectItem value="greater-accra">Greater Accra</SelectItem>
              <SelectItem value="ashanti">Ashanti</SelectItem>
              <SelectItem value="western">Western</SelectItem>
              <SelectItem value="eastern">Eastern</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <BarChart3 className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">National Skills Gap Index</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">72.5</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">↓ 8.2%</span> improvement from last year
            </p>
            <Progress value={72.5} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Economic Impact Score</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5.1%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">↑ 21.4%</span> GDP contribution growth
            </p>
            <Progress value={85} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Policy Alignment Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87.6%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">↑ 5.3%</span> alignment with national policies
            </p>
            <Progress value={87.6} className="mt-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Future Readiness Index</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78.9</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-green-500">↑ 12.1%</span> technology adoption rate
            </p>
            <Progress value={78.9} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="skills-gap" className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="skills-gap">Skills Gap Analysis</TabsTrigger>
          <TabsTrigger value="economic-impact">Economic Impact</TabsTrigger>
          <TabsTrigger value="policy-alignment">Policy Alignment</TabsTrigger>
          <TabsTrigger value="regional-performance">Regional Performance</TabsTrigger>
          <TabsTrigger value="future-projections">Future Projections</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="skills-gap" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>National Skills Gap by Sector</CardTitle>
                <CardDescription>Critical skills shortages across key economic sectors</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    demand: { label: "Demand", color: "hsl(var(--chart-1))" },
                    supply: { label: "Supply", color: "hsl(var(--chart-2))" },
                    gap: { label: "Gap", color: "hsl(var(--chart-3))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={nationalSkillsGapData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="sector" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="demand" fill="var(--color-demand)" name="Demand" />
                      <Bar dataKey="supply" fill="var(--color-supply)" name="Supply" />
                      <Bar dataKey="gap" fill="var(--color-gap)" name="Gap" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Priority Sectors for Investment</CardTitle>
                <CardDescription>Sectors requiring immediate government intervention</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {nationalSkillsGapData
                    .sort((a, b) => b.gap - a.gap)
                    .map((sector) => (
                      <div key={sector.sector} className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="flex flex-col">
                            <span className="font-medium">{sector.sector}</span>
                            <span className="text-sm text-muted-foreground">Gap: {sector.gap}%</span>
                          </div>
                        </div>
                        <Badge
                          variant={
                            sector.priority === "Critical"
                              ? "destructive"
                              : sector.priority === "High"
                                ? "default"
                                : sector.priority === "Medium"
                                  ? "secondary"
                                  : "outline"
                          }
                        >
                          {sector.priority}
                        </Badge>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="economic-impact" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Economic Impact Trends</CardTitle>
                <CardDescription>GDP contribution and employment impact over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    gdpContribution: { label: "GDP Contribution (%)", color: "hsl(var(--chart-1))" },
                    employmentRate: { label: "Employment Rate (%)", color: "hsl(var(--chart-2))" },
                    youthEmployment: { label: "Youth Employment (%)", color: "hsl(var(--chart-3))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={economicImpactData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="gdpContribution"
                        stroke="var(--color-gdpContribution)"
                        strokeWidth={2}
                        name="GDP Contribution (%)"
                      />
                      <Line
                        type="monotone"
                        dataKey="employmentRate"
                        stroke="var(--color-employmentRate)"
                        strokeWidth={2}
                        name="Employment Rate (%)"
                      />
                      <Line
                        type="monotone"
                        dataKey="youthEmployment"
                        stroke="var(--color-youthEmployment)"
                        strokeWidth={2}
                        name="Youth Employment (%)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Economic Multiplier Effects</CardTitle>
                <CardDescription>Downstream economic benefits of apprenticeship programs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Direct Job Creation</div>
                      <div className="text-sm text-muted-foreground">Jobs created per apprentice</div>
                    </div>
                    <div className="text-2xl font-bold text-green-600">1.8x</div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Tax Revenue Generation</div>
                      <div className="text-sm text-muted-foreground">Annual tax revenue per apprentice</div>
                    </div>
                    <div className="text-2xl font-bold text-blue-600">₵4,200</div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Social Welfare Savings</div>
                      <div className="text-sm text-muted-foreground">Reduced unemployment benefits</div>
                    </div>
                    <div className="text-2xl font-bold text-purple-600">₵2,800</div>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Innovation Index</div>
                      <div className="text-sm text-muted-foreground">Patents and innovations per 1000 apprentices</div>
                    </div>
                    <div className="text-2xl font-bold text-orange-600">12.5</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="policy-alignment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>National Policy Alignment Dashboard</CardTitle>
              <CardDescription>How well the apprenticeship program aligns with key government policies</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  alignment: { label: "Alignment", color: "hsl(var(--chart-1))" },
                  implementation: { label: "Implementation", color: "hsl(var(--chart-2))" },
                  impact: { label: "Impact", color: "hsl(var(--chart-3))" },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={policyAlignmentData}>
                    <PolarGrid />
                    <PolarAngleAxis dataKey="policy" />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} />
                    <Radar
                      name="Alignment"
                      dataKey="alignment"
                      stroke="var(--color-alignment)"
                      fill="var(--color-alignment)"
                      fillOpacity={0.1}
                    />
                    <Radar
                      name="Implementation"
                      dataKey="implementation"
                      stroke="var(--color-implementation)"
                      fill="var(--color-implementation)"
                      fillOpacity={0.1}
                    />
                    <Radar
                      name="Impact"
                      dataKey="impact"
                      stroke="var(--color-impact)"
                      fill="var(--color-impact)"
                      fillOpacity={0.1}
                    />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regional-performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional Performance Matrix</CardTitle>
              <CardDescription>Comprehensive performance analysis across all regions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionalPerformanceData.map((region) => (
                  <div key={region.region} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium">{region.region}</span>
                      </div>
                      <Badge variant="outline">{region.apprentices} apprentices</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-sm text-muted-foreground">Completion Rate</div>
                        <div className="text-lg font-semibold">{region.completion}%</div>
                        <Progress value={region.completion} className="mt-1" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Employment Rate</div>
                        <div className="text-lg font-semibold">{region.employment}%</div>
                        <Progress value={region.employment} className="mt-1" />
                      </div>
                      <div>
                        <div className="text-sm text-muted-foreground">Satisfaction</div>
                        <div className="text-lg font-semibold">{region.satisfaction}/5.0</div>
                        <Progress value={(region.satisfaction / 5) * 100} className="mt-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="future-projections" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Strategic Future Projections (2025-2030)</CardTitle>
              <CardDescription>Predictive modeling for program growth and economic impact</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  apprentices: { label: "Apprentices", color: "hsl(var(--chart-1))" },
                  employers: { label: "Employers", color: "hsl(var(--chart-2))" },
                  institutions: { label: "Institutions", color: "hsl(var(--chart-3))" },
                  gdpImpact: { label: "GDP Impact (%)", color: "hsl(var(--chart-4))" },
                }}
                className="h-[400px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={futureProjectionsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="year" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Legend />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="apprentices"
                      stroke="var(--color-apprentices)"
                      strokeWidth={2}
                      name="Apprentices"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="employers"
                      stroke="var(--color-employers)"
                      strokeWidth={2}
                      name="Employers"
                    />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="institutions"
                      stroke="var(--color-institutions)"
                      strokeWidth={2}
                      name="Institutions"
                    />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="gdpImpact"
                      stroke="var(--color-gdpImpact)"
                      strokeWidth={3}
                      strokeDasharray="5 5"
                      name="GDP Impact (%)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI-Powered Recommendations
                </CardTitle>
                <CardDescription>Machine learning insights for policy optimization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertTriangle className="h-4 w-4 text-blue-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-blue-900">Critical Skills Gap Alert</div>
                        <div className="text-sm text-blue-700">
                          Technology sector shows 40% skills gap. Recommend increasing tech apprenticeships by 60% in
                          next 6 months.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-green-900">Optimization Opportunity</div>
                        <div className="text-sm text-green-700">
                          Greater Accra region shows highest ROI. Consider expanding successful programs to other
                          regions.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 bg-orange-50 border border-orange-200 rounded-lg">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-orange-600 mt-0.5" />
                      <div>
                        <div className="font-medium text-orange-900">Predictive Alert</div>
                        <div className="text-sm text-orange-700">
                          Manufacturing sector demand expected to increase 25% by Q3 2024. Prepare capacity expansion.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Real-time Performance Monitoring
                </CardTitle>
                <CardDescription>Live system health and performance metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">System Efficiency</span>
                    <span className="text-sm text-green-600">98.7%</span>
                  </div>
                  <Progress value={98.7} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">User Engagement</span>
                    <span className="text-sm text-blue-600">94.2%</span>
                  </div>
                  <Progress value={94.2} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Data Quality Score</span>
                    <span className="text-sm text-purple-600">96.8%</span>
                  </div>
                  <Progress value={96.8} className="h-2" />
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Security Compliance</span>
                    <span className="text-sm text-green-600">100%</span>
                  </div>
                  <Progress value={100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
