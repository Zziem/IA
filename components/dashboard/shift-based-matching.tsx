"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, Moon, Sun, Calendar, MapPin, Building2, Sparkles, User, Zap, Target, TrendingUp } from "lucide-react"
import Link from "next/link"

// Sample user shift preferences
const userShiftProfile = {
  preferredShifts: ["night", "flexible"],
  availability: {
    monday: { morning: false, afternoon: true, night: true },
    tuesday: { morning: false, afternoon: true, night: true },
    wednesday: { morning: false, afternoon: false, night: true },
    thursday: { morning: false, afternoon: true, night: true },
    friday: { morning: false, afternoon: true, night: false },
    saturday: { morning: true, afternoon: true, night: false },
    sunday: { morning: true, afternoon: false, night: false },
  },
  location: "Accra",
  transportMode: "public",
  nightShiftExperience: true,
  shiftFlexibility: 85,
  energyLevels: {
    morning: 60,
    afternoon: 75,
    night: 90,
  },
}

// AI-powered shift matches
const shiftMatches = [
  {
    id: "match-001",
    jobTitle: "BPO Customer Service Representative",
    company: "Ghana Call Center Solutions",
    shift: "night",
    shiftTime: "10:00 PM - 6:00 AM",
    matchScore: 95,
    location: "Accra",
    distance: "2.3 km",
    salary: "GHS 2,200/month",
    nightAllowance: "GHS 300/month",
    matchReasons: [
      "Perfect night shift alignment",
      "High energy levels during night hours",
      "Previous night shift experience",
      "Excellent location match",
    ],
    energyAlignment: 90,
    scheduleCompatibility: 100,
    locationScore: 95,
    experienceMatch: 85,
    urgency: "high",
    startDate: "2024-02-15",
  },
  {
    id: "match-002",
    jobTitle: "Data Center Technician",
    company: "Ghana Data Center",
    shift: "flexible",
    shiftTime: "Rotating 8-hour shifts",
    matchScore: 88,
    location: "East Legon",
    distance: "4.7 km",
    salary: "GHS 2,800/month",
    nightAllowance: "GHS 500/month",
    matchReasons: [
      "Flexible shift preference match",
      "Technical skills alignment",
      "Good compensation package",
      "Career growth potential",
    ],
    energyAlignment: 85,
    scheduleCompatibility: 90,
    locationScore: 80,
    experienceMatch: 92,
    urgency: "medium",
    startDate: "2024-03-01",
  },
  {
    id: "match-003",
    jobTitle: "Security Operations Specialist",
    company: "SecureGuard Ghana",
    shift: "night",
    shiftTime: "8:00 PM - 6:00 AM",
    matchScore: 82,
    location: "Tema",
    distance: "12.1 km",
    salary: "GHS 1,800/month",
    nightAllowance: "GHS 250/month",
    matchReasons: [
      "Night shift preference match",
      "Security interest alignment",
      "Steady employment opportunity",
      "Professional development",
    ],
    energyAlignment: 88,
    scheduleCompatibility: 95,
    locationScore: 65,
    experienceMatch: 75,
    urgency: "medium",
    startDate: "2024-02-20",
  },
]

export function ShiftBasedMatching() {
  const [isAnalyzing, setIsAnalyzing] = useState(true)
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null)

  useEffect(() => {
    // Simulate AI analysis
    const timer = setTimeout(() => {
      setIsAnalyzing(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  const getShiftIcon = (shift: string) => {
    switch (shift) {
      case "night":
        return Moon
      case "day":
        return Sun
      case "flexible":
        return Clock
      case "rotating":
        return Calendar
      default:
        return Clock
    }
  }

  const getMatchScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-gray-600"
  }

  return (
    <div className="space-y-6">
      {/* AI Analysis Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI-Powered Shift Matching
              </CardTitle>
              <CardDescription>
                Personalized job matches based on your shift preferences, energy levels, and availability
              </CardDescription>
            </div>
            <Button variant="outline" size="sm" disabled={isAnalyzing}>
              {isAnalyzing ? "Analyzing..." : "Refresh Analysis"}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {isAnalyzing ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Zap className="h-4 w-4 animate-pulse" />
                Analyzing your shift preferences and energy patterns...
              </div>
              <Progress value={75} className="h-2" />
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Best Match Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{shiftMatches.length}</div>
                <div className="text-sm text-muted-foreground">Compatible Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">90%</div>
                <div className="text-sm text-muted-foreground">Night Energy Level</div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="matches" className="space-y-4">
        <TabsList>
          <TabsTrigger value="matches">Top Matches</TabsTrigger>
          <TabsTrigger value="profile">Shift Profile</TabsTrigger>
          <TabsTrigger value="analytics">Match Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="matches" className="space-y-4">
          {isAnalyzing ? (
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Card key={i} className="animate-pulse">
                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                      <div className="h-3 bg-muted rounded w-2/3"></div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {shiftMatches.map((match) => {
                const ShiftIcon = getShiftIcon(match.shift)
                return (
                  <Card
                    key={match.id}
                    className={`cursor-pointer transition-all ${
                      selectedMatch === match.id ? "ring-2 ring-primary" : ""
                    }`}
                    onClick={() => setSelectedMatch(match.id)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <ShiftIcon className="h-5 w-5 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{match.jobTitle}</CardTitle>
                            <div className="flex items-center text-sm text-muted-foreground">
                              <Building2 className="mr-1 h-3 w-3" />
                              {match.company}
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold ${getMatchScoreColor(match.matchScore)}`}>
                            {match.matchScore}%
                          </div>
                          <div className="text-xs text-muted-foreground">Match Score</div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="grid gap-4 md:grid-cols-2">
                        <div className="space-y-3">
                          <div className="flex items-center text-sm">
                            <Clock className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="font-medium">{match.shiftTime}</span>
                          </div>
                          <div className="flex items-center text-sm">
                            <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span>
                              {match.location} ({match.distance})
                            </span>
                          </div>
                          <div className="flex items-center text-sm">
                            <Target className="mr-2 h-4 w-4 text-muted-foreground" />
                            <span className="font-medium text-green-600">
                              {match.salary} + {match.nightAllowance}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <div className="text-sm font-medium">Match Breakdown:</div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Energy Alignment</span>
                              <span>{match.energyAlignment}%</span>
                            </div>
                            <Progress value={match.energyAlignment} className="h-1" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Schedule Compatibility</span>
                              <span>{match.scheduleCompatibility}%</span>
                            </div>
                            <Progress value={match.scheduleCompatibility} className="h-1" />
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span>Location Score</span>
                              <span>{match.locationScore}%</span>
                            </div>
                            <Progress value={match.locationScore} className="h-1" />
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="text-sm font-medium mb-2">Why this matches you:</div>
                        <div className="grid gap-1 md:grid-cols-2">
                          {match.matchReasons.map((reason, index) => (
                            <div key={index} className="flex items-center text-xs text-muted-foreground">
                              <div className="w-1 h-1 bg-primary rounded-full mr-2" />
                              {reason}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t">
                        <div className="flex items-center gap-2">
                          <Badge variant={match.urgency === "high" ? "destructive" : "secondary"}>
                            {match.urgency} priority
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Starts: {new Date(match.startDate).toLocaleDateString()}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            Save Match
                          </Button>
                          <Button size="sm" asChild>
                            <Link href={`/dashboard/jobs/shift-match/${match.id}`}>Apply Now</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="profile" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Your Shift Profile
              </CardTitle>
              <CardDescription>AI analysis of your shift preferences and energy patterns</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium mb-3">Energy Levels Throughout the Day</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">Morning (6 AM - 12 PM)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={userShiftProfile.energyLevels.morning} className="w-20 h-2" />
                      <span className="text-sm font-medium">{userShiftProfile.energyLevels.morning}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sun className="h-4 w-4 text-orange-500" />
                      <span className="text-sm">Afternoon (12 PM - 6 PM)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={userShiftProfile.energyLevels.afternoon} className="w-20 h-2" />
                      <span className="text-sm font-medium">{userShiftProfile.energyLevels.afternoon}%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Moon className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Night (6 PM - 6 AM)</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Progress value={userShiftProfile.energyLevels.night} className="w-20 h-2" />
                      <span className="text-sm font-medium">{userShiftProfile.energyLevels.night}%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Weekly Availability</h4>
                <div className="grid gap-2">
                  {Object.entries(userShiftProfile.availability).map(([day, times]) => (
                    <div key={day} className="flex items-center justify-between p-2 rounded-lg bg-muted/50">
                      <span className="text-sm font-medium capitalize">{day}</span>
                      <div className="flex gap-1">
                        <Badge variant={times.morning ? "default" : "outline"} className="text-xs">
                          Morning
                        </Badge>
                        <Badge variant={times.afternoon ? "default" : "outline"} className="text-xs">
                          Afternoon
                        </Badge>
                        <Badge variant={times.night ? "default" : "outline"} className="text-xs">
                          Night
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-3">Shift Preferences</h4>
                <div className="flex flex-wrap gap-2">
                  {userShiftProfile.preferredShifts.map((shift) => (
                    <Badge key={shift} className="capitalize">
                      {shift} shift
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Match Trends
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Night Shift Matches</span>
                    <span className="font-medium">85%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Flexible Shift Matches</span>
                    <span className="font-medium">72%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Location Compatibility</span>
                    <span className="font-medium">80%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Salary Expectations</span>
                    <span className="font-medium">90%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Optimization Tips</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950">
                    <div className="text-sm font-medium text-blue-900 dark:text-blue-100">Peak Performance Window</div>
                    <div className="text-xs text-blue-700 dark:text-blue-300">
                      Your energy peaks at night (90%) - perfect for night shift roles
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950">
                    <div className="text-sm font-medium text-green-900 dark:text-green-100">High Match Potential</div>
                    <div className="text-xs text-green-700 dark:text-green-300">
                      BPO and tech roles show 95%+ compatibility with your profile
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950">
                    <div className="text-sm font-medium text-orange-900 dark:text-orange-100">Consider Expanding</div>
                    <div className="text-xs text-orange-700 dark:text-orange-300">
                      Weekend availability could increase matches by 30%
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
