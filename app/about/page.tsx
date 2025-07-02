import { LandingHeader } from "@/components/landing-header"
import { LandingFooter } from "@/components/landing-footer"

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="container py-12 md:py-24 lg:py-32">
          <div className="mx-auto max-w-3xl space-y-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              About the Ghana National Digital Apprenticeship Program
            </h1>

            <div className="prose prose-lg dark:prose-invert">
              <p>
                The Ghana National Digital Apprenticeship Program is a government initiative designed to bridge the
                digital skills gap in Ghana by connecting young talents with employers in the technology sector.
              </p>

              <h2>Our Mission</h2>
              <p>
                To empower Ghana's youth with digital skills that meet industry demands, creating pathways to
                sustainable employment and contributing to Ghana's digital transformation.
              </p>

              <h2>Our Vision</h2>
              <p>
                A digitally skilled Ghanaian workforce that drives innovation, economic growth, and positions Ghana as a
                technology hub in West Africa.
              </p>

              <h2>Program Objectives</h2>
              <ul>
                <li>Train 100,000 young Ghanaians in digital skills by 2026</li>
                <li>Partner with 1,000+ employers across Ghana</li>
                <li>Achieve 80% employment rate for program graduates</li>
                <li>Establish digital skills training centers in all 16 regions</li>
                <li>Create a sustainable model for digital skills development</li>
              </ul>

              <h2>Our Partners</h2>
              <p>
                The program is a collaborative effort between the Government of Ghana, private sector technology
                companies, educational institutions, and international development partners.
              </p>

              <h2>Program Structure</h2>
              <p>The apprenticeship program combines theoretical learning with practical work experience:</p>
              <ul>
                <li>3 months of intensive digital skills training</li>
                <li>6-12 months of on-the-job apprenticeship with an employer</li>
                <li>Ongoing mentorship and career guidance</li>
                <li>Certification upon successful completion</li>
              </ul>

              <h2>Impact</h2>
              <p>Since its inception in 2022, the program has:</p>
              <ul>
                <li>Trained over 25,000 apprentices</li>
                <li>Partnered with 350+ employers</li>
                <li>Achieved 75% employment rate for graduates</li>
                <li>Established training centers in 10 regions</li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  )
}
