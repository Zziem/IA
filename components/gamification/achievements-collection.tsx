"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { AchievementBadge, type Achievement } from "./achievement-badge"
import { Trophy, Star, Target, Crown, Award } from "lucide-react"

export function AchievementsCollection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")

  const achievements: Achievement[] = [
    {
      id: "first-course",
      title: "First Steps",
      description: "Complete your first course",
      type: "bronze",
      category: "learning",
      points: 100,
      unlockedAt: new Date("2024-01-15"),
    },
    {
      id: "week-streak",
      title: "Consistent Learner",
      description: "Learn for 7 days in a row",
      type: "silver",
      category: "milestone",
      points: 250,
      unlockedAt: new Date("2024-01-22"),
    },
    {
      id: "help-others",
      title: "Helpful Peer",
      description: "Help 10 fellow learners",
      type: "gold",
      category: "social",
      points: 500,
      unlockedAt: new Date("2024-02-01"),
    },
    {
      id: "master-coder",
      title: "Code Master",
      description: "Complete all programming courses",
      type: "platinum",
      category: "special",
      points: 1000,
      progress: 8,
      maxProgress: 12,
    },
    {
      id: "early-bird",
      title: "Early Bird",
      description: "Study before 8 AM for 5 days",
      type: "bronze",
      category: "milestone",
      points: 150,
      progress: 3,
      maxProgress: 5,
    },
    {
      id: "mentor",
      title: "Mentor",
      description: "Guide 5 new learners",
      type: "gold",
      category: "social",
      points: 750,
      progress: 2,
      maxProgress: 5,
    },
  ]

  const unlockedAchievements = achievements.filter((a) => a.unlockedAt)
  const inProgressAchievements = achievements.filter((a) => !a.unlockedAt && a.progress !== undefined)
  const lockedAchievements = achievements.filter((a) => !a.unlockedAt && a.progress === undefined)

  const totalPoints = unlockedAchievements.reduce((sum, achievement) => sum + achievement.points, 0)
  const completionRate = (unlockedAchievements.length / achievements.length) * 100

  const filterAchievements = (achievements: Achievement[], category: string) => {
    if (category === "all") return achievements
    return achievements.filter((a) => a.category === category)
  }

  const categories = [
    { id: "all", label: "All", icon: <Award className="h-4 w-4" /> },
    { id: "learning", label: "Learning", icon: <Star className="h-4 w-4" /> },
    { id: "social", label: "Social", icon: <Trophy className="h-4 w-4" /> },
    { id: "milestone", label: "Milestones", icon: <Target className="h-4 w-4" /> },
    { id: "special", label: "Special", icon: <Crown className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Points</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalPoints.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">From {unlockedAchievements.length} achievements</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{Math.round(completionRate)}%</div>
            <Progress value={completionRate} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressAchievements.length}</div>
            <p className="text-xs text-muted-foreground">Keep going to unlock more!</p>
          </CardContent>
        </Card>
      </div>

      {/* Achievements Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Your Achievements</CardTitle>
          <CardDescription>Track your progress and unlock new badges as you learn</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
            <TabsList className="grid w-full grid-cols-5">
              {categories.map((category) => (
                <TabsTrigger key={category.id} value={category.id} className="flex items-center gap-2">
                  {category.icon}
                  <span className="hidden sm:inline">{category.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category.id} value={category.id} className="space-y-6">
                {/* Unlocked Achievements */}
                {filterAchievements(unlockedAchievements, category.id).length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Trophy className="h-5 w-5 text-yellow-600" />
                      Unlocked ({filterAchievements(unlockedAchievements, category.id).length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filterAchievements(unlockedAchievements, category.id).map((achievement) => (
                        <AchievementBadge key={achievement.id} achievement={achievement} />
                      ))}
                    </div>
                  </div>
                )}

                {/* In Progress Achievements */}
                {filterAchievements(inProgressAchievements, category.id).length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Star className="h-5 w-5 text-blue-600" />
                      In Progress ({filterAchievements(inProgressAchievements, category.id).length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filterAchievements(inProgressAchievements, category.id).map((achievement) => (
                        <AchievementBadge key={achievement.id} achievement={achievement} showProgress={true} />
                      ))}
                    </div>
                  </div>
                )}

                {/* Locked Achievements */}
                {filterAchievements(lockedAchievements, category.id).length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                      <Target className="h-5 w-5 text-gray-600" />
                      Locked ({filterAchievements(lockedAchievements, category.id).length})
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                      {filterAchievements(lockedAchievements, category.id).map((achievement) => (
                        <AchievementBadge key={achievement.id} achievement={achievement} />
                      ))}
                    </div>
                  </div>
                )}

                {filterAchievements(achievements, category.id).length === 0 && (
                  <div className="text-center py-8 text-muted-foreground">No achievements in this category yet.</div>
                )}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
