"use client"

import { CreateProgramForm } from "@/components/dashboard/create-program-form"

export default function CreateProgramPage() {
  return (
    <div className="container mx-auto py-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Create New Training Program</h1>
        <p className="text-muted-foreground">Design and launch a comprehensive training program for apprentices</p>
      </div>
      <CreateProgramForm />
    </div>
  )
}
