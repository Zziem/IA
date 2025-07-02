"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Bar,
  Line,
  Tooltip,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { Star, Users, MessageSquare, Award, Search, Download, Eye } from "lucide-react"
import Link from "next/link"

// Sample evaluation data
const instructorEvaluations = [
  {
    id: "inst-001",
    name: "Dr. Kwame Asante",
    specialization: "Web Development",
    program: "Web Development Fundamentals",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "KA",
    overallRating: 4.6,
    totalEvaluations: 45,
    recommendationRate: 89,
    lastEvaluated: "2024-01-15",
    criteriaRatings: {
      knowledge: 4.8,
      communication: 4.5,
      engagement: 4.4,
      support: 4.7,
      feedback: 4.3,
      organization: 4.6,
      practical: 4.5,
      professionalism: 4.9,
    },
    strengths: ["Clear explanations", "Patient with students", "Knowledgeable about subject"],
    improvements: ["More practical examples", "Better time management"],
    trend: "up",
  },
  {
    id: "inst-002",
    name: "Eng. Sarah Osei",
    specialization: "Electrical Engineering",
    program: "Electrical Engineering Basics",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "SO",
    overallRating: 4.8,
    totalEvaluations: 32,
    recommendationRate: 94,
    lastEvaluated: "2024-01-12",
    criteriaRatings: {
      knowledge: 4.9,
      communication: 4.7,
      engagement: 4.6,
      support: 4.8,
      feedback: 4.7,
      organization: 4.9,
      practical: 4.8,
      professionalism: 4.9,
    },
    strengths: ["Excellent technical knowledge", "Well organized", "Provides helpful feedback"],
    improvements: ["More interactive sessions"],
    trend: "up",
  },
  {
    id: "inst-003",
    name: "Master John Boateng",
    specialization: "Carpentry",
    program: "Carpentry and Woodworking",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "JB",
    overallRating: 4.3,
    totalEvaluations: 28,
    recommendationRate: 82,
    lastEvaluated: "2024-01-10",
    criteriaRatings: {
      knowledge: 4.7,
      communication: 4.0,
      engagement: 4.2,
      support: 4.4,
      feedback: 4.1,
      organization: 4.0,
      practical: 4.8,
      professionalism: 4.5,
    },
    strengths: ["Excellent practical skills", "Patient teacher", "Good demonstrations"],
    improvements: ["Better communication", "More course materials"],
    trend: "stable",
  },
  {
    id: "inst-004",
    name: "Ms. Akosua Mensah",
    specialization: "Digital Marketing",
    program: "Digital Marketing Essentials",
    avatar: "/placeholder.svg?height=40&width=40",
    initials: "AM",
    overallRating: 4.7,
    totalEvaluations: 38,
    recommendationRate: 92,
    lastEvaluated: "2024-01-14",
    criteriaRatings: {
      knowledge: 4.6,
      communication: 4.8,
      engagement: 4.9,
      support: 4.5,
      feedback: 4.6,
      organization: 4.7,
      practical: 4.6,
      professionalism: 4.8,
    },
    strengths: ["Engaging teaching style", "Clear communication", "Up-to-date knowledge"],
    improvements: ["More individual attention"],
    trend: "up",
  },
]

// Sample evaluation trends data
const evaluationTrends = [
  { month: "Aug", avgRating: 4.2 },
  { month: "Sep", avgRating: 4.3 },
  { month: "Oct", avgRating: 4.4 },
  { month: "Nov", avgRating: 4.5 },
  { month: "Dec", avgRating: 4.6 },
  { month: "Jan", avgRating: 4.6 },
]

// Sample criteria performance data
const criteriaPerformance = [
  { criteria: "Knowledge", rating: 4.7 },
  { criteria: "Communication", rating: 4.5 },
  { criteria: "Engagement", rating: 4.5 },
  { criteria: "Support", rating: 4.6 },
  { criteria: "Feedback", rating: 4.4 },
  { criteria: "Organization", rating: 4.6 },
  { criteria: "Practical", rating: 4.7 },
  { criteria: "Professionalism", rating: 4.8 },
]

export function InstructorEvaluations() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterProgram, setFilterProgram] = useState("all")
  const [sortBy, setSortBy] = useState("rating")

  const filteredInstructors = instructorEvaluations
    .filter(
      (instructor) =>
        instructor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        instructor.specialization.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .filter((instructor) => filterProgram === "all" || instructor.program === filterProgram)
    .sort((a, b) => {
      switch (sortBy) {
        case "rating":
          return b.overallRating - a.overallRating
        case "evaluations":
          return b.totalEvaluations - a.totalEvaluations
        case "name":
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

  const StarRating = ({ rating }: { rating: number }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star key={star} className={`h-4 w-4 ${star <= rating ? "text-yellow-500 fill-current" : "text-gray-300"}`} />
        ))}
        <span className="ml-1 text-sm font-medium">{rating.toFixed(1)}</span>
      </div>
    )
  }

  const RadarChartData = (instructor: (typeof instructorEvaluations)[0]) => {
    return [
      { subject: "Knowledge", rating: instructor.criteriaRatings.knowledge, fullMark: 5 },
      { subject: "Communication", rating: instructor.criteriaRatings.communication, fullMark: 5 },
      { subject: "Engagement", rating: instructor.criteriaRatings.engagement, fullMark: 5 },
      { subject: "Support", rating: instructor.criteriaRatings.support, fullMark: 5 },
      { subject: "Feedback", rating: instructor.criteriaRatings.feedback, fullMark: 5 },
      { subject: "Organization", rating: instructor.criteriaRatings.organization, fullMark: 5 },
      { subject: "Practical", rating: instructor.criteriaRatings.practical, fullMark: 5 },
      { subject: "Professional", rating: instructor.criteriaRatings.professionalism, fullMark: 5 },
    ]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Instructor Evaluations</h1>
          <p className="text-muted-foreground">Monitor and analyze instructor performance</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Overview Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6/5.0</div>
            <p className="text-xs text-muted-foreground">+0.2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Evaluations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">143</div>
            <p className="text-xs text-muted-foreground">+28 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Recommendation Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89%</div>
            <p className="text-xs text-muted-foreground">+3% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Response Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">76%</div>
            <p className="text-xs text-muted-foreground">+5% from last month</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="instructors" className="space-y-4">
        <TabsList>
          <TabsTrigger value="instructors">Instructors</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="instructors" className="space-y-4">
          {/* Filters */}
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                    <Input
                      placeholder="Search instructors..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={filterProgram} onValueChange={setFilterProgram}>
                  <SelectTrigger className="w-[200px]">
                    <SelectValue placeholder="Filter by program" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Programs</SelectItem>
                    <SelectItem value="Web Development Fundamentals">Web Development</SelectItem>
                    <SelectItem value="Electrical Engineering Basics">Electrical Engineering</SelectItem>
                    <SelectItem value="Carpentry and Woodworking">Carpentry</SelectItem>
                    <SelectItem value="Digital Marketing Essentials">Digital Marketing</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="evaluations">Evaluations</SelectItem>
                    <SelectItem value="name">Name</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Instructor List */}
          <div className="grid gap-4">
            {filteredInstructors.map((instructor) => (
              <Card key={instructor.id}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-4">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
                        <AvatarFallback>{instructor.initials}</AvatarFallback>
                      </Avatar>
                      <div className="space-y-2">
                        <div>
                          <h3 className="font-semibold text-lg">{instructor.name}</h3>
                          <p className="text-muted-foreground">{instructor.specialization}</p>
                          <Badge variant="outline" className="mt-1">
                            {instructor.program}
                          </Badge>
                        </div>
                        <div className="flex items-center space-x-4">
                          <StarRating rating={instructor.overallRating} />
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            <span>{instructor.totalEvaluations} evaluations</span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                            <Award className="h-4 w-4" />
                            <span>{instructor.recommendationRate}% recommend</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/evaluations/${instructor.id}/results`}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Link>
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link href={`/dashboard/evaluations/${instructor.id}`}>
                          <MessageSquare className="mr-2 h-4 w-4" />
                          Evaluate
                        </Link>
                      </Button>
                    </div>
                  </div>

                  {/* Quick Performance Overview */}
                  <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <div className="text-sm text-muted-foreground">Knowledge</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={instructor.criteriaRatings.knowledge * 20} className="flex-1" />
                        <span className="text-sm font-medium">{instructor.criteriaRatings.knowledge}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Communication</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={instructor.criteriaRatings.communication * 20} className="flex-1" />
                        <span className="text-sm font-medium">{instructor.criteriaRatings.communication}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Engagement</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={instructor.criteriaRatings.engagement * 20} className="flex-1" />
                        <span className="text-sm font-medium">{instructor.criteriaRatings.engagement}</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">Support</div>
                      <div className="flex items-center space-x-2">
                        <Progress value={instructor.criteriaRatings.support * 20} className="flex-1" />
                        <span className="text-sm font-medium">{instructor.criteriaRatings.support}</span>
                      </div>
                    </div>
                  </div>

                  {/* Strengths and Improvements */}
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="text-sm font-medium text-green-700 mb-2">Top Strengths</div>
                      <div className="flex flex-wrap gap-1">
                        {instructor.strengths.slice(0, 3).map((strength, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-green-50 text-green-700">
                            {strength}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-orange-700 mb-2">Areas for Improvement</div>
                      <div className="flex flex-wrap gap-1">
                        {instructor.improvements.slice(0, 2).map((improvement, index) => (
                          <Badge key={index} variant="secondary" className="text-xs bg-orange-50 text-orange-700">
                            {improvement}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Overall Criteria Performance</CardTitle>
                <CardDescription>Average ratings across all evaluation criteria</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    rating: {
                      label: "Rating",
                      color: "hsl(var(--chart-1))",
                    },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={criteriaPerformance} layout="horizontal">
                      <XAxis type="number" domain={[0, 5]} />
                      <YAxis dataKey="criteria" type="category" width={80} />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="rating" fill="var(--color-rating)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Top Performing Instructor</CardTitle>
                <CardDescription>Detailed performance breakdown</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage
                        src={instructorEvaluations[1].avatar || "/placeholder.svg"}
                        alt={instructorEvaluations[1].name}
                      />
                      <AvatarFallback>{instructorEvaluations[1].initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{instructorEvaluations[1].name}</p>
                      <p className="text-sm text-muted-foreground">{instructorEvaluations[1].specialization}</p>
                    </div>
                  </div>
                  <div className="h-[200px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart data={RadarChartData(instructorEvaluations[1])}>
                        <PolarGrid />
                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10 }} />
                        <PolarRadiusAxis angle={90} domain={[0, 5]} tick={false} />
                        <Radar
                          name="Rating"
                          dataKey="rating"
                          stroke="hsl(var(--chart-1))"
                          fill="hsl(var(--chart-1))"
                          fillOpacity={0.3}
                          strokeWidth={2}
                        />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Evaluation Trends</CardTitle>
              <CardDescription>Average instructor ratings over time</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  avgRating: {
                    label: "Average Rating",
                    color: "hsl(var(--chart-1))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={evaluationTrends}>
                    <XAxis dataKey="month" />
                    <YAxis domain={[3.5, 5]} />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Line
                      type="monotone"
                      dataKey="avgRating"
                      stroke="var(--color-avgRating)"
                      strokeWidth={3}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
