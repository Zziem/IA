"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AccountPreferences } from "@/components/dashboard/account-preferences"
import { PasswordChangeForm } from "@/components/dashboard/password-change-form"
import { NotificationSettings } from "@/components/dashboard/notification-settings"
import { PrivacySettings } from "@/components/dashboard/privacy-settings"
import { AccountDeletion } from "@/components/dashboard/account-deletion"

export function UserSettings() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="general" className="space-y-4">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="privacy">Privacy</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="danger">Danger Zone</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-4">
          <AccountPreferences />
        </TabsContent>

        <TabsContent value="notifications" className="space-y-4">
          <NotificationSettings />
        </TabsContent>

        <TabsContent value="privacy" className="space-y-4">
          <PrivacySettings />
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <PasswordChangeForm />
        </TabsContent>

        <TabsContent value="danger" className="space-y-4">
          <AccountDeletion />
        </TabsContent>
      </Tabs>
    </div>
  )
}
