import type { Metadata } from "next"
import { JobPortal } from "@/components/dashboard/job-portal"

export const metadata: Metadata = {
  title: "Job Portal - Ghana National Apprenticeship Program",
  description: "Find job opportunities through the Youth Employment Agency",
}

export default function JobPortalPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">Job Portal</h1>
      </div>
      <div className="flex items-center gap-2 rounded-lg bg-muted/50 p-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 text-primary"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="m9 12 2 2 4-4" />
          </svg>
        </div>
        <div className="ml-2 text-sm">
          <p className="font-medium">Integrated with Youth Employment Agency</p>
          <p className="text-muted-foreground">
            Find job opportunities and placements through Ghana's Youth Employment Agency
          </p>
        </div>
      </div>
      <JobPortal />
    </div>
  )
}
