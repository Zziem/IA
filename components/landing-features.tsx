import { BookOpen, Briefcase, Code, GraduationCap, LineChart, MessageSquare, Search, Users } from "lucide-react"
import Link from "next/link"

export function LandingFeatures() {
  const features = [
    {
      icon: <Users className="h-10 w-10 text-primary" />,
      title: "Multi-User Platform",
      description: "Dedicated dashboards for apprentices, employers, training institutions, and administrators.",
      href: "/features/multi-user-platform",
    },
    {
      icon: <Search className="h-10 w-10 text-primary" />,
      title: "AI-Powered Matching",
      description:
        "Smart matching system connects apprentices with relevant opportunities based on skills and interests.",
      href: "/features/ai-matching",
    },
    {
      icon: <BookOpen className="h-10 w-10 text-primary" />,
      title: "Digital Learning",
      description: "Access interactive e-learning modules for technical and soft skills development.",
      href: "/features/digital-learning",
    },
    {
      icon: <Briefcase className="h-10 w-10 text-primary" />,
      title: "Youth Employment Agency",
      description: "Integrated job placement services through Ghana's Youth Employment Agency.",
      href: "/features/youth-employment",
    },
    {
      icon: <Code className="h-10 w-10 text-primary" />,
      title: "1Million Coders",
      description: "Access digital skills training through Ghana's 1Million Coders initiative.",
      href: "/features/million-coders",
    },
    {
      icon: <LineChart className="h-10 w-10 text-primary" />,
      title: "Progress Tracking",
      description: "Monitor apprenticeship progress, performance evaluations, and certification status.",
      href: "/features/progress-tracking",
    },
    {
      icon: <MessageSquare className="h-10 w-10 text-primary" />,
      title: "Mentorship & Networking",
      description: "Connect with industry mentors and peers for guidance and knowledge sharing.",
      href: "/features/mentorship",
    },
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: "Certification",
      description: "Earn recognized certifications upon successful completion of apprenticeship programs.",
      href: "/features/certification",
    },
  ]

  return (
    <section id="features" className="py-16 bg-muted/50">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">Features</div>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Comprehensive Apprenticeship Management</h2>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Our platform offers a complete suite of tools to streamline the apprenticeship process from application to
              certification.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Link
              key={index}
              href={feature.href}
              className="group flex flex-col items-center space-y-2 rounded-lg border p-4 transition-all hover:border-primary hover:bg-primary/5"
            >
              <div className="transition-transform group-hover:scale-110">{feature.icon}</div>
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="text-center text-sm text-gray-500 dark:text-gray-400">{feature.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
