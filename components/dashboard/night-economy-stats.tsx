"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  TrendingUp,
  Moon,
  Sun,
  Clock,
  Users,
  Building2,
  MapPin,
  DollarSign,
  Briefcase,
  Target,
  Zap,
} from "lucide-react"

// Sample night economy statistics
const nightEconomyData = {
  totalNightJobs: 2847,
  monthlyGrowth: 23.5,
  averageNightSalary: 2450,
  nightAllowanceAverage: 380,
  activeEmployers: 156,
  apprenticesPlaced: 1234,
  sectorDistribution: [
    { sector: "BPO & Customer Service", jobs: 892, growth: 28.3, color: "bg-blue-500" },
    { sector: "Security & Safety", jobs: 634, growth: 15.7, color: "bg-green-500" },
    { sector: "Healthcare", jobs: 445, growth: 31.2, color: "bg-red-500" },
    { sector: "Logistics & Supply Chain", jobs: 387, growth: 22.1, color: "bg-purple-500" },
    { sector: "Technology", jobs: 298, growth: 45.8, color: "bg-yellow-500" },
    { sector: "Hospitality", jobs: 191, growth: 18.9, color: "bg-pink-500" },
  ],
  regionalDistribution: [
    { region: "Greater Accra", jobs: 1456, percentage: 51.2 },
    { region: "Ashanti", jobs: 567, percentage: 19.9 },
    { region: "Western", jobs: 298, percentage: 10.5 },
    { region: "Eastern", jobs: 234, percentage: 8.2 },
    { region: "Central", jobs: 178, percentage: 6.3 },
    { region: "Others", jobs: 114, percentage: 4.0 },
  ],
  shiftPreferences: {
    nightOnly: 45.2,
    flexible: 32.8,
    rotating: 22.0,
  },
  economicImpact: {
    gdpContribution: 2.3,
    employmentRate: 15.7,
    youthEngagement: 68.4,
    skillsDevelopment: 89.2,
  },
}

export function NightEconomyStats() {
  return (
    <div className="space-y-6">
      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Moon className="h-4 w-4 text-blue-500" />
              Total Night Jobs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{nightEconomyData.totalNightJobs.toLocaleString()}</div>
            <div className="flex items-center text-xs text-green-600">
              <TrendingUp className="h-3 w-3 mr-1" />+{nightEconomyData.monthlyGrowth}% this month
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-green-500" />
              Avg Night Salary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">GHS {nightEconomyData.averageNightSalary.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">
              +GHS {nightEconomyData.nightAllowanceAverage} night allowance
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Building2 className="h-4 w-4 text-purple-500" />
              Active Employers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{nightEconomyData.activeEmployers}</div>
            <div className="text-xs text-muted-foreground">Offering night shifts</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4 text-orange-500" />
              Apprentices Placed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{nightEconomyData.apprenticesPlaced.toLocaleString()}</div>
            <div className="text-xs text-muted-foreground">In night economy roles</div>
          </CardContent>
        </Card>
      </div>

      {/* Sector Distribution */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5" />
            Night Economy Sectors
          </CardTitle>
          <CardDescription>Job distribution across different sectors in the 24-hour economy</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {nightEconomyData.sectorDistribution.map((sector) => (
              <div key={sector.sector} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${sector.color}`} />
                    <span className="text-sm font-medium">{sector.sector}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground">{sector.jobs} jobs</span>
                    <div className="flex items-center text-xs text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />+{sector.growth}%
                    </div>
                  </div>
                </div>
                <Progress value={(sector.jobs / nightEconomyData.totalNightJobs) * 100} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Regional Distribution and Shift Preferences */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Regional Distribution
            </CardTitle>
            <CardDescription>Night economy jobs by region</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {nightEconomyData.regionalDistribution.map((region) => (
                <div key={region.region} className="flex items-center justify-between">
                  <span className="text-sm">{region.region}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={region.percentage} className="w-16 h-2" />
                    <span className="text-sm font-medium w-12 text-right">{region.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Shift Preferences
            </CardTitle>
            <CardDescription>Apprentice shift preferences</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Moon className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Night Only</span>
                  </div>
                  <span className="text-sm font-medium">{nightEconomyData.shiftPreferences.nightOnly}%</span>
                </div>
                <Progress value={nightEconomyData.shiftPreferences.nightOnly} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Flexible</span>
                  </div>
                  <span className="text-sm font-medium">{nightEconomyData.shiftPreferences.flexible}%</span>
                </div>
                <Progress value={nightEconomyData.shiftPreferences.flexible} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sun className="h-4 w-4 text-orange-500" />
                    <span className="text-sm">Rotating</span>
                  </div>
                  <span className="text-sm font-medium">{nightEconomyData.shiftPreferences.rotating}%</span>
                </div>
                <Progress value={nightEconomyData.shiftPreferences.rotating} className="h-2" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Economic Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            24-Hour Economy Impact
          </CardTitle>
          <CardDescription>Contribution to Ghana's economic development goals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="text-center p-4 rounded-lg bg-blue-50 dark:bg-blue-950">
              <div className="text-2xl font-bold text-blue-600">{nightEconomyData.economicImpact.gdpContribution}%</div>
              <div className="text-sm text-blue-700 dark:text-blue-300">GDP Contribution</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-green-50 dark:bg-green-950">
              <div className="text-2xl font-bold text-green-600">{nightEconomyData.economicImpact.employmentRate}%</div>
              <div className="text-sm text-green-700 dark:text-green-300">Employment Rate</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-purple-50 dark:bg-purple-950">
              <div className="text-2xl font-bold text-purple-600">
                {nightEconomyData.economicImpact.youthEngagement}%
              </div>
              <div className="text-sm text-purple-700 dark:text-purple-300">Youth Engagement</div>
            </div>
            <div className="text-center p-4 rounded-lg bg-orange-50 dark:bg-orange-950">
              <div className="text-2xl font-bold text-orange-600">
                {nightEconomyData.economicImpact.skillsDevelopment}%
              </div>
              <div className="text-sm text-orange-700 dark:text-orange-300">Skills Development</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Growth Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Growth Trends & Projections
          </CardTitle>
          <CardDescription>24-hour economy expansion metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Q1 2024 Growth</span>
                <Badge className="bg-green-100 text-green-800">+28.5%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">New Employers</span>
                <Badge className="bg-blue-100 text-blue-800">+45</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Job Placements</span>
                <Badge className="bg-purple-100 text-purple-800">+312</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Salary Increase</span>
                <Badge className="bg-green-100 text-green-800">+12.3%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Night Allowances</span>
                <Badge className="bg-blue-100 text-blue-800">+18.7%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Completion Rate</span>
                <Badge className="bg-purple-100 text-purple-800">89.4%</Badge>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">2024 Target</span>
                <Badge className="bg-orange-100 text-orange-800">5,000 jobs</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Progress</span>
                <Badge className="bg-green-100 text-green-800">56.9%</Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">On Track</span>
                <Badge className="bg-blue-100 text-blue-800">Yes</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
