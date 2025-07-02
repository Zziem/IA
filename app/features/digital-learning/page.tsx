"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Users,
  Award,
  Clock,
  Star,
  Play,
  Download,
  ExternalLink,
  Code,
  Briefcase,
  GraduationCap,
  Target,
} from "lucide-react"

export default function DigitalLearningPage() {
  const [activeTab, setActiveTab] = useState("overview")

  const courses = [
    {
      id: 1,
      title: "Web Development Fundamentals",
      description: "Learn HTML, CSS, and JavaScript basics",
      duration: "8 weeks",
      level: "Beginner",
      enrolled: 1250,
      rating: 4.8,
      progress: 0,
      category: "Programming",
    },
    {
      id: 2,
      title: "Digital Marketing Essentials",
      description: "Master social media marketing and SEO",
      duration: "6 weeks",
      level: "Intermediate",
      enrolled: 890,
      rating: 4.6,
      progress: 0,
      category: "Marketing",
    },
    {
      id: 3,
      title: "Data Analysis with Python",
      description: "Learn data science and analytics",
      duration: "10 weeks",
      level: "Advanced",
      enrolled: 567,
      rating: 4.9,
      progress: 0,
      category: "Data Science",
    },
    {
      id: 4,
      title: "Mobile App Development",
      description: "Build iOS and Android applications",
      duration: "12 weeks",
      level: "Intermediate",
      enrolled: 723,
      rating: 4.7,
      progress: 0,
      category: "Mobile Development",
    },
  ]

  const integrations = [
    {
      name: "Youth Employment Agency (YEA)",
      description: "Direct pathway to employment opportunities through YEA programs",
      features: ["Job placement assistance", "Career counseling", "Skills certification"],
      icon: <Briefcase className="h-8 w-8 text-blue-600" />,
    },
    {
      name: "1Million Coders Initiative",
      description: "Part of the national coding education program",
      features: ["Coding bootcamps", "Mentorship programs", "Industry partnerships"],
      icon: <Code className="h-8 w-8 text-green-600" />,
    },
    {
      name: "Ghana Education Service",
      description: "Aligned with national education standards",
      features: ["Curriculum alignment", "Teacher training", "Student assessments"],
      icon: <GraduationCap className="h-8 w-8 text-purple-600" />,
    },
  ]

  const resources = [
    {
      title: "Digital Skills Assessment",
      description: "Evaluate your current digital competencies",
      type: "Assessment",
      duration: "30 minutes",
      icon: <Target className="h-6 w-6" />,
    },
    {
      title: "Career Pathway Guide",
      description: "Explore different tech career options",
      type: "Guide",
      duration: "Read",
      icon: <BookOpen className="h-6 w-6" />,
    },
    {
      title: "Industry Mentorship Program",
      description: "Connect with experienced professionals",
      type: "Program",
      duration: "3 months",
      icon: <Users className="h-6 w-6" />,
    },
    {
      title: "Certification Preparation",
      description: "Prepare for industry-recognized certifications",
      type: "Course",
      duration: "4 weeks",
      icon: <Award className="h-6 w-6" />,
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Digital Learning Platform</h1>
        <p className="text-xl text-muted-foreground">
          Empowering Ghana's youth with cutting-edge digital skills and career opportunities
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="courses">Courses</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
                <BookOpen className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">150+</div>
                <p className="text-xs text-muted-foreground">Across 12 categories</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Learners</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">25,000+</div>
                <p className="text-xs text-muted-foreground">Growing daily</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Certificates Issued</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">8,500+</div>
                <p className="text-xs text-muted-foreground">Industry recognized</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Platform Features</CardTitle>
              <CardDescription>Comprehensive digital learning ecosystem designed for Ghana's workforce</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Interactive Learning</h4>
                    <p className="text-sm text-muted-foreground">Hands-on projects and real-world applications</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Industry Partnerships</h4>
                    <p className="text-sm text-muted-foreground">Direct connections to employers and opportunities</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Flexible Learning</h4>
                    <p className="text-sm text-muted-foreground">Self-paced courses with mobile accessibility</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-orange-600 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold">Career Support</h4>
                    <p className="text-sm text-muted-foreground">Job placement assistance and career guidance</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="courses" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {courses.map((course) => (
              <Card key={course.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{course.title}</CardTitle>
                      <CardDescription className="mt-2">{course.description}</CardDescription>
                    </div>
                    <Badge variant="secondary">{course.level}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {course.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {course.enrolled.toLocaleString()} enrolled
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        {course.rating}
                      </div>
                    </div>

                    {course.progress > 0 && (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                      </div>
                    )}

                    <div className="flex gap-2">
                      <Button className="flex-1">
                        <Play className="h-4 w-4 mr-2" />
                        {course.progress > 0 ? "Continue" : "Start Course"}
                      </Button>
                      <Button variant="outline" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-1 gap-6">
            {integrations.map((integration, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    {integration.icon}
                    <div>
                      <CardTitle>{integration.name}</CardTitle>
                      <CardDescription className="mt-2">{integration.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <h4 className="font-semibold">Key Features:</h4>
                    <ul className="space-y-2">
                      {integration.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button className="mt-4">
                      Learn More
                      <ExternalLink className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((resource, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    {resource.icon}
                    <div>
                      <CardTitle className="text-lg">{resource.title}</CardTitle>
                      <CardDescription className="mt-2">{resource.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <Badge variant="outline">{resource.type}</Badge>
                      <span>{resource.duration}</span>
                    </div>
                    <Button>Access</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
