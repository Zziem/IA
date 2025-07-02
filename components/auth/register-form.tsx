"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Checkbox } from "@/components/ui/checkbox"
import { useUser } from "@/contexts/user-context"
import { toast } from "@/hooks/use-toast"

const formSchema = z
  .object({
    name: z.string().min(2, {
      message: "Name must be at least 2 characters.",
    }),
    email: z.string().email({
      message: "Please enter a valid email address.",
    }),
    password: z.string().min(8, {
      message: "Password must be at least 8 characters.",
    }),
    confirmPassword: z.string().min(8, {
      message: "Please confirm your password.",
    }),
    role: z.enum(["apprentice", "employer", "institution"], {
      required_error: "Please select your role.",
    }),
    organization: z.string().optional(),
    phone: z.string().min(10, {
      message: "Please enter a valid phone number.",
    }),
    location: z.string().min(2, {
      message: "Please enter your location.",
    }),
    termsAndConditions: z.literal(true, {
      errorMap: () => ({ message: "You must accept the terms and conditions." }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  })

export function RegisterForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLoading, setIsLoading] = useState(false)
  const { register } = useUser()

  const defaultRole = searchParams.get("role") || "apprentice"

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: defaultRole as "apprentice" | "employer" | "institution",
      organization: "",
      phone: "",
      location: "",
      termsAndConditions: false,
    },
  })

  const selectedRole = form.watch("role")

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      // Register the user
      await register(values)

      toast({
        title: "Registration Successful!",
        description: `Welcome to the Ghana National Apprenticeship Program! Redirecting to your ${values.role} dashboard...`,
      })

      // Redirect to role-specific dashboard
      setTimeout(() => {
        switch (values.role) {
          case "apprentice":
            router.push("/dashboard")
            break
          case "employer":
            router.push("/dashboard/employer")
            break
          case "institution":
            router.push("/dashboard/institution")
            break
          default:
            router.push("/dashboard")
        }
      }, 1500)
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "There was an error creating your account. Please try again.",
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
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Full Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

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
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone Number</FormLabel>
              <FormControl>
                <Input placeholder="+233 XX XXX XXXX" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="Accra, Ghana" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="role"
          render={({ field }) => (
            <FormItem>
              <FormLabel>I am registering as a</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your role" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="apprentice">
                    <div className="flex flex-col">
                      <span className="font-medium">Apprentice</span>
                      <span className="text-sm text-muted-foreground">Looking for apprenticeship opportunities</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="employer">
                    <div className="flex flex-col">
                      <span className="font-medium">Employer</span>
                      <span className="text-sm text-muted-foreground">Offering apprenticeship positions</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="institution">
                    <div className="flex flex-col">
                      <span className="font-medium">Training Institution</span>
                      <span className="text-sm text-muted-foreground">Providing training programs</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormDescription>This determines what features you'll have access to.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        {(selectedRole === "employer" || selectedRole === "institution") && (
          <FormField
            control={form.control}
            name="organization"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{selectedRole === "employer" ? "Company Name" : "Institution Name"}</FormLabel>
                <FormControl>
                  <Input
                    placeholder={
                      selectedRole === "employer" ? "Ghana Tech Solutions Ltd." : "Accra Technical Training Center"
                    }
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormDescription>Must be at least 8 characters long</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Confirm Password</FormLabel>
              <FormControl>
                <Input type="password" placeholder="••••••••" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="termsAndConditions"
          render={({ field }) => (
            <FormItem className="flex flex-row items-start space-x-3 space-y-0">
              <FormControl>
                <Checkbox checked={field.value} onCheckedChange={field.onChange} />
              </FormControl>
              <div className="space-y-1 leading-none">
                <FormLabel className="text-sm font-medium leading-none cursor-pointer">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary underline" target="_blank">
                    terms of service
                  </Link>{" "}
                  and{" "}
                  <Link href="/privacy" className="text-primary underline" target="_blank">
                    privacy policy
                  </Link>
                </FormLabel>
              </div>
            </FormItem>
          )}
        />

        <Button type="submit" className="w-full" disabled={isLoading}>
          {isLoading ? "Creating account..." : "Create account"}
        </Button>
      </form>
    </Form>
  )
}
