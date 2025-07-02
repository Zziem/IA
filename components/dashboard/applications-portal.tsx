"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Building2,
  Calendar,
  Clock,
  Eye,
  FileText,
  MapPin,
  Search,
  CheckCircle,
  XCircle,
  AlertCircle,
  Download,
  MessageSquare,
} from "lucide-react"

// Sample applications data
const applications = [
  {
    id: "app-001",
    title: "Web Development Apprentice",
    company: "Ghana Tech Solutions",
    location: "Accra",
    appliedDate: "2024-04-15",
    status: "under_review",
    progress: 60,
    nextStep: "Technical Interview",
    stepDate: "2024-05-10",
    category: "Technology",
    type: "apprenticeship",
    duration: "12 months",
    stipend: "GHS 800/month",
    description: "Full-stack web development apprenticeship with modern technologies",
    requirements: ["Basic HTML/CSS", "JavaScript fundamentals", "Problem-solving skills"],
    applicationSteps: [
      { step: "Application Submitted", completed: true, date: "2024-04-15" },
      { step: "Initial Screening", completed: true, date: "2024-04-18" },
      { step: "Technical Interview", completed: false, date: "2024-05-10" },
      { step: "Final Interview", completed: false, date: null },
      { step: "Decision", completed: false, date: null },
    ],
  },
  {
    id: "app-002",
    title: "Digital Marketing Specialist",
    company: "Accra Digital Agency",
    location: "Accra",
    appliedDate: "2024-04-20",
    status: "accepted",
    progress: 100,
    nextStep: "Onboarding",
    stepDate: "2024-05-15",
    category: "Marketing",
    type: "job",
    salary: "GHS 2,800/month",
    description: "Create and implement digital marketing strategies for clients",
    requirements: ["Social Media Marketing", "SEO Knowledge", "Content Creation"],
    applicationSteps: [
      { step: "Application Submitted", completed: true, date: "2024-04-20" },
      { step: "Initial Screening", completed: true, date: "2024-04-22" },
      { step: "Portfolio Review", completed: true, date: "2024-04-25" },
      { step: "Final Interview", completed: true, date: "2024-05-02" },
      { step: "Decision", completed: true, date: "2024-05-05" },
    ],
  },
  {
    id: "app-003",
    title: "Electrical Engineering Apprentice",
    company: "Accra Electrical Services",
    location: "Accra",
    appliedDate: "2024-03-28",
    status: "rejected",
    progress: 40,
    nextStep: "Application Closed",
    stepDate: "2024-04-10",
    category: "Engineering",
    type: "apprenticeship",
    duration: "24 months",
    stipend: "GHS 700/month",
    description: "Learn electrical engineering principles through hands-on experience",
    requirements: ["Basic electrical knowledge", "Safety awareness", "Physical fitness"],
    applicationSteps: [
      { step: "Application Submitted", completed: true, date: "2024-03-28" },
      { step: "Initial Screening", completed: true, date: "2024-04-02" },
      { step: "Technical Assessment", completed: false, date: "2024-04-10" },
      { step: "Interview", completed: false, date: null },
      { step: "Decision", completed: false, date: null },
    ],
    rejectionReason: "Position filled by another candidate. We encourage you to apply for similar positions.",
  },
  {
    id: "app-004",
    title: "Software Development Intern",
    company: "Ghana Innovation Hub",
    location: "Accra",
    appliedDate: "2024-05-01",
    status: "pending",
    progress: 20,
    nextStep: "Application Review",
    stepDate: "2024-05-08",
    category: "Technology",
    type: "internship",
    duration: "6 months",
    stipend: "GHS 1,200/month",
    description: "Gain practical software development experience",
    requirements: ["Programming basics", "Problem-solving", "Team collaboration"],
    applicationSteps: [
      { step: "Application Submitted", completed: true, date: "2024-05-01" },
      { step: "Initial Screening", completed: false, date: null },
      { step: "Technical Test", completed: false, date: null },
      { step: "Interview", completed: false, date: null },
      { step: "Decision", completed: false, date: null },
    ],
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case "accepted":
      return "bg-green-100 text-green-800 border-green-200"
    case "rejected":
      return "bg-red-100 text-red-800 border-red-200"
    case "under_review":
      return "bg-blue-100 text-blue-800 border-blue-200"
    case "pending":
      return "bg-yellow-100 text-yellow-800 border-yellow-200"
    default:
      return "bg-gray-100 text-gray-800 border-gray-200"
  }
}

const getStatusIcon = (status: string) => {
  switch (status) {
    case "accepted":
      return <CheckCircle className="h-4 w-4" />
    case "rejected":
      return <XCircle className="h-4 w-4" />
    case "under_review":
      return <Clock className="h-4 w-4" />
    case "pending":
      return <AlertCircle className="h-4 w-4" />
    default:
      return <FileText className="h-4 w-4" />
  }
}

export function ApplicationsPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [typeFilter, setTypeFilter] = useState("all")

  // Filter applications
  const filteredApplications = applications.filter((app) => {
    const matchesSearch =
      app.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.company.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || app.status === statusFilter
    const matchesType = typeFilter === "all" || app.type === typeFilter

    return matchesSearch && matchesStatus && matchesType
  })

  // Group applications by status
  const pendingApps = filteredApplications.filter((app) => app.status === "pending")
  const underReviewApps = filteredApplications.filter((app) => app.status === "under_review")
  const acceptedApps = filteredApplications.filter((app) => app.status === "accepted")
  const rejectedApps = filteredApplications.filter((app) => app.status === "rejected")

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search applications..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="under_review">Under Review</SelectItem>
            <SelectItem value="accepted">Accepted</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="apprenticeship">Apprenticeships</SelectItem>
            <SelectItem value="job">Jobs</SelectItem>
            <SelectItem value="internship">Internships</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Applications Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Applications ({filteredApplications.length})</TabsTrigger>
          <TabsTrigger value="pending">Pending ({pendingApps.length})</TabsTrigger>
          <TabsTrigger value="under_review">Under Review ({underReviewApps.length})</TabsTrigger>
          <TabsTrigger value="accepted">Accepted ({acceptedApps.length})</TabsTrigger>
          <TabsTrigger value="rejected">Rejected ({rejectedApps.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <ApplicationsList applications={filteredApplications} />
        </TabsContent>

        <TabsContent value="pending" className="space-y-4">
          <ApplicationsList applications={pendingApps} />
        </TabsContent>

        <TabsContent value="under_review" className="space-y-4">
          <ApplicationsList applications={underReviewApps} />
        </TabsContent>

        <TabsContent value="accepted" className="space-y-4">
          <ApplicationsList applications={acceptedApps} />
        </TabsContent>

        <TabsContent value="rejected" className="space-y-4">
          <ApplicationsList applications={rejectedApps} />
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ApplicationsList({ applications }: { applications: typeof applications }) {
  if (applications.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
        <div className="flex flex-col items-center text-center">
          <FileText className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-lg font-medium">No applications found</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {applications.map((application) => (
        <Card key={application.id} className="flex flex-col">
          <CardHeader>
            <div className="flex items-start justify-between">
              <CardTitle className="line-clamp-2">{application.title}</CardTitle>
              <Badge className={`${getStatusColor(application.status)} flex items-center gap-1`}>
                {getStatusIcon(application.status)}
                {application.status.replace("_", " ").toUpperCase()}
              </Badge>
            </div>
            <div className="space-y-2">
              <div className="flex items-center text-sm text-muted-foreground">
                <Building2 className="mr-1 h-4 w-4" />
                {application.company}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="mr-1 h-4 w-4" />
                {application.location}
              </div>
              <div className="flex items-center text-sm text-muted-foreground">
                <Calendar className="mr-1 h-4 w-4" />
                Applied: {new Date(application.appliedDate).toLocaleDateString()}
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 space-y-4">
            <p className="text-sm text-muted-foreground line-clamp-2">{application.description}</p>

            {/* Application Progress */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Progress</span>
                <span className="text-sm text-muted-foreground">{application.progress}%</span>
              </div>
              <Progress value={application.progress} className="h-2" />
            </div>

            {/* Next Step */}
            <div className="space-y-1">
              <p className="text-sm font-medium">Next Step:</p>
              <p className="text-sm text-muted-foreground">{application.nextStep}</p>
              {application.stepDate && (
                <p className="text-xs text-muted-foreground">
                  Scheduled: {new Date(application.stepDate).toLocaleDateString()}
                </p>
              )}
            </div>

            {/* Compensation */}
            <div className="text-sm">
              <span className="font-medium">{application.type === "job" ? "Salary:" : "Stipend:"}</span>
              <span className="text-muted-foreground ml-1">
                {application.type === "job" ? application.salary : application.stipend}
              </span>
            </div>

            {/* Rejection Reason */}
            {application.status === "rejected" && application.rejectionReason && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-md">
                <p className="text-sm text-red-800">{application.rejectionReason}</p>
              </div>
            )}
          </CardContent>

          <CardFooter className="border-t pt-4">
            <div className="flex w-full gap-2">
              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                <Eye className="mr-2 h-4 w-4" />
                View Details
              </Button>
              {application.status === "accepted" && (
                <Button size="sm" className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Download Offer
                </Button>
              )}
              {application.status === "under_review" && (
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <MessageSquare className="mr-2 h-4 w-4" />
                  Contact HR
                </Button>
              )}
            </div>
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
