"use client"

import { InstructorEvaluationForm } from "@/components/dashboard/instructor-evaluation-form"
import { useParams } from "next/navigation"

export default function InstructorEvaluationPage() {
  const params = useParams()
  const instructorId = params.instructorId as string

  return <InstructorEvaluationForm instructorId={instructorId} />
}
