import { Search, Zap, BarChart, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AIMatchingPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Search className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">AI-Powered Matching</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Smart matching system connects apprentices with relevant opportunities based on skills and interests.
          </p>
        </div>

        <div className="space-y-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Zap className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Intelligent Matching Algorithm</h2>
              <p className="text-muted-foreground">
                Our AI-powered matching system analyzes multiple factors to connect apprentices with the most suitable
                opportunities.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Skills-based matching
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Interest alignment
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Location preferences
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Career path optimization
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="AI Matching Algorithm Visualization"
                className="rounded-md"
              />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="order-2 md:order-1 rounded-lg border bg-card p-6">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Personalized Recommendations"
                className="rounded-md"
              />
            </div>
            <div className="order-1 md:order-2 space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <UserCheck className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Personalized Recommendations</h2>
              <p className="text-muted-foreground">
                Apprentices receive tailored opportunity recommendations that align with their skills, interests, and
                career goals.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Customized opportunity feed
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Skill gap analysis
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Learning path suggestions
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Career trajectory mapping
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <BarChart className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Data-Driven Insights</h2>
              <p className="text-muted-foreground">
                Employers and institutions gain valuable insights to improve their programs and better meet industry
                needs.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Skills demand analysis
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Talent pool insights
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Program effectiveness metrics
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Regional workforce trends
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <img src="/placeholder.svg?height=300&width=400" alt="Data Insights Dashboard" className="rounded-md" />
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold">Experience the power of AI-driven matching</h2>
          <p className="mt-4 text-muted-foreground">
            Register today to find the perfect apprenticeship opportunities that match your skills and career goals.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/register">Register Now</Link>
            </Button>
            <Button variant="outline" asChild size="lg">
              <Link href="/features">Explore Other Features</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
