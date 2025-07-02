"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  MessageSquare,
  Phone,
  Mail,
  Clock,
  Users,
  Headphones,
  AlertTriangle,
  CheckCircle,
  Send,
  Bot,
  User,
  Moon,
  Star,
} from "lucide-react"
import { useState } from "react"

const supportStats = [
  {
    label: "Average Response Time",
    value: "2 minutes",
    icon: Clock,
    color: "text-green-600",
  },
  {
    label: "Active Support Agents",
    value: "24/7",
    icon: Users,
    color: "text-blue-600",
  },
  {
    label: "Customer Satisfaction",
    value: "98.5%",
    icon: Star,
    color: "text-yellow-600",
  },
  {
    label: "Issues Resolved",
    value: "1,247",
    icon: CheckCircle,
    color: "text-purple-600",
  },
]

const chatMessages = [
  {
    id: 1,
    sender: "AI Assistant",
    message:
      "Hello! I'm here to help you with any questions about night shift opportunities. How can I assist you today?",
    time: "Just now",
    isBot: true,
  },
  {
    id: 2,
    sender: "You",
    message: "I'm looking for night shift jobs in the healthcare sector. What options are available?",
    time: "2 minutes ago",
    isBot: false,
  },
  {
    id: 3,
    sender: "AI Assistant",
    message:
      "Great! I found 445 healthcare night shift positions available. The most popular roles include Night Shift Nurses (avg. GHS 5,500/month + GHS 500 night allowance), Medical Assistants, and Emergency Care positions. Would you like me to show you specific opportunities in your area?",
    time: "1 minute ago",
    isBot: true,
  },
]

const supportChannels = [
  {
    name: "Live Chat",
    description: "Instant messaging with AI assistant",
    status: "Online",
    responseTime: "< 1 minute",
    icon: MessageSquare,
    available: true,
  },
  {
    name: "Voice Support",
    description: "Speak directly with support agents",
    status: "Available",
    responseTime: "< 3 minutes",
    icon: Phone,
    available: true,
  },
  {
    name: "Email Support",
    description: "Detailed assistance via email",
    status: "Active",
    responseTime: "< 30 minutes",
    icon: Mail,
    available: true,
  },
  {
    name: "Emergency Hotline",
    description: "24/7 urgent support line",
    status: "Always On",
    responseTime: "Immediate",
    icon: AlertTriangle,
    available: true,
  },
]

const recentTickets = [
  {
    id: "NS-2024-001",
    subject: "Night shift schedule conflict",
    status: "Resolved",
    priority: "Medium",
    created: "2 hours ago",
    agent: "Sarah K.",
  },
  {
    id: "NS-2024-002",
    subject: "Night allowance payment inquiry",
    status: "In Progress",
    priority: "High",
    created: "4 hours ago",
    agent: "Michael A.",
  },
  {
    id: "NS-2024-003",
    subject: "Job application status",
    status: "Resolved",
    priority: "Low",
    created: "6 hours ago",
    agent: "AI Assistant",
  },
]

export default function NightSupportPage() {
  const [chatInput, setChatInput] = useState("")
  const [ticketSubject, setTicketSubject] = useState("")
  const [ticketDescription, setTicketDescription] = useState("")

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      // Handle sending message
      setChatInput("")
    }
  }

  const handleSubmitTicket = () => {
    if (ticketSubject.trim() && ticketDescription.trim()) {
      // Handle ticket submission
      setTicketSubject("")
      setTicketDescription("")
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Moon className="h-8 w-8 text-blue-600" />
            24/7 Night Support
          </h1>
          <p className="text-muted-foreground">Round-the-clock assistance for all your night shift needs</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
            <CheckCircle className="h-3 w-3 mr-1" />
            All Systems Online
          </Badge>
        </div>
      </div>

      {/* Support Statistics */}
      <div className="grid gap-4 md:grid-cols-4">
        {supportStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Support Channels and Live Chat */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Support Channels */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Headphones className="h-5 w-5" />
              Support Channels
            </CardTitle>
            <CardDescription>Choose your preferred way to get help</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {supportChannels.map((channel, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <channel.icon className="h-5 w-5 text-blue-600" />
                  <div>
                    <h4 className="font-medium">{channel.name}</h4>
                    <p className="text-sm text-muted-foreground">{channel.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={channel.available ? "default" : "secondary"}>{channel.status}</Badge>
                  <p className="text-xs text-muted-foreground mt-1">{channel.responseTime}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Live Chat */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              AI Assistant Chat
            </CardTitle>
            <CardDescription>Get instant help from our AI-powered assistant</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Chat Messages */}
              <div className="h-64 overflow-y-auto space-y-3 p-3 bg-muted/20 rounded-lg">
                {chatMessages.map((message) => (
                  <div key={message.id} className={`flex gap-2 ${message.isBot ? "" : "flex-row-reverse"}`}>
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {message.isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </AvatarFallback>
                    </Avatar>
                    <div
                      className={`max-w-[80%] p-3 rounded-lg ${
                        message.isBot ? "bg-blue-100 text-blue-900" : "bg-primary text-primary-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <p className="text-xs opacity-70 mt-1">{message.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <div className="flex gap-2">
                <Input
                  placeholder="Type your message..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button onClick={handleSendMessage}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Support Tickets */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Create Ticket */}
        <Card>
          <CardHeader>
            <CardTitle>Create Support Ticket</CardTitle>
            <CardDescription>Need detailed assistance? Submit a support ticket</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium">Subject</label>
              <Input
                placeholder="Brief description of your issue"
                value={ticketSubject}
                onChange={(e) => setTicketSubject(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium">Description</label>
              <Textarea
                placeholder="Provide detailed information about your issue"
                value={ticketDescription}
                onChange={(e) => setTicketDescription(e.target.value)}
                rows={4}
              />
            </div>
            <Button onClick={handleSubmitTicket} className="w-full">
              Submit Ticket
            </Button>
          </CardContent>
        </Card>

        {/* Recent Tickets */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Support Tickets</CardTitle>
            <CardDescription>Track your support requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentTickets.map((ticket) => (
                <div key={ticket.id} className="p-3 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-sm">{ticket.id}</span>
                    <Badge
                      variant={
                        ticket.status === "Resolved"
                          ? "default"
                          : ticket.status === "In Progress"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {ticket.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{ticket.subject}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Agent: {ticket.agent}</span>
                    <span>{ticket.created}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Emergency Contact */}
      <Card className="border-red-200 bg-red-50">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-700">
            <AlertTriangle className="h-5 w-5" />
            Emergency Support
          </CardTitle>
          <CardDescription className="text-red-600">For urgent issues that require immediate attention</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-medium text-red-700">24/7 Emergency Hotline</p>
              <p className="text-2xl font-bold text-red-600">+233 (0) 800-NIGHT</p>
              <p className="text-sm text-red-600">
                Available for workplace emergencies, safety concerns, and urgent support needs
              </p>
            </div>
            <Button variant="destructive" size="lg">
              <Phone className="h-4 w-4 mr-2" />
              Call Emergency Line
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
