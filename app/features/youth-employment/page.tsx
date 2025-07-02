import { Briefcase, CheckCircle, ArrowRight, BookOpen, Building, GraduationCap } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function YouthEmploymentPage() {
  return (
    <div className="container px-4 py-12 md:px-6 md:py-16">
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 text-center">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
            <Briefcase className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Youth Employment Agency</h1>
          <p className="mt-4 text-xl text-muted-foreground">
            Integrated job placement services through Ghana's Youth Employment Agency
          </p>
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-6">Bridging Skills to Employment</h2>
          <p className="text-lg mb-6">
            The Ghana National Digital Apprenticeship Program has partnered with the Youth Employment Agency (YEA) to
            create a seamless pathway from skills development to meaningful employment opportunities. This integration
            ensures that apprentices not only gain valuable skills but also receive support in finding suitable
            employment or entrepreneurship opportunities.
          </p>

          <div className="grid gap-6 md:grid-cols-3 mt-8">
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Job Matching</CardTitle>
                <CardDescription>Connect with suitable employers</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>AI-powered job matching based on skills</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Access to YEA's employer network</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Personalized job recommendations</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Building className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Career Support</CardTitle>
                <CardDescription>Guidance for professional growth</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Career counseling and planning</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Interview preparation and CV building</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Workplace readiness training</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <GraduationCap className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Entrepreneurship</CardTitle>
                <CardDescription>Support for business creation</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Business development training</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Access to startup funding opportunities</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="mr-2 h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>Mentorship from successful entrepreneurs</span>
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
                The Youth Employment Agency services are fully integrated with our Digital Learning platform. As you
                complete courses and develop skills, your profile is automatically updated and matched with relevant job
                opportunities. This integration ensures that your learning journey is directly connected to employment
                outcomes.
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
          <h2 className="text-3xl font-bold mb-6">YEA Services</h2>

          <Tabs defaultValue="job-placement" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="job-placement">Job Placement</TabsTrigger>
              <TabsTrigger value="internships">Internships</TabsTrigger>
              <TabsTrigger value="entrepreneurship">Entrepreneurship</TabsTrigger>
            </TabsList>
            <TabsContent value="job-placement" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Job Placement Services</CardTitle>
                  <CardDescription>Connecting apprentices with employers</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    The YEA job placement services help apprentices find suitable employment opportunities based on
                    their skills, interests, and career goals. Through our integration, your apprenticeship profile is
                    automatically shared with potential employers.
                  </p>
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">For Apprentices</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Access to exclusive job listings</li>
                        <li>• Personalized job recommendations</li>
                        <li>• Application tracking and management</li>
                        <li>• Interview scheduling assistance</li>
                        <li>• Feedback on applications</li>
                      </ul>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">For Employers</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Access to skilled apprentice profiles</li>
                        <li>• Candidate matching based on requirements</li>
                        <li>• Verification of skills and certifications</li>
                        <li>• Streamlined hiring process</li>
                        <li>• Post-placement support</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Browse Job Listings
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="internships" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Internship Programs</CardTitle>
                  <CardDescription>Gain practical work experience</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    YEA's internship programs provide apprentices with opportunities to gain practical work experience
                    in their field of study. These internships serve as a bridge between learning and full-time
                    employment.
                  </p>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">Internship Features</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• 3-6 month structured programs</li>
                        <li>• Mentorship from industry professionals</li>
                        <li>• Hands-on project experience</li>
                        <li>• Performance evaluation and feedback</li>
                        <li>• Potential for permanent employment</li>
                      </ul>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">Partner Companies</h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="p-2 bg-muted rounded">Tech Companies</div>
                        <div className="p-2 bg-muted rounded">Financial Institutions</div>
                        <div className="p-2 bg-muted rounded">Government Agencies</div>
                        <div className="p-2 bg-muted rounded">Educational Institutions</div>
                        <div className="p-2 bg-muted rounded">Healthcare Organizations</div>
                        <div className="p-2 bg-muted rounded">Manufacturing Firms</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Explore Internships
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
            <TabsContent value="entrepreneurship" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Entrepreneurship Support</CardTitle>
                  <CardDescription>Launch your own business venture</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    For apprentices interested in starting their own businesses, YEA provides comprehensive
                    entrepreneurship support services to help turn ideas into successful ventures.
                  </p>
                  <div className="space-y-4">
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">Support Services</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Business plan development assistance</li>
                        <li>• Access to startup funding opportunities</li>
                        <li>• Business registration guidance</li>
                        <li>• Marketing and customer acquisition support</li>
                        <li>• Financial management training</li>
                      </ul>
                    </div>
                    <div className="rounded-lg border p-4">
                      <h4 className="font-semibold mb-2">Success Stories</h4>
                      <p className="text-sm mb-2">
                        Over 500 apprentices have successfully launched businesses with YEA support in sectors
                        including:
                      </p>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="p-2 bg-muted rounded">Tech Startups</div>
                        <div className="p-2 bg-muted rounded">E-commerce</div>
                        <div className="p-2 bg-muted rounded">Digital Marketing</div>
                        <div className="p-2 bg-muted rounded">Agri-tech</div>
                        <div className="p-2 bg-muted rounded">Fintech Solutions</div>
                        <div className="p-2 bg-muted rounded">Creative Industries</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">
                    Start Your Business Journey
                  </Button>
                </CardFooter>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="text-center mt-12">
          <Button size="lg" asChild>
            <Link href="/register">
              Join the Program <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <p className="mt-4 text-sm text-muted-foreground">
            Already registered?{" "}
            <Link href="/login" className="text-primary hover:underline">
              Log in
            </Link>{" "}
            to access YEA services
          </p>
        </div>
      </div>
    </div>
  )
}
