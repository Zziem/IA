import { Code, CheckCircle, ArrowRight, BookOpen, Award, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"

export default function MillionCodersPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Code className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">1Million Coders</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Access digital skills training through Ghana's 1Million Coders initiative
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">About 1Million Coders Ghana</h2>
          <p className="text-lg mb-6">
            The 1Million Coders Ghana initiative aims to equip one million young Ghanaians with coding and digital
            skills, preparing them for the future of work in a digital economy. Through our integration with this
            national initiative, apprentices gain access to world-class coding education and certification.
          </p>

          <div className="grid gap-6 md:grid-cols-3 mt-8">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Coding Skills</CardTitle>
                <CardDescription>Learn in-demand programming languages</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Web development (HTML, CSS, JavaScript)</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mobile app development</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Python for data science</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Award className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Certification</CardTitle>
                <CardDescription>Earn recognized credentials</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Industry-recognized certifications</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Digital badges for your portfolio</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Verification system for employers</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Community</CardTitle>
                <CardDescription>Connect with fellow coders</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Peer learning and collaboration</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Hackathons and coding challenges</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mentorship from industry experts</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-12 bg-muted/50 p-6 rounded-lg border">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="md:w-1/4 flex justify-center">
              <div className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                <BookOpen className="h-12 w-12 text-primary" />
              </div>
            </div>
            <div className="md:w-3/4">
              <h3 className="text-2xl font-bold mb-2">Integrated with Digital Learning</h3>
              <p className="mb-4">
                The 1Million Coders initiative is fully integrated with our Digital Learning platform, allowing
                apprentices to seamlessly access coding courses as part of their apprenticeship journey. All progress,
                certifications, and achievements are tracked in your apprenticeship profile.
              </p>
              <Button asChild>
                <Link href="/features/digital-learning">
                  Explore Digital Learning <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Available Learning Tracks</h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Front-End Development</CardTitle>
                <CardDescription>Create beautiful, interactive user interfaces</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">
                  Learn to build responsive websites and web applications using modern front-end technologies.
                </p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>HTML & CSS</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Beginner</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>JavaScript</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>React.js</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Advanced</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Curriculum
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Back-End Development</CardTitle>
                <CardDescription>Build powerful server-side applications</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Learn to create robust APIs, manage databases, and implement server logic.</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Node.js</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Database Management</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>API Development</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Advanced</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Curriculum
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Mobile Development</CardTitle>
                <CardDescription>Create apps for iOS and Android</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Learn to build native and cross-platform mobile applications.</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>React Native</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Flutter</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Mobile UX Design</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Curriculum
                </Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Data Science</CardTitle>
                <CardDescription>Analyze data and build ML models</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="mb-4">Learn to work with data, create visualizations, and implement machine learning.</p>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span>Python for Data Science</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Data Visualization</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Intermediate</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span>Machine Learning Basics</span>
                    <span className="text-sm bg-primary/10 text-primary px-2 py-1 rounded">Advanced</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Curriculum
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link href="/register">
              Join 1Million Coders <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Already registered?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>{" "}
            to access your coding courses
          </p>
        </div>
      </div>
    </div>
  )
}
