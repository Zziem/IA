"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Sparkles } from "lucide-react"
import Link from "next/link"
import { matchApprenticeToOpportunities, type SkillProfile, type Opportunity } from "@/lib/matching-algorithm"

// Sample apprentice profile for demonstration
const sampleApprenticeProfile: SkillProfile = {
  skills: [
    { name: "HTML", level: 4, yearsExperience: 1 },
    { name: "CSS", level: 3, yearsExperience: 1 },
    { name: "JavaScript", level: 3, yearsExperience: 0.5 },
    { name: "Communication", level: 4, yearsExperience: 2 },
    { name: "Problem Solving", level: 4, yearsExperience: 2 },
  ],
  interests: ["Web Development", "Mobile Apps", "UI/UX Design"],
  location: {
    region: "Greater Accra",
    city: "Accra",
    coordinates: {
      latitude: 5.6037,
      longitude: -0.187,
    },
  },
  education: {
    level: "shs",
    field: "General Arts",
  },
  availability: {
    startDate: new Date("2024-06-01"),
    fullTime: true,
  },
  personalityTraits: ["Collaborative", "Detail-oriented", "Creative"],
  preferredIndustries: ["Technology", "Media", "Education"],
  languages: ["English", "Twi"],
}

// Sample opportunities for demonstration
const sampleOpportunities: Opportunity[] = [
  {
    id: "app-001",
    title: "Web Development Apprentice",
    company: "Ghana Tech Solutions",
    requiredSkills: [
      { name: "HTML", level: 3, required: true },
      { name: "CSS", level: 3, required: true },
      { name: "JavaScript", level: 2, required: false },
    ],
    location: {
      region: "Greater Accra",
      city: "Accra",
      coordinates: {
        latitude: 5.6037,
        longitude: -0.187,
      },
    },
    industry: "Technology",
    duration: "12 months",
    startDate: new Date("2024-06-15"),
    stipend: "GHS 800/month",
    description:
      "Join our team to learn modern web development practices while working on real projects for clients across Ghana.",
    requiredEducation: {
      level: "shs",
    },
    workEnvironment: ["Collaborative", "Fast-paced", "Creative"],
  },
  {
    id: "app-002",
    title: "UI/UX Design Apprentice",
    company: "Accra Digital Agency",
    requiredSkills: [
      { name: "Design Thinking", level: 3, required: true },
      { name: "Sketching", level: 3, required: true },
      { name: "HTML", level: 2, required: false },
      { name: "CSS", level: 2, required: false },
    ],
    location: {
      region: "Greater Accra",
      city: "Accra",
      coordinates: {
        latitude: 5.6057,
        longitude: -0.189,
      },
    },
    industry: "Technology",
    duration: "9 months",
    startDate: new Date("2024-07-01"),
    stipend: "GHS 750/month",
    description: "Learn UI/UX design principles and practices while working on real projects for clients.",
    requiredEducation: {
      level: "shs",
    },
    workEnvironment: ["Creative", "User-focused", "Collaborative"],
  },
  {
    id: "app-003",
    title: "Mobile App Development Apprentice",
    company: "TechHub Ghana",
    requiredSkills: [
      { name: "JavaScript", level: 3, required: true },
      { name: "Problem Solving", level: 4, required: true },
      { name: "React Native", level: 1, required: false },
    ],
    location: {
      region: "Greater Accra",
      city: "Tema",
      coordinates: {
        latitude: 5.6698,
        longitude: -0.0167,
      },
    },
    industry: "Technology",
    duration: "12 months",
    startDate: new Date("2024-06-01"),
    stipend: "GHS 850/month",
    description: "Join our mobile development team to learn app development for iOS and Android platforms.",
    requiredEducation: {
      level: "shs",
    },
    workEnvironment: ["Innovative", "Collaborative", "Fast-paced"],
  },
  {
    id: "app-004",
    title: "Digital Marketing Apprentice",
    company: "Ghana Media Group",
    requiredSkills: [
      { name: "Communication", level: 4, required: true },
      { name: "Social Media", level: 3, required: true },
      { name: "Content Creation", level: 3, required: false },
    ],
    location: {
      region: "Greater Accra",
      city: "Accra",
      coordinates: {
        latitude: 5.6037,
        longitude: -0.187,
      },
    },
    industry: "Media",
    duration: "6 months",
    startDate: new Date("2024-07-15"),
    stipend: "GHS 700/month",
    description: "Learn digital marketing strategies and implementation while working with our media clients.",
    requiredEducation: {
      level: "shs",
    },
    workEnvironment: ["Creative", "Fast-paced", "Results-oriented"],
  },
  {
    id: "app-005",
    title: "Educational Technology Apprentice",
    company: "EduTech Ghana",
    requiredSkills: [
      { name: "HTML", level: 3, required: true },
      { name: "CSS", level: 3, required: true },
      { name: "Communication", level: 4, required: true },
    ],
    location: {
      region: "Greater Accra",
      city: "Accra",
      coordinates: {
        latitude: 5.6037,
        longitude: -0.187,
      },
    },
    industry: "Education",
    duration: "12 months",
    startDate: new Date("2024-06-01"),
    stipend: "GHS 800/month",
    description: "Help develop educational technology solutions for schools across Ghana.",
    requiredEducation: {
      level: "shs",
    },
    workEnvironment: ["Collaborative", "Impact-driven", "Innovative"],
  },
]

export function AIMatchingRecommendations() {
  const [matches, setMatches] = useState<Array<Opportunity & { matchScore: number; matchDetails: any }>>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API call to get matches
    const loadMatches = async () => {
      setIsLoading(true)

      // In a real implementation, this would be an API call to get the user's profile and available opportunities
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate network delay

      const matchResults = matchApprenticeToOpportunities(sampleApprenticeProfile, sampleOpportunities)

      // Combine match results with opportunity details
      const matchedOpportunities = matchResults.map((match) => {
        const opportunity = sampleOpportunities.find((opp) => opp.id === match.opportunityId)
        return {
          ...opportunity!,
          matchScore: match.score * 100, // Convert to percentage
          matchDetails: match.matchDetails,
        }
      })

      setMatches(matchedOpportunities)
      setIsLoading(false)
    }

    loadMatches()
  }, [])

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              AI-Powered Matches
            </CardTitle>
            <CardDescription>Personalized apprenticeship recommendations based on your profile</CardDescription>
          </div>
          <Button variant="outline" size="sm">
            Refresh Matches
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex animate-pulse flex-col space-y-3 rounded-lg border p-4">
                <div className="h-4 w-3/4 rounded bg-muted"></div>
                <div className="h-3 w-1/2 rounded bg-muted"></div>
                <div className="h-3 w-1/4 rounded bg-muted"></div>
                <div className="h-6 w-full rounded bg-muted"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {matches.slice(0, 3).map((match) => (
              <div key={match.id} className="rounded-lg border p-4">
                <div className="mb-2 flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold">{match.title}</h3>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Building2 className="mr-1 h-4 w-4" />
                      {match.company}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="mr-1 h-4 w-4" />
                      {match.location.city}, {match.location.region}
                    </div>
                  </div>
                  <Badge className="bg-primary/20 text-primary">{match.matchScore.toFixed(0)}% Match</Badge>
                </div>

                <div className="mt-3 space-y-2">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span>Skills Match</span>
                      <span>{(match.matchDetails.skillsMatch * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={match.matchDetails.skillsMatch * 100} className="h-1.5" />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span>Location Match</span>
                      <span>{(match.matchDetails.locationMatch * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={match.matchDetails.locationMatch * 100} className="h-1.5" />
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-xs">
                      <span>Interest Match</span>
                      <span>{(match.matchDetails.interestMatch * 100).toFixed(0)}%</span>
                    </div>
                    <Progress value={match.matchDetails.interestMatch * 100} className="h-1.5" />
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <Button asChild size="sm">
                    <Link href={`/dashboard/apprenticeships/${match.id}`}>View Details</Link>
                  </Button>
                </div>
              </div>
            ))}

            <div className="mt-4 text-center">
              <Button variant="outline" asChild>
                <Link href="/dashboard/apprenticeships">View All Matches</Link>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
