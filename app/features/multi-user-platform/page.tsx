import { Users, UserCircle, Building, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function MultiUserPlatformPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Users className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Multi-User Platform</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Dedicated dashboards for apprentices, employers, training institutions, and administrators.
          </p>
        </div>

        <div className="space-y-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <UserCircle className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Apprentice Dashboard</h2>
              <p className="text-muted-foreground">
                Apprentices can track their progress, access learning materials, apply for opportunities, and manage
                their certifications all in one place.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Application tracking
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Skills development
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Progress monitoring
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Certificate management
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Apprentice Dashboard Preview"
                className="rounded-md"
              />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="order-2 md:order-1 rounded-lg border bg-card p-6">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Employer Dashboard Preview"
                className="rounded-md"
              />
            </div>
            <div className="order-1 md:order-2 space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Building className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Employer Dashboard</h2>
              <p className="text-muted-foreground">
                Employers can post opportunities, review applications, manage apprentices, and track performance
                metrics.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Post apprenticeship opportunities
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Review and manage applications
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Track apprentice performance
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Generate performance reports
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <Building className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Institution Dashboard</h2>
              <p className="text-muted-foreground">
                Training institutions can manage programs, track enrollments, monitor student progress, and issue
                certifications.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Create and manage training programs
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Track student enrollments
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Monitor student progress
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Issue digital certifications
                </li>
              </ul>
            </div>
            <div className="rounded-lg border bg-card p-6">
              <img
                src="/placeholder.svg?height=300&width=400"
                alt="Institution Dashboard Preview"
                className="rounded-md"
              />
            </div>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="order-2 md:order-1 rounded-lg border bg-card p-6">
              <img src="/placeholder.svg?height=300&width=400" alt="Admin Dashboard Preview" className="rounded-md" />
            </div>
            <div className="order-1 md:order-2 space-y-4">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                <ShieldCheck className="h-5 w-5 text-primary" />
              </div>
              <h2 className="text-2xl font-bold">Admin Dashboard</h2>
              <p className="text-muted-foreground">
                Administrators can oversee the entire platform, manage users, generate reports, and ensure program
                quality.
              </p>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> User management
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Program oversight
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> Analytics and reporting
                </li>
                <li className="flex items-center">
                  <span className="mr-2 text-primary">✓</span> System configuration
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-2xl font-bold">Ready to experience our multi-user platform?</h2>
          <p className="mt-4 text-muted-foreground">
            Register today to access the dashboard tailored to your role in the apprenticeship ecosystem.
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
