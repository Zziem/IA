"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import { useToast } from "@/hooks/use-toast"
import { Calendar, Clock, Users, BookOpen, Award, FileText, Plus, X, Save, Eye, ArrowLeft } from "lucide-react"
import Link from "next/link"

interface ProgramFormData {
  // Basic Information
  title: string
  description: string
  type: string
  category: string
  level: string

  // Duration & Scheduling
  duration: string
  durationUnit: string
  startDate: string
  endDate: string
  schedule: string
  timeSlots: string[]

  // Capacity & Enrollment
  capacity: number
  minEnrollment: number
  enrollmentDeadline: string
  prerequisites: string[]

  // Instructor & Resources
  instructor: string
  assistantInstructors: string[]
  location: string
  equipment: string[]
  materials: string[]

  // Learning Objectives
  objectives: string[]
  outcomes: string[]
  skills: string[]

  // Assessment & Certification
  assessmentMethods: string[]
  passingGrade: number
  certificationType: string
  certificationBody: string

  // Additional Details
  fees: number
  scholarshipAvailable: boolean
  industryPartners: string[]
  jobPlacementSupport: boolean
}

const programTypes = [
  "Technical Skills",
  "Digital Skills",
  "Vocational Training",
  "Soft Skills",
  "Entrepreneurship",
  "Green Skills",
  "24-Hour Economy Skills",
]

const programCategories = [
  "Information Technology",
  "Engineering & Manufacturing",
  "Healthcare & Social Care",
  "Construction & Building",
  "Agriculture & Environment",
  "Business & Finance",
  "Creative & Media",
  "Hospitality & Tourism",
  "Transportation & Logistics",
  "Energy & Utilities",
]

const skillLevels = ["Beginner", "Intermediate", "Advanced", "Expert"]

const assessmentMethods = [
  "Written Examination",
  "Practical Assessment",
  "Project-Based Evaluation",
  "Portfolio Review",
  "Peer Assessment",
  "Industry Placement",
  "Continuous Assessment",
  "Final Presentation",
]

const timeSlots = [
  "Morning (8:00 AM - 12:00 PM)",
  "Afternoon (1:00 PM - 5:00 PM)",
  "Evening (6:00 PM - 9:00 PM)",
  "Weekend (Saturday)",
  "Weekend (Sunday)",
  "Flexible/Online",
]

const availableInstructors = [
  "Dr. Kwame Asante - Web Development",
  "Eng. Sarah Osei - Electrical Engineering",
  "Master John Boateng - Carpentry",
  "Ms. Akosua Mensah - Digital Marketing",
  "Mr. Emmanuel Darko - Automotive Repair",
  "Prof. Ama Serwaa - Business Management",
  "Mr. Kofi Adjei - Agriculture Technology",
  "Ms. Efua Adomako - Healthcare Skills",
]

export function CreateProgramForm() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeTab, setActiveTab] = useState("basic")

  const [formData, setFormData] = useState<ProgramFormData>({
    title: "",
    description: "",
    type: "",
    category: "",
    level: "",
    duration: "",
    durationUnit: "weeks",
    startDate: "",
    endDate: "",
    schedule: "",
    timeSlots: [],
    capacity: 30,
    minEnrollment: 10,
    enrollmentDeadline: "",
    prerequisites: [],
    instructor: "",
    assistantInstructors: [],
    location: "",
    equipment: [],
    materials: [],
    objectives: [],
    outcomes: [],
    skills: [],
    assessmentMethods: [],
    passingGrade: 70,
    certificationType: "",
    certificationBody: "",
    fees: 0,
    scholarshipAvailable: false,
    industryPartners: [],
    jobPlacementSupport: false,
  })

  const [newItem, setNewItem] = useState({
    prerequisite: "",
    objective: "",
    outcome: "",
    skill: "",
    equipment: "",
    material: "",
    partner: "",
  })

  const handleInputChange = (field: keyof ProgramFormData, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const addArrayItem = (field: keyof ProgramFormData, item: string) => {
    if (item.trim()) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...(prev[field] as string[]), item.trim()],
      }))
    }
  }

  const removeArrayItem = (field: keyof ProgramFormData, index: number) => {
    setFormData((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).filter((_, i) => i !== index),
    }))
  }

  const handleTimeSlotToggle = (slot: string) => {
    setFormData((prev) => ({
      ...prev,
      timeSlots: prev.timeSlots.includes(slot) ? prev.timeSlots.filter((s) => s !== slot) : [...prev.timeSlots, slot],
    }))
  }

  const handleAssessmentMethodToggle = (method: string) => {
    setFormData((prev) => ({
      ...prev,
      assessmentMethods: prev.assessmentMethods.includes(method)
        ? prev.assessmentMethods.filter((m) => m !== method)
        : [...prev.assessmentMethods, method],
    }))
  }

  const handleSubmit = async (isDraft = false) => {
    setIsSubmitting(true)

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: isDraft ? "Draft Saved" : "Program Created Successfully",
        description: isDraft
          ? "Your program draft has been saved and can be completed later."
          : "The training program has been created and is ready for enrollment.",
      })

      if (!isDraft) {
        router.push("/dashboard/institution")
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create program. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const isFormValid = () => {
    return (
      formData.title &&
      formData.description &&
      formData.type &&
      formData.category &&
      formData.duration &&
      formData.instructor &&
      formData.startDate &&
      formData.capacity > 0
    )
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Button variant="outline" asChild>
          <Link href="/dashboard/institution">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => handleSubmit(true)} disabled={isSubmitting}>
            <Save className="mr-2 h-4 w-4" />
            Save Draft
          </Button>
          <Button variant="outline">
            <Eye className="mr-2 h-4 w-4" />
            Preview
          </Button>
          <Button onClick={() => handleSubmit(false)} disabled={!isFormValid() || isSubmitting}>
            {isSubmitting ? "Creating..." : "Create Program"}
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="basic">Basic Info</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="enrollment">Enrollment</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="assessment">Assessment</TabsTrigger>
          <TabsTrigger value="additional">Additional</TabsTrigger>
        </TabsList>

        {/* Basic Information Tab */}
        <TabsContent value="basic" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Basic Program Information
              </CardTitle>
              <CardDescription>Define the core details of your training program</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="title">Program Title *</Label>
                  <Input
                    id="title"
                    placeholder="e.g., Web Development Fundamentals"
                    value={formData.title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="type">Program Type *</Label>
                  <Select value={formData.type} onValueChange={(value) => handleInputChange("type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select program type" />
                    </SelectTrigger>
                    <SelectContent>
                      {programTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleInputChange("category", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {programCategories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="level">Skill Level *</Label>
                  <Select value={formData.level} onValueChange={(value) => handleInputChange("level", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select skill level" />
                    </SelectTrigger>
                    <SelectContent>
                      {skillLevels.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Program Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Provide a detailed description of the program, its goals, and what apprentices will learn..."
                  value={formData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  rows={4}
                />
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration *</Label>
                  <Input
                    id="duration"
                    type="number"
                    placeholder="12"
                    value={formData.duration}
                    onChange={(e) => handleInputChange("duration", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="durationUnit">Duration Unit</Label>
                  <Select
                    value={formData.durationUnit}
                    onValueChange={(value) => handleInputChange("durationUnit", value)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="days">Days</SelectItem>
                      <SelectItem value="weeks">Weeks</SelectItem>
                      <SelectItem value="months">Months</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    placeholder="e.g., Main Campus, Lab 2"
                    value={formData.location}
                    onChange={(e) => handleInputChange("location", e.target.value)}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Schedule Tab */}
        <TabsContent value="schedule" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Program Schedule
              </CardTitle>
              <CardDescription>Set up the timing and schedule for your program</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="startDate">Start Date *</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => handleInputChange("startDate", e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => handleInputChange("endDate", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="schedule">Schedule Type</Label>
                <Select value={formData.schedule} onValueChange={(value) => handleInputChange("schedule", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select schedule type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="full-time">Full-time (Monday-Friday)</SelectItem>
                    <SelectItem value="part-time">Part-time (Evenings/Weekends)</SelectItem>
                    <SelectItem value="intensive">Intensive (Daily)</SelectItem>
                    <SelectItem value="flexible">Flexible/Online</SelectItem>
                    <SelectItem value="block">Block Release</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Available Time Slots</Label>
                <div className="grid gap-2 md:grid-cols-2">
                  {timeSlots.map((slot) => (
                    <div key={slot} className="flex items-center space-x-2">
                      <Checkbox
                        id={slot}
                        checked={formData.timeSlots.includes(slot)}
                        onCheckedChange={() => handleTimeSlotToggle(slot)}
                      />
                      <Label htmlFor={slot} className="text-sm">
                        {slot}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Enrollment Tab */}
        <TabsContent value="enrollment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Enrollment Settings
              </CardTitle>
              <CardDescription>Configure enrollment capacity and requirements</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="capacity">Maximum Capacity *</Label>
                  <Input
                    id="capacity"
                    type="number"
                    placeholder="30"
                    value={formData.capacity}
                    onChange={(e) => handleInputChange("capacity", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="minEnrollment">Minimum Enrollment</Label>
                  <Input
                    id="minEnrollment"
                    type="number"
                    placeholder="10"
                    value={formData.minEnrollment}
                    onChange={(e) => handleInputChange("minEnrollment", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="enrollmentDeadline">Enrollment Deadline</Label>
                  <Input
                    id="enrollmentDeadline"
                    type="date"
                    value={formData.enrollmentDeadline}
                    onChange={(e) => handleInputChange("enrollmentDeadline", e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="instructor">Primary Instructor *</Label>
                <Select value={formData.instructor} onValueChange={(value) => handleInputChange("instructor", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select primary instructor" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableInstructors.map((instructor) => (
                      <SelectItem key={instructor} value={instructor}>
                        {instructor}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-3">
                <Label>Prerequisites</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add prerequisite (e.g., Basic computer skills)"
                    value={newItem.prerequisite}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, prerequisite: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("prerequisites", newItem.prerequisite)
                        setNewItem((prev) => ({ ...prev, prerequisite: "" }))
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      addArrayItem("prerequisites", newItem.prerequisite)
                      setNewItem((prev) => ({ ...prev, prerequisite: "" }))
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.prerequisites.map((prereq, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {prereq}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeArrayItem("prerequisites", index)} />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Content Tab */}
        <TabsContent value="content" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Program Content
              </CardTitle>
              <CardDescription>Define learning objectives, outcomes, and required resources</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Learning Objectives */}
              <div className="space-y-3">
                <Label>Learning Objectives</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add learning objective"
                    value={newItem.objective}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, objective: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("objectives", newItem.objective)
                        setNewItem((prev) => ({ ...prev, objective: "" }))
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      addArrayItem("objectives", newItem.objective)
                      setNewItem((prev) => ({ ...prev, objective: "" }))
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.objectives.map((objective, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">{objective}</span>
                      <X
                        className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-destructive"
                        onClick={() => removeArrayItem("objectives", index)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Learning Outcomes */}
              <div className="space-y-3">
                <Label>Expected Learning Outcomes</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add expected outcome"
                    value={newItem.outcome}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, outcome: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("outcomes", newItem.outcome)
                        setNewItem((prev) => ({ ...prev, outcome: "" }))
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      addArrayItem("outcomes", newItem.outcome)
                      setNewItem((prev) => ({ ...prev, outcome: "" }))
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {formData.outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-center justify-between p-2 border rounded">
                      <span className="text-sm">{outcome}</span>
                      <X
                        className="h-4 w-4 cursor-pointer text-muted-foreground hover:text-destructive"
                        onClick={() => removeArrayItem("outcomes", index)}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Separator />

              {/* Skills to be Developed */}
              <div className="space-y-3">
                <Label>Skills to be Developed</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add skill"
                    value={newItem.skill}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, skill: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("skills", newItem.skill)
                        setNewItem((prev) => ({ ...prev, skill: "" }))
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      addArrayItem("skills", newItem.skill)
                      setNewItem((prev) => ({ ...prev, skill: "" }))
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1">
                      {skill}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeArrayItem("skills", index)} />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Assessment Tab */}
        <TabsContent value="assessment" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Assessment & Certification
              </CardTitle>
              <CardDescription>Configure how apprentices will be assessed and certified</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <Label>Assessment Methods</Label>
                <div className="grid gap-2 md:grid-cols-2">
                  {assessmentMethods.map((method) => (
                    <div key={method} className="flex items-center space-x-2">
                      <Checkbox
                        id={method}
                        checked={formData.assessmentMethods.includes(method)}
                        onCheckedChange={() => handleAssessmentMethodToggle(method)}
                      />
                      <Label htmlFor={method} className="text-sm">
                        {method}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="passingGrade">Passing Grade (%)</Label>
                  <Input
                    id="passingGrade"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.passingGrade}
                    onChange={(e) => handleInputChange("passingGrade", Number.parseInt(e.target.value) || 70)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="certificationType">Certification Type</Label>
                  <Select
                    value={formData.certificationType}
                    onValueChange={(value) => handleInputChange("certificationType", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select certification type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="completion">Certificate of Completion</SelectItem>
                      <SelectItem value="competency">Competency Certificate</SelectItem>
                      <SelectItem value="professional">Professional Certificate</SelectItem>
                      <SelectItem value="industry">Industry Certification</SelectItem>
                      <SelectItem value="nvti">NVTI Certificate</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="certificationBody">Certification Body</Label>
                <Input
                  id="certificationBody"
                  placeholder="e.g., NVTI, Industry Association"
                  value={formData.certificationBody}
                  onChange={(e) => handleInputChange("certificationBody", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Additional Tab */}
        <TabsContent value="additional" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Additional Information
              </CardTitle>
              <CardDescription>Set fees, partnerships, and additional program details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="fees">Program Fees (GHS)</Label>
                  <Input
                    id="fees"
                    type="number"
                    min="0"
                    placeholder="0"
                    value={formData.fees}
                    onChange={(e) => handleInputChange("fees", Number.parseInt(e.target.value) || 0)}
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Checkbox
                    id="scholarshipAvailable"
                    checked={formData.scholarshipAvailable}
                    onCheckedChange={(checked) => handleInputChange("scholarshipAvailable", checked)}
                  />
                  <Label htmlFor="scholarshipAvailable">Scholarship Available</Label>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="jobPlacementSupport"
                  checked={formData.jobPlacementSupport}
                  onCheckedChange={(checked) => handleInputChange("jobPlacementSupport", checked)}
                />
                <Label htmlFor="jobPlacementSupport">Job Placement Support Included</Label>
              </div>

              <div className="space-y-3">
                <Label>Industry Partners</Label>
                <div className="flex gap-2">
                  <Input
                    placeholder="Add industry partner"
                    value={newItem.partner}
                    onChange={(e) => setNewItem((prev) => ({ ...prev, partner: e.target.value }))}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("industryPartners", newItem.partner)
                        setNewItem((prev) => ({ ...prev, partner: "" }))
                      }
                    }}
                  />
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      addArrayItem("industryPartners", newItem.partner)
                      setNewItem((prev) => ({ ...prev, partner: "" }))
                    }}
                  >
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.industryPartners.map((partner, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {partner}
                      <X
                        className="h-3 w-3 cursor-pointer"
                        onClick={() => removeArrayItem("industryPartners", index)}
                      />
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Form Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Program Summary</CardTitle>
          <CardDescription>Review your program details before creating</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-1">
              <div className="text-sm font-medium">Program Title</div>
              <div className="text-sm text-muted-foreground">{formData.title || "Not specified"}</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium">Duration</div>
              <div className="text-sm text-muted-foreground">
                {formData.duration ? `${formData.duration} ${formData.durationUnit}` : "Not specified"}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium">Capacity</div>
              <div className="text-sm text-muted-foreground">{formData.capacity} apprentices</div>
            </div>
            <div className="space-y-1">
              <div className="text-sm font-medium">Start Date</div>
              <div className="text-sm text-muted-foreground">{formData.startDate || "Not specified"}</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
