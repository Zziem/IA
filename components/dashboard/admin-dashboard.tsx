"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Download, FileText, Settings, Users } from "lucide-react"
import { EnhancedAnalyticsDashboard } from "@/components/dashboard/enhanced-analytics"

// Sample recent user data
const recentUsers = [
  {
    id: "user-001",
    name: "Kwame Mensah",
    role: "Apprentice",
    date: "2024-05-01",
    status: "Active",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "KM",
  },
  {
    id: "user-002",
    name: "Ghana Tech Solutions",
    role: "Employer",
    date: "2024-04-28",
    status: "Active",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "GT",
  },
  {
    id: "user-003",
    name: "Accra Technical Training Center",
    role: "Institution",
    date: "2024-04-25",
    status: "Active",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "AT",
  },
  {
    id: "user-004",
    name: "Fatima Ibrahim",
    role: "Apprentice",
    date: "2024-04-20",
    status: "Pending",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "FI",
  },
]

export function AdminDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-1">
            <Download className="h-4 w-4" /> Export Data
          </Button>
          <Button variant="outline" className="flex items-center gap-1">
            <Settings className="h-4 w-4" /> System Settings
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Apprentices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5,248</div>
            <p className="text-xs text-muted-foreground">+248 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Registered Employers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">512</div>
            <p className="text-xs text-muted-foreground">+32 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Training Institutions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">215</div>
            <p className="text-xs text-muted-foreground">+15 this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Placement Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">+5% from last year</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="analytics">Enhanced Analytics</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent User Registrations</CardTitle>
              <CardDescription>Recently registered users across all roles</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between space-x-4 rounded-lg border p-3">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs text-muted-foreground">Role: {user.role}</p>
                        <p className="text-xs text-muted-foreground">
                          Registered: {new Date(user.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          user.status === "Active" ? "success" : user.status === "Pending" ? "warning" : "outline"
                        }
                        className="text-xs"
                      >
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/users/${user.id}`}>View</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" asChild>
                  <Link href="/dashboard/users">View All Users</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="users" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Apprentices</CardTitle>
                  <CardDescription>Manage apprentice accounts</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="text-2xl font-bold">5,248</div>
                <p className="text-xs text-muted-foreground">+248 this month</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/users?role=apprentice">Manage Apprentices</Link>
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Employers</CardTitle>
                  <CardDescription>Manage employer accounts</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="text-2xl font-bold">512</div>
                <p className="text-xs text-muted-foreground">+32 this month</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/users?role=employer">Manage Employers</Link>
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Users className="h-5 w-5 text-primary" />
                <div>
                  <CardTitle>Institutions</CardTitle>
                  <CardDescription>Manage training institutions</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="pb-2">
                <div className="text-2xl font-bold">215</div>
                <p className="text-xs text-muted-foreground">+15 this quarter</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full" asChild>
                  <Link href="/dashboard/users?role=institution">Manage Institutions</Link>
                </Button>
              </CardFooter>
            </Card>
          </div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>User Management</CardTitle>
                <CardDescription>Manage all users in the system</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Users className="h-4 w-4" /> Add User
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between space-x-4 rounded-lg border p-3">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                        <AvatarFallback>{user.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs text-muted-foreground">Role: {user.role}</p>
                        <p className="text-xs text-muted-foreground">
                          Registered: {new Date(user.date).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          user.status === "Active" ? "success" : user.status === "Pending" ? "warning" : "outline"
                        }
                        className="text-xs"
                      >
                        {user.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/users/${user.id}`}>View</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics" className="space-y-4">
          <EnhancedAnalyticsDashboard />
        </TabsContent>
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>System Reports</CardTitle>
                <CardDescription>Generate and download system reports</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-1">
                <Download className="h-4 w-4" /> Export All
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <h4 className="font-medium">User Growth Report</h4>
                    <p className="text-sm text-muted-foreground">Monthly growth of users by role</p>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <h4 className="font-medium">Placement Report</h4>
                    <p className="text-sm text-muted-foreground">Apprentice placement statistics</p>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <h4 className="font-medium">Training Completion Report</h4>
                    <p className="text-sm text-muted-foreground">Training program completion rates</p>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <Download className="h-4 w-4" /> Download
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <h4 className="font-medium">Regional Distribution Report</h4>
                    <p className="text-sm text-muted-foreground">Distribution of users by region</p>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <FileText className="h-4 w-4" /> Download
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 rounded-lg border">
                  <div>
                    <h4 className="font-medium">Employment Outcomes Report</h4>
                    <p className="text-sm text-muted-foreground">Post-apprenticeship employment statistics</p>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center gap-1">
                    <FileText className="h-4 w-4" /> Download
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
