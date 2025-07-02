"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, MapPin, DollarSign, Users, TrendingUp, Search, Filter } from "lucide-react"
import { useState } from "react"

const jobCategories = [
  {
    name: "BPO & Customer Service",
    count: 892,
    growth: "+15%",
    avgSalary: "GHS 2,800-4,200",
    nightAllowance: "GHS 350",
    description: "Call centers, chat support, virtual assistance",
    urgency: "High",
  },
  {
    name: "Security & Safety",
    count: 634,
    growth: "+8%",
    avgSalary: "GHS 2,200-3,500",
    nightAllowance: "GHS 400",
    description: "Security guards, surveillance, emergency response",
    urgency: "Critical",
  },
  {
    name: "Healthcare",
    count: 445,
    growth: "+12%",
    avgSalary: "GHS 3,500-6,000",
    nightAllowance: "GHS 500",
    description: "Nursing, medical assistants, emergency care",
    urgency: "High",
  },
  {
    name: "Logistics & Supply Chain",
    count: 387,
    growth: "+20%",
    avgSalary: "GHS 2,500-4,000",
    nightAllowance: "GHS 300",
    description: "Warehouse operations, delivery, inventory",
    urgency: "Medium",
  },
  {
    name: "Technology",
    count: 298,
    growth: "+25%",
    avgSalary: "GHS 4,000-8,000",
    nightAllowance: "GHS 450",
    description: "IT support, system monitoring, development",
    urgency: "High",
  },
  {
    name: "Hospitality",
    count: 191,
    growth: "+10%",
    avgSalary: "GHS 2,000-3,200",
    nightAllowance: "GHS 250",
    description: "Hotels, restaurants, entertainment venues",
    urgency: "Medium",
  },
]

const featuredJobs = [
  {
    title: "Night Shift Customer Service Representative",
    company: "Ghana Telecom Solutions",
    location: "Accra",
    salary: "GHS 3,200/month",
    nightAllowance: "GHS 350/month",
    shift: "10 PM - 6 AM",
    type: "Full-time",
    urgency: "Urgent",
    posted: "2 hours ago",
  },
  {
    title: "Security Supervisor - Night Operations",
    company: "SecureGuard Ghana",
    location: "Kumasi",
    salary: "GHS 3,800/month",
    nightAllowance: "GHS 400/month",
    shift: "8 PM - 8 AM",
    type: "Full-time",
    urgency: "Critical",
    posted: "4 hours ago",
  },
  {
    title: "Night Shift Nurse",
    company: "Ridge Hospital",
    location: "Accra",
    salary: "GHS 5,500/month",
    nightAllowance: "GHS 500/month",
    shift: "7 PM - 7 AM",
    type: "Full-time",
    urgency: "Urgent",
    posted: "1 hour ago",
  },
  {
    title: "Warehouse Operations Coordinator",
    company: "Ghana Logistics Hub",
    location: "Tema",
    salary: "GHS 3,600/month",
    nightAllowance: "GHS 300/month",
    shift: "11 PM - 7 AM",
    type: "Full-time",
    urgency: "High",
    posted: "6 hours ago",
  },
]

export default function TwentyFourHourEconomyPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedShift, setSelectedShift] = useState("all")

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "destructive"
      case "Urgent":
      case "High":
        return "default"
      default:
        return "secondary"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">24-Hour Economy Jobs</h1>
          <p className="text-muted-foreground">Discover night shift opportunities that power Ghana's 24-hour economy</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <TrendingUp className="h-3 w-3 mr-1" />
            +23.5% Growth This Month
          </Badge>
        </div>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Search className="h-5 w-5" />
            Find Your Perfect Night Shift
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex-1">
              <Input
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {jobCategories.map((category) => (
                  <SelectItem key={category.name} value={category.name.toLowerCase()}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={selectedShift} onValueChange={setSelectedShift}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Shift Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Shifts</SelectItem>
                <SelectItem value="night">Night Shift</SelectItem>
                <SelectItem value="rotating">Rotating Shift</SelectItem>
                <SelectItem value="flexible">Flexible Hours</SelectItem>
              </SelectContent>
            </Select>
            <Button className="w-full md:w-auto">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Job Categories */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Job Categories</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {jobCategories.map((category) => (
            <Card key={category.name} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{category.name}</CardTitle>
                  <Badge variant={getUrgencyColor(category.urgency)}>{category.urgency}</Badge>
                </div>
                <CardDescription>{category.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {category.count} jobs
                  </span>
                  <span className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="h-4 w-4" />
                    {category.growth}
                  </span>
                </div>
                <div className="space-y-1 text-sm">
                  <div className="flex items-center justify-between">
                    <span>Base Salary:</span>
                    <span className="font-medium">{category.avgSalary}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Night Allowance:</span>
                    <span className="font-medium text-blue-600">{category.nightAllowance}</span>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline">
                  Browse Jobs
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Featured Jobs */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Featured Night Shift Jobs</h2>
        <div className="space-y-4">
          {featuredJobs.map((job, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-semibold">{job.title}</h3>
                      <Badge variant={getUrgencyColor(job.urgency)}>{job.urgency}</Badge>
                    </div>
                    <p className="text-muted-foreground">{job.company}</p>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {job.shift}
                      </span>
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {job.salary}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Night Allowance: {job.nightAllowance}
                      </Badge>
                      <Badge variant="outline">{job.type}</Badge>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2 md:items-end">
                    <Button>Apply Now</Button>
                    <span className="text-xs text-muted-foreground">Posted {job.posted}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>24-Hour Economy Impact</CardTitle>
          <CardDescription>Real-time statistics showing the growth of Ghana's night economy</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">2,847</div>
              <div className="text-sm text-muted-foreground">Active Night Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">23.5%</div>
              <div className="text-sm text-muted-foreground">Monthly Growth</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">GHS 350</div>
              <div className="text-sm text-muted-foreground">Avg Night Allowance</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">89.2%</div>
              <div className="text-sm text-muted-foreground">Job Match Success</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
