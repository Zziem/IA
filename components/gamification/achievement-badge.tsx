"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Star, Target, Award, Crown } from "lucide-react"

export interface Achievement {
  id: string
  title: string
  description: string
  type: "bronze" | "silver" | "gold" | "platinum"
  category: "learning" | "social" | "milestone" | "special"
  points: number
  unlockedAt?: Date
  progress?: number
  maxProgress?: number
}

interface AchievementBadgeProps {
  achievement: Achievement
  size?: "sm" | "md" | "lg"
  showProgress?: boolean
}

export function AchievementBadge({ achievement, size = "md", showProgress = false }: AchievementBadgeProps) {
  const isUnlocked = !!achievement.unlockedAt

  const getIcon = () => {
    switch (achievement.category) {
      case "learning":
        return <Star className={`${size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}`} />
      case "social":
        return <Trophy className={`${size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}`} />
      case "milestone":
        return <Target className={`${size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}`} />
      case "special":
        return <Crown className={`${size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}`} />
      default:
        return <Award className={`${size === "sm" ? "h-4 w-4" : size === "lg" ? "h-8 w-8" : "h-6 w-6"}`} />
    }
  }

  const getTypeColor = () => {
    switch (achievement.type) {
      case "bronze":
        return "text-amber-600 bg-amber-50 border-amber-200"
      case "silver":
        return "text-gray-600 bg-gray-50 border-gray-200"
      case "gold":
        return "text-yellow-600 bg-yellow-50 border-yellow-200"
      case "platinum":
        return "text-purple-600 bg-purple-50 border-purple-200"
      default:
        return "text-gray-600 bg-gray-50 border-gray-200"
    }
  }

  const sizeClasses = {
    sm: "p-2",
    md: "p-4",
    lg: "p-6",
  }

  return (
    <Card className={`${getTypeColor()} ${!isUnlocked ? "opacity-50 grayscale" : ""} transition-all hover:scale-105`}>
      <CardContent className={sizeClasses[size]}>
        <div className="flex flex-col items-center text-center space-y-2">
          <div className={`${isUnlocked ? "" : "opacity-50"}`}>{getIcon()}</div>

          <div>
            <h4 className={`font-semibold ${size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base"}`}>
              {achievement.title}
            </h4>
            {size !== "sm" && (
              <p className={`text-muted-foreground ${size === "lg" ? "text-sm" : "text-xs"} mt-1`}>
                {achievement.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="text-xs">
              {achievement.points} pts
            </Badge>
            <Badge variant="outline" className="text-xs capitalize">
              {achievement.type}
            </Badge>
          </div>

          {showProgress && achievement.progress !== undefined && achievement.maxProgress && (
            <div className="w-full">
              <div className="flex justify-between text-xs text-muted-foreground mb-1">
                <span>Progress</span>
                <span>
                  {achievement.progress}/{achievement.maxProgress}
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all"
                  style={{ width: `${(achievement.progress / achievement.maxProgress) * 100}%` }}
                />
              </div>
            </div>
          )}

          {isUnlocked && achievement.unlockedAt && (
            <p className="text-xs text-muted-foreground">Unlocked {achievement.unlockedAt.toLocaleDateString()}</p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
