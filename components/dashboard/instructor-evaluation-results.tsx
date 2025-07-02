"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { Star, ArrowLeft, Download, Calendar, ThumbsUp, ThumbsDown } from "lucide-react"
import Link from "next/link"

interface InstructorEvaluationResultsProps {
  instructorId: string
}

// Sample detailed evaluation data
const instructorDetails = {
  "inst-001": {
    id: "inst-001",
    name: "Dr. Kwame Asante",
    specialization: "Web Development",
    program: "Web Development Fundamentals",
    avatar: "/placeholder.svg?height=80&width=80",
    initials: "KA",
    overallRating: 4.6,
    totalEvaluations: 45,
    recommendationRate: 89,
    responseRate: 78,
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
    ratingDistribution: [
      { rating: 5, count: 28, percentage: 62 },
      { rating: 4, count: 12, percentage: 27 },
      { rating: 3, count: 4, percentage: 9 },
      { rating: 2, count: 1, percentage: 2 },
      { rating: 1, count: 0, percentage: 0 },
    ],
    monthlyTrends: [
      { month: "Aug", rating: 4.3, evaluations: 8 },
      { month: "Sep", rating: 4.4, evaluations: 6 },
      { month: "Oct", rating: 4.5, evaluations: 9 },
      { month: "Nov", rating: 4.6, evaluations: 7 },
      { month: "Dec", rating: 4.7, evaluations: 8 },
      { month: "Jan", rating: 4.6, evaluations: 7 },
    ],
    strengths: [
      { strength: "Clear explanations", count: 32, percentage: 71 },
      { strength: "Patient with students", count: 28, percentage: 62 },
      { strength: "Knowledgeable about subject", count: 35, percentage: 78 },
      { strength: "Good use of examples", count: 24, percentage: 53 },
      { strength: "Encourages questions", count: 22, percentage: 49 },
    ],
    improvements: [
      { improvement: "More practical examples", count: 18, percentage: 40 },
      { improvement: "Better time management", count: 12, percentage: 27 },
      { improvement: "More individual attention", count: 8, percentage: 18 },
      { improvement: "Clearer instructions", count: 6, percentage: 13 },
    ],
    recentComments: [
      {
        id: 1,
        date: "2024-01-15",
        rating: 5,
        comment:
          "Dr. Asante is an excellent instructor. His explanations are very clear and he's always patient with our questions. The practical projects really help us understand the concepts.",
        studentName: "Anonymous Student",
      },
      {
        id: 2,
        date: "2024-01-12",
        rating: 4,
        comment:
          "Good instructor overall. Would benefit from more hands-on examples during lectures, but the assignments are well-designed.",
        studentName: "Anonymous Student",
      },
      {
        id: 3,
        date: "2024-01-10",
        rating: 5,
        comment:
          "One of the best instructors I've had. Very knowledgeable and makes complex topics easy to understand. Highly recommend!",
        studentName: "Anonymous Student",
      },
    ],
  },
  "inst-002": {
    id: "inst-002",
    name: "Eng. Sarah Osei",
    specialization: "Electrical Engineering",
    program: "Electrical Engineering Basics",
    avatar: "/placeholder.svg?height=80&width=80",
    initials: "SO",
    overallRating: 4.8,
    totalEvaluations: 32,
    recommendationRate: 94,
    responseRate: 85,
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
    ratingDistribution: [
      { rating: 5, count: 24, percentage: 75 },
      { rating: 4, count: 6, percentage: 19 },
      { rating: 3, count: 2, percentage: 6 },
      { rating: 2, count: 0, percentage: 0 },
      { rating: 1, count: 0, percentage: 0 },
    ],
    monthlyTrends: [
      { month: "Aug", rating: 4.6, evaluations: 5 },
      { month: "Sep", rating: 4.7, evaluations: 4 },
      { month: "Oct", rating: 4.8, evaluations: 6 },
      { month: "Nov", rating: 4.8, evaluations: 5 },
      { month: "Dec", rating: 4.9, evaluations: 7 },
      { month: "Jan", rating: 4.8, evaluations: 5 },
    ],
    strengths: [
      { strength: "Excellent technical knowledge", count: 28, percentage: 88 },
      { strength: "Well organized", count: 26, percentage: 81 },
      { strength: "Provides helpful feedback", count: 24, percentage: 75 },
      { strength: "Clear explanations", count: 22, percentage: 69 },
      { strength: "Patient with students", count: 20, percentage: 63 },
    ],
    improvements: [
      { improvement: "More interactive sessions", count: 8, percentage: 25 },
      { improvement: "More practical examples", count: 4, percentage: 13 },
      { improvement: "Better time management", count: 2, percentage: 6 },
    ],
    recentComments: [
      {
        id: 1,
        date: "2024-01-12",
        rating: 5,
        comment:
          "Eng. Osei is fantastic! Her technical knowledge is outstanding and she explains complex electrical concepts in a way that's easy to understand.",
        studentName: "Anonymous Student",
      },
      {
        id: 2,
        date: "2024-01-08",
        rating: 5,
        comment:
          "Very well organized course. The lab sessions are particularly helpful for understanding the practical applications.",
        studentName: "Anonymous Student",
      },
    ],
  },
}

export function InstructorEvaluationResults({ instructorId }: InstructorEvaluationResultsProps) {
  const instructor = instructorDetails[instructorId as keyof typeof instructorDetails]

  if (!instructor) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <h2 className="text-2xl font-bold">Instructor Not Found</h2>
        <p className="text-muted-foreground">The instructor evaluation results you're looking for don't exist.</p>
        <Button asChild>
          <Link href="/dashboard/evaluations">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Evaluations
          </Link>
        </Button>
      </div>
    )
  }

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

  const radarData = [
    { subject: "Knowledge", rating: instructor.criteriaRatings.knowledge, fullMark: 5 },
    { subject: "Communication", rating: instructor.criteriaRatings.communication, fullMark: 5 },
    { subject: "Engagement", rating: instructor.criteriaRatings.engagement, fullMark: 5 },
    { subject: "Support", rating: instructor.criteriaRatings.support, fullMark: 5 },
    { subject: "Feedback", rating: instructor.criteriaRatings.feedback, fullMark: 5 },
    { subject: "Organization", rating: instructor.criteriaRatings.organization, fullMark: 5 },
    { subject: "Practical", rating: instructor.criteriaRatings.practical, fullMark: 5 },
    { subject: "Professional", rating: instructor.criteriaRatings.professionalism, fullMark: 5 },
  ]

  const COLORS = ["#22c55e", "#3b82f6", "#f59e0b", "#ef4444", "#6b7280"]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/evaluations">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
        <div className="flex-1">
          <h1 className="text-3xl font-bold tracking-tight">Evaluation Results</h1>
          <p className="text-muted-foreground">Detailed performance analysis and feedback</p>
        </div>
        <Button variant="outline" className="flex items-center gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Instructor Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
                <AvatarFallback className="text-lg">{instructor.initials}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-xl">{instructor.name}</CardTitle>
                <CardDescription className="text-base">{instructor.specialization}</CardDescription>
                <Badge variant="outline" className="mt-1">
                  {instructor.program}
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">{instructor.overallRating.toFixed(1)}/5.0</div>
              <StarRating rating={instructor.overallRating} />
              <p className="text-sm text-muted-foreground mt-1">Based on {instructor.totalEvaluations} evaluations</p>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overall Rating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.overallRating.toFixed(1)}/5.0</div>
            <p className="text-xs text-muted-foreground">Excellent performance</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Evaluations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.totalEvaluations}</div>
            <p className="text-xs text-muted-foreground">Response rate: {instructor.responseRate}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Recommendation Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{instructor.recommendationRate}%</div>
            <p className="text-xs text-muted-foreground">Students recommend</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Last Evaluated</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Date(instructor.lastEvaluated).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </div>
            <p className="text-xs text-muted-foreground">Most recent feedback</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="criteria">Detailed Criteria</TabsTrigger>
          <TabsTrigger value="feedback">Student Feedback</TabsTrigger>
          <TabsTrigger value="trends">Trends</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Radar</CardTitle>
                <CardDescription>Overall performance across all evaluation criteria</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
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
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Rating Distribution</CardTitle>
                <CardDescription>How students rated this instructor</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={instructor.ratingDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                        label={({ rating, percentage }) => `${rating}★ (${percentage}%)`}
                      >
                        {instructor.ratingDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ThumbsUp className="h-5 w-5 text-green-600" />
                  Top Strengths
                </CardTitle>
                <CardDescription>Most frequently mentioned positive attributes</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {instructor.strengths.map((strength, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{strength.strength}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={strength.percentage} className="w-20" />
                        <span className="text-xs text-muted-foreground w-8">{strength.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ThumbsDown className="h-5 w-5 text-orange-600" />
                  Areas for Improvement
                </CardTitle>
                <CardDescription>Most frequently mentioned areas for development</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {instructor.improvements.map((improvement, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="text-sm">{improvement.improvement}</span>
                      <div className="flex items-center gap-2">
                        <Progress value={improvement.percentage} className="w-20" />
                        <span className="text-xs text-muted-foreground w-8">{improvement.percentage}%</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="criteria" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Detailed Criteria Performance</CardTitle>
              <CardDescription>Performance breakdown by evaluation criteria</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {Object.entries(instructor.criteriaRatings).map(([criteria, rating]) => (
                  <div key={criteria} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">
                        {criteria.replace(/([A-Z])/g, " $1").trim()}
                      </span>
                      <span className="text-sm font-bold">{rating.toFixed(1)}/5.0</span>
                    </div>
                    <Progress value={rating * 20} className="h-2" />
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Poor</span>
                      <span>Excellent</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Recent Student Comments</CardTitle>
              <CardDescription>Latest feedback from students</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {instructor.recentComments.map((comment) => (
                  <div key={comment.id} className="border rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <StarRating rating={comment.rating} />
                        <span className="text-sm text-muted-foreground">•</span>
                        <span className="text-sm text-muted-foreground">{comment.studentName}</span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        {new Date(comment.date).toLocaleDateString()}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{comment.comment}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="trends" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
              <CardDescription>Rating trends over the past 6 months</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer
                config={{
                  rating: {
                    label: "Average Rating",
                    color: "hsl(var(--chart-1))",
                  },
                  evaluations: {
                    label: "Number of Evaluations",
                    color: "hsl(var(--chart-2))",
                  },
                }}
                className="h-[300px]"
              >
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={instructor.monthlyTrends}>
                    <XAxis dataKey="month" />
                    <YAxis yAxisId="left" domain={[3.5, 5]} />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip content={<ChartTooltipContent />} />
                    <Line
                      yAxisId="left"
                      type="monotone"
                      dataKey="rating"
                      stroke="var(--color-rating)"
                      strokeWidth={3}
                      activeDot={{ r: 6 }}
                    />
                    <Bar yAxisId="right" dataKey="evaluations" fill="var(--color-evaluations)" opacity={0.3} />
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
