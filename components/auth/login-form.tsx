"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { useUser } from "@/contexts/user-context"
import { toast } from "@/hooks/use-toast"

const formSchema = z.object({
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
})

export function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useUser()

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      await login(values.email, values.password)

      toast({
        title: "Login Successful!",
        description: "Welcome back to the Ghana National Apprenticeship Program!",
      })

      // Determine redirect based on email (for demo purposes)
      let redirectPath = "/dashboard"
      if (values.email.includes("employer")) {
        redirectPath = "/dashboard/employer"
      } else if (values.email.includes("institution")) {
        redirectPath = "/dashboard/institution"
      } else if (values.email.includes("admin")) {
        redirectPath = "/dashboard/admin"
      }

      router.push(redirectPath)
    } catch (error) {
      toast({
        title: "Login Failed",
        description: "Invalid email or password. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="name@example.com" type="email" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex items-center justify-between">
          <Link href="/forgot-password" className="text-sm text-primary hover:underline">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Signing in..." : "Sign in"}
        </Button>

        {/* Demo login buttons */}
        <div className="space-y-2 pt-4 border-t">
          <p className="text-sm text-muted-foreground text-center">Demo Login Options:</p>
          <div className="grid grid-cols-1 gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => form.setValue("email", "john@apprentice.com")}
            >
              Login as Apprentice
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={() => form.setValue("email", "hr@employer.com")}>
              Login as Employer
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => form.setValue("email", "admin@institution.com")}
            >
              Login as Institution
            </Button>
          </div>
        </div>
      </form>
    </Form>
  )
}
