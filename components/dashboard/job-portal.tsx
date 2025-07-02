"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Briefcase, Building2, Calendar, MapPin, Search } from "lucide-react"

// Sample job data from Youth Employment Agency
const jobs = [
  {
    id: "job-001",
    title: "Junior Web Developer",
    company: "Ghana Tech Solutions",
    location: "Accra",
    type: "Full-time",
    salary: "GHS 2,500 - 3,500/month",
    category: "Technology",
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description:
      "We are looking for a Junior Web Developer to join our team. This position is ideal for recent graduates of our apprenticeship program.",
    postedDate: "2024-05-01",
    source: "YEA",
  },
  {
    id: "job-002",
    title: "Electrical Technician",
    company: "Accra Power Distribution",
    location: "Accra",
    type: "Full-time",
    salary: "GHS 2,200 - 3,000/month",
    category: "Engineering",
    skills: ["Electrical Systems", "Circuit Repair", "Safety Protocols"],
    description:
      "Join our team as an Electrical Technician to help maintain and repair electrical systems across the city.",
    postedDate: "2024-04-28",
    source: "YEA",
  },
  {
    id: "job-003",
    title: "Furniture Craftsman",
    company: "Kumasi Furniture Exports",
    location: "Kumasi",
    type: "Full-time",
    salary: "GHS 2,000 - 2,800/month",
    category: "Crafts",
    skills: ["Woodworking", "Furniture Design", "Finishing"],
    description:
      "We're seeking skilled furniture craftsmen to create high-quality furniture for both local and export markets.",
    postedDate: "2024-04-25",
    source: "Direct",
  },
  {
    id: "job-004",
    title: "Automotive Service Technician",
    company: "Takoradi Motors",
    location: "Takoradi",
    type: "Full-time",
    salary: "GHS 2,100 - 3,200/month",
    category: "Automotive",
    skills: ["Engine Diagnostics", "Vehicle Maintenance", "Customer Service"],
    description: "Looking for certified automotive technicians to join our growing service department.",
    postedDate: "2024-04-22",
    source: "YEA",
  },
  {
    id: "job-005",
    title: "Digital Marketing Specialist",
    company: "Accra Digital Agency",
    location: "Accra",
    type: "Full-time",
    salary: "GHS 2,800 - 3,800/month",
    category: "Marketing",
    skills: ["Social Media Marketing", "SEO", "Content Creation", "Analytics"],
    description: "Join our digital marketing team to create and implement marketing strategies for our clients.",
    postedDate: "2024-04-20",
    source: "YEA",
  },
  {
    id: "job-006",
    title: "Mobile App Developer",
    company: "FinTech Ghana",
    location: "Accra",
    type: "Full-time",
    salary: "GHS 3,000 - 4,500/month",
    category: "Technology",
    skills: ["React Native", "JavaScript", "API Integration", "UI/UX"],
    description: "We're looking for a mobile app developer to help build our next-generation financial services app.",
    postedDate: "2024-04-18",
    source: "Direct",
  },
]

// Sample internship data
const internships = [
  {
    id: "int-001",
    title: "Software Development Intern",
    company: "Ghana Innovation Hub",
    location: "Accra",
    duration: "6 months",
    stipend: "GHS 1,200/month",
    category: "Technology",
    skills: ["Programming Basics", "Web Development", "Problem Solving"],
    description: "Gain practical experience in software development while working on real projects with our team.",
    postedDate: "2024-04-30",
    source: "YEA",
  },
  {
    id: "int-002",
    title: "Marketing Intern",
    company: "Tema Consumer Goods",
    location: "Tema",
    duration: "3 months",
    stipend: "GHS 1,000/month",
    category: "Marketing",
    skills: ["Social Media", "Content Creation", "Market Research"],
    description:
      "Join our marketing team to learn about brand management and marketing strategies in the consumer goods industry.",
    postedDate: "2024-04-27",
    source: "YEA",
  },
  {
    id: "int-003",
    title: "Hospitality Management Intern",
    company: "Accra Grand Hotel",
    location: "Accra",
    duration: "6 months",
    stipend: "GHS 1,100/month",
    category: "Hospitality",
    skills: ["Customer Service", "Operations", "Event Management"],
    description: "Learn about hotel operations and hospitality management in a luxury hotel environment.",
    postedDate: "2024-04-22",
    source: "Direct",
  },
]

export function JobPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [sourceFilter, setSourceFilter] = useState("all")

  // Filter jobs based on search term and filters
  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = categoryFilter === "all" || job.category.toLowerCase() === categoryFilter.toLowerCase()

    const matchesLocation = locationFilter === "all" || job.location.toLowerCase() === locationFilter.toLowerCase()

    const matchesSource = sourceFilter === "all" || job.source === sourceFilter

    return matchesSearch && matchesCategory && matchesLocation && matchesSource
  })

  // Filter internships based on search term and filters
  const filteredInternships = internships.filter((internship) => {
    const matchesSearch =
      internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      internship.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      categoryFilter === "all" || internship.category.toLowerCase() === categoryFilter.toLowerCase()

    const matchesLocation =
      locationFilter === "all" || internship.location.toLowerCase() === locationFilter.toLowerCase()

    const matchesSource = sourceFilter === "all" || internship.source === sourceFilter

    return matchesSearch && matchesCategory && matchesLocation && matchesSource
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search jobs..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Technology">Technology</SelectItem>
            <SelectItem value="Engineering">Engineering</SelectItem>
            <SelectItem value="Crafts">Crafts</SelectItem>
            <SelectItem value="Automotive">Automotive</SelectItem>
            <SelectItem value="Marketing">Marketing</SelectItem>
            <SelectItem value="Hospitality">Hospitality</SelectItem>
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="Accra">Accra</SelectItem>
            <SelectItem value="Kumasi">Kumasi</SelectItem>
            <SelectItem value="Takoradi">Takoradi</SelectItem>
            <SelectItem value="Tema">Tema</SelectItem>
          </SelectContent>
        </Select>
        <Select value={sourceFilter} onValueChange={setSourceFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            <SelectItem value="YEA">Youth Employment Agency</SelectItem>
            <SelectItem value="Direct">Direct Employers</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Tabs defaultValue="jobs" className="space-y-4">
        <TabsList>
          <TabsTrigger value="jobs">Full-time Jobs</TabsTrigger>
          <TabsTrigger value="internships">Internships</TabsTrigger>
          <TabsTrigger value="saved">Saved Jobs</TabsTrigger>
          <TabsTrigger value="applied">Applied Jobs</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <Card key={job.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="line-clamp-2">{job.title}</CardTitle>
                      <Badge>{job.category}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Building2 className="mr-1 h-4 w-4" />
                      {job.company}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="mr-1 h-4 w-4" />
                      {job.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="mr-1 h-4 w-4" />
                      Posted: {new Date(job.postedDate).toLocaleDateString()}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="font-medium">Type:</span>
                        <p className="text-muted-foreground">{job.type}</p>
                      </div>
                      <div>
                        <span className="font-medium">Salary:</span>
                        <p className="text-muted-foreground">{job.salary}</p>
                      </div>
                    </div>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{job.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {job.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="font-normal">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    {job.source === "YEA" && (
                      <div className="mt-4 flex items-center gap-2 rounded-md bg-primary/10 p-2 text-xs">
                        <Briefcase className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">Youth Employment Agency</span>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="border-t pt-4">
                    <div className="flex w-full gap-2">
                      <Button variant="outline" className="flex-1">
                        Save
                      </Button>
                      <Button asChild className="flex-1">
                        <Link href={`/dashboard/jobs/${job.id}`}>Apply</Link>
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed">
                <div className="flex flex-col items-center text-center">
                  <p className="text-lg font-medium">No jobs found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="internships" className="space-y-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredInternships.length > 0 ? (
              filteredInternships.map((internship) => (
                <Card key={internship.id} className="flex flex-col">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="line-clamp-2">{internship.title}</CardTitle>
                      <Badge>{internship.category}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Building2 className="mr-1 h-4 w-4" />
                      {internship.company}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="mr-1 h-4 w-4" />
                      {internship.location}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="mr-1 h-4 w-4" />
                      Posted: {new Date(internship.postedDate).toLocaleDateString()}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="font-medium">Duration:</span>
                        <p className="text-muted-foreground">{internship.duration}</p>
                      </div>
                      <div>
                        <span className="font-medium">Stipend:</span>
                        <p className="text-muted-foreground">{internship.stipend}</p>
                      </div>
                    </div>
                    <p className="line-clamp-3 text-sm text-muted-foreground">{internship.description}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {internship.skills.map((skill) => (
                        <Badge key={skill} variant="secondary" className="font-normal">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                    {internship.source === "YEA" && (
                      <div className="mt-4 flex items-center gap-2 rounded-md bg-primary/10 p-2 text-xs">
                        <Briefcase className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">Youth Employment Agency</span>
                      </div>
                    )}
                  </CardContent>
                  <CardFooter className="border-t pt-4">
                    <div className="flex w-full gap-2">
                      <Button variant="outline" className="flex-1">
                        Save
                      </Button>
                      <Button asChild className="flex-1">
                        <Link href={`/dashboard/jobs/internships/${internship.id}`}>Apply</Link>
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              ))
            ) : (
              <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed">
                <div className="flex flex-col items-center text-center">
                  <p className="text-lg font-medium">No internships found</p>
                  <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                </div>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="saved" className="space-y-4">
          <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center text-center">
              <p className="text-lg font-medium">No saved jobs yet</p>
              <p className="text-sm text-muted-foreground">Jobs you save will appear here</p>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="applied" className="space-y-4">
          <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center text-center">
              <p className="text-lg font-medium">No job applications yet</p>
              <p className="text-sm text-muted-foreground">Jobs you apply for will appear here</p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
