"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import {
  Brain,
  Globe,
  Smartphone,
  Shield,
  Zap,
  TrendingUp,
  Clock,
  Moon,
  Calendar,
  Target,
  CheckCircle,
  ArrowRight,
} from "lucide-react"
import Link from "next/link"

const enhancementCategories = [
  {
    title: "24-Hour Economy Support",
    description: "Supporting Ghana's 24-hour economy with round-the-clock opportunities",
    icon: Clock,
    color: "bg-blue-500",
    features: [
      {
        name: "24-Hour Job Portal",
        description: "Browse 2,847+ night shift opportunities across 6 key sectors",
        href: "/dashboard/24hour-economy",
        status: "Available",
        badge: "New",
        stats: "2,847 jobs",
      },
      {
        name: "AI Shift Matching",
        description: "Intelligent job matching based on energy patterns and preferences",
        href: "/dashboard/shift-matching",
        status: "Available",
        badge: "AI",
        stats: "95% accuracy",
      },
      {
        name: "24/7 Night Support",
        description: "Round-the-clock assistance with AI chatbot and human agents",
        href: "/dashboard/night-support",
        status: "Available",
        badge: "Live",
        stats: "2min response",
      },
    ],
  },
  {
    title: "AI-Powered Matching",
    description: "Advanced algorithms for perfect apprentice-employer matches",
    icon: Brain,
    color: "bg-purple-500",
    features: [
      {
        name: "Smart Job Matching",
        description: "AI analyzes skills, preferences, and career goals",
        href: "/dashboard/ai-enhanced-matching",
        status: "Available",
        badge: "AI",
        stats: "89% success rate",
      },
      {
        name: "Predictive Analytics",
        description: "Forecast career paths and skill demands",
        href: "/dashboard/ai-enhanced-matching",
        status: "Available",
        badge: "Beta",
        stats: "12 months ahead",
      },
      {
        name: "Personalized Recommendations",
        description: "Tailored suggestions based on user behavior",
        href: "/dashboard/ai-enhanced-matching",
        status: "Available",
        badge: "Smart",
        stats: "Real-time",
      },
    ],
  },
  {
    title: "Multi-Language Platform",
    description: "Supporting Ghana's linguistic diversity",
    icon: Globe,
    color: "bg-green-500",
    features: [
      {
        name: "Local Language Support",
        description: "Twi, Ga, Ewe, Hausa, and other Ghanaian languages",
        href: "/dashboard",
        status: "In Development",
        badge: "Coming Soon",
        stats: "10+ languages",
      },
      {
        name: "Voice Navigation",
        description: "Audio instructions in local languages",
        href: "/dashboard",
        status: "Planned",
        badge: "Q2 2024",
        stats: "Voice-first",
      },
      {
        name: "Cultural Adaptation",
        description: "Culturally relevant content and examples",
        href: "/dashboard",
        status: "In Development",
        badge: "Localized",
        stats: "16 regions",
      },
    ],
  },
  {
    title: "Mobile-First Experience",
    description: "Optimized for mobile devices and low-bandwidth areas",
    icon: Smartphone,
    color: "bg-orange-500",
    features: [
      {
        name: "Progressive Web App",
        description: "Works offline and installs like a native app",
        href: "/dashboard",
        status: "Available",
        badge: "PWA",
        stats: "Offline ready",
      },
      {
        name: "SMS Integration",
        description: "Receive updates and notifications via SMS",
        href: "/dashboard",
        status: "Available",
        badge: "SMS",
        stats: "No data needed",
      },
      {
        name: "Low-Bandwidth Mode",
        description: "Optimized for slow internet connections",
        href: "/dashboard",
        status: "Available",
        badge: "Lite",
        stats: "50% less data",
      },
    ],
  },
  {
    title: "Blockchain Credentials",
    description: "Secure, verifiable digital certificates",
    icon: Shield,
    color: "bg-indigo-500",
    features: [
      {
        name: "Digital Certificates",
        description: "Tamper-proof skill and completion certificates",
        href: "/dashboard/blockchain-credentials",
        status: "Available",
        badge: "Secure",
        stats: "100% verified",
      },
      {
        name: "Skill Verification",
        description: "Employers can instantly verify credentials",
        href: "/dashboard/blockchain-credentials",
        status: "Available",
        badge: "Instant",
        stats: "Real-time",
      },
      {
        name: "Career Passport",
        description: "Portable digital record of all achievements",
        href: "/dashboard/blockchain-credentials",
        status: "Available",
        badge: "Portable",
        stats: "Lifetime access",
      },
    ],
  },
  {
    title: "IoT Skills Tracking",
    description: "Real-time monitoring of practical skills development",
    icon: Zap,
    color: "bg-yellow-500",
    features: [
      {
        name: "Smart Workshops",
        description: "IoT sensors track hands-on skill development",
        href: "/dashboard/iot-skills-tracking",
        status: "Available",
        badge: "IoT",
        stats: "Real-time data",
      },
      {
        name: "Performance Analytics",
        description: "Detailed insights into skill progression",
        href: "/dashboard/iot-skills-tracking",
        status: "Available",
        badge: "Analytics",
        stats: "Live tracking",
      },
      {
        name: "Automated Assessment",
        description: "AI-powered evaluation of practical skills",
        href: "/dashboard/iot-skills-tracking",
        status: "Available",
        badge: "Auto",
        stats: "Instant feedback",
      },
    ],
  },
]

const implementationStats = {
  totalFeatures: 18,
  completedFeatures: 15,
  inDevelopment: 2,
  planned: 1,
  userSatisfaction: 94.2,
  adoptionRate: 78.5,
}

export default function EnhancementsPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Platform Enhancements</h1>
          <p className="text-muted-foreground">Advanced features powering Ghana's digital apprenticeship ecosystem</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <TrendingUp className="h-3 w-3 mr-1" />
            94.2% User Satisfaction
          </Badge>
        </div>
      </div>

      {/* Implementation Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Implementation Progress
          </CardTitle>
          <CardDescription>Track the rollout of advanced platform features</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{implementationStats.completedFeatures}</div>
              <div className="text-sm text-muted-foreground">Features Live</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{implementationStats.inDevelopment}</div>
              <div className="text-sm text-muted-foreground">In Development</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">{implementationStats.planned}</div>
              <div className="text-sm text-muted-foreground">Planned</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">{implementationStats.adoptionRate}%</div>
              <div className="text-sm text-muted-foreground">Adoption Rate</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>
                {Math.round((implementationStats.completedFeatures / implementationStats.totalFeatures) * 100)}%
              </span>
            </div>
            <Progress value={(implementationStats.completedFeatures / implementationStats.totalFeatures) * 100} />
          </div>
        </CardContent>
      </Card>

      {/* Enhancement Categories */}
      <Tabs defaultValue="24hour" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6">
          <TabsTrigger value="24hour">24-Hour Economy</TabsTrigger>
          <TabsTrigger value="ai">AI Matching</TabsTrigger>
          <TabsTrigger value="language">Multi-Language</TabsTrigger>
          <TabsTrigger value="mobile">Mobile-First</TabsTrigger>
          <TabsTrigger value="blockchain">Blockchain</TabsTrigger>
          <TabsTrigger value="iot">IoT Tracking</TabsTrigger>
        </TabsList>

        {enhancementCategories.map((category, categoryIndex) => (
          <TabsContent
            key={categoryIndex}
            value={category.title
              .toLowerCase()
              .replace(/[^a-z]/g, "")
              .slice(0, 8)}
            className="space-y-4"
          >
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${category.color} text-white`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <CardTitle>{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {category.features.map((feature, featureIndex) => (
                    <Card key={featureIndex} className="hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between">
                            <h4 className="font-semibold">{feature.name}</h4>
                            <Badge
                              variant={feature.status === "Available" ? "default" : "secondary"}
                              className="text-xs"
                            >
                              {feature.badge}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-medium text-blue-600">{feature.stats}</span>
                            <div className="flex items-center gap-1">
                              <CheckCircle
                                className={`h-4 w-4 ${feature.status === "Available" ? "text-green-500" : "text-gray-400"}`}
                              />
                              <span className="text-xs text-muted-foreground">{feature.status}</span>
                            </div>
                          </div>
                          {feature.status === "Available" && (
                            <Link href={feature.href}>
                              <Button variant="outline" size="sm" className="w-full bg-transparent">
                                Explore Feature
                                <ArrowRight className="h-3 w-3 ml-1" />
                              </Button>
                            </Link>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Quick Access to 24-Hour Economy Features */}
      <Card className="border-blue-200 bg-blue-50 dark:bg-blue-950">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700 dark:text-blue-300">
            <Clock className="h-5 w-5" />
            24-Hour Economy Quick Access
          </CardTitle>
          <CardDescription className="text-blue-600 dark:text-blue-400">
            Jump directly to our newest features supporting Ghana's 24-hour economy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-3 md:grid-cols-3">
            <Link href="/dashboard/24hour-economy">
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4 border-blue-200 bg-transparent hover:bg-blue-100"
              >
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium">24-Hour Jobs</div>
                    <div className="text-xs text-muted-foreground">2,847 opportunities</div>
                  </div>
                </div>
              </Button>
            </Link>
            <Link href="/dashboard/shift-matching">
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4 border-blue-200 bg-transparent hover:bg-blue-100"
              >
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium">Shift Matching</div>
                    <div className="text-xs text-muted-foreground">95% accuracy</div>
                  </div>
                </div>
              </Button>
            </Link>
            <Link href="/dashboard/night-support">
              <Button
                variant="outline"
                className="w-full justify-start h-auto p-4 border-blue-200 bg-transparent hover:bg-blue-100"
              >
                <div className="flex items-center gap-3">
                  <Moon className="h-5 w-5 text-blue-600" />
                  <div className="text-left">
                    <div className="font-medium">Night Support</div>
                    <div className="text-xs text-muted-foreground">24/7 available</div>
                  </div>
                </div>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
