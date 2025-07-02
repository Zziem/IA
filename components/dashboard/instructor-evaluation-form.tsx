"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Star, ArrowLeft, Send } from "lucide-react"
import Link from "next/link"
import { useToast } from "@/hooks/use-toast"

interface InstructorEvaluationFormProps {
  instructorId: string
}

interface EvaluationCriteria {
  id: string
  category: string
  criteria: string
  description: string
}

interface EvaluationData {
  instructorId: string
  studentId: string
  programId: string
  ratings: Record<string, number>
  comments: Record<string, string>
  overallRating: number
  wouldRecommend: boolean
  strengths: string[]
  improvements: string[]
  additionalComments: string
}

const evaluationCriteria: EvaluationCriteria[] = [
  {
    id: "knowledge",
    category: "Subject Knowledge",
    criteria: "Subject Matter Expertise",
    description: "How well does the instructor demonstrate knowledge of the subject matter?",
  },
  {
    id: "communication",
    category: "Communication",
    criteria: "Clear Communication",
    description: "How effectively does the instructor communicate concepts and instructions?",
  },
  {
    id: "engagement",
    category: "Teaching Style",
    criteria: "Student Engagement",
    description: "How well does the instructor engage students and maintain interest?",
  },
  {
    id: "support",
    category: "Student Support",
    criteria: "Individual Support",
    description: "How available and helpful is the instructor for individual student needs?",
  },
  {
    id: "feedback",
    category: "Assessment",
    criteria: "Constructive Feedback",
    description: "How useful and timely is the feedback provided by the instructor?",
  },
  {
    id: "organization",
    category: "Organization",
    criteria: "Course Organization",
    description: "How well organized are the lessons and course materials?",
  },
  {
    id: "practical",
    category: "Practical Skills",
    criteria: "Hands-on Learning",
    description: "How effectively does the instructor teach practical, hands-on skills?",
  },
  {
    id: "professionalism",
    category: "Professionalism",
    criteria: "Professional Conduct",
    description: "How professional is the instructor's behavior and attitude?",
  },
]

const strengthOptions = [
  "Clear explanations",
  "Patient with students",
  "Knowledgeable about subject",
  "Good use of examples",
  "Encourages questions",
  "Provides helpful feedback",
  "Well organized",
  "Engaging teaching style",
  "Available for help",
  "Practical demonstrations",
]

const improvementOptions = [
  "More practical examples",
  "Better time management",
  "More individual attention",
  "Clearer instructions",
  "More interactive sessions",
  "Better feedback timing",
  "More course materials",
  "Improved organization",
  "More encouragement",
  "Better communication",
]

// Sample instructor data
const instructorData = {
  "inst-001": {
    id: "inst-001",
    name: "Dr. Kwame Asante",
    specialization: "Web Development",
    program: "Web Development Fundamentals",
    avatar: "/placeholder.svg?height=80&width=80",
    initials: "KA",
  },
  "inst-002": {
    id: "inst-002",
    name: "Eng. Sarah Osei",
    specialization: "Electrical Engineering",
    program: "Electrical Engineering Basics",
    avatar: "/placeholder.svg?height=80&width=80",
    initials: "SO",
  },
  "inst-003": {
    id: "inst-003",
    name: "Master John Boateng",
    specialization: "Carpentry",
    program: "Carpentry and Woodworking",
    avatar: "/placeholder.svg?height=80&width=80",
    initials: "JB",
  },
}

export function InstructorEvaluationForm({ instructorId }: InstructorEvaluationFormProps) {
  const { toast } = useToast()
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [comments, setComments] = useState<Record<string, string>>({})
  const [overallRating, setOverallRating] = useState<number>(0)
  const [wouldRecommend, setWouldRecommend] = useState<string>("")
  const [strengths, setStrengths] = useState<string[]>([])
  const [improvements, setImprovements] = useState<string[]>([])
  const [additionalComments, setAdditionalComments] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const instructor = instructorData[instructorId as keyof typeof instructorData]

  if (!instructor) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <h2 className="text-2xl font-bold">Instructor Not Found</h2>
        <p className="text-muted-foreground">The instructor you're looking for doesn't exist.</p>
        <Button asChild>
          <Link href="/dashboard/evaluations">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Evaluations
          </Link>
        </Button>
      </div>
    )
  }

  const handleRatingChange = (criteriaId: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [criteriaId]: rating }))
  }

  const handleCommentChange = (criteriaId: string, comment: string) => {
    setComments((prev) => ({ ...prev, [criteriaId]: comment }))
  }

  const handleStrengthToggle = (strength: string) => {
    setStrengths((prev) => (prev.includes(strength) ? prev.filter((s) => s !== strength) : [...prev, strength]))
  }

  const handleImprovementToggle = (improvement: string) => {
    setImprovements((prev) =>
      prev.includes(improvement) ? prev.filter((i) => i !== improvement) : [...prev, improvement],
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Validate required fields
    const missingRatings = evaluationCriteria.filter((criteria) => !ratings[criteria.id])
    if (missingRatings.length > 0) {
      toast({
        title: "Missing Ratings",
        description: "Please provide ratings for all criteria.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    if (overallRating === 0) {
      toast({
        title: "Missing Overall Rating",
        description: "Please provide an overall rating.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    if (!wouldRecommend) {
      toast({
        title: "Missing Recommendation",
        description: "Please indicate if you would recommend this instructor.",
        variant: "destructive",
      })
      setIsSubmitting(false)
      return
    }

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))

    const evaluationData: EvaluationData = {
      instructorId,
      studentId: "current-student-id", // This would come from auth context
      programId: "current-program-id", // This would come from context
      ratings,
      comments,
      overallRating,
      wouldRecommend: wouldRecommend === "yes",
      strengths,
      improvements,
      additionalComments,
    }

    console.log("Evaluation submitted:", evaluationData)

    toast({
      title: "Evaluation Submitted",
      description: "Thank you for your feedback! Your evaluation has been recorded.",
    })

    setIsSubmitting(false)
  }

  const StarRating = ({ rating, onRatingChange }: { rating: number; onRatingChange: (rating: number) => void }) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => onRatingChange(star)}
            className={`p-1 rounded-full transition-colors ${
              star <= rating ? "text-yellow-500 hover:text-yellow-600" : "text-gray-300 hover:text-gray-400"
            }`}
          >
            <Star className="h-6 w-6 fill-current" />
          </button>
        ))}
        <span className="ml-2 text-sm text-muted-foreground">{rating > 0 ? `${rating}/5` : "Not rated"}</span>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/evaluations">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Link>
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Instructor Evaluation</h1>
          <p className="text-muted-foreground">Provide feedback to help improve teaching quality</p>
        </div>
      </div>

      {/* Instructor Info */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={instructor.avatar || "/placeholder.svg"} alt={instructor.name} />
              <AvatarFallback className="text-lg">{instructor.initials}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-xl">{instructor.name}</CardTitle>
              <CardDescription className="text-base">{instructor.specialization}</CardDescription>
              <Badge variant="outline" className="mt-1">
                {instructor.program}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Detailed Criteria Ratings */}
        <Card>
          <CardHeader>
            <CardTitle>Detailed Evaluation</CardTitle>
            <CardDescription>
              Rate your instructor on each of the following criteria (1 = Poor, 5 = Excellent)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {evaluationCriteria.map((criteria) => (
              <div key={criteria.id} className="space-y-3">
                <div>
                  <Label className="text-base font-medium">{criteria.criteria}</Label>
                  <p className="text-sm text-muted-foreground">{criteria.description}</p>
                </div>
                <StarRating
                  rating={ratings[criteria.id] || 0}
                  onRatingChange={(rating) => handleRatingChange(criteria.id, rating)}
                />
                <Textarea
                  placeholder={`Optional: Provide specific comments about ${criteria.criteria.toLowerCase()}...`}
                  value={comments[criteria.id] || ""}
                  onChange={(e) => handleCommentChange(criteria.id, e.target.value)}
                  className="min-h-[80px]"
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Overall Rating */}
        <Card>
          <CardHeader>
            <CardTitle>Overall Rating</CardTitle>
            <CardDescription>Provide an overall rating for this instructor's performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <Label className="text-base font-medium">Overall Performance Rating</Label>
                <div className="mt-2">
                  <StarRating rating={overallRating} onRatingChange={setOverallRating} />
                </div>
              </div>

              <div>
                <Label className="text-base font-medium">Would you recommend this instructor to other students?</Label>
                <RadioGroup value={wouldRecommend} onValueChange={setWouldRecommend} className="mt-2">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="yes" id="recommend-yes" />
                    <Label htmlFor="recommend-yes">Yes, I would recommend</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="recommend-no" />
                    <Label htmlFor="recommend-no">No, I would not recommend</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="maybe" id="recommend-maybe" />
                    <Label htmlFor="recommend-maybe">Maybe, with some improvements</Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Strengths and Improvements */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Instructor Strengths</CardTitle>
              <CardDescription>Select the instructor's key strengths (select all that apply)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {strengthOptions.map((strength) => (
                  <div key={strength} className="flex items-center space-x-2">
                    <Checkbox
                      id={`strength-${strength}`}
                      checked={strengths.includes(strength)}
                      onCheckedChange={() => handleStrengthToggle(strength)}
                    />
                    <Label htmlFor={`strength-${strength}`} className="text-sm">
                      {strength}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Areas for Improvement</CardTitle>
              <CardDescription>Select areas where the instructor could improve (select all that apply)</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {improvementOptions.map((improvement) => (
                  <div key={improvement} className="flex items-center space-x-2">
                    <Checkbox
                      id={`improvement-${improvement}`}
                      checked={improvements.includes(improvement)}
                      onCheckedChange={() => handleImprovementToggle(improvement)}
                    />
                    <Label htmlFor={`improvement-${improvement}`} className="text-sm">
                      {improvement}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Comments */}
        <Card>
          <CardHeader>
            <CardTitle>Additional Comments</CardTitle>
            <CardDescription>Share any additional feedback or suggestions for improvement</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              placeholder="Please share any additional thoughts, suggestions, or specific examples that would help the instructor improve their teaching..."
              value={additionalComments}
              onChange={(e) => setAdditionalComments(e.target.value)}
              className="min-h-[120px]"
            />
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="flex justify-end space-x-4">
          <Button type="button" variant="outline" asChild>
            <Link href="/dashboard/evaluations">Cancel</Link>
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-foreground" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Evaluation
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  )
}
