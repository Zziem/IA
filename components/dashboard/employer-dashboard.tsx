"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { BarChart, LineChart, ResponsiveContainer, XAxis, YAxis, Bar, Line, Tooltip } from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { FileText, Plus, Users, Building2, Calendar, Mail, Phone, MapPin } from "lucide-react"

// Sample data for charts
const applicationData = [
  { month: "Jan", applications: 12 },
  { month: "Feb", applications: 18 },
  { month: "Mar", applications: 15 },
  { month: "Apr", applications: 22 },
  { month: "May", applications: 28 },
  { month: "Jun", applications: 24 },
  { month: "Jul", applications: 30 },
  { month: "Aug", applications: 35 },
]

const hiringData = [
  { month: "Jan", hired: 2 },
  { month: "Feb", hired: 4 },
  { month: "Mar", hired: 3 },
  { month: "Apr", hired: 5 },
  { month: "May", hired: 7 },
  { month: "Jun", hired: 6 },
  { month: "Jul", hired: 8 },
  { month: "Aug", hired: 10 },
]

// Sample job postings data
const activeJobPostings = [
  {
    id: "job-001",
    title: "Web Development Apprentice",
    department: "IT Department",
    location: "Accra, Ghana",
    type: "Apprenticeship",
    applications: 24,
    deadline: "2024-06-30",
    status: "Active",
    postedDate: "2024-05-15",
  },
  {
    id: "job-002",
    title: "Digital Marketing Assistant",
    department: "Marketing",
    location: "Kumasi, Ghana",
    type: "Full-time",
    applications: 18,
    deadline: "2024-07-15",
    status: "Active",
    postedDate: "2024-05-20",
  },
  {
    id: "job-003",
    title: "Electrical Engineering Trainee",
    department: "Engineering",
    location: "Tema, Ghana",
    type: "Apprenticeship",
    applications: 31,
    deadline: "2024-06-25",
    status: "Active",
    postedDate: "2024-05-10",
  },
  {
    id: "job-004",
    title: "Customer Service Representative",
    department: "Customer Relations",
    location: "Takoradi, Ghana",
    type: "Part-time",
    applications: 15,
    deadline: "2024-07-01",
    status: "Draft",
    postedDate: "2024-05-25",
  },
]

// Sample applicant data
const recentApplicants = [
  {
    id: "app-001",
    name: "Kwame Mensah",
    position: "Web Development Apprentice",
    date: "2024-05-28",
    status: "New",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "KM",
    email: "kwame.mensah@email.com",
    phone: "+233 24 123 4567",
    experience: "2 years",
    education: "HND Computer Science",
  },
  {
    id: "app-002",
    name: "Abena Osei",
    position: "Electrical Engineering Trainee",
    date: "2024-05-27",
    status: "Reviewing",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "AO",
    email: "abena.osei@email.com",
    phone: "+233 20 987 6543",
    experience: "1 year",
    education: "BSc Electrical Engineering",
  },
  {
    id: "app-003",
    name: "Emmanuel Darko",
    position: "Digital Marketing Assistant",
    date: "2024-05-26",
    status: "Interview",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "ED",
    email: "emmanuel.darko@email.com",
    phone: "+233 26 555 7890",
    experience: "3 years",
    education: "Diploma in Marketing",
  },
  {
    id: "app-004",
    name: "Fatima Ibrahim",
    position: "Customer Service Representative",
    date: "2024-05-25",
    status: "Accepted",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "FI",
    email: "fatima.ibrahim@email.com",
    phone: "+233 23 444 5678",
    experience: "1.5 years",
    education: "BA Business Administration",
  },
]

// Sample current apprentices data
const currentApprentices = [
  {
    id: "apr-001",
    name: "John Agyekum",
    position: "Web Development Apprentice",
    startDate: "2024-01-15",
    progress: 65,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JA",
    supervisor: "Sarah Johnson",
    department: "IT Department",
    nextEvaluation: "2024-06-15",
  },
  {
    id: "apr-002",
    name: "Sarah Mensah",
    position: "Digital Marketing Assistant",
    startDate: "2024-02-10",
    progress: 45,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SM",
    supervisor: "Michael Brown",
    department: "Marketing",
    nextEvaluation: "2024-06-20",
  },
  {
    id: "apr-003",
    name: "David Owusu",
    position: "Electrical Engineering Trainee",
    startDate: "2024-03-05",
    progress: 30,
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "DO",
    supervisor: "Jennifer Wilson",
    department: "Engineering",
    nextEvaluation: "2024-06-25",
  },
]

export function EmployerDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Employer Dashboard</h1>
          <p className="text-muted-foreground">Manage your apprenticeship programs and job postings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/dashboard/employer/jobs">
              <Building2 className="mr-2 h-4 w-4" /> Browse Jobs
            </Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/post-opportunities">
              <Plus className="mr-2 h-4 w-4" /> Post Opportunity
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Job Postings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88</div>
            <p className="text-xs text-muted-foreground">+15 this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Current Apprentices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+3 this quarter</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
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
          <TabsTrigger value="job-postings">Job Postings</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="apprentices">Apprentices</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Application Trends</CardTitle>
                <CardDescription>Number of applications received over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    applications: {
                      label: "Applications",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={applicationData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="applications"
                        stroke="var(--color-applications)"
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
                <CardTitle>Recent Applicants</CardTitle>
                <CardDescription>Latest applications for your opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentApplicants.slice(0, 3).map((applicant) => (
                    <div
                      key={applicant.id}
                      className="flex items-center justify-between space-x-4 rounded-lg border p-3"
                    >
                      <div className="flex items-center space-x-3">
                        <Avatar>
                          <AvatarImage src={applicant.avatar || "/placeholder.svg"} alt={applicant.name} />
                          <AvatarFallback>{applicant.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium leading-none">{applicant.name}</p>
                          <p className="text-xs text-muted-foreground">{applicant.position}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={
                            applicant.status === "Accepted"
                              ? "default"
                              : applicant.status === "Interview"
                                ? "secondary"
                                : applicant.status === "New"
                                  ? "outline"
                                  : "outline"
                          }
                          className="text-xs"
                        >
                          {applicant.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 text-center">
                  <Button variant="outline" asChild>
                    <Link href="/dashboard/manage-applications">View All Applications</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Current Apprentices</CardTitle>
              <CardDescription>Apprentices currently working with your company</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentApprentices.map((apprentice) => (
                  <div
                    key={apprentice.id}
                    className="flex items-center justify-between space-x-4 rounded-lg border p-3"
                  >
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={apprentice.avatar || "/placeholder.svg"} alt={apprentice.name} />
                        <AvatarFallback>{apprentice.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{apprentice.name}</p>
                        <p className="text-xs text-muted-foreground">{apprentice.position}</p>
                        <p className="text-xs text-muted-foreground">
                          Started: {new Date(apprentice.startDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-right">
                        <div className="text-sm font-medium">{apprentice.progress}% Complete</div>
                        <div className="text-xs text-muted-foreground">
                          Next eval: {new Date(apprentice.nextEvaluation).toLocaleDateString()}
                        </div>
                      </div>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/apprentices/${apprentice.id}`}>View Profile</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" asChild>
                  <Link href="/dashboard/apprentices">View All Apprentices</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="job-postings" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Job Postings Management</CardTitle>
                <CardDescription>Manage your active and draft job postings</CardDescription>
              </div>
              <Button asChild>
                <Link href="/dashboard/post-opportunities">
                  <Plus className="mr-2 h-4 w-4" /> Post New Job
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activeJobPostings.map((job) => (
                  <div key={job.id} className="flex items-center justify-between space-x-4 rounded-lg border p-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-medium">{job.title}</h4>
                        <Badge variant={job.status === "Active" ? "default" : "outline"}>{job.status}</Badge>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Building2 className="h-3 w-3" />
                          {job.department}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users className="h-3 w-3" />
                          {job.applications} applications
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3" />
                          Deadline: {new Date(job.deadline).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="outline" size="sm">
                        Edit
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/job-postings/${job.id}`}>View Details</Link>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Application Management</CardTitle>
                <CardDescription>Review and process apprenticeship applications</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                <FileText className="h-4 w-4" /> Export Applications
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentApplicants.map((applicant) => (
                  <div key={applicant.id} className="flex items-center justify-between space-x-4 rounded-lg border p-4">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={applicant.avatar || "/placeholder.svg"} alt={applicant.name} />
                        <AvatarFallback>{applicant.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium leading-none">{applicant.name}</p>
                        <p className="text-xs text-muted-foreground">{applicant.position}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Mail className="h-3 w-3" />
                            {applicant.email}
                          </div>
                          <div className="flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {applicant.phone}
                          </div>
                        </div>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span>Experience: {applicant.experience}</span>
                          <span>Education: {applicant.education}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge
                        variant={
                          applicant.status === "Accepted"
                            ? "default"
                            : applicant.status === "Interview"
                              ? "secondary"
                              : applicant.status === "New"
                                ? "outline"
                                : "outline"
                        }
                        className="text-xs"
                      >
                        {applicant.status}
                      </Badge>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/applications/${applicant.id}`}>Review</Link>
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
                <CardTitle>Current Apprentices</CardTitle>
                <CardDescription>Manage your current apprentices and their progress</CardDescription>
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-1 bg-transparent">
                <Users className="h-4 w-4" /> Manage Teams
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentApprentices.map((apprentice) => (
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
                        <p className="text-xs text-muted-foreground">{apprentice.position}</p>
                        <div className="flex items-center gap-4 mt-1 text-xs text-muted-foreground">
                          <span>Supervisor: {apprentice.supervisor}</span>
                          <span>Department: {apprentice.department}</span>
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

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Application Trends</CardTitle>
                <CardDescription>Applications received over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    applications: {
                      label: "Applications",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={applicationData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Line
                        type="monotone"
                        dataKey="applications"
                        stroke="var(--color-applications)"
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
                <CardTitle>Hiring Metrics</CardTitle>
                <CardDescription>Apprentices hired over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    hired: {
                      label: "Hired",
                      color: "hsl(var(--chart-2))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={hiringData}>
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="hired" fill="var(--color-hired)" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Apprenticeship Performance</CardTitle>
              <CardDescription>Overall performance metrics for your apprenticeship program</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-4">
                <div className="space-y-2">
                  <div className="text-sm font-medium">Completion Rate</div>
                  <div className="text-3xl font-bold">85%</div>
                  <div className="text-xs text-muted-foreground">+5% from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Retention Rate</div>
                  <div className="text-3xl font-bold">72%</div>
                  <div className="text-xs text-muted-foreground">+3% from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Avg. Training Duration</div>
                  <div className="text-3xl font-bold">14 mo</div>
                  <div className="text-xs text-muted-foreground">-2 months from last year</div>
                </div>
                <div className="space-y-2">
                  <div className="text-sm font-medium">Job Placement Rate</div>
                  <div className="text-3xl font-bold">78%</div>
                  <div className="text-xs text-muted-foreground">+8% from last year</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
