"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BrowseJobListings } from "@/components/dashboard/browse-job-listings"
import {
  Plus,
  Search,
  Filter,
  Eye,
  Edit,
  Trash2,
  Users,
  Calendar,
  MapPin,
  DollarSign,
  Building2,
  Briefcase,
  CheckCircle,
} from "lucide-react"

// Mock data for employer's posted jobs
const employerJobs = [
  {
    id: "emp-job-001",
    title: "Junior Software Developer",
    company: "TechGhana Solutions",
    location: "Accra, Greater Accra",
    type: "apprenticeship",
    status: "active",
    applicants: 23,
    postedDate: "2024-01-15",
    deadline: "2024-02-15",
    salary: { min: 1500, max: 2500 },
    description: "Learn software development through hands-on projects and mentorship.",
  },
  {
    id: "emp-job-002",
    title: "Digital Marketing Apprentice",
    company: "TechGhana Solutions",
    location: "Kumasi, Ashanti Region",
    type: "apprenticeship",
    status: "draft",
    applicants: 0,
    postedDate: "2024-01-20",
    deadline: "2024-03-01",
    salary: { min: 1200, max: 2000 },
    description: "Develop digital marketing skills across various online platforms.",
  },
  {
    id: "emp-job-003",
    title: "Data Entry Specialist",
    company: "TechGhana Solutions",
    location: "Tamale, Northern Region",
    type: "full-time",
    status: "active",
    applicants: 15,
    postedDate: "2024-01-25",
    deadline: "2024-02-25",
    salary: { min: 1800, max: 2200 },
    description: "Handle data entry and management tasks with attention to detail.",
  },
]

export default function EmployerJobsPage() {
  const [activeTab, setActiveTab] = useState("browse")
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Job Management Portal</h1>
        <p className="text-muted-foreground">Browse institutional opportunities and manage your job postings</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="browse" className="flex items-center gap-2">
            <Search className="h-4 w-4" />
            Browse Job Listings
          </TabsTrigger>
          <TabsTrigger value="my-jobs" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            My Job Postings
          </TabsTrigger>
          <TabsTrigger value="post-job" className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Post New Job
          </TabsTrigger>
        </TabsList>

        {/* Browse Job Listings Tab */}
        <TabsContent value="browse">
          <BrowseJobListings />
        </TabsContent>

        {/* My Job Postings Tab */}
        <TabsContent value="my-jobs" className="space-y-6">
          <div className="flex justify-between items-center">
            <div className="flex gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search your jobs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-[300px]"
                />
              </div>
              <Select defaultValue="all">
                <SelectTrigger className="w-[150px]">
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setActiveTab("post-job")}>
              <Plus className="h-4 w-4 mr-2" />
              Post New Job
            </Button>
          </div>

          <div className="grid gap-6">
            {employerJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Badge
                        variant={job.status === "active" ? "default" : job.status === "draft" ? "secondary" : "outline"}
                      >
                        {job.status.toUpperCase()}
                      </Badge>
                      <Badge variant="outline">{job.type.replace("-", " ").toUpperCase()}</Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{job.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>
                        GHS {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{job.applicants} Applicants</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Deadline: {new Date(job.deadline).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-4">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit Job
                    </Button>
                    <Button variant="outline" size="sm">
                      <Users className="h-4 w-4 mr-2" />
                      View Applications ({job.applicants})
                    </Button>
                    <Button variant="destructive" size="sm">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Post New Job Tab */}
        <TabsContent value="post-job" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Create New Job Posting</CardTitle>
              <CardDescription>
                Post a new apprenticeship opportunity or employment position for your organization
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Job Title *</label>
                  <Input placeholder="e.g. Software Development Apprentice" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Job Type *</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select job type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="apprenticeship">Apprenticeship</SelectItem>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="contract">Contract</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Location *</label>
                  <Input placeholder="e.g. Accra, Greater Accra" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Category *</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Information Technology">Information Technology</SelectItem>
                      <SelectItem value="Marketing & Communications">Marketing & Communications</SelectItem>
                      <SelectItem value="Agriculture & Environment">Agriculture & Environment</SelectItem>
                      <SelectItem value="Finance & Banking">Finance & Banking</SelectItem>
                      <SelectItem value="Healthcare">Healthcare</SelectItem>
                      <SelectItem value="Education & Training">Education & Training</SelectItem>
                      <SelectItem value="Arts & Crafts">Arts & Crafts</SelectItem>
                      <SelectItem value="Automotive & Engineering">Automotive & Engineering</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Minimum Salary (GHS) *</label>
                  <Input type="number" placeholder="1500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Maximum Salary (GHS) *</label>
                  <Input type="number" placeholder="2500" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Application Deadline *</label>
                  <Input type="date" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date *</label>
                  <Input type="date" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Job Description *</label>
                <textarea
                  className="w-full min-h-[120px] p-3 border border-input rounded-md resize-none"
                  placeholder="Describe the role, responsibilities, and what the apprentice will learn..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Requirements *</label>
                <textarea
                  className="w-full min-h-[100px] p-3 border border-input rounded-md resize-none"
                  placeholder="List the qualifications, skills, and experience required (one per line)..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Benefits & Opportunities</label>
                <textarea
                  className="w-full min-h-[100px] p-3 border border-input rounded-md resize-none"
                  placeholder="Describe the benefits, learning opportunities, and career prospects..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Email *</label>
                  <Input type="email" placeholder="hr@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Contact Phone</label>
                  <Input placeholder="+233-XXX-XXXXXX" />
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <Button className="flex-1">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Publish Job
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  Save as Draft
                </Button>
                <Button variant="ghost" className="flex-1">
                  Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
