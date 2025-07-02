"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Search } from "lucide-react"

// Sample apprenticeship data
const apprenticeships = [
  {
    id: "app-001",
    title: "Web Development Apprentice",
    company: "Ghana Tech Solutions",
    location: "Accra",
    duration: "12 months",
    stipend: "GHS 800/month",
    category: "Technology",
    skills: ["HTML", "CSS", "JavaScript"],
    description:
      "Join our team to learn modern web development practices while working on real projects for clients across Ghana.",
  },
  {
    id: "app-002",
    title: "Electrical Engineering Apprentice",
    company: "Accra Electrical Services",
    location: "Accra",
    duration: "24 months",
    stipend: "GHS 700/month",
    category: "Engineering",
    skills: ["Circuit Design", "Electrical Safety", "Wiring"],
    description:
      "Learn electrical engineering principles and practices through hands-on experience with our experienced team of engineers.",
  },
  {
    id: "app-003",
    title: "Carpentry Apprentice",
    company: "Kumasi Furniture Makers",
    location: "Kumasi",
    duration: "18 months",
    stipend: "GHS 600/month",
    category: "Crafts",
    skills: ["Woodworking", "Furniture Design", "Tool Usage"],
    description: "Master the art of carpentry and furniture making with our team of skilled craftsmen in Kumasi.",
  },
  {
    id: "app-004",
    title: "Automotive Mechanic Apprentice",
    company: "Takoradi Auto Repairs",
    location: "Takoradi",
    duration: "24 months",
    stipend: "GHS 650/month",
    category: "Automotive",
    skills: ["Engine Repair", "Diagnostics", "Vehicle Maintenance"],
    description:
      "Gain practical experience in automotive repair and maintenance working alongside certified mechanics.",
  },
  {
    id: "app-005",
    title: "Culinary Arts Apprentice",
    company: "Accra Grand Hotel",
    location: "Accra",
    duration: "12 months",
    stipend: "GHS 750/month",
    category: "Hospitality",
    skills: ["Food Preparation", "Menu Planning", "Kitchen Safety"],
    description: "Learn culinary arts and hospitality skills in a professional hotel kitchen environment.",
  },
  {
    id: "app-006",
    title: "Digital Marketing Apprentice",
    company: "Tema Marketing Solutions",
    location: "Tema",
    duration: "9 months",
    stipend: "GHS 800/month",
    category: "Marketing",
    skills: ["Social Media", "SEO", "Content Creation"],
    description: "Develop digital marketing skills while working on campaigns for local and international clients.",
  },
]

export function ApprenticeshipsList() {
  const [searchTerm, setSearchTerm] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")
  const [locationFilter, setLocationFilter] = useState("all")

  // Filter apprenticeships based on search term and filters
  const filteredApprenticeships = apprenticeships.filter((apprenticeship) => {
    const matchesSearch =
      apprenticeship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apprenticeship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      apprenticeship.description.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesCategory =
      categoryFilter === "all" || apprenticeship.category.toLowerCase() === categoryFilter.toLowerCase()

    const matchesLocation =
      locationFilter === "all" || apprenticeship.location.toLowerCase() === locationFilter.toLowerCase()

    return matchesSearch && matchesCategory && matchesLocation
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search apprenticeships..."
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="Technology">Technology</SelectItem>
            <SelectItem value="Engineering">Engineering</SelectItem>
            <SelectItem value="Crafts">Crafts</SelectItem>
            <SelectItem value="Automotive">Automotive</SelectItem>
            <SelectItem value="Hospitality">Hospitality</SelectItem>
            <SelectItem value="Marketing">Marketing</SelectItem>
          </SelectContent>
        </Select>
        <Select value={locationFilter} onValueChange={setLocationFilter}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Location" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            <SelectItem value="Accra">Accra</SelectItem>
            <SelectItem value="Kumasi">Kumasi</SelectItem>
            <SelectItem value="Takoradi">Takoradi</SelectItem>
            <SelectItem value="Tema">Tema</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredApprenticeships.length > 0 ? (
          filteredApprenticeships.map((apprenticeship) => (
            <Card key={apprenticeship.id} className="flex flex-col">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="line-clamp-2">{apprenticeship.title}</CardTitle>
                  <Badge>{apprenticeship.category}</Badge>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Building2 className="mr-1 h-4 w-4" />
                  {apprenticeship.company}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="mr-1 h-4 w-4" />
                  {apprenticeship.location}
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="mb-4 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="font-medium">Duration:</span>
                    <p className="text-muted-foreground">{apprenticeship.duration}</p>
                  </div>
                  <div>
                    <span className="font-medium">Stipend:</span>
                    <p className="text-muted-foreground">{apprenticeship.stipend}</p>
                  </div>
                </div>
                <p className="line-clamp-3 text-sm text-muted-foreground">{apprenticeship.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {apprenticeship.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="font-normal">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter className="border-t pt-4">
                <Button asChild className="w-full">
                  <Link href={`/dashboard/apprenticeships/${apprenticeship.id}`}>View Details</Link>
                </Button>
              </CardFooter>
            </Card>
          ))
        ) : (
          <div className="col-span-full flex h-40 items-center justify-center rounded-lg border border-dashed">
            <div className="flex flex-col items-center text-center">
              <p className="text-lg font-medium">No apprenticeships found</p>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
