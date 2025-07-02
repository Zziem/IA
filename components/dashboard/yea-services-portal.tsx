"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  jobListings,
  internshipOpportunities,
  businessPrograms,
  getJobCategories,
  getInternshipCategories,
  getBusinessProgramCategories,
  searchJobs,
  filterJobsByCategory,
  filterInternshipsByCategory,
  filterBusinessProgramsByCategory,
} from "@/lib/yea-services-data"
import {
  Briefcase,
  GraduationCap,
  Rocket,
  MapPin,
  Calendar,
  DollarSign,
  Clock,
  Users,
  Award,
  Search,
  Filter,
  Building2,
  Phone,
  Mail,
} from "lucide-react"

export function YEAServicesPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedJobCategory, setSelectedJobCategory] = useState("all")
  const [selectedInternshipCategory, setSelectedInternshipCategory] = useState("all")
  const [selectedBusinessCategory, setSelectedBusinessCategory] = useState("all")

  // Filter data based on search and category
  const filteredJobs =
    selectedJobCategory === "all"
      ? searchJobs(jobListings, searchTerm)
      : searchJobs(filterJobsByCategory(jobListings, selectedJobCategory), searchTerm)

  const filteredInternships =
    selectedInternshipCategory === "all"
      ? internshipOpportunities
      : filterInternshipsByCategory(internshipOpportunities, selectedInternshipCategory)

  const filteredBusinessPrograms =
    selectedBusinessCategory === "all"
      ? businessPrograms
      : filterBusinessProgramsByCategory(businessPrograms, selectedBusinessCategory)

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">YEA Services Portal</h1>
        <p className="text-muted-foreground">
          Explore job opportunities, internships, and business development programs from the Youth Employment Agency
        </p>
      </div>

      <Tabs defaultValue="jobs" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="jobs" className="flex items-center gap-2">
            <Briefcase className="h-4 w-4" />
            Job Listings
          </TabsTrigger>
          <TabsTrigger value="internships" className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4" />
            Explore Internships
          </TabsTrigger>
          <TabsTrigger value="business" className="flex items-center gap-2">
            <Rocket className="h-4 w-4" />
            Start Your Business Journey
          </TabsTrigger>
        </TabsList>

        {/* Job Listings Tab */}
        <TabsContent value="jobs" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search jobs by title, company, or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={selectedJobCategory} onValueChange={setSelectedJobCategory}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {getJobCategories().map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6">
            {filteredJobs.map((job) => (
              <Card key={job.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{job.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span>{job.company}</span>
                        {job.isGovernment && <Badge variant="secondary">Government</Badge>}
                      </div>
                    </div>
                    <Badge variant={job.type === "apprenticeship" ? "default" : "outline"}>
                      {job.type.replace("-", " ").toUpperCase()}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{job.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>
                        GHS {job.salary.min.toLocaleString()} - {job.salary.max.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Deadline: {new Date(job.applicationDeadline).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Key Requirements:</h4>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      {job.requirements.slice(0, 3).map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-4">
                    <Button className="flex-1">Apply Now</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      View Details
                    </Button>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-muted-foreground pt-2 border-t">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      <span>{job.contactEmail}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{job.contactPhone}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Internships Tab */}
        <TabsContent value="internships" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedInternshipCategory} onValueChange={setSelectedInternshipCategory}>
              <SelectTrigger className="w-full sm:w-[250px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {getInternshipCategories().map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6">
            {filteredInternships.map((internship) => (
              <Card key={internship.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{internship.title}</CardTitle>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Building2 className="h-4 w-4" />
                        <span>{internship.organization}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      {internship.isRemote && <Badge variant="secondary">Remote</Badge>}
                      {internship.mentorshipIncluded && <Badge variant="outline">Mentorship</Badge>}
                      {internship.certificateProvided && <Badge variant="outline">Certificate</Badge>}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{internship.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{internship.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{internship.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>GHS {internship.stipend.toLocaleString()}/month</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Starts: {new Date(internship.startDate).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Requirements:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {internship.requirements.slice(0, 3).map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Learning Outcomes:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {internship.learningOutcomes.slice(0, 3).map((outcome, index) => (
                          <li key={index}>{outcome}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-4">
                    <Button className="flex-1">Apply for Internship</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* Business Programs Tab */}
        <TabsContent value="business" className="space-y-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Select value={selectedBusinessCategory} onValueChange={setSelectedBusinessCategory}>
              <SelectTrigger className="w-full sm:w-[250px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {getBusinessProgramCategories().map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-6">
            {filteredBusinessPrograms.map((program) => (
              <Card key={program.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <CardTitle className="text-xl">{program.title}</CardTitle>
                      <Badge variant="secondary">{program.category}</Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-green-600">
                        GHS {program.fundingAmount.max.toLocaleString()}
                      </div>
                      <div className="text-sm text-muted-foreground">Max Funding</div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{program.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>{program.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span>{program.successStories} Success Stories</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-muted-foreground" />
                      <span>{program.graduationRate}% Graduation Rate</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Next Cohort: {new Date(program.nextCohortStart).toLocaleDateString()}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="font-semibold">Eligibility Requirements:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {program.eligibilityRequirements.slice(0, 4).map((req, index) => (
                          <li key={index}>{req}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="font-semibold">Program Benefits:</h4>
                      <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                        {program.programBenefits.slice(0, 4).map((benefit, index) => (
                          <li key={index}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-semibold">Application Process:</h4>
                    <div className="flex flex-wrap gap-2">
                      {program.applicationProcess.slice(0, 4).map((step, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {index + 1}. {step}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2 pt-4">
                    <Button className="flex-1">Start Application</Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Program Details
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent">
                      Success Stories
                    </Button>
                  </div>

                  <div className="text-sm text-muted-foreground pt-2 border-t">
                    <strong>Application Deadline:</strong> {new Date(program.applicationDeadline).toLocaleDateString()}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
