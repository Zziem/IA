"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Activity,
  Watch,
  TrendingUp,
  Target,
  Clock,
  Settings,
  Cpu,
  Thermometer,
  Heart,
  Eye,
  Hand,
  Brain,
  CheckCircle,
  Radio,
} from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts"
import { ChartContainer, ChartTooltipContent } from "@/components/ui/chart"

// IoT device and sensor data structures
interface IoTDevice {
  id: string
  name: string
  type: "smartwatch" | "sensor_glove" | "ar_glasses" | "motion_sensor" | "environmental_sensor"
  status: "connected" | "disconnected" | "low_battery" | "error"
  batteryLevel: number
  lastSync: string
  location: string
  capabilities: string[]
}

interface SkillMetric {
  skill: string
  currentLevel: number
  targetLevel: number
  practiceTime: number
  accuracy: number
  consistency: number
  improvement: number
  lastPracticed: string
}

interface RealTimeData {
  timestamp: string
  heartRate: number
  handStability: number
  focusLevel: number
  environmentalConditions: {
    temperature: number
    humidity: number
    lightLevel: number
    noiseLevel: number
  }
  skillPerformance: {
    precision: number
    speed: number
    technique: number
  }
}

// Sample IoT devices
const iotDevices: IoTDevice[] = [
  {
    id: "device-001",
    name: "Skills Tracking Smartwatch",
    type: "smartwatch",
    status: "connected",
    batteryLevel: 85,
    lastSync: "2024-05-28T10:30:00Z",
    location: "Workshop Station 1",
    capabilities: ["Heart Rate", "Motion Tracking", "Time Tracking", "GPS"],
  },
  {
    id: "device-002",
    name: "Precision Sensor Gloves",
    type: "sensor_glove",
    status: "connected",
    batteryLevel: 72,
    lastSync: "2024-05-28T10:28:00Z",
    location: "Workshop Station 1",
    capabilities: ["Hand Tracking", "Pressure Sensing", "Gesture Recognition", "Haptic Feedback"],
  },
  {
    id: "device-003",
    name: "AR Learning Glasses",
    type: "ar_glasses",
    status: "low_battery",
    batteryLevel: 15,
    lastSync: "2024-05-28T09:45:00Z",
    location: "Workshop Station 1",
    capabilities: ["Eye Tracking", "AR Overlay", "Video Recording", "Voice Commands"],
  },
  {
    id: "device-004",
    name: "Motion Capture Sensors",
    type: "motion_sensor",
    status: "connected",
    batteryLevel: 95,
    lastSync: "2024-05-28T10:32:00Z",
    location: "Workshop Station 1",
    capabilities: ["3D Motion Tracking", "Posture Analysis", "Movement Patterns", "Balance Detection"],
  },
  {
    id: "device-005",
    name: "Environmental Monitor",
    type: "environmental_sensor",
    status: "connected",
    batteryLevel: 88,
    lastSync: "2024-05-28T10:31:00Z",
    location: "Workshop Station 1",
    capabilities: ["Temperature", "Humidity", "Air Quality", "Light Level", "Noise Level"],
  },
]

// Sample skill metrics
const skillMetrics: SkillMetric[] = [
  {
    skill: "Welding Precision",
    currentLevel: 7.2,
    targetLevel: 9.0,
    practiceTime: 45.5,
    accuracy: 78,
    consistency: 82,
    improvement: 12,
    lastPracticed: "2024-05-28T09:30:00Z",
  },
  {
    skill: "Circuit Assembly",
    currentLevel: 6.8,
    targetLevel: 8.5,
    practiceTime: 32.0,
    accuracy: 85,
    consistency: 75,
    improvement: 8,
    lastPracticed: "2024-05-28T08:15:00Z",
  },
  {
    skill: "Tool Handling",
    currentLevel: 8.1,
    targetLevel: 9.5,
    practiceTime: 28.5,
    accuracy: 92,
    consistency: 88,
    improvement: 15,
    lastPracticed: "2024-05-28T10:00:00Z",
  },
  {
    skill: "Safety Protocols",
    currentLevel: 9.2,
    targetLevel: 10.0,
    practiceTime: 15.0,
    accuracy: 96,
    consistency: 94,
    improvement: 5,
    lastPracticed: "2024-05-28T07:45:00Z",
  },
]

// Sample real-time data
const realTimeData: RealTimeData[] = [
  {
    timestamp: "10:00",
    heartRate: 72,
    handStability: 85,
    focusLevel: 78,
    environmentalConditions: { temperature: 24, humidity: 45, lightLevel: 750, noiseLevel: 35 },
    skillPerformance: { precision: 82, speed: 75, technique: 88 },
  },
  {
    timestamp: "10:15",
    heartRate: 78,
    handStability: 88,
    focusLevel: 82,
    environmentalConditions: { temperature: 25, humidity: 47, lightLevel: 780, noiseLevel: 38 },
    skillPerformance: { precision: 85, speed: 78, technique: 90 },
  },
  {
    timestamp: "10:30",
    heartRate: 75,
    handStability: 92,
    focusLevel: 85,
    environmentalConditions: { temperature: 25, humidity: 46, lightLevel: 790, noiseLevel: 32 },
    skillPerformance: { precision: 88, speed: 82, technique: 92 },
  },
  {
    timestamp: "10:45",
    heartRate: 73,
    handStability: 90,
    focusLevel: 88,
    environmentalConditions: { temperature: 24, humidity: 44, lightLevel: 785, noiseLevel: 30 },
    skillPerformance: { precision: 90, speed: 85, technique: 94 },
  },
]

export function IoTSkillsTrackingSystem() {
  const [isTracking, setIsTracking] = useState(true)
  const [selectedDevice, setSelectedDevice] = useState<IoTDevice | null>(null)
  const [realTimeMode, setRealTimeMode] = useState(true)

  const getDeviceIcon = (type: IoTDevice["type"]) => {
    switch (type) {
      case "smartwatch":
        return <Watch className="h-5 w-5" />
      case "sensor_glove":
        return <Hand className="h-5 w-5" />
      case "ar_glasses":
        return <Eye className="h-5 w-5" />
      case "motion_sensor":
        return <Activity className="h-5 w-5" />
      case "environmental_sensor":
        return <Thermometer className="h-5 w-5" />
      default:
        return <Cpu className="h-5 w-5" />
    }
  }

  const getStatusColor = (status: IoTDevice["status"]) => {
    switch (status) {
      case "connected":
        return "text-green-500"
      case "disconnected":
        return "text-red-500"
      case "low_battery":
        return "text-yellow-500"
      case "error":
        return "text-red-500"
      default:
        return "text-gray-500"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Radio className="h-8 w-8 text-primary" />
            IoT Skills Tracking
          </h1>
          <p className="text-muted-foreground">Real-time skills tracking using IoT sensors and wearable technology</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center space-x-2">
            <Switch id="real-time" checked={realTimeMode} onCheckedChange={setRealTimeMode} />
            <Label htmlFor="real-time">Real-time Mode</Label>
          </div>
          <Button variant="outline" className="flex items-center gap-2 bg-transparent">
            <Settings className="h-4 w-4" />
            Configure Sensors
          </Button>
          <Button
            onClick={() => setIsTracking(!isTracking)}
            className={`flex items-center gap-2 ${isTracking ? "bg-red-600 hover:bg-red-700" : ""}`}
          >
            {isTracking ? (
              <>
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                Stop Tracking
              </>
            ) : (
              <>
                <Activity className="h-4 w-4" />
                Start Tracking
              </>
            )}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="real-time" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="real-time">Real-time Data</TabsTrigger>
          <TabsTrigger value="devices">IoT Devices</TabsTrigger>
          <TabsTrigger value="skills-analysis">Skills Analysis</TabsTrigger>
          <TabsTrigger value="performance">Performance Metrics</TabsTrigger>
          <TabsTrigger value="insights">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="real-time" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Heart Rate</CardTitle>
                <Heart className="h-4 w-4 text-red-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">75 BPM</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">↓ 3 BPM</span> from baseline
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Hand Stability</CardTitle>
                <Hand className="h-4 w-4 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">90%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">↑ 5%</span> improvement
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Focus Level</CardTitle>
                <Brain className="h-4 w-4 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">88%</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-green-500">↑ 10%</span> from start
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Session Time</CardTitle>
                <Clock className="h-4 w-4 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">45m</div>
                <p className="text-xs text-muted-foreground">
                  <span className="text-blue-500">15m</span> remaining
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Real-time Performance Metrics</CardTitle>
                <CardDescription>Live tracking of skill performance indicators</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    precision: { label: "Precision", color: "hsl(var(--chart-1))" },
                    speed: { label: "Speed", color: "hsl(var(--chart-2))" },
                    technique: { label: "Technique", color: "hsl(var(--chart-3))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={realTimeData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="timestamp" />
                      <YAxis />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="skillPerformance.precision"
                        stroke="var(--color-precision)"
                        strokeWidth={2}
                        name="Precision"
                      />
                      <Line
                        type="monotone"
                        dataKey="skillPerformance.speed"
                        stroke="var(--color-speed)"
                        strokeWidth={2}
                        name="Speed"
                      />
                      <Line
                        type="monotone"
                        dataKey="skillPerformance.technique"
                        stroke="var(--color-technique)"
                        strokeWidth={2}
                        name="Technique"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Environmental Conditions</CardTitle>
                <CardDescription>Workshop environment monitoring</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Temperature</span>
                      <span className="text-sm">24°C</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Humidity</span>
                      <span className="text-sm">46%</span>
                    </div>
                    <Progress value={46} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Light Level</span>
                      <span className="text-sm">785 lux</span>
                    </div>
                    <Progress value={78} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">Noise Level</span>
                      <span className="text-sm">30 dB</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                </div>
                <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex items-center gap-2 text-green-800">
                    <CheckCircle className="h-4 w-4" />
                    <span className="text-sm font-medium">Optimal Learning Environment</span>
                  </div>
                  <div className="text-sm text-green-700 mt-1">
                    All environmental conditions are within ideal ranges for skill development.
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="devices" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {iotDevices.map((device) => (
              <Card key={device.id} className="relative">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getDeviceIcon(device.type)}
                      <CardTitle className="text-lg">{device.name}</CardTitle>
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className={`w-2 h-2 rounded-full ${getStatusColor(device.status).replace("text-", "bg-")}`}
                      ></div>
                      <Badge
                        variant={
                          device.status === "connected"
                            ? "default"
                            : device.status === "low_battery"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {device.status.replace("_", " ")}
                      </Badge>
                    </div>
                  </div>
                  <CardDescription>{device.location}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Battery Level</span>
                    <span className="text-sm">{device.batteryLevel}%</span>
                  </div>
                  <Progress value={device.batteryLevel} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    Last sync: {new Date(device.lastSync).toLocaleTimeString()}
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {device.capabilities.map((capability) => (
                      <Badge key={capability} variant="outline" className="text-xs">
                        {capability}
                      </Badge>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Configure
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                      Calibrate
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="skills-analysis" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Skills Progress Analysis</CardTitle>
              <CardDescription>Detailed analysis of skill development tracked by IoT sensors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {skillMetrics.map((skill) => (
                  <div key={skill.skill} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium">{skill.skill}</h4>
                        <div className="text-sm text-muted-foreground">
                          {skill.practiceTime}h practiced • Last: {new Date(skill.lastPracticed).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold">{skill.currentLevel}/10</div>
                        <div className="text-sm text-muted-foreground">Target: {skill.targetLevel}</div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Progress to Target</span>
                        <span>{Math.round((skill.currentLevel / skill.targetLevel) * 100)}%</span>
                      </div>
                      <Progress value={(skill.currentLevel / skill.targetLevel) * 100} className="h-2" />
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Accuracy</div>
                        <div className="font-semibold">{skill.accuracy}%</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Consistency</div>
                        <div className="font-semibold">{skill.consistency}%</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Improvement</div>
                        <div className="font-semibold text-green-600">+{skill.improvement}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Performance Radar</CardTitle>
                <CardDescription>Multi-dimensional skill performance analysis</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    current: { label: "Current Level", color: "hsl(var(--chart-1))" },
                    target: { label: "Target Level", color: "hsl(var(--chart-2))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart data={skillMetrics}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="skill" />
                      <PolarRadiusAxis angle={90} domain={[0, 10]} />
                      <Radar
                        name="Current Level"
                        dataKey="currentLevel"
                        stroke="var(--color-current)"
                        fill="var(--color-current)"
                        fillOpacity={0.1}
                      />
                      <Radar
                        name="Target Level"
                        dataKey="targetLevel"
                        stroke="var(--color-target)"
                        fill="var(--color-target)"
                        fillOpacity={0.1}
                      />
                      <Legend />
                    </RadarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Practice Time Distribution</CardTitle>
                <CardDescription>Time spent practicing different skills</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer
                  config={{
                    practiceTime: { label: "Practice Time (hours)", color: "hsl(var(--chart-1))" },
                  }}
                  className="h-[300px]"
                >
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={skillMetrics} layout="vertical">
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis type="category" dataKey="skill" />
                      <Tooltip content={<ChartTooltipContent />} />
                      <Bar dataKey="practiceTime" fill="var(--color-practiceTime)" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </ChartContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  AI-Generated Insights
                </CardTitle>
                <CardDescription>Machine learning analysis of your IoT data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="font-medium text-blue-900">Optimal Practice Time</div>
                  <div className="text-sm text-blue-700 mt-1">
                    Your hand stability and focus levels are highest between 10:30-11:30 AM. Consider scheduling
                    precision tasks during this window.
                  </div>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <div className="font-medium text-green-900">Skill Development Pattern</div>
                  <div className="text-sm text-green-700 mt-1">
                    Your welding precision improves 23% faster when environmental temperature is between 23-25°C.
                    Current conditions are optimal.
                  </div>
                </div>
                <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
                  <div className="font-medium text-purple-900">Fatigue Detection</div>
                  <div className="text-sm text-purple-700 mt-1">
                    Hand stability decreases after 40 minutes of continuous practice. Consider 5-minute breaks every 35
                    minutes.
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Personalized Recommendations
                </CardTitle>
                <CardDescription>Data-driven suggestions for skill improvement</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <TrendingUp className="h-5 w-5 text-green-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Focus on Circuit Assembly</div>
                      <div className="text-sm text-muted-foreground">
                        15% improvement potential identified. Practice fine motor control exercises.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Clock className="h-5 w-5 text-blue-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Extend Welding Sessions</div>
                      <div className="text-sm text-muted-foreground">
                        Your consistency improves with longer practice sessions. Try 60-minute blocks.
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 border rounded-lg">
                    <Thermometer className="h-5 w-5 text-orange-500 mt-0.5" />
                    <div>
                      <div className="font-medium">Environmental Optimization</div>
                      <div className="text-sm text-muted-foreground">
                        Reduce ambient noise by 10dB to improve focus levels during precision tasks.
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
