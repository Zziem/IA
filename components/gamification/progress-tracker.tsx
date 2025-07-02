"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUp, Calendar, Target, BookOpen, Award, Flame, Star } from "lucide-react"

export function ProgressTracker() {
  const userStats = {
    totalPoints: 2850,
    level: 8,
    pointsToNextLevel: 150,
    currentStreak: 12,
    longestStreak: 28,
    coursesCompleted: 6,
    totalCourses: 15,
    studyTimeThisWeek: 8.5,
    studyGoal: 10,
    achievements: 12,
    rank: 156,
    totalUsers: 25000,
  }

  const weeklyProgress = [
    { day: "Mon", hours: 2, completed: true },
    { day: "Tue", hours: 1.5, completed: true },
    { day: "Wed", hours: 2.5, completed: true },
    { day: "Thu", hours: 1, completed: true },
    { day: "Fri", hours: 1.5, completed: true },
    { day: "Sat", hours: 0, completed: false },
    { day: "Sun", hours: 0, completed: false },
  ]

  const recentAchievements = [
    { title: "Week Warrior", points: 200, date: "2 days ago" },
    { title: "Code Master", points: 500, date: "1 week ago" },
    { title: "Helpful Peer", points: 150, date: "2 weeks ago" },
  ]

  const levelProgress = (userStats.pointsToNextLevel / 500) * 100

  return (
    <div className="space-y-6">
      {/* Level and Points Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Level</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Level {userStats.level}</div>
            <div className="mt-2">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress to Level {userStats.level + 1}</span>
                <span>{userStats.pointsToNextLevel}/500</span>
              </div>
              <Progress value={100 - levelProgress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.totalPoints.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Rank #{userStats.rank} of {userStats.totalUsers.toLocaleString()}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Streak</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{userStats.currentStreak} days</div>
            <p className="text-xs text-muted-foreground">Best: {userStats.longestStreak} days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {userStats.coursesCompleted}/{userStats.totalCourses}
            </div>
            <Progress value={(userStats.coursesCompleted / userStats.totalCourses) * 100} className="mt-2 h-2" />
          </CardContent>
        </Card>
      </div>

      {/* Weekly Study Goal */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Weekly Study Goal
          </CardTitle>
          <CardDescription>Track your study time and maintain consistency</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold">
                  {userStats.studyTimeThisWeek}h / {userStats.studyGoal}h
                </p>
                <p className="text-sm text-muted-foreground">
                  {userStats.studyGoal - userStats.studyTimeThisWeek}h remaining this week
                </p>
              </div>
              <div className="text-right">
                <Badge variant={userStats.studyTimeThisWeek >= userStats.studyGoal ? "default" : "secondary"}>
                  {Math.round((userStats.studyTimeThisWeek / userStats.studyGoal) * 100)}%
                </Badge>
              </div>
            </div>
            <Progress value={(userStats.studyTimeThisWeek / userStats.studyGoal) * 100} className="h-3" />

            {/* Daily Progress */}
            <div className="grid grid-cols-7 gap-2 mt-4">
              {weeklyProgress.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="text-xs text-muted-foreground mb-1">{day.day}</div>
                  <div
                    className={`h-8 rounded flex items-center justify-center text-xs font-medium ${
                      day.completed
                        ? "bg-green-100 text-green-800 border border-green-200"
                        : "bg-gray-100 text-gray-500 border border-gray-200"
                    }`}
                  >
                    {day.hours > 0 ? `${day.hours}h` : "-"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Recent Achievements
          </CardTitle>
          <CardDescription>Your latest accomplishments and milestones</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {recentAchievements.map((achievement, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                    <Award className="h-5 w-5 text-yellow-600" />
                  </div>
                  <div>
                    <p className="font-medium">{achievement.title}</p>
                    <p className="text-sm text-muted-foreground">{achievement.date}</p>
                  </div>
                </div>
                <Badge variant="secondary">+{achievement.points} pts</Badge>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full mt-4 bg-transparent">
            View All Achievements
          </Button>
        </CardContent>
      </Card>

      {/* Study Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Learning Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Average daily study time</span>
                <span className="font-medium">1.2 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Most active day</span>
                <span className="font-medium">Wednesday</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Favorite subject</span>
                <span className="font-medium">Web Development</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Completion rate</span>
                <span className="font-medium">87%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              This Month
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Courses started</span>
                <span className="font-medium">3</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Courses completed</span>
                <span className="font-medium">2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Total study time</span>
                <span className="font-medium">34 hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Points earned</span>
                <span className="font-medium">850</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
