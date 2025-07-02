"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  Users,
  Search,
  Play,
  CheckCircle,
  Trophy,
  Star,
  Download,
  FileText,
  Video,
  Headphones,
  Code,
  Target,
} from "lucide-react"

// Sample learning data
const learningPaths = [
  {
    id: "path-001",
    title: "Web Development Mastery",
    description: "Complete journey from beginner to professional web developer",
    courses: 8,
    duration: "6 months",
    level: "Beginner to Advanced",
    students: 2341,
    rating: 4.8,
    progress: 35,
    category: "Technology",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "path-002",
    title: "Digital Marketing Professional",
    description: "Master all aspects of digital marketing and grow your career",
    courses: 6,
    duration: "4 months",
    level: "Beginner to Intermediate",
    students: 1876,
    rating: 4.6,
    progress: 0,
    category: "Marketing",
    skills: ["SEO", "Social Media", "Content Marketing", "Analytics"],
    image: "/placeholder.svg?height=200&width=400",
  },
]

const courses = [
  {
    id: "course-001",
    title: "JavaScript Fundamentals",
    instructor: "Dr. Kwame Asante",
    duration: "8 weeks",
    lessons: 24,
    students: 1245,
    rating: 4.7,
    level: "Beginner",
    category: "Technology",
    progress: 65,
    type: "video",
    description: "Master JavaScript from basics to advanced concepts",
    skills: ["JavaScript", "DOM Manipulation", "ES6+"],
    image: "/placeholder.svg?height=200&width=400",
    enrolled: true,
  },
  {
    id: "course-002",
    title: "React Development Bootcamp",
    instructor: "Sarah Mensah",
    duration: "12 weeks",
    lessons: 36,
    students: 892,
    rating: 4.9,
    level: "Intermediate",
    category: "Technology",
    progress: 0,
    type: "video",
    description: "Build modern web applications with React",
    skills: ["React", "JSX", "State Management", "Hooks"],
    image: "/placeholder.svg?height=200&width=400",
    enrolled: false,
  },
  {
    id: "course-003",
    title: "Digital Marketing Strategy",
    instructor: "Michael Osei",
    duration: "6 weeks",
    lessons: 18,
    students: 634,
    rating: 4.5,
    level: "Beginner",
    category: "Marketing",
    progress: 0,
    type: "mixed",
    description: "Create effective digital marketing campaigns",
    skills: ["Strategy", "Campaign Planning", "ROI Analysis"],
    image: "/placeholder.svg?height=200&width=400",
    enrolled: false,
  },
]

const resources = [
  {
    id: "res-001",
    title: "Web Development Cheat Sheet",
    type: "pdf",
    category: "Technology",
    downloads: 1234,
    description: "Quick reference for HTML, CSS, and JavaScript",
    size: "2.3 MB",
  },
  {
    id: "res-002",
    title: "Digital Marketing Templates",
    type: "template",
    category: "Marketing",
    downloads: 856,
    description: "Ready-to-use templates for social media and email campaigns",
    size: "5.1 MB",
  },
  {
    id: "res-003",
    title: "Programming Podcast Series",
    type: "audio",
    category: "Technology",
    downloads: 2341,
    description: "Weekly discussions on programming trends and best practices",
    size: "Various",
  },
]

const achievements = [
  {
    id: "ach-001",
    title: "First Course Completed",
    description: "Completed your first course",
    icon: Trophy,
    earned: true,
    date: "2024-04-15",
  },
  {
    id: "ach-002",
    title: "JavaScript Master",
    description: "Completed all JavaScript courses",
    icon: Code,
    earned: true,
    date: "2024-04-28",
  },
  {
    id: "ach-003",
    title: "Learning Streak",
    description: "7 days of continuous learning",
    icon: Target,
    earned: false,
    progress: 5,
  },
]

export function LearningPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")

  // Filter courses
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory = categoryFilter === "all" || course.category.toLowerCase() === categoryFilter.toLowerCase()
    const matchesLevel = levelFilter === "all" || course.level.toLowerCase() === levelFilter.toLowerCase()

    return matchesSearch && matchesCategory && matchesLevel
  })

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />
      case "audio":
        return <Headphones className="h-4 w-4" />
      case "pdf":
        return <FileText className="h-4 w-4" />
      case "template":
        return <Download className="h-4 w-4" />
      default:
        return <BookOpen className="h-4 w-4" />
    }
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="dashboard" className="space-y-4">
        <TabsList>
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="paths">Learning Paths</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>

        {/* Learning Dashboard */}
        <TabsContent value="dashboard" className="space-y-6">
          {/* Progress Overview */}
          <div className="grid gap-4 md:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Courses Enrolled</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">3</div>
                <p className="text-xs text-muted-foreground">+1 from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Courses Completed</CardTitle>
                <CheckCircle className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2</div>
                <p className="text-xs text-muted-foreground">+2 from last month</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Learning Hours</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">47</div>
                <p className="text-xs text-muted-foreground">+12 from last week</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Achievements</CardTitle>
                <Trophy className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">5</div>
                <p className="text-xs text-muted-foreground">+2 this month</p>
              </CardContent>
            </Card>
          </div>

          {/* Current Learning */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Continue Learning</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {courses
                .filter((course) => course.enrolled && course.progress > 0)
                .map((course) => (
                  <Card key={course.id}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="line-clamp-1">{course.title}</CardTitle>
                        <Badge variant="secondary">{course.level}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">Progress</span>
                          <span className="text-sm text-muted-foreground">{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button asChild className="w-full">
                        <Link href={`/dashboard/learning/courses/${course.id}`}>
                          <Play className="mr-2 h-4 w-4" />
                          Continue Learning
                        </Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>

          {/* Recommended Courses */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Recommended for You</h3>
            <div className="grid gap-4 md:grid-cols-3">
              {courses
                .filter((course) => !course.enrolled)
                .slice(0, 3)
                .map((course) => (
                  <Card key={course.id}>
                    <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <CardHeader>
                      <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
                          {course.rating}
                        </div>
                        <div className="flex items-center">
                          <Users className="mr-1 h-3 w-3" />
                          {course.students}
                        </div>
                      </div>
                    </CardHeader>
                    <CardFooter>
                      <Button asChild className="w-full">
                        <Link href={`/dashboard/learning/courses/${course.id}`}>Enroll Now</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>
        </TabsContent>

        {/* Courses Tab */}
        <TabsContent value="courses" className="space-y-6">
          {/* Search and Filters */}
          <div className="flex flex-col gap-4 md:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search courses..."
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
                <SelectItem value="technology">Technology</SelectItem>
                <SelectItem value="marketing">Marketing</SelectItem>
                <SelectItem value="business">Business</SelectItem>
                <SelectItem value="design">Design</SelectItem>
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Courses Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <Card key={course.id} className="flex flex-col">
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img
                    src={course.image || "/placeholder.svg"}
                    alt={course.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                    <Badge variant="secondary">{course.level}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">by {course.instructor}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {course.duration}
                    </div>
                    <div className="flex items-center">
                      <BookOpen className="mr-1 h-4 w-4" />
                      {course.lessons} lessons
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{course.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {course.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{course.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>{course.students} students</span>
                    </div>
                  </div>
                  {course.enrolled && course.progress > 0 && (
                    <div className="mt-4 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button asChild className="w-full">
                    <Link href={`/dashboard/learning/courses/${course.id}`}>
                      {course.enrolled ? (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Continue Learning
                        </>
                      ) : (
                        "Enroll Now"
                      )}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Learning Paths Tab */}
        <TabsContent value="paths" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {learningPaths.map((path) => (
              <Card key={path.id} className="flex flex-col">
                <div className="aspect-video w-full overflow-hidden rounded-t-lg">
                  <img src={path.image || "/placeholder.svg"} alt={path.title} className="h-full w-full object-cover" />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="line-clamp-2">{path.title}</CardTitle>
                    <Badge variant="secondary">{path.level}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{path.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <BookOpen className="mr-1 h-4 w-4" />
                      {path.courses} courses
                    </div>
                    <div className="flex items-center">
                      <Clock className="mr-1 h-4 w-4" />
                      {path.duration}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {path.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{path.rating}</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-3 w-3" />
                      <span>{path.students} students</span>
                    </div>
                  </div>
                  {path.progress > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">{path.progress}%</span>
                      </div>
                      <Progress value={path.progress} className="h-2" />
                    </div>
                  )}
                </CardContent>
                <CardFooter className="border-t pt-4">
                  <Button asChild className="w-full">
                    <Link href={`/dashboard/learning/paths/${path.id}`}>
                      {path.progress > 0 ? "Continue Path" : "Start Learning Path"}
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Resources Tab */}
        <TabsContent value="resources" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {resources.map((resource) => (
              <Card key={resource.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="line-clamp-2">{resource.title}</CardTitle>
                    <Badge variant="outline" className="flex items-center gap-1">
                      {getTypeIcon(resource.type)}
                      {resource.type.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{resource.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Download className="h-3 w-3" />
                      <span>{resource.downloads} downloads</span>
                    </div>
                    <span className="text-muted-foreground">{resource.size}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Achievements Tab */}
        <TabsContent value="achievements" className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {achievements.map((achievement) => (
              <Card key={achievement.id} className={achievement.earned ? "border-yellow-200 bg-yellow-50" : ""}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-full ${
                        achievement.earned ? "bg-yellow-100 text-yellow-600" : "bg-gray-100 text-gray-400"
                      }`}
                    >
                      <achievement.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <p className="text-sm text-muted-foreground">{achievement.description}</p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {achievement.earned ? (
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <CheckCircle className="h-4 w-4" />
                      <span>Earned on {new Date(achievement.date!).toLocaleDateString()}</span>
                    </div>
                  ) : achievement.progress !== undefined ? (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">Progress</span>
                        <span className="text-sm text-muted-foreground">{achievement.progress}/7</span>
                      </div>
                      <Progress value={(achievement.progress / 7) * 100} className="h-2" />
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">Not yet earned</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
