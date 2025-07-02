"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Search,
  Building2,
  GraduationCap,
  Briefcase,
  BookOpen,
  MapPin,
  Clock,
  Users,
  Filter,
  TrendingUp,
  Star,
} from "lucide-react"

// Sample search data
const searchData = {
  apprenticeships: [
    {
      id: "app-001",
      title: "Web Development Apprentice",
      company: "Ghana Tech Solutions",
      location: "Accra",
      duration: "12 months",
      stipend: "GHS 800/month",
      category: "Technology",
      skills: ["HTML", "CSS", "JavaScript", "React"],
      description: "Learn modern web development while working on real client projects",
      rating: 4.8,
      applicants: 45,
    },
    {
      id: "app-002",
      title: "Digital Marketing Apprentice",
      company: "Accra Digital Agency",
      location: "Accra",
      duration: "9 months",
      stipend: "GHS 750/month",
      category: "Marketing",
      skills: ["Social Media", "SEO", "Content Creation"],
      description: "Master digital marketing strategies and campaign management",
      rating: 4.6,
      applicants: 32,
    },
  ],
  jobs: [
    {
      id: "job-001",
      title: "Junior Software Developer",
      company: "FinTech Ghana",
      location: "Accra",
      type: "Full-time",
      salary: "GHS 3,000 - 4,500/month",
      category: "Technology",
      skills: ["JavaScript", "React", "Node.js"],
      description: "Join our team building next-generation financial services",
      rating: 4.9,
      applicants: 78,
    },
    {
      id: "job-002",
      title: "Marketing Specialist",
      company: "Tema Consumer Goods",
      location: "Tema",
      type: "Full-time",
      salary: "GHS 2,500 - 3,200/month",
      category: "Marketing",
      skills: ["Brand Management", "Market Research", "Analytics"],
      description: "Drive marketing initiatives for leading consumer brands",
      rating: 4.4,
      applicants: 56,
    },
  ],
  courses: [
    {
      id: "course-001",
      title: "Full-Stack Web Development",
      provider: "1Million Coders",
      duration: "16 weeks",
      level: "Intermediate",
      category: "Technology",
      skills: ["JavaScript", "React", "Node.js", "MongoDB"],
      description: "Comprehensive full-stack development course",
      rating: 4.7,
      students: 1245,
      price: "Free",
    },
    {
      id: "course-002",
      title: "Digital Marketing Mastery",
      provider: "1Million Coders",
      duration: "12 weeks",
      level: "Beginner",
      category: "Marketing",
      skills: ["SEO", "Social Media", "Email Marketing"],
      description: "Complete digital marketing certification program",
      rating: 4.5,
      students: 892,
      price: "Free",
    },
  ],
  institutions: [
    {
      id: "inst-001",
      name: "Ghana Institute of Technology",
      location: "Accra",
      type: "Technical Institute",
      programs: ["Software Engineering", "Data Science", "Cybersecurity"],
      description: "Leading technical education institution in Ghana",
      rating: 4.6,
      students: 2500,
    },
    {
      id: "inst-002",
      name: "Accra Business School",
      location: "Accra",
      type: "Business School",
      programs: ["Business Administration", "Marketing", "Finance"],
      description: "Premier business education with industry partnerships",
      rating: 4.3,
      students: 1800,
    },
  ],
}

// Popular searches
const popularSearches = [
  "Web Development",
  "Digital Marketing",
  "Data Science",
  "Mobile App Development",
  "Graphic Design",
  "Cybersecurity",
  "Business Analysis",
  "Project Management",
]

// Recent searches (would come from user's search history)
const recentSearches = [
  "React Developer Jobs",
  "Marketing Apprenticeships Accra",
  "Python Programming Courses",
  "UI/UX Design Training",
]

export function SearchPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchType, setSearchType] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [activeTab, setActiveTab] = useState("all")

  // Combine all search results
  const allResults = [
    ...searchData.apprenticeships.map((item) => ({ ...item, type: "apprenticeship" })),
    ...searchData.jobs.map((item) => ({ ...item, type: "job" })),
    ...searchData.courses.map((item) => ({ ...item, type: "course" })),
    ...searchData.institutions.map((item) => ({ ...item, type: "institution" })),
  ]

  // Filter results based on search term and filters
  const filteredResults = allResults.filter((item) => {
    const matchesSearch =
      searchTerm === "" ||
      item.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.provider?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.skills?.some((skill) => skill.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesType = searchType === "all" || item.type === searchType
    const matchesLocation = locationFilter === "all" || item.location?.toLowerCase() === locationFilter.toLowerCase()
    const matchesCategory = categoryFilter === "all" || item.category?.toLowerCase() === categoryFilter.toLowerCase()

    return matchesSearch && matchesType && matchesLocation && matchesCategory
  })

  const handleSearch = () => {
    // In a real app, this would trigger the search
    console.log("Searching for:", searchTerm)
  }

  const handlePopularSearch = (term: string) => {
    setSearchTerm(term)
    // Trigger search automatically
  }

  return (
    <div className="space-y-6">
      {/* Search Header */}
      <div className="space-y-4">
        <div className="flex flex-col gap-4 md:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search for apprenticeships, jobs, courses, institutions..."
              className="pl-8 pr-20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSearch()}
            />
            <Button className="absolute right-1 top-1 h-8" onClick={handleSearch}>
              Search
            </Button>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 md:flex-row">
          <Select value={searchType} onValueChange={setSearchType}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="apprenticeship">Apprenticeships</SelectItem>
              <SelectItem value="job">Jobs</SelectItem>
              <SelectItem value="course">Courses</SelectItem>
              <SelectItem value="institution">Institutions</SelectItem>
            </SelectContent>
          </Select>

          <Select value={locationFilter} onValueChange={setLocationFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Locations</SelectItem>
              <SelectItem value="accra">Accra</SelectItem>
              <SelectItem value="kumasi">Kumasi</SelectItem>
              <SelectItem value="takoradi">Takoradi</SelectItem>
              <SelectItem value="tema">Tema</SelectItem>
            </SelectContent>
          </Select>

          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full md:w-[180px]">
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="technology">Technology</SelectItem>
              <SelectItem value="marketing">Marketing</SelectItem>
              <SelectItem value="engineering">Engineering</SelectItem>
              <SelectItem value="business">Business</SelectItem>
              <SelectItem value="design">Design</SelectItem>
            </SelectContent>
          </Select>

          <Button variant="outline" className="w-full md:w-auto bg-transparent">
            <Filter className="mr-2 h-4 w-4" />
            More Filters
          </Button>
        </div>
      </div>

      {/* Quick Access */}
      {searchTerm === "" && (
        <div className="grid gap-6 md:grid-cols-2">
          {/* Popular Searches */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Popular Searches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {popularSearches.map((term) => (
                  <Button
                    key={term}
                    variant="outline"
                    size="sm"
                    onClick={() => handlePopularSearch(term)}
                    className="text-sm"
                  >
                    {term}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Searches */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Searches
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {recentSearches.map((term) => (
                  <Button
                    key={term}
                    variant="ghost"
                    size="sm"
                    onClick={() => handlePopularSearch(term)}
                    className="w-full justify-start text-sm"
                  >
                    <Clock className="mr-2 h-3 w-3" />
                    {term}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Search Results */}
      {(searchTerm !== "" || searchType !== "all" || locationFilter !== "all" || categoryFilter !== "all") && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Search Results ({filteredResults.length})</h3>
            <Select defaultValue="relevance">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="date">Date Posted</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="popularity">Popularity</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList>
              <TabsTrigger value="all">All ({filteredResults.length})</TabsTrigger>
              <TabsTrigger value="apprenticeship">
                Apprenticeships ({filteredResults.filter((r) => r.type === "apprenticeship").length})
              </TabsTrigger>
              <TabsTrigger value="job">Jobs ({filteredResults.filter((r) => r.type === "job").length})</TabsTrigger>
              <TabsTrigger value="course">
                Courses ({filteredResults.filter((r) => r.type === "course").length})
              </TabsTrigger>
              <TabsTrigger value="institution">
                Institutions ({filteredResults.filter((r) => r.type === "institution").length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              <SearchResults results={filteredResults} />
            </TabsContent>

            <TabsContent value="apprenticeship" className="space-y-4">
              <SearchResults results={filteredResults.filter((r) => r.type === "apprenticeship")} />
            </TabsContent>

            <TabsContent value="job" className="space-y-4">
              <SearchResults results={filteredResults.filter((r) => r.type === "job")} />
            </TabsContent>

            <TabsContent value="course" className="space-y-4">
              <SearchResults results={filteredResults.filter((r) => r.type === "course")} />
            </TabsContent>

            <TabsContent value="institution" className="space-y-4">
              <SearchResults results={filteredResults.filter((r) => r.type === "institution")} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  )
}

function SearchResults({ results }: { results: any[] }) {
  if (results.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center rounded-lg border border-dashed">
        <div className="flex flex-col items-center text-center">
          <Search className="h-8 w-8 text-muted-foreground mb-2" />
          <p className="text-lg font-medium">No results found</p>
          <p className="text-sm text-muted-foreground">Try adjusting your search terms or filters</p>
        </div>
      </div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {results.map((result) => (
        <SearchResultCard key={result.id} result={result} />
      ))}
    </div>
  )
}

function SearchResultCard({ result }: { result: any }) {
  const getTypeIcon = (type: string) => {
    switch (type) {
      case "apprenticeship":
        return <GraduationCap className="h-4 w-4" />
      case "job":
        return <Briefcase className="h-4 w-4" />
      case "course":
        return <BookOpen className="h-4 w-4" />
      case "institution":
        return <Building2 className="h-4 w-4" />
      default:
        return <Search className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "apprenticeship":
        return "bg-blue-100 text-blue-800"
      case "job":
        return "bg-green-100 text-green-800"
      case "course":
        return "bg-purple-100 text-purple-800"
      case "institution":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex items-start justify-between">
          <CardTitle className="line-clamp-2">{result.title || result.name}</CardTitle>
          <Badge className={`${getTypeColor(result.type)} flex items-center gap-1`}>
            {getTypeIcon(result.type)}
            {result.type}
          </Badge>
        </div>
        <div className="space-y-1">
          {(result.company || result.provider) && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Building2 className="mr-1 h-4 w-4" />
              {result.company || result.provider}
            </div>
          )}
          {result.location && (
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="mr-1 h-4 w-4" />
              {result.location}
            </div>
          )}
          {(result.duration || result.type === "job") && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Clock className="mr-1 h-4 w-4" />
              {result.duration || result.type}
            </div>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{result.description}</p>

        {/* Skills/Programs */}
        {(result.skills || result.programs) && (
          <div className="flex flex-wrap gap-2 mb-4">
            {(result.skills || result.programs)?.slice(0, 3).map((skill: string) => (
              <Badge key={skill} variant="secondary" className="text-xs">
                {skill}
              </Badge>
            ))}
            {(result.skills || result.programs)?.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{(result.skills || result.programs).length - 3} more
              </Badge>
            )}
          </div>
        )}

        {/* Rating and Stats */}
        <div className="flex items-center justify-between text-sm">
          {result.rating && (
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
              <span>{result.rating}</span>
            </div>
          )}
          {(result.applicants || result.students) && (
            <div className="flex items-center gap-1 text-muted-foreground">
              <Users className="h-3 w-3" />
              <span>
                {result.applicants || result.students} {result.applicants ? "applicants" : "students"}
              </span>
            </div>
          )}
        </div>

        {/* Compensation/Price */}
        {(result.stipend || result.salary || result.price) && (
          <div className="mt-2 text-sm font-medium">{result.stipend || result.salary || result.price}</div>
        )}
      </CardContent>

      <CardFooter className="border-t pt-4">
        <Button asChild className="w-full">
          <Link href={`/dashboard/${result.type}s/${result.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
