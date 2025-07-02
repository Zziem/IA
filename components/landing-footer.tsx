import Link from "next/link"

export function LandingFooter() {
  return (
    <footer className="border-t bg-background">
      <div className="container px-4 py-12 md:px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Platform</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="#features" className="hover:text-primary">
                  Features
                </Link>
              </li>
              <li>
                <Link href="#testimonials" className="hover:text-primary">
                  Success Stories
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Resources</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/resources/guides" className="hover:text-primary">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/resources/faq" className="hover:text-primary">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/resources/blog" className="hover:text-primary">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/resources/support" className="hover:text-primary">
                  Support
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="/legal/privacy" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/legal/cookies" className="hover:text-primary">
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link href="/legal/compliance" className="hover:text-primary">
                  Compliance
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Connect</h3>
            <ul className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
              <li>
                <Link href="https://twitter.com" className="hover:text-primary">
                  Twitter
                </Link>
              </li>
              <li>
                <Link href="https://facebook.com" className="hover:text-primary">
                  Facebook
                </Link>
              </li>
              <li>
                <Link href="https://instagram.com" className="hover:text-primary">
                  Instagram
                </Link>
              </li>
              <li>
                <Link href="https://linkedin.com" className="hover:text-primary">
                  LinkedIn
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-8 md:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold">GH</span>
            </div>
            <span className="font-bold">Ghana National Apprenticeship Program</span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © 2024 Ghana National Apprenticeship Program. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
