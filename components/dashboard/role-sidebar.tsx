"use client"

import type React from "react"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { useUser } from "@/contexts/user-context"
import {
  BookOpen,
  Briefcase,
  Building2,
  FileText,
  GraduationCap,
  Home,
  MessageSquare,
  PieChart,
  Settings,
  Star,
  TrendingUp,
  Users,
  UserCheck,
  BarChart3,
  ClipboardList,
  School,
  MapPin,
  Clock,
  Moon,
  Calendar,
  Brain,
  Search,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  description?: string
  badge?: string
}

const roleNavigation: Record<string, NavItem[]> = {
  apprentice: [
    {
      title: "Dashboard",
      href: "/dashboard",
      icon: Home,
      description: "Overview and quick actions",
    },
    {
      title: "Apprenticeships",
      href: "/dashboard/apprenticeships",
      icon: GraduationCap,
      description: "Browse and apply for opportunities",
    },
    {
      title: "Job Portal",
      href: "/dashboard/jobs",
      icon: Briefcase,
      description: "Explore job opportunities",
    },
    {
      title: "Digital Skills",
      href: "/dashboard/digital-skills",
      icon: BookOpen,
      description: "Learn digital skills",
    },
    {
      title: "My Applications",
      href: "/dashboard/applications",
      icon: FileText,
      description: "Track your applications",
    },
    {
      title: "Learning Portal",
      href: "/dashboard/learning",
      icon: BookOpen,
      description: "Access courses and materials",
    },
    {
      title: "AI Career Guidance",
      href: "/dashboard/ai-career-guidance",
      icon: Brain,
      description: "AI-powered career planning",
      badge: "AI",
    },
    {
      title: "Progress",
      href: "/dashboard/progress",
      icon: TrendingUp,
      description: "View your learning progress",
    },
    {
      title: "24-Hour Jobs",
      href: "/dashboard/24hour-economy",
      icon: Clock,
      description: "Night shift opportunities",
      badge: "New",
    },
    {
      title: "Shift Matching",
      href: "/dashboard/shift-matching",
      icon: Calendar,
      description: "AI-powered shift matching",
      badge: "AI",
    },
    {
      title: "Night Support",
      href: "/dashboard/night-support",
      icon: Moon,
      description: "24/7 assistance available",
    },
    {
      title: "Search",
      href: "/dashboard/search",
      icon: Search,
      description: "Find opportunities and resources",
    },
    {
      title: "Messages",
      href: "/dashboard/messages",
      icon: MessageSquare,
      description: "Communication center",
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      description: "Account preferences",
    },
  ],
  employer: [
    {
      title: "Dashboard",
      href: "/dashboard/employer",
      icon: Home,
      description: "Employer overview",
    },
    {
      title: "Job Postings",
      href: "/dashboard/employer/jobs",
      icon: Briefcase,
      description: "Manage job opportunities",
    },
    {
      title: "Applications",
      href: "/dashboard/employer/applications",
      icon: FileText,
      description: "Review applications",
    },
    {
      title: "Apprentices",
      href: "/dashboard/employer/apprentices",
      icon: Users,
      description: "Manage current apprentices",
    },
    {
      title: "AI Career Guidance",
      href: "/dashboard/ai-career-guidance",
      icon: Brain,
      description: "AI talent development insights",
      badge: "AI",
    },
    {
      title: "Analytics",
      href: "/dashboard/employer/analytics",
      icon: BarChart3,
      description: "Performance insights",
    },
    {
      title: "Partnerships",
      href: "/dashboard/employer/partnerships",
      icon: Building2,
      description: "Institution partnerships",
    },
    {
      title: "24-Hour Jobs",
      href: "/dashboard/24hour-economy",
      icon: Clock,
      description: "Night economy opportunities",
      badge: "New",
    },
    {
      title: "Shift Matching",
      href: "/dashboard/shift-matching",
      icon: Calendar,
      description: "AI shift recommendations",
      badge: "AI",
    },
    {
      title: "Night Support",
      href: "/dashboard/night-support",
      icon: Moon,
      description: "Round-the-clock support",
    },
    {
      title: "Search",
      href: "/dashboard/search",
      icon: Search,
      description: "Find talent and resources",
    },
    {
      title: "Messages",
      href: "/dashboard/messages",
      icon: MessageSquare,
      description: "Communication center",
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      description: "Account preferences",
    },
  ],
  institution: [
    {
      title: "Dashboard",
      href: "/dashboard/institution",
      icon: Home,
      description: "Institution overview",
    },
    {
      title: "Programs",
      href: "/dashboard/institution/programs",
      icon: BookOpen,
      description: "Manage training programs",
    },
    {
      title: "Apprentices",
      href: "/dashboard/institution/apprentices",
      icon: GraduationCap,
      description: "Student management",
    },
    {
      title: "Instructors",
      href: "/dashboard/institution/instructors",
      icon: UserCheck,
      description: "Faculty management",
    },
    {
      title: "AI Career Guidance",
      href: "/dashboard/ai-career-guidance",
      icon: Brain,
      description: "AI curriculum and career planning",
      badge: "AI",
    },
    {
      title: "Evaluations",
      href: "/dashboard/evaluations",
      icon: Star,
      description: "Instructor evaluations",
    },
    {
      title: "Analytics",
      href: "/dashboard/institution/analytics",
      icon: PieChart,
      description: "Performance metrics",
    },
    {
      title: "Partnerships",
      href: "/dashboard/institution/partnerships",
      icon: Building2,
      description: "Employer partnerships",
    },
    {
      title: "24-Hour Jobs",
      href: "/dashboard/24hour-economy",
      icon: Clock,
      description: "Night economy portal",
      badge: "New",
    },
    {
      title: "Shift Matching",
      href: "/dashboard/shift-matching",
      icon: Calendar,
      description: "Student shift matching",
      badge: "AI",
    },
    {
      title: "Night Support",
      href: "/dashboard/night-support",
      icon: Moon,
      description: "24/7 student support",
    },
    {
      title: "Search",
      href: "/dashboard/search",
      icon: Search,
      description: "Find programs and resources",
    },
    {
      title: "Messages",
      href: "/dashboard/messages",
      icon: MessageSquare,
      description: "Communication center",
    },
    {
      title: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      description: "Account preferences",
    },
  ],
  admin: [
    {
      title: "Dashboard",
      href: "/dashboard/admin",
      icon: Home,
      description: "System overview",
    },
    {
      title: "Users",
      href: "/dashboard/admin/users",
      icon: Users,
      description: "User management",
    },
    {
      title: "Programs",
      href: "/dashboard/admin/programs",
      icon: School,
      description: "Program oversight",
    },
    {
      title: "AI Career Guidance",
      href: "/dashboard/ai-career-guidance",
      icon: Brain,
      description: "System-wide AI career analytics",
      badge: "AI",
    },
    {
      title: "Analytics",
      href: "/dashboard/admin/analytics",
      icon: BarChart3,
      description: "System analytics",
    },
    {
      title: "Reports",
      href: "/dashboard/admin/reports",
      icon: ClipboardList,
      description: "Generate reports",
    },
    {
      title: "Locations",
      href: "/dashboard/admin/locations",
      icon: MapPin,
      description: "Regional management",
    },
    {
      title: "24-Hour Economy",
      href: "/dashboard/24hour-economy",
      icon: Clock,
      description: "Night economy oversight",
      badge: "New",
    },
    {
      title: "Shift Analytics",
      href: "/dashboard/shift-matching",
      icon: Calendar,
      description: "Shift matching analytics",
      badge: "AI",
    },
    {
      title: "Night Support",
      href: "/dashboard/night-support",
      icon: Moon,
      description: "Support system management",
    },
    {
      title: "Search",
      href: "/dashboard/search",
      icon: Search,
      description: "System-wide search",
    },
    {
      title: "Settings",
      href: "/dashboard/admin/settings",
      icon: Settings,
      description: "System configuration",
    },
  ],
}

export function RoleSidebar() {
  const pathname = usePathname()
  const { user } = useUser()

  if (!user) return null

  const navigation = roleNavigation[user.role] || roleNavigation.apprentice

  return (
    <div className="flex h-full w-64 flex-col bg-background border-r">
      {/* Header */}
      <div className="flex h-14 items-center border-b px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">GH</span>
          </div>
          <span className="font-semibold">Ghana Apprenticeship</span>
        </Link>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-auto py-4">
        {/* Main Navigation */}
        <div className="px-3 mb-6">
          <h3 className="mb-2 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            Main Navigation
          </h3>
          <nav className="space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all hover:bg-accent",
                    isActive ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <div className="flex flex-col flex-1">
                    <span className="font-medium">{item.title}</span>
                    {item.description && <span className="text-xs text-muted-foreground">{item.description}</span>}
                  </div>
                  {item.badge && (
                    <Badge variant="secondary" className="text-xs">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Footer */}
      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center">
            <Users className="h-4 w-4" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium">{user?.name || "User"}</span>
            <span className="text-xs text-muted-foreground capitalize">{user?.role || "Guest"}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

// Export alias for backward compatibility
export { RoleSidebar as RoleDashboardSidebar }
