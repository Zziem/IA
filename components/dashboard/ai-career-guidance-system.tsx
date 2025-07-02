"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import {
  Brain,
  TrendingUp,
  Target,
  Mic,
  MicOff,
  Volume2,
  BarChart3,
  BookOpen,
  Clock,
  Star,
  Zap,
  Globe,
  Leaf,
  Smartphone,
  Tractor,
  Moon,
  AlertCircle,
  CheckCircle,
  ArrowRight,
  Pause,
} from "lucide-react"

interface SkillGap {
  skill: string
  currentLevel: number
  requiredLevel: number
  priority: "High" | "Medium" | "Low"
  estimatedTime: string
  courses: string[]
}

interface CareerPath {
  title: string
  probability: number
  salaryRange: string
  timeframe: string
  personalityFit: string
  keySkills: string[]
  nextSteps: string[]
}

interface MarketTrend {
  sector: string
  growthRate: number
  emergingSkills: string[]
  salaryImpact: string
  demandLevel: "High" | "Medium" | "Low"
}

export function AICareerGuidanceSystem() {
  const [selectedLanguage, setSelectedLanguage] = useState("english")
  const [isListening, setIsListening] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [voiceInput, setVoiceInput] = useState("")

  // Mock data for skills gap analysis
  const skillsGapData: SkillGap[] = [
    {
      skill: "React Development",
      currentLevel: 60,
      requiredLevel: 85,
      priority: "High",
      estimatedTime: "3 months",
      courses: ["Advanced React Patterns", "React Performance Optimization"],
    },
    {
      skill: "Digital Marketing",
      currentLevel: 40,
      requiredLevel: 70,
      priority: "Medium",
      estimatedTime: "2 months",
      courses: ["Social Media Marketing", "SEO Fundamentals"],
    },
    {
      skill: "Data Analysis",
      currentLevel: 30,
      requiredLevel: 60,
      priority: "Low",
      estimatedTime: "4 months",
      courses: ["Excel for Data Analysis", "Introduction to Python"],
    },
  ]

  // Mock data for career paths
  const careerPaths: CareerPath[] = [
    {
      title: "Full-Stack Developer",
      probability: 85,
      salaryRange: "GH₵ 4,000 - 8,000/month",
      timeframe: "12-18 months",
      personalityFit: "Technical & Analytical",
      keySkills: ["React", "Node.js", "Database Design", "API Development"],
      nextSteps: ["Complete React certification", "Build portfolio projects", "Apply for junior positions"],
    },
    {
      title: "Digital Marketing Specialist",
      probability: 72,
      salaryRange: "GH₵ 3,000 - 6,000/month",
      timeframe: "8-12 months",
      personalityFit: "Creative & Strategic",
      keySkills: ["SEO", "Social Media", "Content Creation", "Analytics"],
      nextSteps: ["Get Google Ads certification", "Create marketing campaigns", "Build client portfolio"],
    },
    {
      title: "Data Analyst",
      probability: 68,
      salaryRange: "GH₵ 3,500 - 7,000/month",
      timeframe: "10-15 months",
      personalityFit: "Analytical & Detail-oriented",
      keySkills: ["Excel", "Python", "SQL", "Data Visualization"],
      nextSteps: ["Learn Python basics", "Practice with real datasets", "Get certified in Excel"],
    },
  ]

  // Mock data for market trends
  const marketTrends: MarketTrend[] = [
    {
      sector: "Green Technology",
      growthRate: 45,
      emergingSkills: ["Solar Installation", "Energy Auditing", "Sustainable Design"],
      salaryImpact: "+25% premium",
      demandLevel: "High",
    },
    {
      sector: "Fintech",
      growthRate: 38,
      emergingSkills: ["Mobile Money Integration", "Blockchain", "Digital Payments"],
      salaryImpact: "+30% premium",
      demandLevel: "High",
    },
    {
      sector: "AgriTech",
      growthRate: 32,
      emergingSkills: ["Precision Farming", "IoT Sensors", "Crop Analytics"],
      salaryImpact: "+20% premium",
      demandLevel: "Medium",
    },
    {
      sector: "24-Hour Economy",
      growthRate: 28,
      emergingSkills: ["Night Shift Management", "Remote Support", "24/7 Operations"],
      salaryImpact: "+15% premium",
      demandLevel: "Medium",
    },
  ]

  const handleVoiceToggle = () => {
    setIsListening(!isListening)
    if (!isListening) {
      // Simulate voice recognition
      setTimeout(() => {
        setVoiceInput("What career paths are best for me?")
        setIsListening(false)
      }, 3000)
    }
  }

  const handlePlayAudio = () => {
    setIsPlaying(!isPlaying)
    // Simulate audio playback
    if (!isPlaying) {
      setTimeout(() => {
        setIsPlaying(false)
      }, 5000)
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "High":
        return "destructive"
      case "Medium":
        return "default"
      case "Low":
        return "secondary"
      default:
        return "default"
    }
  }

  const getDemandColor = (demand: string) => {
    switch (demand) {
      case "High":
        return "text-green-600"
      case "Medium":
        return "text-yellow-600"
      case "Low":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            AI Career Guidance
          </h1>
          <p className="text-muted-foreground mt-1">Personalized career planning powered by artificial intelligence</p>
        </div>

        {/* Language & Voice Controls */}
        <div className="flex items-center gap-4">
          <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="english">English</SelectItem>
              <SelectItem value="twi">Twi</SelectItem>
              <SelectItem value="ga">Ga</SelectItem>
              <SelectItem value="hausa">Hausa</SelectItem>
            </SelectContent>
          </Select>

          <Button variant={isListening ? "destructive" : "outline"} size="sm" onClick={handleVoiceToggle}>
            {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
            {isListening ? "Stop" : "Voice"}
          </Button>

          <Button variant="outline" size="sm" onClick={handlePlayAudio}>
            {isPlaying ? <Pause className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            Audio
          </Button>
        </div>
      </div>

      {/* Voice Input Display */}
      {voiceInput && (
        <Card className="border-primary">
          <CardContent className="p-4">
            <div className="flex items-center gap-2">
              <Mic className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium">Voice Input:</span>
              <span className="text-sm">{voiceInput}</span>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs defaultValue="skills-gap" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="skills-gap">Skills Gap Analysis</TabsTrigger>
          <TabsTrigger value="career-paths">Career Path Predictor</TabsTrigger>
          <TabsTrigger value="market-trends">Market Trends</TabsTrigger>
          <TabsTrigger value="learning-paths">Learning Paths</TabsTrigger>
        </TabsList>

        {/* Skills Gap Analysis */}
        <TabsContent value="skills-gap" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                AI Skills Gap Analyzer
              </CardTitle>
              <CardDescription>
                Compare your current skills with job requirements and get personalized recommendations
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Target Role Selection */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="target-role">Target Role</Label>
                  <Select defaultValue="fullstack-developer">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fullstack-developer">Full-Stack Developer</SelectItem>
                      <SelectItem value="digital-marketer">Digital Marketing Specialist</SelectItem>
                      <SelectItem value="data-analyst">Data Analyst</SelectItem>
                      <SelectItem value="ui-designer">UI/UX Designer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="experience-level">Experience Level</Label>
                  <Select defaultValue="intermediate">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="beginner">Beginner</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Skills Gap Results */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Skills Gap Analysis Results</h3>
                {skillsGapData.map((skill, index) => (
                  <Card key={index} className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h4 className="font-medium">{skill.skill}</h4>
                        <Badge variant={getPriorityColor(skill.priority) as any}>{skill.priority} Priority</Badge>
                      </div>
                      <div className="text-sm text-muted-foreground">Est. Time: {skill.estimatedTime}</div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Current Level: {skill.currentLevel}%</span>
                        <span>Required Level: {skill.requiredLevel}%</span>
                      </div>
                      <Progress value={skill.currentLevel} className="h-2" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>Gap: {skill.requiredLevel - skill.currentLevel}%</span>
                        <span>Target</span>
                      </div>
                    </div>

                    <div className="mt-3">
                      <p className="text-sm font-medium mb-1">Recommended Courses:</p>
                      <div className="flex flex-wrap gap-1">
                        {skill.courses.map((course, courseIndex) => (
                          <Badge key={courseIndex} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Overall Readiness Score */}
              <Card className="bg-primary/5">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Overall Job Readiness</h3>
                      <p className="text-sm text-muted-foreground">Based on current skill levels vs. requirements</p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-primary">72%</div>
                      <div className="text-sm text-muted-foreground">Ready</div>
                    </div>
                  </div>
                  <Progress value={72} className="mt-3" />
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Career Path Predictor */}
        <TabsContent value="career-paths" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                AI Career Path Predictor
              </CardTitle>
              <CardDescription>
                Machine learning analysis of your profile to suggest optimal career trajectories
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {careerPaths.map((path, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">{path.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {path.personalityFit} • {path.timeframe}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">{path.probability}%</div>
                      <div className="text-xs text-muted-foreground">Success Rate</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <div>
                      <p className="text-sm font-medium mb-1">Salary Range</p>
                      <p className="text-sm text-muted-foreground">{path.salaryRange}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-1">Key Skills Required</p>
                      <div className="flex flex-wrap gap-1">
                        {path.keySkills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm font-medium mb-2">Next Steps</p>
                    <div className="space-y-1">
                      {path.nextSteps.map((step, stepIndex) => (
                        <div key={stepIndex} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-3 w-3 text-green-600" />
                          {step}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t">
                    <Button className="w-full">
                      Start This Career Path
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </div>
                </Card>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Market Trends */}
        <TabsContent value="market-trends" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Future Job Market Predictor
              </CardTitle>
              <CardDescription>
                AI analysis of labor market data to identify emerging opportunities in Ghana's economy
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {marketTrends.map((trend, index) => {
                  const getSectorIcon = (sector: string) => {
                    switch (sector) {
                      case "Green Technology":
                        return <Leaf className="h-5 w-5 text-green-600" />
                      case "Fintech":
                        return <Smartphone className="h-5 w-5 text-blue-600" />
                      case "AgriTech":
                        return <Tractor className="h-5 w-5 text-orange-600" />
                      case "24-Hour Economy":
                        return <Moon className="h-5 w-5 text-purple-600" />
                      default:
                        return <Globe className="h-5 w-5" />
                    }
                  }

                  return (
                    <Card key={index} className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        {getSectorIcon(trend.sector)}
                        <div>
                          <h3 className="font-semibold">{trend.sector}</h3>
                          <p className="text-sm text-muted-foreground">
                            <span className={getDemandColor(trend.demandLevel)}>{trend.demandLevel} Demand</span>
                          </p>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Growth Rate</span>
                            <span className="font-medium text-green-600">+{trend.growthRate}%</span>
                          </div>
                          <Progress value={trend.growthRate} className="h-2" />
                        </div>

                        <div>
                          <p className="text-sm font-medium mb-1">Emerging Skills</p>
                          <div className="flex flex-wrap gap-1">
                            {trend.emergingSkills.map((skill, skillIndex) => (
                              <Badge key={skillIndex} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex justify-between items-center pt-2 border-t">
                          <span className="text-sm text-muted-foreground">Salary Impact</span>
                          <span className="text-sm font-medium text-green-600">{trend.salaryImpact}</span>
                        </div>
                      </div>
                    </Card>
                  )
                })}
              </div>

              {/* Market Insights */}
              <Card className="bg-blue-50 dark:bg-blue-950/20">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-blue-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-blue-900 dark:text-blue-100">Market Intelligence Insights</h3>
                      <p className="text-sm text-blue-800 dark:text-blue-200 mt-1">
                        Ghana's digital economy is expected to grow by 40% over the next 3 years. The 24-hour economy
                        initiative is creating new opportunities in night-shift roles across fintech, logistics, and
                        customer support sectors.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Learning Paths */}
        <TabsContent value="learning-paths" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Dynamic Learning Path Generator
              </CardTitle>
              <CardDescription>AI-curated learning journeys based on your career goals and skill gaps</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Learning Path Selection */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="p-4 cursor-pointer hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="h-5 w-5 text-yellow-600" />
                    <h3 className="font-semibold">Quick Skills Boost</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Focus on high-priority skills for immediate impact
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">3-6 months</span>
                    <Badge variant="secondary">Recommended</Badge>
                  </div>
                </Card>

                <Card className="p-4 cursor-pointer hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <Star className="h-5 w-5 text-blue-600" />
                    <h3 className="font-semibold">Career Transformation</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">
                    Complete career change with comprehensive training
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">12-18 months</span>
                    <Badge variant="outline">Intensive</Badge>
                  </div>
                </Card>

                <Card className="p-4 cursor-pointer hover:bg-accent transition-colors">
                  <div className="flex items-center gap-3 mb-2">
                    <TrendingUp className="h-5 w-5 text-green-600" />
                    <h3 className="font-semibold">Future-Ready Skills</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">Emerging technologies and market trends</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">6-12 months</span>
                    <Badge variant="secondary">Trending</Badge>
                  </div>
                </Card>
              </div>

              {/* Recommended Learning Path */}
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="text-lg">Your Personalized Learning Path</CardTitle>
                  <CardDescription>Based on your profile analysis and career goals</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Learning Modules */}
                  <div className="space-y-3">
                    {[
                      {
                        title: "React Fundamentals",
                        duration: "4 weeks",
                        status: "completed",
                        progress: 100,
                      },
                      {
                        title: "Advanced React Patterns",
                        duration: "6 weeks",
                        status: "in-progress",
                        progress: 65,
                      },
                      {
                        title: "Node.js Backend Development",
                        duration: "8 weeks",
                        status: "upcoming",
                        progress: 0,
                      },
                      {
                        title: "Database Design & Management",
                        duration: "5 weeks",
                        status: "upcoming",
                        progress: 0,
                      },
                    ].map((module, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-lg border">
                        <div className="flex-shrink-0">
                          {module.status === "completed" && <CheckCircle className="h-5 w-5 text-green-600" />}
                          {module.status === "in-progress" && <Clock className="h-5 w-5 text-blue-600" />}
                          {module.status === "upcoming" && (
                            <div className="h-5 w-5 rounded-full border-2 border-muted-foreground" />
                          )}
                        </div>

                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium">{module.title}</h4>
                            <span className="text-sm text-muted-foreground">{module.duration}</span>
                          </div>
                          {module.status !== "upcoming" && <Progress value={module.progress} className="h-1" />}
                        </div>

                        <Badge
                          variant={
                            module.status === "completed"
                              ? "default"
                              : module.status === "in-progress"
                                ? "secondary"
                                : "outline"
                          }
                          className="capitalize"
                        >
                          {module.status.replace("-", " ")}
                        </Badge>
                      </div>
                    ))}
                  </div>

                  {/* Learning Statistics */}
                  <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">68%</div>
                      <div className="text-xs text-muted-foreground">Overall Progress</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">12</div>
                      <div className="text-xs text-muted-foreground">Weeks Remaining</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">4.8</div>
                      <div className="text-xs text-muted-foreground">Avg. Rating</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
