import Link from "next/link"
import { Button } from "@/components/ui/button"

export function LandingHero() {
  return (
    <section className="relative py-20 md:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#1f2937_1px,transparent_1px)]"></div>

      {/* Ghana Flag Colors Accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-yellow-400 to-green-600"></div>

      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl">
              Ghana National Apprenticeship Program
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
              Connecting apprentices with employers and training institutions through a structured digital platform.
              Integrated with the Youth Employment Agency and 1Million Coders initiative.
            </p>
          </div>
          <div className="flex flex-col gap-2 min-[400px]:flex-row">
            <Link href="/register?role=apprentice">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Join as Apprentice
              </Button>
            </Link>
            <Link href="/register?role=employer">
              <Button size="lg" variant="outline">
                Register as Employer
              </Button>
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-8 md:grid-cols-4">
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-bold">5,000+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Apprentices</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-bold">500+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Employers</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-bold">200+</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Training Centers</div>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="text-3xl font-bold">85%</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">Placement Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
