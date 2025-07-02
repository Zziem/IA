"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Brain,
  Target,
  TrendingUp,
  Users,
  Building2,
  ChevronRight,
  Sparkles,
  BarChart3,
  Eye,
  Settings,
  Lightbulb,
  Rocket,
  Shield,
  Globe,
} from "lucide-react"

// Advanced AI matching data structures
interface EnhancedSkillProfile {
  id: string
  name: string
  currentSkills: Array<{
    name: string
    level: number
    confidence: number
    trending: boolean
    futureRelevance: number
  }>
  learningVelocity: number
  adaptabilityScore: number
  innovationPotential: number
  culturalFit: number
  careerAspiration: string[]
  personalityVector: number[]
  cognitiveAbilities: {
    problemSolving: number
    creativity: number
    analyticalThinking: number
    emotionalIntelligence: number
  }
  futureSkillsPrediction: Array<{
    skill: string
    probability: number
    timeToAcquire: number
    marketDemand: number
  }>
}

interface FutureOpportunity {
  id: string
  title: string
  company: string
  emergingTech: string[]
  futureSkillsRequired: Array<{
    skill: string
    importance: number
    emergingTrend: boolean
  }>
  industryGrowthRate: number
  automationRisk: number
  innovationIndex: number
  sustainabilityScore: number
  globalRelevance: number
  expectedSalaryGrowth: number
}

// Sample enhanced data
const sampleEnhancedProfile: EnhancedSkillProfile = {
  id: "profile-001",
  name: "Kwame Asante",
  currentSkills: [
    { name: "JavaScript", level: 4, confidence: 0.85, trending: true, futureRelevance: 0.92 },
    { name: "React", level: 3, confidence: 0.78, trending: true, futureRelevance: 0.88 },
    { name: "Python", level: 2, confidence: 0.65, trending: true, futureRelevance: 0.95 },
    { name: "Machine Learning", level: 1, confidence: 0.45, trending: true, futureRelevance: 0.98 },
    { name: "Blockchain", level: 1, confidence: 0.35, trending: true, futureRelevance: 0.85 },
  ],
  learningVelocity: 0.82,
  adaptabilityScore: 0.78,
  innovationPotential: 0.85,
  culturalFit: 0.92,
  careerAspiration: ["AI Engineer", "Tech Entrepreneur", "Innovation Lead"],
  personalityVector: [0.8, 0.7, 0.9, 0.6, 0.8], // Big Five personality traits
  cognitiveAbilities: {
    problemSolving: 0.88,
    creativity: 0.82,
    analyticalThinking: 0.85,
    emotionalIntelligence: 0.75,
  },
  futureSkillsPrediction: [
    { skill: "Quantum Computing", probability: 0.65, timeToAcquire: 18, marketDemand: 0.78 },
    { skill: "AI Ethics", probability: 0.82, timeToAcquire: 6, marketDemand: 0.92 },
    { skill: "Sustainable Tech", probability: 0.75, timeToAcquire: 12, marketDemand: 0.88 },
    { skill: "Metaverse Development", probability: 0.58, timeToAcquire: 15, marketDemand: 0.72 },
  ],
}

const futureOpportunities: FutureOpportunity[] = [
  {
    id: "future-001",
    title: "AI-Powered Sustainable Agriculture Specialist",
    company: "GreenTech Ghana",
    emergingTech: ["AI/ML", "IoT", "Drone Technology", "Precision Agriculture"],
    futureSkillsRequired: [
      { skill: "Agricultural AI", importance: 0.95, emergingTrend: true },
      { skill: "Sustainable Farming", importance: 0.88, emergingTrend: true },
      { skill: "Data Analytics", importance: 0.82, emergingTrend: false },
    ],
    industryGrowthRate: 0.35,
    automationRisk: 0.15,
    innovationIndex: 0.92,
    sustainabilityScore: 0.98,
    globalRelevance: 0.85,
    expectedSalaryGrowth: 0.45,
  },
  {
    id: "future-002",
    title: "Quantum Computing Research Assistant",
    company: "Ghana Institute of Technology",
    emergingTech: ["Quantum Computing", "Advanced Mathematics", "Cryptography"],
    futureSkillsRequired: [
      { skill: "Quantum Algorithms", importance: 0.98, emergingTrend: true },
      { skill: "Linear Algebra", importance: 0.85, emergingTrend: false },
      { skill: "Python", importance: 0.78, emergingTrend: false },
    ],
    industryGrowthRate: 0.65,
    automationRisk: 0.05,
    innovationIndex: 0.98,
    sustainabilityScore: 0.75,
    globalRelevance: 0.95,
    expectedSalaryGrowth: 0.85,
  },
  {
    id: "future-003",
    title: "Metaverse Experience Designer",
    company: "Digital Ghana Studios",
    emergingTech: ["VR/AR", "3D Modeling", "Blockchain", "NFTs"],
    futureSkillsRequired: [
      { skill: "3D Design", importance: 0.92, emergingTrend: true },
      { skill: "VR Development", importance: 0.88, emergingTrend: true },
      { skill: "User Experience", importance: 0.82, emergingTrend: false },
    ],
    industryGrowthRate: 0.55,
    automationRisk: 0.25,
    innovationIndex: 0.88,
    sustainabilityScore: 0.65,
    globalRelevance: 0.78,
    expectedSalaryGrowth: 0.65,
  },
]

export function AIEnhancedMatchingSystem() {
  const [matchingPreferences, setMatchingPreferences] = useState({
    prioritizeFutureSkills: true,
    includeEmergingTech: true,
    considerAutomationRisk: true,
    weightSustainability: true,
    globalOpportunities: false,
  })
  const [confidenceThreshold, setConfidenceThreshold] = useState([75])
  const [timeHorizon, setTimeHorizon] = useState([24]) // months
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const runAdvancedMatching = () => {
    setIsAnalyzing(true)
    setTimeout(() => setIsAnalyzing(false), 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Brain className="h-8 w-8 text-primary" />
            AI-Enhanced Matching System
          </h1>
          <p className="text-muted-foreground">
            Next-generation AI matching with predictive analytics and future skills forecasting
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Settings className="h-4 w-4" />
            Configure AI
          </Button>
          <Button onClick={runAdvancedMatching} disabled={isAnalyzing} className="flex items-center gap-2">
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Run Advanced Match
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="enhanced-profile" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="enhanced-profile">Enhanced Profile</TabsTrigger>
          <TabsTrigger value="future-opportunities">Future Opportunities</TabsTrigger>
          <TabsTrigger value="skills-prediction">Skills Prediction</TabsTrigger>
          <TabsTrigger value="matching-config">Matching Config</TabsTrigger>
          <TabsTrigger value="ai-insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="enhanced-profile" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  Enhanced Apprentice Profile
                </CardTitle>
                <CardDescription>AI-powered comprehensive skill and personality analysis</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src="/placeholder.svg?height=48&width=48" />
                    <AvatarFallback>KA</AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{sampleEnhancedProfile.name}</div>
                    <div className="text-sm text-muted-foreground">Aspiring AI Engineer</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Learning Velocity</span>
                      <span className="text-sm text-green-600">
                        {Math.round(sampleEnhancedProfile.learningVelocity * 100)}%
                      </span>
                    </div>
                    <Progress value={sampleEnhancedProfile.learningVelocity * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Adaptability Score</span>
                      <span className="text-sm text-blue-600">
                        {Math.round(sampleEnhancedProfile.adaptabilityScore * 100)}%
                      </span>
                    </div>
                    <Progress value={sampleEnhancedProfile.adaptabilityScore * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Innovation Potential</span>
                      <span className="text-sm text-purple-600">
                        {Math.round(sampleEnhancedProfile.innovationPotential * 100)}%
                      </span>
                    </div>
                    <Progress value={sampleEnhancedProfile.innovationPotential * 100} className="h-2" />
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Cultural Fit</span>
                      <span className="text-sm text-orange-600">
                        {Math.round(sampleEnhancedProfile.culturalFit * 100)}%
                      </span>
                    </div>
                    <Progress value={sampleEnhancedProfile.culturalFit * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  Cognitive Abilities Analysis
                </CardTitle>
                <CardDescription>AI-assessed cognitive strengths and capabilities</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {Object.entries(sampleEnhancedProfile.cognitiveAbilities).map(([ability, score]) => (
                  <div key={ability} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize">
                        {ability.replace(/([A-Z])/g, " $1").trim()}
                      </span>
                      <span className="text-sm font-semibold">{Math.round(score * 100)}%</span>
                    </div>
                    <Progress value={score * 100} className="h-2" />
                  </div>
                ))}
                <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="text-sm font-medium text-blue-900">AI Recommendation</div>
                  <div className="text-sm text-blue-700 mt-1">
                    Strong analytical and problem-solving abilities suggest excellent fit for technical roles requiring
                    systematic thinking and innovation.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="h-5 w-5" />
                Current Skills with Future Relevance
              </CardTitle>
              <CardDescription>Skills analysis with AI-predicted future market relevance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {sampleEnhancedProfile.currentSkills.map((skill) => (
                  <div key={skill.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {skill.name}
                          {skill.trending && <TrendingUp className="h-4 w-4 text-green-500" />}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          Level {skill.level}/5 • {Math.round(skill.confidence * 100)}% confidence
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium">Future Relevance</div>
                      <div className="text-lg font-bold text-green-600">{Math.round(skill.futureRelevance * 100)}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="future-opportunities" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Rocket className="h-5 w-5" />
                Future-Ready Opportunities
              </CardTitle>
              <CardDescription>Emerging roles and opportunities aligned with future market trends</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {futureOpportunities.map((opportunity) => (
                  <div key={opportunity.id} className="p-4 border rounded-lg space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold">{opportunity.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Building2 className="h-4 w-4" />
                          {opportunity.company}
                        </div>
                      </div>
                      <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">Future Role</Badge>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {opportunity.emergingTech.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Growth Rate</div>
                        <div className="font-semibold text-green-600">
                          +{Math.round(opportunity.industryGrowthRate * 100)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Automation Risk</div>
                        <div
                          className={`font-semibold ${
                            opportunity.automationRisk < 0.3
                              ? "text-green-600"
                              : opportunity.automationRisk < 0.6
                                ? "text-yellow-600"
                                : "text-red-600"
                          }`}
                        >
                          {Math.round(opportunity.automationRisk * 100)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Innovation Index</div>
                        <div className="font-semibold text-purple-600">
                          {Math.round(opportunity.innovationIndex * 100)}%
                        </div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Salary Growth</div>
                        <div className="font-semibold text-blue-600">
                          +{Math.round(opportunity.expectedSalaryGrowth * 100)}%
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Globe className="h-4 w-4 text-blue-500" />
                          <span className="text-sm">
                            Global Relevance: {Math.round(opportunity.globalRelevance * 100)}%
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield className="h-4 w-4 text-green-500" />
                          <span className="text-sm">
                            Sustainability: {Math.round(opportunity.sustainabilityScore * 100)}%
                          </span>
                        </div>
                      </div>
                      <Button size="sm" className="flex items-center gap-1">
                        View Details <ChevronRight className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="skills-prediction" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Future Skills Prediction
              </CardTitle>
              <CardDescription>AI-powered prediction of skills you're likely to develop</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {sampleEnhancedProfile.futureSkillsPrediction.map((prediction) => (
                  <div key={prediction.skill} className="p-4 border rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-medium">{prediction.skill}</h4>
                        <div className="text-sm text-muted-foreground">
                          Estimated time to acquire: {prediction.timeToAcquire} months
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Acquisition Probability</div>
                        <div className="text-lg font-bold text-blue-600">
                          {Math.round(prediction.probability * 100)}%
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Market Demand</span>
                        <span>{Math.round(prediction.marketDemand * 100)}%</span>
                      </div>
                      <Progress value={prediction.marketDemand * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="matching-config" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                AI Matching Configuration
              </CardTitle>
              <CardDescription>Customize the AI matching algorithm parameters</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="future-skills">Prioritize Future Skills</Label>
                    <div className="text-sm text-muted-foreground">Weight emerging skills higher in matching</div>
                  </div>
                  <Switch
                    id="future-skills"
                    checked={matchingPreferences.prioritizeFutureSkills}
                    onCheckedChange={(checked) =>
                      setMatchingPreferences((prev) => ({ ...prev, prioritizeFutureSkills: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="emerging-tech">Include Emerging Technologies</Label>
                    <div className="text-sm text-muted-foreground">Consider roles in emerging tech sectors</div>
                  </div>
                  <Switch
                    id="emerging-tech"
                    checked={matchingPreferences.includeEmergingTech}
                    onCheckedChange={(checked) =>
                      setMatchingPreferences((prev) => ({ ...prev, includeEmergingTech: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="automation-risk">Consider Automation Risk</Label>
                    <div className="text-sm text-muted-foreground">Factor in job automation resistance</div>
                  </div>
                  <Switch
                    id="automation-risk"
                    checked={matchingPreferences.considerAutomationRisk}
                    onCheckedChange={(checked) =>
                      setMatchingPreferences((prev) => ({ ...prev, considerAutomationRisk: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="sustainability">Weight Sustainability</Label>
                    <div className="text-sm text-muted-foreground">Prioritize environmentally conscious roles</div>
                  </div>
                  <Switch
                    id="sustainability"
                    checked={matchingPreferences.weightSustainability}
                    onCheckedChange={(checked) =>
                      setMatchingPreferences((prev) => ({ ...prev, weightSustainability: checked }))
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="global-opportunities">Global Opportunities</Label>
                    <div className="text-sm text-muted-foreground">Include international remote opportunities</div>
                  </div>
                  <Switch
                    id="global-opportunities"
                    checked={matchingPreferences.globalOpportunities}
                    onCheckedChange={(checked) =>
                      setMatchingPreferences((prev) => ({ ...prev, globalOpportunities: checked }))
                    }
                  />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Confidence Threshold: {confidenceThreshold[0]}%</Label>
                  <div className="text-sm text-muted-foreground mb-2">
                    Minimum confidence level for skill assessments
                  </div>
                  <Slider
                    value={confidenceThreshold}
                    onValueChange={setConfidenceThreshold}
                    max={100}
                    min={0}
                    step={5}
                    className="w-full"
                  />
                </div>

                <div>
                  <Label>Time Horizon: {timeHorizon[0]} months</Label>
                  <div className="text-sm text-muted-foreground mb-2">Planning horizon for career development</div>
                  <Slider
                    value={timeHorizon}
                    onValueChange={setTimeHorizon}
                    max={60}
                    min={6}
                    step={6}
                    className="w-full"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="ai-insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="h-5 w-5" />
                  AI-Generated Insights
                </CardTitle>
                <CardDescription>Machine learning insights and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="font-medium text-blue-900">Career Path Optimization</div>
                  <div className="text-sm text-blue-700 mt-1">
                    Based on your learning velocity and skill progression, focusing on AI/ML skills will yield 340%
                    higher career growth potential over the next 3 years.
                  </div>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-medium text-green-900">Market Opportunity</div>
                  <div className="text-sm text-green-700 mt-1">
                    The intersection of your current skills and emerging sustainable technology sector shows 85% match
                    probability with high-growth opportunities.
                  </div>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="font-medium text-purple-900">Innovation Potential</div>
                  <div className="text-sm text-purple-700 mt-1">
                    Your cognitive profile suggests strong potential for breakthrough innovations in agricultural
                    technology and sustainable development sectors.
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Predictive Analytics
                </CardTitle>
                <CardDescription>Data-driven predictions and forecasts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Success Probability</span>
                      <span className="text-sm text-green-600">94%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">
                      Likelihood of successful apprenticeship completion
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Career Advancement Rate</span>
                      <span className="text-sm text-blue-600">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">Predicted career progression speed</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Innovation Contribution</span>
                      <span className="text-sm text-purple-600">82%</span>
                    </div>
                    <Progress value={82} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">Potential for innovative contributions</div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-medium">Long-term Employability</span>
                      <span className="text-sm text-orange-600">91%</span>
                    </div>
                    <Progress value={91} className="h-2" />
                    <div className="text-xs text-muted-foreground mt-1">Job security in evolving market</div>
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
