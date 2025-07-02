"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Clock, Brain, Zap, Moon, Sun, Coffee, Target, MapPin, DollarSign, Star } from "lucide-react"
import { useState } from "react"

const energyLevels = [
  { time: "6 AM", level: 60, label: "Morning" },
  { time: "9 AM", level: 85, label: "Peak Morning" },
  { time: "12 PM", level: 75, label: "Midday" },
  { time: "3 PM", level: 65, label: "Afternoon" },
  { time: "6 PM", level: 70, label: "Evening" },
  { time: "9 PM", level: 80, label: "Night Peak" },
  { time: "12 AM", level: 45, label: "Late Night" },
  { time: "3 AM", level: 30, label: "Deep Night" },
]

const matchedJobs = [
  {
    title: "Night Shift IT Support Specialist",
    company: "TechFlow Ghana",
    location: "Accra",
    shift: "10 PM - 6 AM",
    salary: "GHS 4,200/month",
    nightAllowance: "GHS 450/month",
    compatibility: 95,
    energyMatch: "Excellent",
    skills: ["Technical Support", "Problem Solving", "Communication"],
    benefits: ["Health Insurance", "Transport Allowance", "Career Growth"],
    urgency: "High",
  },
  {
    title: "Customer Service Representative - Night",
    company: "Global Connect BPO",
    location: "Kumasi",
    shift: "11 PM - 7 AM",
    salary: "GHS 3,400/month",
    nightAllowance: "GHS 350/month",
    compatibility: 88,
    energyMatch: "Very Good",
    skills: ["Customer Service", "Communication", "Multitasking"],
    benefits: ["Flexible Schedule", "Training Programs", "Performance Bonus"],
    urgency: "Medium",
  },
  {
    title: "Security Operations Coordinator",
    company: "SafeGuard Security",
    location: "Tema",
    shift: "8 PM - 8 AM",
    salary: "GHS 3,800/month",
    nightAllowance: "GHS 400/month",
    compatibility: 82,
    energyMatch: "Good",
    skills: ["Security Management", "Surveillance", "Emergency Response"],
    benefits: ["Comprehensive Insurance", "Overtime Pay", "Training"],
    urgency: "Critical",
  },
]

export default function ShiftMatchingPage() {
  const [energyPreference, setEnergyPreference] = useState([75])
  const [flexibleSchedule, setFlexibleSchedule] = useState(true)
  const [nightOwlMode, setNightOwlMode] = useState(false)
  const [transportAvailable, setTransportAvailable] = useState(true)

  const getCompatibilityColor = (score: number) => {
    if (score >= 90) return "text-green-600"
    if (score >= 80) return "text-blue-600"
    if (score >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case "Critical":
        return "destructive"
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
          <h1 className="text-3xl font-bold">AI Shift Matching</h1>
          <p className="text-muted-foreground">
            Get personalized job recommendations based on your energy patterns and preferences
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
            <Brain className="h-3 w-3 mr-1" />
            95% Accuracy Rate
          </Badge>
        </div>
      </div>

      {/* Energy Analysis */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Your Energy Pattern
            </CardTitle>
            <CardDescription>Based on your activity and preferences, here's your daily energy curve</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {energyLevels.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {item.time.includes("PM") || (item.time.includes("AM") && Number.parseInt(item.time) <= 6) ? (
                      <Moon className="h-4 w-4 text-blue-500" />
                    ) : (
                      <Sun className="h-4 w-4 text-yellow-500" />
                    )}
                    <span className="text-sm font-medium w-16">{item.time}</span>
                    <span className="text-sm text-muted-foreground w-20">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Progress value={item.level} className="w-20" />
                    <span className="text-sm font-medium w-8">{item.level}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5" />
              Matching Preferences
            </CardTitle>
            <CardDescription>Customize your job matching criteria</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Energy Level Preference: {energyPreference[0]}%</Label>
              <Slider
                value={energyPreference}
                onValueChange={setEnergyPreference}
                max={100}
                step={5}
                className="w-full"
              />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="flexible-schedule">Flexible Schedule</Label>
              <Switch id="flexible-schedule" checked={flexibleSchedule} onCheckedChange={setFlexibleSchedule} />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="night-owl">Night Owl Mode</Label>
              <Switch id="night-owl" checked={nightOwlMode} onCheckedChange={setNightOwlMode} />
            </div>

            <div className="flex items-center justify-between">
              <Label htmlFor="transport">Transport Available</Label>
              <Switch id="transport" checked={transportAvailable} onCheckedChange={setTransportAvailable} />
            </div>

            <Button className="w-full">
              <Brain className="h-4 w-4 mr-2" />
              Update Matching Algorithm
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Matched Jobs */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Your Personalized Matches</h2>
        <div className="space-y-4">
          {matchedJobs.map((job, index) => (
            <Card key={index} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col gap-4">
                  {/* Job Header */}
                  <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-semibold">{job.title}</h3>
                        <Badge variant={getUrgencyColor(job.urgency)}>{job.urgency}</Badge>
                      </div>
                      <p className="text-muted-foreground">{job.company}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="text-right">
                        <div className={`text-2xl font-bold ${getCompatibilityColor(job.compatibility)}`}>
                          {job.compatibility}%
                        </div>
                        <div className="text-xs text-muted-foreground">Match Score</div>
                      </div>
                      <Star
                        className={`h-6 w-6 ${job.compatibility >= 90 ? "text-yellow-500 fill-current" : "text-gray-300"}`}
                      />
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>{job.shift}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4" />
                        <span>{job.salary}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <Coffee className="h-3 w-3 mr-1" />
                        Energy Match: {job.energyMatch}
                      </Badge>
                      <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                        Night Allowance: {job.nightAllowance}
                      </Badge>
                    </div>
                  </div>

                  {/* Skills and Benefits */}
                  <div className="grid gap-4 md:grid-cols-2">
                    <div>
                      <h4 className="font-medium mb-2">Required Skills</h4>
                      <div className="flex flex-wrap gap-1">
                        {job.skills.map((skill, skillIndex) => (
                          <Badge key={skillIndex} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Benefits</h4>
                      <div className="flex flex-wrap gap-1">
                        {job.benefits.map((benefit, benefitIndex) => (
                          <Badge key={benefitIndex} variant="outline" className="text-xs">
                            {benefit}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1">Apply Now</Button>
                    <Button variant="outline">Save Job</Button>
                    <Button variant="outline">Learn More</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Matching Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Your Matching Performance</CardTitle>
          <CardDescription>See how well our AI understands your preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">95%</div>
              <div className="text-sm text-muted-foreground">Match Accuracy</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-sm text-muted-foreground">Jobs Matched Today</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">3</div>
              <div className="text-sm text-muted-foreground">Applications Sent</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">2</div>
              <div className="text-sm text-muted-foreground">Interview Invites</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
