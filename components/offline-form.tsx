"use client"

import { Textarea } from "@/components/ui/textarea"

import { Input } from "@/components/ui/input"

import { Label } from "@/components/ui/label"

import type React from "react"
import { useState } from "react"
import { useOfflineSync } from "@/hooks/use-offline-sync"
import { useToast } from "@/hooks/use-toast"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Wifi, WifiOff, Upload, Trash2 } from "lucide-react"

export function OfflineForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const { queueSize, isOnline, isSyncing, addToQueue, syncNow, clearQueue } = useOfflineSync()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (isOnline) {
      // Try to submit directly when online
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        })

        if (response.ok) {
          toast({
            title: "Success",
            description: "Form submitted successfully!",
          })
          setFormData({ name: "", email: "", message: "" })
        } else {
          throw new Error("Submission failed")
        }
      } catch (error) {
        // If online submission fails, add to queue
        addToQueue("contact_form", formData)
        toast({
          title: "Queued for sync",
          description: "Form saved and will be submitted when connection improves.",
        })
        setFormData({ name: "", email: "", message: "" })
      }
    } else {
      // Add to queue when offline
      addToQueue("contact_form", formData)
      toast({
        title: "Saved offline",
        description: "Form saved and will be submitted when you're back online.",
      })
      setFormData({ name: "", email: "", message: "" })
    }
  }

  const handleSyncNow = async () => {
    try {
      await syncNow()
      toast({
        title: "Sync complete",
        description: "All queued data has been synchronized.",
      })
    } catch (error) {
      toast({
        title: "Sync failed",
        description: "Unable to sync data. Please try again later.",
        variant: "destructive",
      })
    }
  }

  const handleClearQueue = () => {
    clearQueue()
    toast({
      title: "Queue cleared",
      description: "All queued data has been removed.",
    })
  }

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {isOnline ? <Wifi className="h-5 w-5 text-green-600" /> : <WifiOff className="h-5 w-5 text-red-600" />}
            Offline-Capable Contact Form
          </CardTitle>
          <CardDescription>This form works offline and will sync your data when you're back online.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="message">Message</Label>
              <Textarea
                id="message"
                value={formData.message}
                onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                required
                rows={4}
              />
            </div>
            <Button type="submit" className="w-full">
              {isOnline ? "Submit" : "Save Offline"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {queueSize > 0 && (
        <Alert>
          <Upload className="h-4 w-4" />
          <AlertDescription className="flex items-center justify-between">
            <span>{queueSize} item(s) queued for sync</span>
            <div className="flex gap-2">
              {isOnline && (
                <Button size="sm" onClick={handleSyncNow} disabled={isSyncing}>
                  {isSyncing ? "Syncing..." : "Sync Now"}
                </Button>
              )}
              <Button size="sm" variant="outline" onClick={handleClearQueue}>
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      )}
    </div>
  )
}
