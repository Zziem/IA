"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RecentApplications } from "@/components/dashboard/recent-applications"
import { UpcomingTrainings } from "@/components/dashboard/upcoming-trainings"
import { DashboardChart } from "@/components/dashboard/chart"
import { Briefcase, Code, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Progress } from "@/components/ui/progress"
import { AIMatchingRecommendations } from "@/components/dashboard/ai-matching"
import { AchievementsCollection } from "@/components/gamification/achievements-collection"
import { ProgressTracker } from "@/components/gamification/progress-tracker"
import { Leaderboard } from "@/components/gamification/leaderboard"

export function ApprenticeDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Apprentice Dashboard</h1>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Applications</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 this month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">3 in progress</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Hours Logged</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">248</div>
            <p className="text-xs text-muted-foreground">+42 this week</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-1">
              <Star className="h-4 w-4 text-yellow-500" />
              <span>Achievements</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">5 in progress</p>
          </CardContent>
        </Card>
      </div>

      {/* AI Matching Recommendations */}
      <AIMatchingRecommendations />

      {/* Integration cards */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4 pb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Briefcase className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>Youth Employment Agency</CardTitle>
              <CardDescription>Find job opportunities and placements</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pb-2">
            <p className="text-sm text-muted-foreground">
              Access job listings, internships, and career development resources through Ghana's Youth Employment
              Agency.
            </p>
          </CardContent>
          <CardFooter className="pt-2">
            <Button asChild>
              <Link href="/dashboard/jobs">Explore Jobs</Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="overflow-hidden">
          <CardHeader className="flex flex-row items-center gap-4 pb-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
              <Code className="h-6 w-6 text-primary" />
            </div>
            <div>
              <CardTitle>1Million Coders</CardTitle>
              <CardDescription>Learn digital skills and get certified</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="pb-2">
            <p className="text-sm text-muted-foreground">
              Access digital skills training courses through Ghana's 1Million Coders initiative to boost your career
              prospects.
            </p>
          </CardContent>
          <CardFooter className="pt-2">
            <Button asChild>
              <Link href="/dashboard/digital-skills">Start Learning</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="applications">Applications</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="certifications">Certifications</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
              <CardHeader>
                <CardTitle>Progress Overview</CardTitle>
                <CardDescription>Your apprenticeship progress over time</CardDescription>
              </CardHeader>
              <CardContent>
                <DashboardChart />
              </CardContent>
            </Card>
            <Card className="lg:col-span-3">
              <CardHeader>
                <CardTitle>Recent Applications</CardTitle>
                <CardDescription>Your recent apprenticeship applications</CardDescription>
              </CardHeader>
              <CardContent>
                <RecentApplications />
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Trainings</CardTitle>
              <CardDescription>Your scheduled training sessions and workshops</CardDescription>
            </CardHeader>
            <CardContent>
              <UpcomingTrainings />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="applications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Applications</CardTitle>
              <CardDescription>Track the status of your apprenticeship applications</CardDescription>
            </CardHeader>
            <CardContent>
              <RecentApplications />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Current Training Programs</CardTitle>
              <CardDescription>Your enrolled training programs and courses</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">Web Development Fundamentals</div>
                    <div className="text-sm text-muted-foreground">65%</div>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">Python Programming</div>
                    <div className="text-sm text-muted-foreground">30%</div>
                  </div>
                  <Progress value={30} className="h-2" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-sm font-medium">Electrical Safety Workshop</div>
                    <div className="text-sm text-muted-foreground">90%</div>
                  </div>
                  <Progress value={90} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Trainings</CardTitle>
              <CardDescription>Your scheduled training sessions and workshops</CardDescription>
            </CardHeader>
            <CardContent>
              <UpcomingTrainings />
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="certifications" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Your Certifications</CardTitle>
              <CardDescription>Certifications you've earned through the program</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Introduction to Programming</h4>
                    <p className="text-sm text-muted-foreground">Issued: March 15, 2024</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Certificate
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Electrical Safety</h4>
                    <p className="text-sm text-muted-foreground">Issued: February 10, 2024</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Certificate
                  </Button>
                </div>
                <div className="flex items-center justify-between p-4 border rounded-lg">
                  <div>
                    <h4 className="font-medium">Customer Service Excellence</h4>
                    <p className="text-sm text-muted-foreground">Issued: January 5, 2024</p>
                  </div>
                  <Button variant="outline" size="sm">
                    View Certificate
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="achievements" className="space-y-4">
          <AchievementsCollection />
          <div className="grid gap-4 md:grid-cols-2">
            <ProgressTracker />
            <Leaderboard />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
