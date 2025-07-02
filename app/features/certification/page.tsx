import { GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function CertificationPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <GraduationCap className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Certification</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Earn recognized certifications upon successful completion of apprenticeship programs.
          </p>
        </div>

        {/* Content will be similar to the other feature pages */}
        <div className="p-12 text-center border rounded-lg bg-muted/50">
          <h2 className="text-2xl font-bold">Coming Soon</h2>
          <p className="mt-4 text-muted-foreground">
            We're currently developing detailed content for this feature page.
          </p>
          <Button asChild className="mt-6">
            <Link href="/features">Back to Features</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
