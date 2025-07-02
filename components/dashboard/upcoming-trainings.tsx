import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Video } from "lucide-react"

export function UpcomingTrainings() {
  const trainings = [
    {
      id: "TR-001",
      title: "Introduction to Web Development",
      date: "2024-05-15",
      time: "10:00 AM - 12:00 PM",
      instructor: "Dr. Kwame Nkrumah",
      location: "Virtual",
      type: "online",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "KN",
    },
    {
      id: "TR-002",
      title: "Electrical Safety Workshop",
      date: "2024-05-18",
      time: "9:00 AM - 4:00 PM",
      instructor: "Eng. Abena Mensah",
      location: "Accra Technical Training Center",
      type: "in-person",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "AM",
    },
    {
      id: "TR-003",
      title: "Customer Service Excellence",
      date: "2024-05-22",
      time: "2:00 PM - 4:00 PM",
      instructor: "Mr. Emmanuel Darko",
      location: "Virtual",
      type: "online",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "ED",
    },
  ]

  return (
    <div className="space-y-4">
      {trainings.map((training) => (
        <div
          key={training.id}
          className="flex flex-col space-y-3 rounded-lg border p-4 sm:flex-row sm:space-x-4 sm:space-y-0"
        >
          <div className="flex-1 space-y-1">
            <div className="flex items-center gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={training.avatar || "/placeholder.svg"} alt={training.instructor} />
                <AvatarFallback>{training.initials}</AvatarFallback>
              </Avatar>
              <h4 className="font-semibold">{training.title}</h4>
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="mr-1 h-4 w-4" />
              {new Date(training.date).toLocaleDateString()} | {training.time}
            </div>
            <div className="flex items-center text-sm text-muted-foreground">
              {training.type === "online" ? <Video className="mr-1 h-4 w-4" /> : <MapPin className="mr-1 h-4 w-4" />}
              {training.location}
            </div>
            <p className="text-sm">Instructor: {training.instructor}</p>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              Details
            </Button>
            <Button size="sm">Join</Button>
          </div>
        </div>
      ))}
    </div>
  )
}
