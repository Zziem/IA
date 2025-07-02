// Types for the matching algorithm
export interface SkillProfile {
  skills: {
    name: string
    level: number // 1-5 scale
    yearsExperience?: number
  }[]
  interests: string[]
  location: {
    region: string
    city: string
    coordinates?: {
      latitude: number
      longitude: number
    }
  }
  education: {
    level: string
    field?: string
  }
  availability: {
    startDate: Date
    fullTime: boolean
  }
  personalityTraits?: string[]
  preferredIndustries?: string[]
  languages?: string[]
}

export interface Opportunity {
  id: string
  title: string
  company: string
  requiredSkills: {
    name: string
    level: number // 1-5 scale
    required: boolean
  }[]
  location: {
    region: string
    city: string
    coordinates?: {
      latitude: number
      longitude: number
    }
  }
  industry: string
  duration: string
  startDate: Date
  stipend: string
  description: string
  requiredEducation?: {
    level: string
    field?: string
  }
  requiredLanguages?: string[]
  workEnvironment?: string[]
}

export interface MatchResult {
  opportunityId: string
  score: number
  matchDetails: {
    skillsMatch: number
    locationMatch: number
    educationMatch: number
    availabilityMatch: number
    interestMatch: number
  }
}

// AI-powered matching algorithm
export function matchApprenticeToOpportunities(
  apprenticeProfile: SkillProfile,
  opportunities: Opportunity[],
): MatchResult[] {
  // Calculate match scores for each opportunity
  const matches = opportunities.map((opportunity) => {
    // Skills matching (weighted heavily)
    const skillsMatch = calculateSkillsMatch(apprenticeProfile.skills, opportunity.requiredSkills)

    // Location matching
    const locationMatch = calculateLocationMatch(apprenticeProfile.location, opportunity.location)

    // Education matching
    const educationMatch = calculateEducationMatch(
      apprenticeProfile.education,
      opportunity.requiredEducation || { level: "None" },
    )

    // Availability matching
    const availabilityMatch = calculateAvailabilityMatch(
      apprenticeProfile.availability.startDate,
      opportunity.startDate,
    )

    // Interest and industry matching
    const interestMatch = calculateInterestMatch(
      apprenticeProfile.interests,
      apprenticeProfile.preferredIndustries || [],
      opportunity.industry,
      opportunity.workEnvironment || [],
    )

    // Calculate weighted total score
    const totalScore =
      skillsMatch * 0.4 + locationMatch * 0.2 + educationMatch * 0.15 + availabilityMatch * 0.15 + interestMatch * 0.1

    return {
      opportunityId: opportunity.id,
      score: totalScore,
      matchDetails: {
        skillsMatch,
        locationMatch,
        educationMatch,
        availabilityMatch,
        interestMatch,
      },
    }
  })

  // Sort by score in descending order
  return matches.sort((a, b) => b.score - a.score)
}

// Helper functions for matching algorithm
function calculateSkillsMatch(
  apprenticeSkills: SkillProfile["skills"],
  requiredSkills: Opportunity["requiredSkills"],
): number {
  if (requiredSkills.length === 0) return 1.0

  let totalScore = 0
  let requiredSkillsCount = 0

  // Check each required skill
  for (const requiredSkill of requiredSkills) {
    const apprenticeSkill = apprenticeSkills.find(
      (skill) => skill.name.toLowerCase() === requiredSkill.name.toLowerCase(),
    )

    if (requiredSkill.required) requiredSkillsCount++

    if (apprenticeSkill) {
      // Calculate how well the apprentice's skill level matches the required level
      const levelMatch = 1 - Math.min(Math.abs(apprenticeSkill.level - requiredSkill.level) / 4, 1)
      totalScore += levelMatch * (requiredSkill.required ? 2 : 1)
    } else if (requiredSkill.required) {
      // Missing a required skill is a significant penalty
      totalScore -= 0.5
    }
  }

  // Normalize score between 0 and 1
  const maxPossibleScore = requiredSkills.reduce((sum, skill) => sum + (skill.required ? 2 : 1), 0)

  return Math.max(0, Math.min(totalScore / maxPossibleScore, 1))
}

function calculateLocationMatch(
  apprenticeLocation: SkillProfile["location"],
  opportunityLocation: Opportunity["location"],
): number {
  // Exact city match
  if (apprenticeLocation.city.toLowerCase() === opportunityLocation.city.toLowerCase()) {
    return 1.0
  }

  // Same region
  if (apprenticeLocation.region.toLowerCase() === opportunityLocation.region.toLowerCase()) {
    return 0.8
  }

  // If coordinates are available, calculate distance-based match
  if (apprenticeLocation.coordinates && opportunityLocation.coordinates) {
    const distance = calculateDistance(apprenticeLocation.coordinates, opportunityLocation.coordinates)

    // Score based on distance (closer is better)
    if (distance < 10) return 0.9 // Within 10km
    if (distance < 30) return 0.7 // Within 30km
    if (distance < 50) return 0.5 // Within 50km
    if (distance < 100) return 0.3 // Within 100km
    return 0.1 // More than 100km away
  }

  // Different regions
  return 0.2
}

function calculateDistance(
  coord1: { latitude: number; longitude: number },
  coord2: { latitude: number; longitude: number },
): number {
  // Haversine formula to calculate distance between two coordinates
  const R = 6371 // Earth's radius in km
  const dLat = ((coord2.latitude - coord1.latitude) * Math.PI) / 180
  const dLon = ((coord2.longitude - coord1.longitude) * Math.PI) / 180

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((coord1.latitude * Math.PI) / 180) *
      Math.cos((coord2.latitude * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function calculateEducationMatch(
  apprenticeEducation: SkillProfile["education"],
  requiredEducation: Opportunity["requiredEducation"] & { level: string },
): number {
  // Education levels in ascending order
  const educationLevels = ["none", "primary", "jhs", "shs", "certificate", "diploma", "bachelor", "master", "doctorate"]

  const apprenticeLevelIndex = educationLevels.indexOf(apprenticeEducation.level.toLowerCase())
  const requiredLevelIndex = educationLevels.indexOf(requiredEducation.level.toLowerCase())

  // If apprentice education level is higher than required, perfect match
  if (apprenticeLevelIndex >= requiredLevelIndex) {
    // If fields match or no specific field required, perfect match
    if (
      !requiredEducation.field ||
      !apprenticeEducation.field ||
      apprenticeEducation.field.toLowerCase() === requiredEducation.field.toLowerCase()
    ) {
      return 1.0
    }
    // Field mismatch but level is sufficient
    return 0.8
  }

  // Education level is lower than required
  return Math.max(0, 0.5 - (requiredLevelIndex - apprenticeLevelIndex) * 0.1)
}

function calculateAvailabilityMatch(apprenticeStartDate: Date, opportunityStartDate: Date): number {
  // Calculate difference in days
  const timeDiff = Math.abs(opportunityStartDate.getTime() - apprenticeStartDate.getTime())
  const daysDiff = Math.ceil(timeDiff / (1000 * 3600 * 24))

  // Score based on how close the start dates are
  if (daysDiff === 0) return 1.0 // Exact match
  if (daysDiff <= 7) return 0.9 // Within a week
  if (daysDiff <= 14) return 0.8 // Within two weeks
  if (daysDiff <= 30) return 0.7 // Within a month
  if (daysDiff <= 60) return 0.5 // Within two months
  if (daysDiff <= 90) return 0.3 // Within three months
  return 0.1 // More than three months difference
}

function calculateInterestMatch(
  interests: string[],
  preferredIndustries: string[],
  industry: string,
  workEnvironment: string[],
): number {
  let matchCount = 0
  const totalFactors = 2 // Industry match and work environment match

  // Check if the opportunity's industry matches any of the apprentice's interests or preferred industries
  const industryMatches = [...interests, ...preferredIndustries].some((item) =>
    industry.toLowerCase().includes(item.toLowerCase()),
  )

  if (industryMatches) matchCount += 1

  // Check if any work environment factors match interests
  const environmentMatches = workEnvironment.some((factor) =>
    interests.some((interest) => factor.toLowerCase().includes(interest.toLowerCase())),
  )

  if (environmentMatches) matchCount += 1

  return matchCount / totalFactors
}
