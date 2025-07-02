"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Send, X, Bot, User, Minimize2, Maximize2, Sparkles, HelpCircle } from "lucide-react"
import { useUser } from "@/contexts/user-context"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  content: string
  sender: "user" | "bot"
  timestamp: Date
  type?: "text" | "quick-reply" | "suggestion"
}

interface QuickReply {
  id: string
  text: string
  category: string
}

const quickReplies: QuickReply[] = [
  { id: "1", text: "How do I apply for an apprenticeship?", category: "applications" },
  { id: "2", text: "What training programs are available?", category: "programs" },
  { id: "3", text: "How does the AI matching work?", category: "ai-features" },
  { id: "4", text: "How to post a job as an employer?", category: "jobs" },
  { id: "5", text: "What is the 24-Hour Economy program?", category: "economy" },
  { id: "6", text: "How do I track my progress?", category: "progress" },
]

const platformKnowledge = {
  applications: {
    keywords: ["apply", "application", "apprenticeship", "how to apply", "submit"],
    responses: [
      "To apply for an apprenticeship:\n\n1. **Browse Available Programs**: Go to Dashboard → Apprenticeships to see all available opportunities\n2. **Check Requirements**: Review prerequisites, skills needed, and program details\n3. **Submit Application**: Click 'Apply Now' and fill out the application form\n4. **Track Progress**: Monitor your application status in Dashboard → Applications\n5. **Prepare for Interview**: If selected, you'll receive interview details via Messages\n\nNeed help with a specific step? I'm here to guide you!",
      "The application process is simple! First, create your profile with complete information. Then browse apprenticeships that match your interests and skills. When you find one you like, click 'Apply' and follow the guided application process. You can track all your applications in the Applications portal.",
    ],
  },
  programs: {
    keywords: ["training", "program", "course", "learn", "skills", "available programs"],
    responses: [
      "We offer diverse training programs across multiple sectors:\n\n**🔧 Technical Skills**: Engineering, IT, Manufacturing\n**💻 Digital Skills**: Web Development, Data Analysis, Digital Marketing\n**🌱 Green Skills**: Renewable Energy, Sustainable Agriculture\n**🏢 Business Skills**: Entrepreneurship, Finance, Management\n**🌙 24-Hour Economy**: Night Shift Operations, Logistics\n\nEach program includes:\n✅ Hands-on training\n✅ Industry mentorship\n✅ Certification upon completion\n✅ Job placement assistance\n\nWhich sector interests you most?",
    ],
  },
  "ai-features": {
    keywords: ["ai", "matching", "artificial intelligence", "smart", "algorithm"],
    responses: [
      "Our AI-Powered Career Guidance system includes:\n\n**🎯 Skills Gap Analyzer**: Compares your current skills with job requirements and recommends personalized learning paths\n\n**📈 Job Market Predictor**: Uses labor market data to suggest in-demand skills for Ghana's growing economy\n\n**🚀 Career Path Predictor**: Analyzes your performance and suggests optimal career trajectories\n\n**🗣️ Voice Assistant**: Supports English, Twi, Ga, and Hausa for accessibility\n\nThe AI learns from your interactions to provide increasingly personalized recommendations!",
    ],
  },
  jobs: {
    keywords: ["job", "employment", "post job", "employer", "hire", "recruit"],
    responses: [
      "For Employers posting jobs:\n\n1. **Access Employer Dashboard**: Switch to employer view\n2. **Go to Jobs Section**: Navigate to Dashboard → Jobs → Post New Job\n3. **Fill Job Details**: Include title, description, requirements, salary\n4. **Set Preferences**: Location, experience level, skills needed\n5. **Publish**: Your job will be visible to qualified apprentices\n\n**AI Matching** automatically suggests the best candidates based on:\n✅ Skills alignment\n✅ Location preferences\n✅ Experience level\n✅ Career goals\n\nWant help optimizing your job posting?",
    ],
  },
  economy: {
    keywords: ["24-hour", "economy", "night", "shift", "round the clock"],
    responses: [
      "The **24-Hour Economy Program** supports Ghana's vision for round-the-clock economic activity:\n\n**🌙 Night Shift Opportunities**:\n• IT Support & Monitoring\n• Healthcare Services\n• Security & Surveillance\n• Logistics & Transportation\n• Customer Service\n\n**🔄 AI Shift Matching**: Matches apprentices with night-economy roles based on:\n• Schedule preferences\n• Skills compatibility\n• Location accessibility\n• Safety considerations\n\n**📊 Benefits**:\n• Higher pay rates for night shifts\n• Flexible scheduling options\n• Transportation coordination\n• 24/7 support services\n\nInterested in night-economy opportunities?",
    ],
  },
  progress: {
    keywords: ["progress", "track", "dashboard", "status", "completion"],
    responses: [
      "Track your journey through multiple dashboards:\n\n**📊 Main Dashboard**: Overview of applications, training progress, and achievements\n\n**📋 Applications Portal**: Real-time status of all your applications with progress bars\n\n**📚 Learning Portal**: Course completion, skill development, and certification progress\n\n**🎯 AI Career Guidance**: Personalized recommendations and career path tracking\n\n**🏆 Achievements**: Badges, certifications, and milestone celebrations\n\nYou can also export your progress reports and share achievements on social media!",
    ],
  },
  general: {
    keywords: ["help", "support", "contact", "about", "platform"],
    responses: [
      "Welcome to Ghana's National Digital Apprenticeship Platform! 🇬🇭\n\n**Our Mission**: Empowering Ghana's youth through digital skills and apprenticeship opportunities\n\n**Key Features**:\n🎓 Comprehensive training programs\n🤖 AI-powered career guidance\n💼 Job matching and placement\n🌍 Multi-language support\n📱 Mobile-friendly platform\n\n**Need Help?**\n• Use quick replies below for common questions\n• Visit our Help Center for detailed guides\n• Contact support for personalized assistance\n\nHow can I help you succeed today?",
    ],
  },
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      content:
        "👋 Hello! I'm **GAIA** (Ghana AI Assistant), your intelligent guide for the National Digital Apprenticeship Platform.\n\n🤖 I'm an AI chatbot designed to help you with:\n• Apprenticeship applications\n• Training programs\n• Job opportunities\n• Platform navigation\n• Career guidance\n\nAsk me anything about the platform - I'm here 24/7 to help! 🚀",
      sender: "bot",
      timestamp: new Date(),
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const { user } = useUser()

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Check each knowledge category
    for (const [category, data] of Object.entries(platformKnowledge)) {
      if (data.keywords.some((keyword) => lowerMessage.includes(keyword))) {
        const responses = data.responses
        return responses[Math.floor(Math.random() * responses.length)]
      }
    }

    // Role-specific responses
    if (user) {
      switch (user.role) {
        case "apprentice":
          return "As an apprentice, you have access to training programs, job applications, and career guidance. Try asking about 'how to apply for apprenticeships' or 'available training programs'. What specific area would you like help with?"
        case "employer":
          return "As an employer, you can post jobs, review applications, and access our talent pool. Try asking about 'how to post a job' or 'finding qualified candidates'. How can I help you find the right talent?"
        case "institution":
          return "As an institution, you can create training programs, manage courses, and track student progress. Try asking about 'creating new programs' or 'managing enrollments'. What would you like to know?"
        case "admin":
          return "As an admin, you have access to system analytics, user management, and platform oversight. Try asking about 'platform statistics' or 'user management'. How can I assist with platform administration?"
      }
    }

    // Default responses for unmatched queries
    const defaultResponses = [
      "I'd be happy to help! Could you be more specific about what you're looking for? You can ask about applications, training programs, jobs, or platform features.",
      "I'm here to help with the Ghana National Digital Apprenticeship Platform. Try asking about apprenticeships, training programs, AI features, or job opportunities.",
      "Let me help you navigate the platform! You can ask about applications, courses, career guidance, or any other platform features. What interests you most?",
    ]

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)]
  }

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: content.trim(),
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate AI thinking time
    setTimeout(
      () => {
        const botResponse: Message = {
          id: (Date.now() + 1).toString(),
          content: generateBotResponse(content),
          sender: "bot",
          timestamp: new Date(),
        }

        setMessages((prev) => [...prev, botResponse])
        setIsTyping(false)
      },
      1000 + Math.random() * 2000,
    ) // 1-3 seconds delay
  }

  const handleQuickReply = (reply: QuickReply) => {
    handleSendMessage(reply.text)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage(inputValue)
    }
  }

  const handleClose = () => {
    setIsOpen(false)
    setIsMinimized(false)
  }

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <div className="relative">
          {/* Pulsing indicator */}
          <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-500 rounded-full animate-pulse flex items-center justify-center">
            <div className="h-2 w-2 bg-white rounded-full"></div>
          </div>

          <Button
            onClick={() => setIsOpen(true)}
            className="h-14 w-14 rounded-full shadow-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-110"
            size="icon"
          >
            <div className="flex items-center justify-center">
              <Bot className="h-6 w-6" />
              <Sparkles className="h-3 w-3 absolute -top-1 -right-1 text-yellow-300" />
            </div>
          </Button>

          {/* Tooltip */}
          <div className="absolute bottom-16 right-0 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none">
            Chat with GAIA - AI Assistant
          </div>
        </div>
      </div>
    )
  }

  return (
    <Card
      className={cn(
        "fixed bottom-4 right-4 w-96 shadow-2xl z-50 transition-all duration-300 border-2",
        isMinimized ? "h-16" : "h-[600px]",
        "border-gradient-to-r from-blue-500 to-purple-500",
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className="relative">
            <Avatar className="h-10 w-10 border-2 border-white">
              <AvatarFallback className="bg-white text-blue-600">
                <Bot className="h-5 w-5" />
              </AvatarFallback>
            </Avatar>
            <div className="absolute -top-1 -right-1 h-4 w-4 bg-green-400 rounded-full border-2 border-white flex items-center justify-center">
              <Sparkles className="h-2 w-2 text-white" />
            </div>
          </div>
          <div>
            <CardTitle className="text-sm font-bold flex items-center gap-2">
              GAIA - AI Assistant
              <Badge variant="secondary" className="text-xs bg-white/20 text-white border-white/30">
                AI Chatbot
              </Badge>
            </CardTitle>
            <p className="text-xs text-blue-100 flex items-center gap-1">
              {isTyping ? (
                <>
                  <div className="flex space-x-1">
                    <div className="w-1 h-1 bg-blue-200 rounded-full animate-bounce"></div>
                    <div
                      className="w-1 h-1 bg-blue-200 rounded-full animate-bounce"
                      style={{ animationDelay: "0.1s" }}
                    ></div>
                    <div
                      className="w-1 h-1 bg-blue-200 rounded-full animate-bounce"
                      style={{ animationDelay: "0.2s" }}
                    ></div>
                  </div>
                  Typing...
                </>
              ) : (
                <>
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Online • Ready to help
                </>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white hover:bg-white/20"
            onClick={() => setIsMinimized(!isMinimized)}
            title={isMinimized ? "Expand chat" : "Minimize chat"}
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-white hover:bg-red-500/20 hover:text-red-200"
            onClick={handleClose}
            title="Close chat"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      {!isMinimized && (
        <CardContent className="flex flex-col h-[520px] p-0">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={cn(
                    "flex items-start space-x-2",
                    message.sender === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {message.sender === "bot" && (
                    <Avatar className="h-8 w-8 border-2 border-blue-200">
                      <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div
                    className={cn(
                      "rounded-lg px-4 py-3 max-w-[85%] text-sm shadow-md",
                      message.sender === "user"
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white ml-auto"
                        : "bg-gray-50 border border-gray-200",
                    )}
                  >
                    <div className="whitespace-pre-wrap">{message.content}</div>
                    <div
                      className={cn(
                        "text-xs mt-2 flex items-center gap-1",
                        message.sender === "user" ? "text-blue-100" : "text-gray-500",
                      )}
                    >
                      {message.sender === "bot" && <Bot className="h-3 w-3" />}
                      {message.timestamp.toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                  {message.sender === "user" && (
                    <Avatar className="h-8 w-8 border-2 border-purple-200">
                      <AvatarImage src={user?.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start space-x-2">
                  <Avatar className="h-8 w-8 border-2 border-blue-200">
                    <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      <Bot className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div className="bg-gray-50 border border-gray-200 rounded-lg px-4 py-3 shadow-md">
                    <div className="flex space-x-1 items-center">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-purple-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                      <span className="text-xs text-gray-500 ml-2">GAIA is thinking...</span>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>

          {/* Quick Replies */}
          <div className="p-4 border-t bg-gray-50">
            <div className="flex items-center gap-2 text-xs text-gray-600 mb-3">
              <HelpCircle className="h-4 w-4" />
              <span className="font-medium">Popular questions:</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {quickReplies.slice(0, 3).map((reply) => (
                <Badge
                  key={reply.id}
                  variant="outline"
                  className="cursor-pointer hover:bg-blue-50 hover:border-blue-300 text-xs py-1 px-2 transition-colors"
                  onClick={() => handleQuickReply(reply)}
                >
                  {reply.text}
                </Badge>
              ))}
            </div>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t bg-white">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask GAIA anything about the platform..."
                className="flex-1 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                disabled={isTyping}
              />
              <Button
                onClick={() => handleSendMessage(inputValue)}
                disabled={!inputValue.trim() || isTyping}
                size="icon"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <div className="text-xs text-gray-500 mt-2 text-center">
              Powered by AI • Press Enter to send • Type 'help' for assistance
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}
