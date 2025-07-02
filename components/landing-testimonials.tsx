import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

export function LandingTestimonials() {
  const testimonials = [
    {
      name: "Kwame Mensah",
      role: "Apprentice Graduate",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "The apprenticeship program changed my life. I went from having no technical skills to becoming a certified electrician with a full-time job.",
      initials: "KM",
    },
    {
      name: "Abena Osei",
      role: "Employer",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "This platform has made it incredibly easy to find talented apprentices. The matching system consistently connects us with candidates who fit our requirements.",
      initials: "AO",
    },
    {
      name: "Emmanuel Darko",
      role: "Training Institution",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "The digital learning tools have revolutionized how we deliver training. Our completion rates have increased by 40% since joining the program.",
      initials: "ED",
    },
    {
      name: "Fatima Ibrahim",
      role: "Apprentice",
      avatar: "/placeholder.svg?height=40&width=40",
      content:
        "I appreciate how easy it is to track my progress and communicate with my mentor. The mobile app lets me access learning materials even when I'm offline.",
      initials: "FI",
    },
  ]

  return (
    <section id="testimonials" className="py-16">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
              Testimonials
            </div>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Success Stories</h2>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Hear from apprentices, employers, and training institutions who have benefited from our platform.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-0 shadow-md">
              <CardHeader className="flex flex-row items-center gap-4 pb-2">
                <Avatar>
                  <AvatarImage src={testimonial.avatar || "/placeholder.svg"} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.initials}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <h3 className="font-semibold">{testimonial.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-500 dark:text-gray-400">"{testimonial.content}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
