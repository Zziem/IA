import { BookOpen, Briefcase, Code, GraduationCap, LineChart, MessageSquare, Search, Users } from "lucide-react"
import Link from "next/link"

export default function FeaturesPage() {
  const features = [
    {
      icon: <Users className="h-12 w-12 text-primary" />,
      title: "Multi-User Platform",
      description: "Dedicated dashboards for apprentices, employers, training institutions, and administrators.",
      href: "/features/multi-user-platform",
    },
    {
      icon: <Search className="h-12 w-12 text-primary" />,
      title: "AI-Powered Matching",
      description:
        "Smart matching system connects apprentices with relevant opportunities based on skills and interests.",
      href: "/features/ai-matching",
    },
    {
      icon: <BookOpen className="h-12 w-12 text-primary" />,
      title: "Digital Learning",
      description: "Access interactive e-learning modules for technical and soft skills development.",
      href: "/features/digital-learning",
    },
    {
      icon: <Briefcase className="h-12 w-12 text-primary" />,
      title: "Youth Employment Agency",
      description: "Integrated job placement services through Ghana's Youth Employment Agency.",
      href: "/features/youth-employment",
    },
    {
      icon: <Code className="h-12 w-12 text-primary" />,
      title: "1Million Coders",
      description: "Access digital skills training through Ghana's 1Million Coders initiative.",
      href: "/features/million-coders",
    },
    {
      icon: <LineChart className="h-12 w-12 text-primary" />,
      title: "Progress Tracking",
      description: "Monitor apprenticeship progress, performance evaluations, and certification status.",
      href: "/features/progress-tracking",
    },
    {
      icon: <MessageSquare className="h-12 w-12 text-primary" />,
      title: "Mentorship & Networking",
      description: "Connect with industry mentors and peers for guidance and knowledge sharing.",
      href: "/features/mentorship",
    },
    {
      icon: <GraduationCap className="h-12 w-12 text-primary" />,
      title: "Certification",
      description: "Earn recognized certifications upon successful completion of apprenticeship programs.",
      href: "/features/certification",
    },
  ]

  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Platform Features</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Explore the comprehensive features of the Ghana National Apprenticeship Program digital platform.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {features.map((feature, index) => (
            <Link
              key={index}
              href={feature.href}
              className="group flex flex-col space-y-4 rounded-lg border p-6 transition-all hover:border-primary hover:bg-primary/5"
            >
              <div className="transition-transform group-hover:scale-110">{feature.icon}</div>
              <div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="mt-2 text-muted-foreground">{feature.description}</p>
              </div>
              <div className="mt-auto pt-4 text-primary font-medium">Learn more →</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
