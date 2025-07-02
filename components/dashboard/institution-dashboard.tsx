"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Bar,
  Line,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { FileText, Plus, Users, BookOpen, GraduationCap, Award, Calendar, Mail, Phone } from "lucide-react"

// Sample data for charts
const enrollmentData = [
  { month: "Jan", enrollments: 45 },
  { month: "Feb", enrollments: 52 },
  { month: "Mar", enrollments: 48 },
  { month: "Apr", enrollments: 61 },
  { month: "May", enrollments: 67 },
  { month: "Jun", enrollments: 58 },
  { month: "Jul", enrollments: 69 },
  { month: "Aug", enrollments: 78 },
]

const completionData = [
  { month: "Jan", completions: 32 },
  { month: "Feb", completions: 38 },
  { month: "Mar", completions: 30 },
  { month: "Apr", completions: 42 },
  { month: "May", completions: 50 },
  { month: "Jun", completions: 45 },
  { month: "Jul", completions: 55 },
  { month: "Aug", completions: 60 },
]

const programDistributionData = [
  { name: "Technical Skills", value: 45, color: "#0088FE" },
  { name: "Digital Skills", value: 30, color: "#00C49F" },
  { name: "Vocational Training", value: 15, color: "#FFBB28" },
  { name: "Soft Skills", value: 10, color: "#FF8042" },
]

// Sample training programs data
const trainingPrograms = [
  {
    id: "prog-001",
    title: "Web Development Fundamentals",
    type: "Digital Skills",
    duration: "12 weeks",
    enrollments: 45,
    startDate: "2024-06-01",
    status: "Enrolling",
    instructor: "Dr. Kwame Asante",
    capacity: 50,
    completionRate: 85,
  },
  {
    id: "prog-002",
    title: "Electrical Engineering Basics",
    type: "Technical Skills",
    duration: "16 weeks",
    enrollments: 32,
    startDate: "2024-05-15",
    status: "In Progress",
    instructor: "Eng. Sarah Osei",
    capacity: 40,
    completionRate: 78,
  },
  {
    id: "prog-003",
    title: "Carpentry and Woodworking",
    type: "Vocational Training",
    duration: "20 weeks",
    enrollments: 28,
    startDate: "2024-07-01",
    status: "Upcoming",
    instructor: "Master John Boateng",
    capacity: 30,
    completionRate: 92,
  },
  {
    id: "prog-004",
    title: "Digital Marketing Essentials",
    type: "Digital Skills",
    duration: "8 weeks",
    enrollments: 38,
    startDate: "2024-05-10",
    status: "In Progress",
    instructor: "Ms. Akosua Mensah",
    capacity: 45,
    completionRate: 88,
  },
  {
    id: "prog-005",
    title: "Automotive Repair Technology",
    type: "Technical Skills",
    duration: "24 weeks",
    enrollments: 25,
    startDate: "2024-06-15",
    status: "Enrolling",
    instructor: "Mr. Emmanuel Darko",
    capacity: 30,
    completionRate: 75,
  },
]

// Sample enrolled apprentices data
const enrolledApprentices = [
  {
    id: "apr-001",
    name: "John Agyekum",
    program: "Web Development Fundamentals",
    progress: 65,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JA",
    enrollmentDate: "2024-06-01",
    email: "john.agyekum@email.com",
    phone: "+233 24 123 4567",
    status: "Active",
  },
  {
    id: "apr-002",
    name: "Sarah Mensah",
    program: "Electrical Engineering Basics",
    progress: 45,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SM",
    enrollmentDate: "2024-05-15",
    email: "sarah.mensah@email.com",
    phone: "+233 20 987 6543",
    status: "Active",
  },
  {
    id: "apr-003",
    name: "David Owusu",
    program: "Digital Marketing Essentials",
    progress: 30,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "DO",
    enrollmentDate: "2024-05-10",
    email: "david.owusu@email.com",
    phone: "+233 26 555 7890",
    status: "Active",
  },
  {
    id: "apr-004",
    name: "Fatima Ibrahim",
    program: "Web Development Fundamentals",
    progress: 70,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "FI",
    enrollmentDate: "2024-06-01",
    email: "fatima.ibrahim@email.com",
    phone: "+233 23 444 5678",
    status: "Active",
  },
  {
    id: "apr-005",
    name: "Michael Boateng",
    program: "Automotive Repair Technology",
    progress: 20,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "MB",
    enrollmentDate: "2024-06-15",
    email: "michael.boateng@email.com",
    phone: "+233 27 333 4567",
    status: "Active",
  },
]

// Sample instructors data
const instructors = [
  {
    id: "inst-001",
    name: "Dr. Kwame Asante",
    specialization: "Web Development",
    programs: ["Web Development Fundamentals"],
    students: 45,
    experience: "8 years",
    rating: 4.8,
  },
  {
    id: "inst-002",
    name: "Eng. Sarah Osei",
    specialization: "Electrical Engineering",
    programs: ["Electrical Engineering Basics"],
    students: 32,
    experience: "12 years",
    rating: 4.9,
  },
  {
    id: "inst-003",
    name: "Master John Boateng",
    specialization: "Carpentry",
    programs: ["Carpentry and Woodworking"],
    students: 28,
    experience: "15 years",
    rating: 4.7,
  },
]

export function InstitutionDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Institution Dashboard</h1>
          <p className="text-muted-foreground">Manage your training programs and apprentices</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/training-programs/new">
            <Plus className="mr-2 h-4 w-4" /> Create Program
          </Link>
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Programs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Enrolled Apprentices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">248</div>
            <p className="text-xs text-muted-foreground">+42 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">+5% from last year</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Certifications Issued</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">185</div>
            <p className="text-xs text-muted-foreground">+35 this quarter</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="apprentices">Apprentices</TabsTrigger>
          <TabsTrigger value="instructors">Instructors</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Enrollment Trends</CardTitle>
                <CardDescription>Number of apprentices enrolled over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    enrollments: {
                      label: "Enrollments",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={enrollmentData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="enrollments"
                        stroke="var(--color-enrollments)"
                        strokeWidth={2}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Program Distribution</CardTitle>
                <CardDescription>Distribution of apprentices by program type</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={programDistributionData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                      >
                        {programDistributionData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Active Training Programs</CardTitle>
              <CardDescription>Currently running training programs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingPrograms
                  .filter((p) => p.status === "In Progress")
                  .map((program) => (
                    <div key={program.id} className="flex items-center justify-between space-x-4 rounded-lg border p-4">
                      <div>
                        <h4 className="font-medium">{program.title}</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <Badge variant="outline">{program.type}</Badge>
                          <span className="text-xs text-muted-foreground">Duration: {program.duration}</span>
                          <span className="text-xs text-muted-foreground">
                            Enrollments: {program.enrollments}/{program.capacity}
                          </span>
                          <span className="text-xs text-muted-foreground">Instructor: {program.instructor}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-right">
                          <div className="text-sm font-medium">{program.completionRate}% Success Rate</div>
                        </div>
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/training-programs/${program.id}`}>View Details</Link>
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" asChild>
                  <Link href="/dashboard/training-programs">View All Programs</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="programs" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Training Programs</CardTitle>
                <CardDescription>Manage your training programs and curricula</CardDescription>
              </div>
              <Button asChild>
                <Link href="/dashboard/training-programs/new">
                  <Plus className="mr-2 h-4 w-4" /> Create Program
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {trainingPrograms.map((program) => (
                  <div key={program.id} className="flex items-center justify-between space-x-4 rounded-lg border p-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{program.title}</h4>
                        <Badge
                          variant={
                            program.status === "In Progress"
                              ? "default"
                              : program.status === "Enrolling"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {program.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <BookOpen className="h-3 w-3" />
                          {program.type}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          {program.duration}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {program.enrollments}/{program.capacity} enrolled
                        </div>
                        <div className="flex items-center gap-1">
                          <GraduationCap className="h-3 w-3" />
                          {program.instructor}
                        </div>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-muted-foreground">Enrollment Progress</span>
                          <span className="text-xs text-muted-foreground">
                            {Math.round((program.enrollments / program.capacity) * 100)}%
                          </span>
                        </div>
                        <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full"
                            style={{ width: `${(program.enrollments / program.capacity) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/training-programs/${program.id}`}>Manage</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="apprentices" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Enrolled Apprentices</CardTitle>
                <CardDescription>Manage apprentices enrolled in your programs</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                <FileText className="h-4 w-4" /> Export List
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {enrolledApprentices.map((apprentice) => (
                  <div
                    key={apprentice.id}
                    className="flex items-center justify-between space-x-4 rounded-lg border p-4"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={apprentice.avatar || "/placeholder.svg"} alt={apprentice.name} />
                        <AvatarFallback>{apprentice.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{apprentice.name}</p>
                        <p className="text-xs text-muted-foreground">{apprentice.program}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {apprentice.email}
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {apprentice.phone}
                          </div>
                        </div>
                        <div className="mt-2 w-48">
                          <div className="flex items-center justify-between mb-1">
                            <div className="text-xs text-muted-foreground">Progress</div>
                            <div className="text-xs text-muted-foreground">{apprentice.progress}%</div>
                          </div>
                          <div className="h-1.5 w-full bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${apprentice.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={apprentice.status === "Active" ? "default" : "outline"}>
                        {apprentice.status}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Evaluate
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/apprentices/${apprentice.id}`}>View Profile</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="instructors" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Instructors & Faculty</CardTitle>
                <CardDescription>Manage your teaching staff and their assignments</CardDescription>
              </div>
              <Button asChild>
                <Link href="/dashboard/instructors/new">
                  <Plus className="mr-2 h-4 w-4" /> Add Instructor
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {instructors.map((instructor) => (
                  <div
                    key={instructor.id}
                    className="flex items-center justify-between space-x-4 rounded-lg border p-4"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" alt={instructor.name} />
                        <AvatarFallback>
                          {instructor.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{instructor.name}</p>
                        <p className="text-xs text-muted-foreground">{instructor.specialization}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span>Experience: {instructor.experience}</span>
                          <span>Students: {instructor.students}</span>
                          <div className="flex items-center gap-1">
                            <Award className="h-3 w-3" />
                            Rating: {instructor.rating}/5.0
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Assign Program
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/instructors/${instructor.id}`}>View Profile</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Enrollment Trends</CardTitle>
                <CardDescription>Apprentice enrollments over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    enrollments: {
                      label: "Enrollments",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={enrollmentData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="enrollments"
                        stroke="var(--color-enrollments)"
                        strokeWidth={2}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Completion Metrics</CardTitle>
                <CardDescription>Program completions over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    completions: {
                      label: "Completions",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={completionData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="completions" fill="var(--color-completions)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Institution Performance</CardTitle>
              <CardDescription>Overall performance metrics for your training programs</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Completion Rate</div>
                  <div className="text-3xl font-bold">78%</div>
                  <div className="text-xs text-muted-foreground">+5% from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Employment Rate</div>
                  <div className="text-3xl font-bold">82%</div>
                  <div className="text-xs text-muted-foreground">+7% from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Avg. Training Duration</div>
                  <div className="text-3xl font-bold">14 wk</div>
                  <div className="text-xs text-muted-foreground">-2 weeks from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Student Satisfaction</div>
                  <div className="text-3xl font-bold">4.6/5</div>
                  <div className="text-xs text-muted-foreground">+0.3 from last year</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
