"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Building2,
  GraduationCap,
  MessageSquare,
  Phone,
  Search,
  Send,
  User,
  CheckCheck,
  Plus,
  Paperclip,
  MoreVertical,
} from "lucide-react"

// Sample conversations data
const conversations = [
  {
    id: "conv-001",
    participant: {
      name: "Ghana Tech Solutions",
      type: "employer",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "GTS",
    },
    lastMessage: {
      content: "We'd like to schedule your technical interview for next week. Are you available?",
      timestamp: "2024-05-02T14:30:00Z",
      sender: "employer",
      read: false,
    },
    unreadCount: 2,
    status: "active",
  },
  {
    id: "conv-002",
    participant: {
      name: "Dr. Sarah Mensah",
      type: "institution",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "SM",
    },
    lastMessage: {
      content: "Your apprenticeship application has been approved. Congratulations!",
      timestamp: "2024-05-01T16:45:00Z",
      sender: "institution",
      read: true,
    },
    unreadCount: 0,
    status: "active",
  },
  {
    id: "conv-003",
    participant: {
      name: "Platform Support",
      type: "support",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "PS",
    },
    lastMessage: {
      content: "Thank you for contacting support. Your issue has been resolved.",
      timestamp: "2024-04-30T10:15:00Z",
      sender: "support",
      read: true,
    },
    unreadCount: 0,
    status: "resolved",
  },
  {
    id: "conv-004",
    participant: {
      name: "Accra Digital Agency",
      type: "employer",
      avatar: "/placeholder.svg?height=40&width=40",
      initials: "ADA",
    },
    lastMessage: {
      content: "Welcome to the team! Your onboarding starts Monday at 9 AM.",
      timestamp: "2024-04-28T12:00:00Z",
      sender: "employer",
      read: true,
    },
    unreadCount: 0,
    status: "active",
  },
]

// Sample messages for active conversation
const messages = [
  {
    id: "msg-001",
    content: "Hello! I saw your application for the Web Development Apprentice position.",
    timestamp: "2024-05-01T09:00:00Z",
    sender: "employer",
    read: true,
  },
  {
    id: "msg-002",
    content: "Hi! Thank you for considering my application. I'm very excited about this opportunity.",
    timestamp: "2024-05-01T09:15:00Z",
    sender: "user",
    read: true,
  },
  {
    id: "msg-003",
    content: "Great! I'd like to discuss your technical skills. Do you have experience with React?",
    timestamp: "2024-05-01T09:30:00Z",
    sender: "employer",
    read: true,
  },
  {
    id: "msg-004",
    content:
      "Yes, I've been learning React for the past 6 months and have built several projects. I can share my portfolio if you'd like.",
    timestamp: "2024-05-01T09:45:00Z",
    sender: "user",
    read: true,
  },
  {
    id: "msg-005",
    content: "That would be perfect! Please send me the link to your portfolio.",
    timestamp: "2024-05-02T14:00:00Z",
    sender: "employer",
    read: true,
  },
  {
    id: "msg-006",
    content: "We'd like to schedule your technical interview for next week. Are you available?",
    timestamp: "2024-05-02T14:30:00Z",
    sender: "employer",
    read: false,
  },
]

const getParticipantIcon = (type: string) => {
  switch (type) {
    case "employer":
      return <Building2 className="h-4 w-4" />
    case "institution":
      return <GraduationCap className="h-4 w-4" />
    case "support":
      return <MessageSquare className="h-4 w-4" />
    default:
      return <User className="h-4 w-4" />
  }
}

const getParticipantColor = (type: string) => {
  switch (type) {
    case "employer":
      return "bg-blue-100 text-blue-800"
    case "institution":
      return "bg-green-100 text-green-800"
    case "support":
      return "bg-purple-100 text-purple-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export function MessagesPortal() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedConversation, setSelectedConversation] = useState(conversations[0])
  const [newMessage, setNewMessage] = useState("")

  // Filter conversations
  const filteredConversations = conversations.filter((conv) =>
    conv.participant.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In a real app, this would send the message to the backend
      console.log("Sending message:", newMessage)
      setNewMessage("")
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60)

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    } else {
      return date.toLocaleDateString()
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
      {/* Conversations List */}
      <div className="lg:col-span-1">
        <Card className="h-full">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                Conversations
              </CardTitle>
              <Button size="sm" variant="outline">
                <Plus className="h-4 w-4 mr-2" />
                New
              </Button>
            </div>
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search conversations..."
                className="pl-8"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className={`p-4 cursor-pointer hover:bg-muted/50 border-b transition-colors ${
                    selectedConversation.id === conversation.id ? "bg-muted" : ""
                  }`}
                  onClick={() => setSelectedConversation(conversation)}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={conversation.participant.avatar || "/placeholder.svg"} />
                      <AvatarFallback>{conversation.participant.initials}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-sm truncate">{conversation.participant.name}</p>
                          <Badge
                            variant="secondary"
                            className={`text-xs ${getParticipantColor(conversation.participant.type)}`}
                          >
                            {getParticipantIcon(conversation.participant.type)}
                          </Badge>
                        </div>
                        {conversation.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {conversation.unreadCount}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground truncate mt-1">{conversation.lastMessage.content}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation.lastMessage.timestamp)}
                        </span>
                        {conversation.lastMessage.read && conversation.lastMessage.sender === "user" && (
                          <CheckCheck className="h-3 w-3 text-blue-500" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Chat Interface */}
      <div className="lg:col-span-2">
        <Card className="h-full flex flex-col">
          {/* Chat Header */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={selectedConversation.participant.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{selectedConversation.participant.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{selectedConversation.participant.name}</p>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className={`text-xs ${getParticipantColor(selectedConversation.participant.type)}`}
                    >
                      {getParticipantIcon(selectedConversation.participant.type)}
                      {selectedConversation.participant.type}
                    </Badge>
                    <span className="text-xs text-muted-foreground">Online</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button size="sm" variant="outline">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 p-4 overflow-y-auto">
            <div className="space-y-4">
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[70%] ${
                      message.sender === "user" ? "bg-primary text-primary-foreground" : "bg-muted"
                    } rounded-lg p-3`}
                  >
                    <p className="text-sm">{message.content}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span
                        className={`text-xs ${
                          message.sender === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {formatTime(message.timestamp)}
                      </span>
                      {message.sender === "user" && message.read && (
                        <CheckCheck className="h-3 w-3 text-primary-foreground/70" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>

          {/* Message Input */}
          <div className="border-t p-4">
            <div className="flex items-end gap-2">
              <Button size="sm" variant="outline">
                <Paperclip className="h-4 w-4" />
              </Button>
              <div className="flex-1">
                <Textarea
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="min-h-[40px] resize-none"
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                />
              </div>
              <Button size="sm" onClick={handleSendMessage} disabled={!newMessage.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
