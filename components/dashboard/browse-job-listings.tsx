"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  jobListings,
  getJobCategories,
  searchJobs,
  filterJobsByCategory,
  filterJobsByType,
  type JobListing,
} from "@/lib/yea-services-data"
import {
  Search,
  Filter,
  Building2,
  MapPin,
  DollarSign,
  Calendar,
  Clock,
  Eye,
  ExternalLink,
  Bookmark,
  Phone,
  Mail,
  Users,
  Award,
} from "lucide-react"

export function BrowseJobListings() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [selectedType, setSelectedType] = useState("all")
  const [institutionFilter, setInstitutionFilter] = useState("all")
  const [selectedJob, setSelectedJob] = useState<JobListing | null>(null)

  // Filter jobs based on search criteria
  let filteredJobs = jobListings

  if (searchTerm) {
    filteredJobs = searchJobs(filteredJobs, searchTerm)
  }

  if (selectedCategory !== "all") {
    filteredJobs = filterJobsByCategory(filteredJobs, selectedCategory)
  }

  if (selectedType !== "all") {
    filteredJobs = filterJobsByType(filteredJobs, selectedType)
  }

  if (institutionFilter !== "all") {
    filteredJobs = filteredJobs.filter((job) =>
      institutionFilter === "government" ? job.isGovernment : !job.isGovernment,
    )
  }

  const clearAllFilters = () => {
    setSearchTerm("")
    setSelectedCategory("all")
    setSelectedType("all")
    setInstitutionFilter("all")
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Browse Job Listings</h2>
        <p className="text-muted-foreground">
          Discover apprenticeship and employment opportunities from government ministries and private institutions
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="flex flex-col lg:flex-row gap-4">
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

        <div className="flex flex-wrap gap-2">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-[180px]">
              <Filter className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Category" />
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

          <Select value={selectedType} onValueChange={setSelectedType}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Job Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="apprenticeship">Apprenticeship</SelectItem>
              <SelectItem value="full-time">Full-time</SelectItem>
              <SelectItem value="part-time">Part-time</SelectItem>
              <SelectItem value="contract">Contract</SelectItem>
            </SelectContent>
          </Select>

          <Select value={institutionFilter} onValueChange={setInstitutionFilter}>
            <SelectTrigger className="w-[150px]">
              <SelectValue placeholder="Institution" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Institutions</SelectItem>
              <SelectItem value="government">Government</SelectItem>
              <SelectItem value="private">Private</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {filteredJobs.length} of {jobListings.length} job opportunities
        </p>
        <div className="flex gap-2">
          {(searchTerm || selectedCategory !== "all" || selectedType !== "all" || institutionFilter !== "all") && (
            <Button variant="outline" size="sm" onClick={clearAllFilters}>
              Clear Filters
            </Button>
          )}
          <Button variant="outline" size="sm">
            <Bookmark className="h-4 w-4 mr-2" />
            Saved Jobs
          </Button>
        </div>
      </div>

      {/* Job Listings */}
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
                    {job.isGovernment && <Badge variant="secondary">Government Institution</Badge>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Badge variant={job.type === "apprenticeship" ? "default" : "outline"}>
                    {job.type.replace("-", " ").toUpperCase()}
                  </Badge>
                  <Badge variant="outline">{job.category}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground line-clamp-2">{job.description}</p>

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
                  {job.requirements.length > 3 && (
                    <li className="text-blue-600 cursor-pointer">+ {job.requirements.length - 3} more requirements</li>
                  )}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 pt-4">
                <Button className="flex-1">
                  <ExternalLink className="h-4 w-4 mr-2" />
                  Apply Now
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="flex-1 bg-transparent" onClick={() => setSelectedJob(job)}>
                      <Eye className="h-4 w-4 mr-2" />
                      View Details
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                    {selectedJob && (
                      <>
                        <DialogHeader>
                          <DialogTitle className="text-2xl">{selectedJob.title}</DialogTitle>
                          <DialogDescription className="text-lg">
                            {selectedJob.company} • {selectedJob.location}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-6">
                          <div className="flex flex-wrap gap-2">
                            <Badge variant={selectedJob.type === "apprenticeship" ? "default" : "outline"}>
                              {selectedJob.type.replace("-", " ").toUpperCase()}
                            </Badge>
                            <Badge variant="outline">{selectedJob.category}</Badge>
                            {selectedJob.isGovernment && <Badge variant="secondary">Government Institution</Badge>}
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                  <Users className="h-4 w-4" />
                                  Job Details
                                </h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-muted-foreground" />
                                    <span>{selectedJob.location}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <DollarSign className="h-4 w-4 text-muted-foreground" />
                                    <span>
                                      GHS {selectedJob.salary.min.toLocaleString()} -{" "}
                                      {selectedJob.salary.max.toLocaleString()}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 text-muted-foreground" />
                                    <span>{selectedJob.type.replace("-", " ")}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <span>Posted: {new Date(selectedJob.postedDate).toLocaleDateString()}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Calendar className="h-4 w-4 text-muted-foreground" />
                                    <span>
                                      Deadline: {new Date(selectedJob.applicationDeadline).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div>
                                <h4 className="font-semibold mb-2 flex items-center gap-2">
                                  <Phone className="h-4 w-4" />
                                  Contact Information
                                </h4>
                                <div className="space-y-2 text-sm">
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-4 w-4 text-muted-foreground" />
                                    <span>{selectedJob.contactEmail}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <Phone className="h-4 w-4 text-muted-foreground" />
                                    <span>{selectedJob.contactPhone}</span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold mb-2">Job Description</h4>
                                <p className="text-sm text-muted-foreground">{selectedJob.description}</p>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center gap-2">
                                <Award className="h-4 w-4" />
                                Requirements
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {selectedJob.requirements.map((req, index) => (
                                  <li key={index}>{req}</li>
                                ))}
                              </ul>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2 flex items-center gap-2">
                                <Award className="h-4 w-4" />
                                Benefits
                              </h4>
                              <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                                {selectedJob.benefits.map((benefit, index) => (
                                  <li key={index}>{benefit}</li>
                                ))}
                              </ul>
                            </div>
                          </div>

                          <div className="flex gap-4 pt-6">
                            <Button className="flex-1">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Apply Now
                            </Button>
                            <Button variant="outline" className="flex-1 bg-transparent">
                              <Bookmark className="h-4 w-4 mr-2" />
                              Save Job
                            </Button>
                          </div>
                        </div>
                      </>
                    )}
                  </DialogContent>
                </Dialog>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Bookmark className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>

              <div className="text-xs text-muted-foreground pt-2 border-t">
                Posted: {new Date(job.postedDate).toLocaleDateString()} • Contact: {job.contactEmail} •{" "}
                {job.contactPhone}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredJobs.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Search className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No job opportunities found</h3>
            <p className="text-muted-foreground text-center mb-4">
              Try adjusting your search criteria or filters to find more opportunities.
            </p>
            <Button variant="outline" onClick={clearAllFilters}>
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
