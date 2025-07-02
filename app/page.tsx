import { LandingHero } from "@/components/landing-hero"
import { LandingFeatures } from "@/components/landing-features"
import { LandingIntegrations } from "@/components/landing-integrations"
import { LandingTestimonials } from "@/components/landing-testimonials"
import { LandingFooter } from "@/components/landing-footer"
import { LandingHeader } from "@/components/landing-header"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <LandingHero />
        <LandingFeatures />
        <LandingIntegrations />
        <LandingTestimonials />
      </main>
      <LandingFooter />
    </div>
  )
}
