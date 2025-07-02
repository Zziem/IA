"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Volume2, Type, Contrast, MousePointer, Keyboard, Accessibility } from "lucide-react"

export function AccessibilityDemo() {
  const [settings, setSettings] = useState({
    highContrast: false,
    largeText: false,
    reducedMotion: false,
    screenReader: false,
    keyboardNav: true,
    fontSize: [16],
    soundEnabled: true,
  })

  const toggleSetting = (key: keyof typeof settings) => {
    if (key === "fontSize") return
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key as keyof Omit<typeof settings, "fontSize">],
    }))
  }

  const updateFontSize = (value: number[]) => {
    setSettings((prev) => ({ ...prev, fontSize: value }))
  }

  const features = [
    {
      title: "Keyboard Navigation",
      description: "Full keyboard accessibility with proper focus management",
      icon: <Keyboard className="h-5 w-5" />,
      status: "Active",
      color: "green",
    },
    {
      title: "Screen Reader Support",
      description: "ARIA labels and semantic HTML for assistive technologies",
      icon: <Volume2 className="h-5 w-5" />,
      status: "Optimized",
      color: "blue",
    },
    {
      title: "High Contrast Mode",
      description: "Enhanced color contrast for better visibility",
      icon: <Contrast className="h-5 w-5" />,
      status: settings.highContrast ? "Enabled" : "Available",
      color: settings.highContrast ? "green" : "gray",
    },
    {
      title: "Scalable Text",
      description: "Adjustable font sizes for better readability",
      icon: <Type className="h-5 w-5" />,
      status: "Configurable",
      color: "purple",
    },
    {
      title: "Reduced Motion",
      description: "Minimize animations for motion-sensitive users",
      icon: <MousePointer className="h-5 w-5" />,
      status: settings.reducedMotion ? "Enabled" : "Available",
      color: settings.reducedMotion ? "green" : "gray",
    },
  ]

  return (
    <div className={`space-y-6 ${settings.highContrast ? "high-contrast" : ""}`}>
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <Accessibility className="h-6 w-6 text-blue-600" />
            <CardTitle>Accessibility Features</CardTitle>
          </div>
          <CardDescription>Comprehensive accessibility support for all users</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-start gap-3">
                  {feature.icon}
                  <div className="flex-1">
                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                    <p className="text-xs text-muted-foreground mt-1">{feature.description}</p>
                    <Badge
                      variant="secondary"
                      className={`mt-2 text-xs ${
                        feature.color === "green"
                          ? "bg-green-100 text-green-800"
                          : feature.color === "blue"
                            ? "bg-blue-100 text-blue-800"
                            : feature.color === "purple"
                              ? "bg-purple-100 text-purple-800"
                              : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {feature.status}
                    </Badge>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Accessibility Controls</CardTitle>
          <CardDescription>Customize your experience with these accessibility options</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="high-contrast">High Contrast Mode</Label>
                  <p className="text-sm text-muted-foreground">Increase color contrast for better visibility</p>
                </div>
                <Switch
                  id="high-contrast"
                  checked={settings.highContrast}
                  onCheckedChange={() => toggleSetting("highContrast")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="large-text">Large Text</Label>
                  <p className="text-sm text-muted-foreground">Increase default text size</p>
                </div>
                <Switch
                  id="large-text"
                  checked={settings.largeText}
                  onCheckedChange={() => toggleSetting("largeText")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="reduced-motion">Reduced Motion</Label>
                  <p className="text-sm text-muted-foreground">Minimize animations and transitions</p>
                </div>
                <Switch
                  id="reduced-motion"
                  checked={settings.reducedMotion}
                  onCheckedChange={() => toggleSetting("reducedMotion")}
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="screen-reader">Screen Reader Mode</Label>
                  <p className="text-sm text-muted-foreground">Optimize for screen readers</p>
                </div>
                <Switch
                  id="screen-reader"
                  checked={settings.screenReader}
                  onCheckedChange={() => toggleSetting("screenReader")}
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label htmlFor="sound">Sound Feedback</Label>
                  <p className="text-sm text-muted-foreground">Audio cues for interactions</p>
                </div>
                <Switch
                  id="sound"
                  checked={settings.soundEnabled}
                  onCheckedChange={() => toggleSetting("soundEnabled")}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="font-size">Font Size: {settings.fontSize[0]}px</Label>
                <Slider
                  id="font-size"
                  min={12}
                  max={24}
                  step={1}
                  value={settings.fontSize}
                  onValueChange={updateFontSize}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="pt-4 border-t">
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm">
                Reset to Defaults
              </Button>
              <Button variant="outline" size="sm">
                Save Preferences
              </Button>
              <Button variant="outline" size="sm">
                Accessibility Guide
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Keyboard Shortcuts</CardTitle>
          <CardDescription>Quick access keys for improved navigation</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Skip to main content</span>
                <Badge variant="outline">Alt + M</Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Skip to navigation</span>
                <Badge variant="outline">Alt + N</Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Open accessibility menu</span>
                <Badge variant="outline">Alt + A</Badge>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Toggle high contrast</span>
                <Badge variant="outline">Alt + H</Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Increase font size</span>
                <Badge variant="outline">Alt + +</Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm">Decrease font size</span>
                <Badge variant="outline">Alt + -</Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
