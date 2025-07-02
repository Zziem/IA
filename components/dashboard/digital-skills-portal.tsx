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
import { Clock, Code, Search, Trophy, Users } from "lucide-react"

// Sample courses data from 1Million Coders
const courses = [
  {
    id: "course-001",
    title: "Front-End Web Development",
    category: "Web Development",
    level: "Beginner",
    duration: "12 weeks",
    students: 1245,
    skills: ["HTML", "CSS", "JavaScript", "React"],
    description:
      "Learn to build modern, responsive websites using HTML, CSS, and JavaScript. This course covers the fundamentals of front-end web development.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: true,
  },
  {
    id: "course-002",
    title: "Python Programming Fundamentals",
    category: "Programming",
    level: "Beginner",
    duration: "10 weeks",
    students: 1876,
    skills: ["Python", "Data Structures", "Algorithms", "Problem Solving"],
    description:
      "Start your programming journey with Python. Learn the syntax, data structures, and fundamental programming concepts.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: true,
  },
  {
    id: "course-003",
    title: "Mobile App Development with Flutter",
    category: "Mobile Development",
    level: "Intermediate",
    duration: "14 weeks",
    students: 932,
    skills: ["Dart", "Flutter", "UI Design", "App Publishing"],
    description:
      "Build cross-platform mobile applications using Flutter. Learn to create beautiful, natively compiled apps from a single codebase.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: false,
  },
  {
    id: "course-004",
    title: "Data Science Essentials",
    category: "Data Science",
    level: "Intermediate",
    duration: "16 weeks",
    students: 754,
    skills: ["Python", "Data Analysis", "Visualization", "Machine Learning Basics"],
    description:
      "Explore the world of data science. Learn to analyze data, create visualizations, and build predictive models.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: false,
  },
  {
    id: "course-005",
    title: "Full-Stack JavaScript Development",
    category: "Web Development",
    level: "Advanced",
    duration: "20 weeks",
    students: 621,
    skills: ["JavaScript", "Node.js", "Express", "MongoDB", "React"],
    description: "Become a full-stack developer by mastering both front-end and back-end JavaScript technologies.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: true,
  },
  {
    id: "course-006",
    title: "UI/UX Design Fundamentals",
    category: "Design",
    level: "Beginner",
    duration: "8 weeks",
    students: 1102,
    skills: ["UI Design", "UX Research", "Prototyping", "User Testing"],
    description:
      "Learn the principles of user interface and user experience design. Create intuitive, user-friendly digital products.",
    image: "/placeholder.svg?height=200&width=400",
    provider: "1Million Coders",
    featured: false,
  },
]

// Sample enrolled courses data
const enrolledCourses = [
  {
    id: "course-001",
    title: "Front-End Web Development",
    progress: 65,
    nextLesson: "CSS Flexbox and Grid",
    lastAccessed: "2024-05-02",
    image: "/placeholder.svg?height=200&width=400",
  },
  {
    id: "course-002",
    title: "Python Programming Fundamentals",
    progress: 30,
    nextLesson: "Functions and Modules",
    lastAccessed: "2024-04-28",
    image: "/placeholder.svg?height=200&width=400",
  },
]

// Sample completed courses data
const completedCourses = [
  {
    id: "course-007",
    title: "Introduction to Programming",
    completedDate: "2024-03-15",
    certificate: true,
    image: "/placeholder.svg?height=200&width=400",
  },
]

export function DigitalSkillsPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [levelFilter, setLevelFilter] = useState("all")

  // Filter courses based on search term and filters
  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.skills.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = categoryFilter === "all" || course.category === categoryFilter

    const matchesLevel = levelFilter === "all" || course.level === levelFilter

    return matchesSearch && matchesCategory && matchesLevel
  })

  return (
    <div className="space-y-6">
      <Tabs defaultValue="explore" className="space-y-4">
        <TabsList>
          <TabsTrigger value="explore">Explore Courses</TabsTrigger>
          <TabsTrigger value="my-courses">My Courses</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="certificates">Certificates</TabsTrigger>
        </TabsList>

        <TabsContent value="explore" className="space-y-6">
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
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="Web Development">Web Development</SelectItem>
                <SelectItem value="Programming">Programming</SelectItem>
                <SelectItem value="Mobile Development">Mobile Development</SelectItem>
                <SelectItem value="Data Science">Data Science</SelectItem>
                <SelectItem value="Design">Design</SelectItem>
              </SelectContent>
            </Select>
            <Select value={levelFilter} onValueChange={setLevelFilter}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="Beginner">Beginner</SelectItem>
                <SelectItem value="Intermediate">Intermediate</SelectItem>
                <SelectItem value="Advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Featured Courses */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Featured Courses</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses
                .filter((course) => course.featured)
                .map((course) => (
                  <Card key={course.id} className="flex flex-col overflow-hidden">
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                        <Badge>{course.level}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="mr-1 h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="mr-1 h-4 w-4" />
                          {course.students.toLocaleString()} students
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="line-clamp-3 text-sm text-muted-foreground">{course.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {course.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="font-normal">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center gap-2 rounded-md bg-primary/10 p-2 text-xs">
                        <Code className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">1Million Coders</span>
                      </div>
                    </CardContent>
                    <CardFooter className="border-t pt-4">
                      <Button asChild className="w-full">
                        <Link href={`/dashboard/digital-skills/${course.id}`}>Enroll Now</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </div>

          {/* All Courses */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">All Courses</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCourses.length > 0 ? (
                filteredCourses.map((course) => (
                  <Card key={course.id} className="flex flex-col overflow-hidden">
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle className="line-clamp-2">{course.title}</CardTitle>
                        <Badge>{course.level}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Clock className="mr-1 h-4 w-4" />
                          {course.duration}
                        </div>
                        <div className="flex items-center">
                          <Users className="mr-1 h-4 w-4" />
                          {course.students.toLocaleString()} students
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="line-clamp-3 text-sm text-muted-foreground">{course.description}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {course.skills.map((skill) => (
                          <Badge key={skill} variant="secondary" className="font-normal">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      <div className="mt-4 flex items-center gap-2 rounded-md bg-primary/10 p-2 text-xs">
                        <Code className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">1Million Coders</span>
                      </div>
                    </CardContent>
                    <CardFooter className="border-t pt-4">
                      <Button asChild className="w-full">
                        <Link href={`/dashboard/digital-skills/${course.id}`}>Enroll Now</Link>
                      </Button>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed">
                  <div className="flex flex-col items-center text-center">
                    <p className="text-lg font-medium">No courses found</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="my-courses" className="space-y-6">
          {enrolledCourses.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="flex flex-col overflow-hidden">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <CardTitle>{course.title}</CardTitle>
                    <div className="text-sm text-muted-foreground">
                      Last accessed: {new Date(course.lastAccessed).toLocaleDateString()}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">{course.progress}%</span>
                    </div>
                    <Progress value={course.progress} className="h-2" />
                    <div className="mt-4">
                      <p className="text-sm font-medium">Next Lesson:</p>
                      <p className="text-sm text-muted-foreground">{course.nextLesson}</p>
                    </div>
                  </CardContent>
                  <CardFooter className="border-t pt-4">
                    <Button asChild className="w-full">
                      <Link href={`/dashboard/digital-skills/${course.id}/learn`}>Continue Learning</Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
              <div className="flex flex-col items-center text-center">
                <p className="text-lg font-medium">No enrolled courses</p>
                <p className="text-sm text-muted-foreground">Explore courses and enroll to get started</p>
                <Button asChild className="mt-4">
                  <Link href="/dashboard/digital-skills?tab=explore">Browse Courses</Link>
                </Button>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-6">
          {completedCourses.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {completedCourses.map((course) => (
                <Card key={course.id} className="flex flex-col overflow-hidden">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={course.image || "/placeholder.svg"}
                      alt={course.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle>{course.title}</CardTitle>
                      {course.certificate && (
                        <Badge variant="success" className="flex items-center gap-1">
                          <Trophy className="h-3 w-3" />
                          Certified
                        </Badge>
                      )}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Completed on: {new Date(course.completedDate).toLocaleDateString()}
                    </div>
                  </CardHeader>
                  <CardContent className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Progress</span>
                      <span className="text-sm text-muted-foreground">100%</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </CardContent>
                  <CardFooter className="border-t pt-4">
                    <div className="flex w-full gap-2">
                      <Button variant="outline" className="flex-1">
                        Review Course
                      </Button>
                      {course.certificate && (
                        <Button className="flex-1">
                          <Trophy className="mr-2 h-4 w-4" />
                          View Certificate
                        </Button>
                      )}
                    </div>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
              <div className="flex flex-col items-center text-center">
                <p className="text-lg font-medium">No completed courses</p>
                <p className="text-sm text-muted-foreground">Complete courses to see them here</p>
              </div>
            </div>
          )}
        </TabsContent>

        <TabsContent value="certificates" className="space-y-6">
          {completedCourses.filter((course) => course.certificate).length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {completedCourses
                .filter((course) => course.certificate)
                .map((course) => (
                  <Card key={course.id} className="flex flex-col overflow-hidden">
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={course.image || "/placeholder.svg"}
                        alt={course.title}
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <CardTitle>{course.title}</CardTitle>
                        <Badge variant="success" className="flex items-center gap-1">
                          <Trophy className="h-3 w-3" />
                          Certified
                        </Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">
                        Issued on: {new Date(course.completedDate).toLocaleDateString()}
                      </div>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <div className="flex items-center gap-2 rounded-md bg-primary/10 p-2 text-xs">
                        <Code className="h-3 w-3 text-primary" />
                        <span className="font-medium text-primary">1Million Coders Certificate</span>
                      </div>
                    </CardContent>
                    <CardFooter className="border-t pt-4">
                      <div className="flex w-full gap-2">
                        <Button variant="outline" className="flex-1">
                          Download
                        </Button>
                        <Button className="flex-1">
                          <Trophy className="mr-2 h-4 w-4" />
                          View Certificate
                        </Button>
                      </div>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          ) : (
            <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
              <div className="flex flex-col items-center text-center">
                <p className="text-lg font-medium">No certificates yet</p>
                <p className="text-sm text-muted-foreground">Complete courses to earn certificates</p>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
