import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Briefcase, Code } from "lucide-react"
import Link from "next/link"

export function LandingIntegrations() {
  return (
    <section className="py-16 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <div className="inline-block rounded-lg bg-primary px-3 py-1 text-sm text-primary-foreground">
              Partnerships
            </div>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl">Strategic Integrations</h2>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Our platform is integrated with key government initiatives to provide comprehensive support for
              apprentices.
            </p>
          </div>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 md:grid-cols-2">
          {/* Youth Employment Agency Integration */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <div className="relative h-40 bg-gradient-to-r from-green-600 to-green-400">
              <div className="absolute inset-0 flex items-center justify-center">
                <Briefcase className="h-20 w-20 text-white opacity-20" />
              </div>
              <div className="absolute bottom-4 left-4">
                <Badge className="bg-white text-green-600">Government Initiative</Badge>
                <h3 className="mt-2 text-2xl font-bold text-white">Youth Employment Agency</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="mb-6 text-muted-foreground">
                The Youth Employment Agency (YEA) is integrated into our platform to provide job placement services,
                career counseling, and employment opportunities for apprentices after completing their training.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Access to government-sponsored job opportunities
                </li>
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Career counseling and job readiness training
                </li>
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Internship and job placement services
                </li>
              </ul>
              <Button asChild className="w-full bg-green-600 hover:bg-green-700">
                <Link href="/register">Access YEA Services</Link>
              </Button>
            </CardContent>
          </Card>

          {/* 1Million Coders Integration */}
          <Card className="overflow-hidden border-0 shadow-lg">
            <div className="relative h-40 bg-gradient-to-r from-blue-600 to-blue-400">
              <div className="absolute inset-0 flex items-center justify-center">
                <Code className="h-20 w-20 text-white opacity-20" />
              </div>
              <div className="absolute bottom-4 left-4">
                <Badge className="bg-white text-blue-600">Digital Skills</Badge>
                <h3 className="mt-2 text-2xl font-bold text-white">1Million Coders</h3>
              </div>
            </div>
            <CardContent className="p-6">
              <p className="mb-6 text-muted-foreground">
                The 1Million Coders initiative is integrated into our platform to provide digital skills training,
                certification, and career pathways in technology for apprentices across Ghana.
              </p>
              <ul className="mb-6 space-y-2 text-sm">
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Free coding courses and digital skills training
                </li>
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Industry-recognized certifications
                </li>
                <li className="flex items-center">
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
                    className="mr-2 h-4 w-4 text-primary"
                  >
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                  Mentorship from tech industry professionals
                </li>
              </ul>
              <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                <Link href="/register">Start Learning</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
