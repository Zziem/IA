import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

export function RecentApplications() {
  const applications = [
    {
      id: "APP-001",
      company: "Ghana Tech Solutions",
      position: "Web Development Apprentice",
      date: "2024-05-01",
      status: "Pending",
      logo: "/placeholder.svg?height=40&width=40",
      initials: "GTS",
    },
    {
      id: "APP-002",
      company: "Accra Electrical Services",
      position: "Electrical Engineering Apprentice",
      date: "2024-04-28",
      status: "Interview",
      logo: "/placeholder.svg?height=40&width=40",
      initials: "AES",
    },
    {
      id: "APP-003",
      company: "Kumasi Furniture Makers",
      position: "Carpentry Apprentice",
      date: "2024-04-25",
      status: "Rejected",
      logo: "/placeholder.svg?height=40&width=40",
      initials: "KFM",
    },
    {
      id: "APP-004",
      company: "Takoradi Auto Repairs",
      position: "Automotive Mechanic Apprentice",
      date: "2024-04-20",
      status: "Accepted",
      logo: "/placeholder.svg?height=40&width=40",
      initials: "TAR",
    },
  ]

  return (
    <div className="space-y-4">
      {applications.map((application) => (
        <div key={application.id} className="flex items-center justify-between space-x-4 rounded-lg border p-3">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={application.logo || "/placeholder.svg"} alt={application.company} />
              <AvatarFallback>{application.initials}</AvatarFallback>
            </Avatar>
            <div>
              <p className="text-sm font-medium leading-none">{application.company}</p>
              <p className="text-xs text-muted-foreground">{application.position}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <p className="text-xs text-muted-foreground">{new Date(application.date).toLocaleDateString()}</p>
            <Badge
              variant={
                application.status === "Accepted"
                  ? "success"
                  : application.status === "Rejected"
                    ? "destructive"
                    : application.status === "Interview"
                      ? "warning"
                      : "outline"
              }
              className="text-xs"
            >
              {application.status}
            </Badge>
          </div>
        </div>
      ))}
    </div>
  )
}
