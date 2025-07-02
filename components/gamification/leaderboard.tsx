"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Trophy, Medal, Award, Crown, TrendingUp, Users, Calendar, Star } from "lucide-react"

export function Leaderboard() {
  const [selectedPeriod, setSelectedPeriod] = useState("weekly")

  const leaderboardData = {
    weekly: [
      { rank: 1, name: "Kwame Asante", avatar: "/avatars/01.png", points: 2850, change: "+2", level: 12, streak: 15 },
      { rank: 2, name: "Ama Osei", avatar: "/avatars/02.png", points: 2720, change: "+1", level: 11, streak: 12 },
      { rank: 3, name: "Kofi Mensah", avatar: "/avatars/03.png", points: 2680, change: "-1", level: 11, streak: 8 },
      { rank: 4, name: "Akosua Boateng", avatar: "/avatars/04.png", points: 2540, change: "+3", level: 10, streak: 20 },
      { rank: 5, name: "Yaw Oppong", avatar: "/avatars/05.png", points: 2480, change: "-2", level: 10, streak: 5 },
      { rank: 6, name: "Efua Adjei", avatar: "/avatars/06.png", points: 2420, change: "0", level: 9, streak: 18 },
      { rank: 7, name: "Kwaku Darko", avatar: "/avatars/07.png", points: 2380, change: "+1", level: 9, streak: 7 },
      { rank: 8, name: "Abena Frimpong", avatar: "/avatars/08.png", points: 2340, change: "-1", level: 9, streak: 14 },
      { rank: 9, name: "Kojo Antwi", avatar: "/avatars/09.png", points: 2300, change: "+2", level: 8, streak: 11 },
      { rank: 10, name: "Adwoa Gyasi", avatar: "/avatars/10.png", points: 2260, change: "-3", level: 8, streak: 6 },
    ],
    monthly: [
      { rank: 1, name: "Ama Osei", avatar: "/avatars/02.png", points: 8950, change: "+1", level: 15, streak: 28 },
      { rank: 2, name: "Kwame Asante", avatar: "/avatars/01.png", points: 8720, change: "-1", level: 14, streak: 25 },
      { rank: 3, name: "Akosua Boateng", avatar: "/avatars/04.png", points: 8540, change: "+2", level: 14, streak: 22 },
      { rank: 4, name: "Kofi Mensah", avatar: "/avatars/03.png", points: 8380, change: "-1", level: 13, streak: 19 },
      { rank: 5, name: "Efua Adjei", avatar: "/avatars/06.png", points: 8220, change: "+3", level: 13, streak: 30 },
    ],
    allTime: [
      { rank: 1, name: "Efua Adjei", avatar: "/avatars/06.png", points: 25840, change: "0", level: 25, streak: 45 },
      { rank: 2, name: "Kwame Asante", avatar: "/avatars/01.png", points: 24950, change: "0", level: 24, streak: 38 },
      { rank: 3, name: "Ama Osei", avatar: "/avatars/02.png", points: 23680, change: "+1", level: 23, streak: 42 },
      {
        rank: 4,
        name: "Akosua Boateng",
        avatar: "/avatars/04.png",
        points: 22540,
        change: "-1",
        level: 22,
        streak: 35,
      },
      { rank: 5, name: "Kofi Mensah", avatar: "/avatars/03.png", points: 21380, change: "0", level: 21, streak: 28 },
    ],
  }

  const currentUser = {
    rank: 156,
    name: "You",
    points: 1850,
    level: 8,
    streak: 12,
  }

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="h-5 w-5 text-yellow-500" />
      case 2:
        return <Medal className="h-5 w-5 text-gray-400" />
      case 3:
        return <Award className="h-5 w-5 text-amber-600" />
      default:
        return <span className="text-sm font-bold text-muted-foreground">#{rank}</span>
    }
  }

  const getChangeColor = (change: string) => {
    if (change.startsWith("+")) return "text-green-600"
    if (change.startsWith("-")) return "text-red-600"
    return "text-gray-600"
  }

  const periods = [
    { id: "weekly", label: "This Week", icon: <Calendar className="h-4 w-4" /> },
    { id: "monthly", label: "This Month", icon: <TrendingUp className="h-4 w-4" /> },
    { id: "allTime", label: "All Time", icon: <Trophy className="h-4 w-4" /> },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Rank</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">#{currentUser.rank}</div>
            <p className="text-xs text-muted-foreground">Out of 25,000 learners</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Points</CardTitle>
            <Star className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentUser.points.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Level {currentUser.level}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Learners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">25,000+</div>
            <p className="text-xs text-muted-foreground">Across Ghana</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Your Streak</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{currentUser.streak} days</div>
            <p className="text-xs text-muted-foreground">Keep it up!</p>
          </CardContent>
        </Card>
      </div>

      {/* Leaderboard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-600" />
            Leaderboard
          </CardTitle>
          <CardDescription>See how you rank against other learners in the program</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <TabsList className="grid w-full grid-cols-3">
              {periods.map((period) => (
                <TabsTrigger key={period.id} value={period.id} className="flex items-center gap-2">
                  {period.icon}
                  <span className="hidden sm:inline">{period.label}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {periods.map((period) => (
              <TabsContent key={period.id} value={period.id} className="space-y-4">
                <div className="space-y-2">
                  {leaderboardData[period.id as keyof typeof leaderboardData].map((user, index) => (
                    <div
                      key={index}
                      className={`flex items-center justify-between p-4 rounded-lg border ${
                        user.rank <= 3 ? "bg-gradient-to-r from-yellow-50 to-orange-50 border-yellow-200" : "bg-card"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex items-center justify-center w-8">{getRankIcon(user.rank)}</div>

                        <Avatar className="h-10 w-10">
                          <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <p className="font-medium">{user.name}</p>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <span>Level {user.level}</span>
                            <span>•</span>
                            <span>{user.streak} day streak</span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="font-bold">{user.points.toLocaleString()} pts</p>
                        <p className={`text-sm ${getChangeColor(user.change)}`}>{user.change !== "0" && user.change}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Current User Position */}
                <div className="border-t pt-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-blue-50 border border-blue-200">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center justify-center w-8">
                        <span className="text-sm font-bold text-blue-600">#{currentUser.rank}</span>
                      </div>

                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-blue-600 text-white">You</AvatarFallback>
                      </Avatar>

                      <div>
                        <p className="font-medium text-blue-900">{currentUser.name}</p>
                        <div className="flex items-center gap-2 text-sm text-blue-700">
                          <span>Level {currentUser.level}</span>
                          <span>•</span>
                          <span>{currentUser.streak} day streak</span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="font-bold text-blue-900">{currentUser.points.toLocaleString()} pts</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center pt-4">
                  <Button variant="outline">View Full Leaderboard</Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
