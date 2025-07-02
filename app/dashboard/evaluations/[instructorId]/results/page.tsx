"use client"

import { InstructorEvaluationResults } from "@/components/dashboard/instructor-evaluation-results"
import { useParams } from "next/navigation"

export default function InstructorEvaluationResultsPage() {
  const params = useParams()
  const instructorId = params.instructorId as string

  return <InstructorEvaluationResults instructorId={instructorId} />
}
