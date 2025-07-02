"use client"

import { useState } from "react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Clock,
  Moon,
  Sun,
  Calendar,
  MapPin,
  Building2,
  Search,
  Shield,
  Truck,
  Heart,
  Headphones,
  Zap,
  Coffee,
} from "lucide-react"
import Link from "next/link"

// 24-Hour Economy Job Data
const twentyFourHourJobs = [
  {
    id: "24h-001",
    title: "BPO Customer Service Representative",
    company: "Ghana Call Center Solutions",
    location: "Accra",
    shift: "night",
    shiftTime: "10:00 PM - 6:00 AM",
    category: "BPO & Customer Service",
    salary: "GHS 1,800 - 2,500/month",
    nightAllowance: "GHS 300/month",
    description: "Handle international customer inquiries for US and UK clients during Ghana's night hours.",
    requirements: ["Excellent English communication", "Computer literacy", "Night shift availability"],
    benefits: ["Night shift allowance", "Transportation provided", "Meal allowances", "Health insurance"],
    icon: Headphones,
    urgency: "high",
    apprenticeshipDuration: "6 months",
  },
  {
    id: "24h-002",
    title: "Security Operations Apprentice",
    company: "SecureGuard Ghana",
    location: "Tema",
    shift: "rotating",
    shiftTime: "Rotating 8-hour shifts",
    category: "Security & Safety",
    salary: "GHS 1,200 - 1,800/month",
    nightAllowance: "GHS 200/month",
    description:
      "Learn comprehensive security operations including surveillance, access control, and emergency response.",
    requirements: ["Physical fitness", "Clean background check", "Willingness to work nights"],
    benefits: ["Security certification", "Uniform provided", "Career advancement", "Insurance coverage"],
    icon: Shield,
    urgency: "medium",
    apprenticeshipDuration: "12 months",
  },
  {
    id: "24h-003",
    title: "Healthcare Night Shift Assistant",
    company: "37 Military Hospital",
    location: "Accra",
    shift: "night",
    shiftTime: "8:00 PM - 8:00 AM",
    category: "Healthcare",
    salary: "GHS 1,500 - 2,200/month",
    nightAllowance: "GHS 400/month",
    description: "Support healthcare delivery during night hours, assist nurses and doctors with patient care.",
    requirements: ["Healthcare interest", "Compassionate nature", "Night shift commitment"],
    benefits: ["Healthcare training", "Professional development", "Meal provided", "Transport allowance"],
    icon: Heart,
    urgency: "high",
    apprenticeshipDuration: "18 months",
  },
  {
    id: "24h-004",
    title: "Logistics Coordinator - Night Operations",
    company: "DHL Ghana",
    location: "Kotoka Airport",
    shift: "night",
    shiftTime: "11:00 PM - 7:00 AM",
    category: "Logistics & Supply Chain",
    salary: "GHS 2,000 - 2,800/month",
    nightAllowance: "GHS 350/month",
    description: "Coordinate international shipments and cargo operations during peak night hours.",
    requirements: ["Logistics interest", "Attention to detail", "Airport security clearance"],
    benefits: ["International exposure", "Career growth", "Night allowance", "Training programs"],
    icon: Truck,
    urgency: "medium",
    apprenticeshipDuration: "9 months",
  },
  {
    id: "24h-005",
    title: "Data Center Technician",
    company: "Ghana Data Center",
    location: "East Legon",
    shift: "flexible",
    shiftTime: "Flexible 24/7 coverage",
    category: "Technology",
    salary: "GHS 2,500 - 3,500/month",
    nightAllowance: "GHS 500/month",
    description: "Maintain and monitor critical IT infrastructure ensuring 24/7 uptime for businesses.",
    requirements: ["Technical aptitude", "Problem-solving skills", "Shift flexibility"],
    benefits: ["Technical certification", "Modern facilities", "Career advancement", "Competitive pay"],
    icon: Zap,
    urgency: "high",
    apprenticeshipDuration: "15 months",
  },
  {
    id: "24h-006",
    title: "Hotel Night Manager Trainee",
    company: "Movenpick Ambassador Hotel",
    location: "Accra",
    shift: "night",
    shiftTime: "11:00 PM - 7:00 AM",
    category: "Hospitality",
    salary: "GHS 1,600 - 2,400/month",
    nightAllowance: "GHS 300/month",
    description: "Learn hotel operations management during night hours, handle guest services and facility management.",
    requirements: ["Customer service skills", "Professional appearance", "Night availability"],
    benefits: ["Hospitality certification", "International standards training", "Career progression", "Staff meals"],
    icon: Coffee,
    urgency: "medium",
    apprenticeshipDuration: "12 months",
  },
]

export function TwentyFourHourJobPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [shiftFilter, setShiftFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [urgencyFilter, setUrgencyFilter] = useState("all")

  const filteredJobs = twentyFourHourJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesShift = shiftFilter === "all" || job.shift === shiftFilter
    const matchesCategory = categoryFilter === "all" || job.category === categoryFilter
    const matchesUrgency = urgencyFilter === "all" || job.urgency === urgencyFilter

    return matchesSearch && matchesShift && matchesCategory && matchesUrgency
  })

  const getShiftBadgeColor = (shift: string) => {
    switch (shift) {
      case "night":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
      case "day":
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300"
      case "rotating":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300"
      case "flexible":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  const getUrgencyBadgeColor = (urgency: string) => {
    switch (urgency) {
      case "high":
        return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300"
      case "medium":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300"
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300"
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300"
    }
  }

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search 24-hour jobs..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={shiftFilter} onValueChange={setShiftFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Shift Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Shifts</SelectItem>
            <SelectItem value="night">Night Shift</SelectItem>
            <SelectItem value="day">Day Shift</SelectItem>
            <SelectItem value="rotating">Rotating</SelectItem>
            <SelectItem value="flexible">Flexible</SelectItem>
          </SelectContent>
        </Select>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="BPO & Customer Service">BPO & Customer Service</SelectItem>
            <SelectItem value="Security & Safety">Security & Safety</SelectItem>
            <SelectItem value="Healthcare">Healthcare</SelectItem>
            <SelectItem value="Logistics & Supply Chain">Logistics</SelectItem>
            <SelectItem value="Technology">Technology</SelectItem>
            <SelectItem value="Hospitality">Hospitality</SelectItem>
          </SelectContent>
        </Select>
        <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Urgency" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Urgency</SelectItem>
            <SelectItem value="high">High Priority</SelectItem>
            <SelectItem value="medium">Medium Priority</SelectItem>
            <SelectItem value="low">Low Priority</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Job Listings */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredJobs.map((job) => {
          const IconComponent = job.icon
          return (
            <Card key={job.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <IconComponent className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="line-clamp-2 text-base">{job.title}</CardTitle>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Building2 className="mr-1 h-3 w-3" />
                        {job.company}
                      </div>
                    </div>
                  </div>
                  <Badge className={getUrgencyBadgeColor(job.urgency)}>{job.urgency}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="mr-1 h-3 w-3" />
                    {job.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="mr-1 h-3 w-3" />
                    {job.shiftTime}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className={getShiftBadgeColor(job.shift)}>
                    {job.shift === "night" && <Moon className="mr-1 h-3 w-3" />}
                    {job.shift === "day" && <Sun className="mr-1 h-3 w-3" />}
                    {job.shift === "rotating" && <Calendar className="mr-1 h-3 w-3" />}
                    {job.shift === "flexible" && <Clock className="mr-1 h-3 w-3" />}
                    {job.shift} shift
                  </Badge>
                  <Badge variant="outline">{job.category}</Badge>
                </div>
              </CardHeader>

              <CardContent className="flex-1">
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium">Base Salary:</span>
                      <p className="text-muted-foreground">{job.salary}</p>
                    </div>
                    <div>
                      <span className="font-medium">Night Allowance:</span>
                      <p className="text-muted-foreground text-green-600 font-medium">{job.nightAllowance}</p>
                    </div>
                  </div>

                  <div>
                    <span className="font-medium text-sm">Duration:</span>
                    <p className="text-sm text-muted-foreground">{job.apprenticeshipDuration}</p>
                  </div>

                  <p className="line-clamp-3 text-sm text-muted-foreground">{job.description}</p>

                  <div className="space-y-2">
                    <div>
                      <span className="font-medium text-sm">Key Requirements:</span>
                      <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                        {job.requirements.slice(0, 2).map((req, index) => (
                          <li key={index} className="flex items-center">
                            <div className="w-1 h-1 bg-muted-foreground rounded-full mr-2" />
                            {req}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <span className="font-medium text-sm">Benefits:</span>
                      <ul className="text-xs text-muted-foreground mt-1 space-y-1">
                        {job.benefits.slice(0, 2).map((benefit, index) => (
                          <li key={index} className="flex items-center">
                            <div className="w-1 h-1 bg-green-500 rounded-full mr-2" />
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="border-t pt-4">
                <div className="flex w-full gap-2">
                  <Button variant="outline" className="flex-1 bg-transparent">
                    Save Job
                  </Button>
                  <Button asChild className="flex-1">
                    <Link href={`/dashboard/jobs/24hour/${job.id}`}>Apply Now</Link>
                  </Button>
                </div>
              </CardFooter>
            </Card>
          )
        })}
      </div>

      {filteredJobs.length === 0 && (
        <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed">
          <div className="flex flex-col items-center text-center">
            <Clock className="h-12 w-12 text-muted-foreground mb-4" />
            <p className="text-lg font-medium">No 24-hour jobs found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        </div>
      )}
    </div>
  )
}
