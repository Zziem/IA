import type { Metadata } from "next"
import { MessagesPortal } from "@/components/dashboard/messages-portal"

export const metadata: Metadata = {
  title: "Messages - Ghana Digital Apprenticeship Platform",
  description: "Communicate with employers, institutions, and support staff",
}

export default function MessagesPage() {
  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">Messages</h2>
      </div>
      <MessagesPortal />
    </div>
  )
}
