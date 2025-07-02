"use client"

import { useState } from "react"
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
  Cell,
} from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

// Sample data for the charts
const monthlyData = [
  { month: "Jan", apprentices: 120, employers: 45, institutions: 12 },
  { month: "Feb", apprentices: 150, employers: 50, institutions: 15 },
  { month: "Mar", apprentices: 200, employers: 60, institutions: 18 },
  { month: "Apr", apprentices: 250, employers: 65, institutions: 20 },
  { month: "May", apprentices: 280, employers: 70, institutions: 22 },
  { month: "Jun", apprentices: 320, employers: 75, institutions: 25 },
  { month: "Jul", apprentices: 380, employers: 80, institutions: 28 },
  { month: "Aug", apprentices: 400, employers: 85, institutions: 30 },
  { month: "Sep", apprentices: 450, employers: 90, institutions: 32 },
  { month: "Oct", apprentices: 500, employers: 95, institutions: 35 },
  { month: "Nov", apprentices: 550, employers: 100, institutions: 38 },
  { month: "Dec", apprentices: 600, employers: 110, institutions: 40 },
]

const regionData = [
  { region: "Greater Accra", count: 450 },
  { region: "Ashanti", count: 320 },
  { region: "Western", count: 180 },
  { region: "Eastern", count: 150 },
  { region: "Central", count: 120 },
  { region: "Northern", count: 100 },
  { region: "Volta", count: 90 },
  { region: "Brong-Ahafo", count: 80 },
  { region: "Upper East", count: 60 },
  { region: "Upper West", count: 50 },
]

const sectorData = [
  { name: "Technology", value: 35 },
  { name: "Agriculture", value: 20 },
  { name: "Manufacturing", value: 15 },
  { name: "Healthcare", value: 10 },
  { name: "Education", value: 10 },
  { name: "Other", value: 10 },
]

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8", "#82ca9d"]

const completionData = [
  { month: "Jan", completed: 20, ongoing: 100, dropped: 5 },
  { month: "Feb", completed: 25, ongoing: 125, dropped: 8 },
  { month: "Mar", completed: 30, ongoing: 170, dropped: 10 },
  { month: "Apr", completed: 40, ongoing: 210, dropped: 12 },
  { month: "May", completed: 45, ongoing: 235, dropped: 15 },
  { month: "Jun", completed: 50, ongoing: 270, dropped: 18 },
  { month: "Jul", completed: 60, ongoing: 320, dropped: 20 },
  { month: "Aug", completed: 70, ongoing: 330, dropped: 22 },
  { month: "Sep", completed: 80, ongoing: 370, dropped: 25 },
  { month: "Oct", completed: 90, ongoing: 410, dropped: 28 },
  { month: "Nov", completed: 100, ongoing: 450, dropped: 30 },
  { month: "Dec", completed: 110, ongoing: 490, dropped: 32 },
]

export function EnhancedAnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState("yearly")

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-xl font-semibold">Program Analytics</h2>
        <Select value={timeframe} onValueChange={setTimeframe}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select timeframe" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="monthly">Last 30 Days</SelectItem>
            <SelectItem value="quarterly">Last Quarter</SelectItem>
            <SelectItem value="yearly">Last Year</SelectItem>
            <SelectItem value="all">All Time</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Total Apprentices</CardTitle>
            <CardDescription>Current active apprentices</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">1,550</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-500">↑ 12%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Participating Employers</CardTitle>
            <CardDescription>Businesses offering apprenticeships</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">110</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-500">↑ 5%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Training Institutions</CardTitle>
            <CardDescription>Partnered educational institutions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">40</div>
            <p className="text-sm text-muted-foreground">
              <span className="text-green-500">↑ 2%</span> from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="enrollment" className="w-full">
        <TabsList className="grid grid-cols-1 md:grid-cols-4 w-full">
          <TabsTrigger value="enrollment">Enrollment Trends</TabsTrigger>
          <TabsTrigger value="regional">Regional Distribution</TabsTrigger>
          <TabsTrigger value="sector">Sector Distribution</TabsTrigger>
          <TabsTrigger value="completion">Completion Rates</TabsTrigger>
        </TabsList>

        <TabsContent value="enrollment" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Enrollment Trends</CardTitle>
              <CardDescription>Monthly enrollment numbers across all user types</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ChartContainer
                  config={{
                    apprentices: {
                      label: "Apprentices",
                      color: "hsl(var(--chart-1))",
                    },
                    employers: {
                      label: "Employers",
                      color: "hsl(var(--chart-2))",
                    },
                    institutions: {
                      label: "Institutions",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="apprentices"
                        stroke="var(--color-apprentices)"
                        name="Apprentices"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="employers"
                        stroke="var(--color-employers)"
                        name="Employers"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="institutions"
                        stroke="var(--color-institutions)"
                        name="Institutions"
                        strokeWidth={2}
                        dot={{ r: 4 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="regional" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional Distribution</CardTitle>
              <CardDescription>Apprentice distribution across regions in Ghana</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={regionData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" />
                    <YAxis type="category" dataKey="region" />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#8884d8" name="Apprentices" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sector" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Sector Distribution</CardTitle>
              <CardDescription>Apprenticeship distribution by industry sector</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px] flex items-center justify-center">
                <div className="w-full max-w-md">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={sectorData}
                        cx="50%"
                        cy="50%"
                        labelLine={true}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {sectorData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="completion" className="space-y-4 mt-4">
          <Card>
            <CardHeader>
              <CardTitle>Completion Rates</CardTitle>
              <CardDescription>Monthly apprenticeship completion and dropout rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[400px]">
                <ChartContainer
                  config={{
                    completed: {
                      label: "Completed",
                      color: "hsl(var(--chart-1))",
                    },
                    ongoing: {
                      label: "Ongoing",
                      color: "hsl(var(--chart-2))",
                    },
                    dropped: {
                      label: "Dropped",
                      color: "hsl(var(--chart-3))",
                    },
                  }}
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={completionData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Bar dataKey="completed" fill="var(--color-completed)" name="Completed" stackId="a" />
                      <Bar dataKey="ongoing" fill="var(--color-ongoing)" name="Ongoing" stackId="a" />
                      <Bar dataKey="dropped" fill="var(--color-dropped)" name="Dropped" stackId="a" />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
