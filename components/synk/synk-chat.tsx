"use client"

import { useState, useRef, useEffect } from "react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { 
  Send, 
  ThumbsDown, 
  AlertTriangle, 
  Shield, 
  Lock, 
  UserX,
  RefreshCw,
  Ban,
  CheckCircle
} from "lucide-react"

interface ChatMessage {
  id: string
  userId: string
  username: string
  avatar: string
  content: string
  timestamp: Date
  downvotes: number
  downvotedBy: string[]
  isHidden: boolean
  isSystem?: boolean
}

interface SuspendedUser {
  id: string
  username: string
  violations: number
  suspendedAt: Date
  reason: string
}

// Mock initial messages
const initialMessages: ChatMessage[] = [
  {
    id: "1",
    userId: "sys",
    username: "SYNK_SYSTEM",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=SYS&backgroundColor=D7FF00&textColor=000000",
    content: "Welcome to SYNK_CHAT. Community moderation is active. Be respectful to fellow MY!",
    timestamp: new Date(Date.now() - 3600000),
    downvotes: 0,
    downvotedBy: [],
    isHidden: false,
    isSystem: true
  },
  {
    id: "2",
    userId: "u1",
    username: "aespa_lover_99",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=AL&backgroundColor=FF6B9D&textColor=ffffff",
    content: "Did anyone see Karina's latest post? The styling is incredible!",
    timestamp: new Date(Date.now() - 1800000),
    downvotes: 0,
    downvotedBy: [],
    isHidden: false
  },
  {
    id: "3",
    userId: "u2",
    username: "winter_bias",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=WB&backgroundColor=06B6D4&textColor=ffffff",
    content: "Yes! Winter looked amazing too. The whole group is serving looks.",
    timestamp: new Date(Date.now() - 1200000),
    downvotes: 0,
    downvotedBy: [],
    isHidden: false
  },
  {
    id: "4",
    userId: "u3",
    username: "my_since_debut",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=MD&backgroundColor=8B5CF6&textColor=ffffff",
    content: "Can't wait for the comeback! Any predictions on the concept?",
    timestamp: new Date(Date.now() - 600000),
    downvotes: 0,
    downvotedBy: [],
    isHidden: false
  },
  {
    id: "5",
    userId: "u4",
    username: "ningning_stan",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=NS&backgroundColor=F59E0B&textColor=ffffff",
    content: "I think it might be a darker concept this time. The teasers seem mysterious.",
    timestamp: new Date(Date.now() - 300000),
    downvotes: 0,
    downvotedBy: [],
    isHidden: false
  }
]

// Preset stickers/emojis (app-native only)
const presetEmojis = ["💜", "🖤", "✨", "🔥", "💫", "🌟", "👑", "💎", "🦋", "🌙"]

function GoogleIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
    </svg>
  )
}

export function SynkChat() {
  const { user, isAuthenticated, login, isLoading } = useAuth()
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages)
  const [inputValue, setInputValue] = useState("")
  const [suspendedUsers, setSuspendedUsers] = useState<SuspendedUser[]>([])
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Admin mode (for demo - in production this would be role-based)
  const isAdmin = user?.username === "synk_my"

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!inputValue.trim() || !user) return

    // Check if user is suspended
    const isSuspended = suspendedUsers.some(su => su.id === user.id)
    if (isSuspended) return

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      username: user.username,
      avatar: user.avatar,
      content: inputValue.trim(),
      timestamp: new Date(),
      downvotes: 0,
      downvotedBy: [],
      isHidden: false
    }

    setMessages(prev => [...prev, newMessage])
    setInputValue("")
  }

  const handleDownvote = (messageId: string) => {
    if (!user) return

    setMessages(prev => prev.map(msg => {
      if (msg.id !== messageId) return msg
      if (msg.downvotedBy.includes(user.id)) return msg // Already downvoted
      if (msg.userId === user.id) return msg // Can't downvote own message

      const newDownvotes = msg.downvotes + 1
      const newDownvotedBy = [...msg.downvotedBy, user.id]
      const isHidden = newDownvotes >= 10

      // Check for user violations
      if (isHidden) {
        checkUserViolations(msg.userId, msg.username)
      }

      return {
        ...msg,
        downvotes: newDownvotes,
        downvotedBy: newDownvotedBy,
        isHidden
      }
    }))
  }

  const checkUserViolations = (userId: string, username: string) => {
    // Count hidden messages for this user
    const userHiddenCount = messages.filter(m => m.userId === userId && m.isHidden).length + 1
    
    if (userHiddenCount >= 3) {
      // Suspend user
      setSuspendedUsers(prev => {
        if (prev.some(su => su.id === userId)) return prev
        return [...prev, {
          id: userId,
          username,
          violations: userHiddenCount,
          suspendedAt: new Date(),
          reason: "Multiple community reports"
        }]
      })
    }
  }

  const handleRestoreUser = (userId: string) => {
    setSuspendedUsers(prev => prev.filter(su => su.id !== userId))
  }

  const handleBanUser = (userId: string) => {
    // In production, this would be a permanent ban
    // For demo, we just mark them as permanently banned
    setSuspendedUsers(prev => prev.map(su => 
      su.id === userId ? { ...su, reason: "PERMANENT_BAN" } : su
    ))
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
  }

  // Check if current user is suspended
  const currentUserSuspended = user ? suspendedUsers.find(su => su.id === user.id) : null

  return (
    <div className="min-h-screen pb-24 pt-16 flex flex-col">
      {/* Header */}
      <div className="p-4 glass-card border-b border-silver/30">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-primary" />
              <h2 className="font-sans text-2xl tracking-wider text-chrome">SYNK_CHAT</h2>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              Community chat | Text only | Google OAuth required
            </p>
          </div>
          {isAdmin && (
            <button
              onClick={() => setShowAdminPanel(!showAdminPanel)}
              className={cn(
                "p-2 border font-mono text-xs transition-colors",
                showAdminPanel 
                  ? "bg-primary text-background border-primary" 
                  : "border-silver/50 text-silver hover:bg-secondary"
              )}
            >
              ADMIN
            </button>
          )}
        </div>
      </div>

      {/* Admin Panel */}
      {showAdminPanel && isAdmin && (
        <div className="p-4 bg-destructive/10 border-b border-destructive/30">
          <h3 className="font-mono text-sm text-destructive mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            SUSPENDED ACCOUNTS ({suspendedUsers.length})
          </h3>
          {suspendedUsers.length === 0 ? (
            <p className="font-mono text-xs text-muted-foreground">No suspended accounts</p>
          ) : (
            <div className="space-y-2">
              {suspendedUsers.map(su => (
                <div key={su.id} className="flex items-center justify-between p-2 bg-background/50 border border-silver/20">
                  <div>
                    <p className="font-mono text-sm text-chrome">@{su.username}</p>
                    <p className="font-mono text-[10px] text-muted-foreground">
                      Violations: {su.violations} | {su.reason}
                    </p>
                  </div>
                  {su.reason !== "PERMANENT_BAN" && (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleRestoreUser(su.id)}
                        className="p-1.5 bg-primary/20 text-primary hover:bg-primary/30 transition-colors"
                        title="Restore"
                      >
                        <RefreshCw className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleBanUser(su.id)}
                        className="p-1.5 bg-destructive/20 text-destructive hover:bg-destructive/30 transition-colors"
                        title="Permanent Ban"
                      >
                        <Ban className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {su.reason === "PERMANENT_BAN" && (
                    <span className="font-mono text-xs text-destructive">BANNED</span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div 
            key={message.id}
            className={cn(
              "group",
              message.isHidden && "opacity-50"
            )}
          >
            {message.isHidden ? (
              <div className="p-3 bg-secondary/50 border border-silver/20">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <AlertTriangle className="w-4 h-4" />
                  <span className="font-mono text-xs">Signal Lost: Reported Content</span>
                </div>
              </div>
            ) : (
              <div className={cn(
                "flex gap-3",
                message.isSystem && "bg-primary/5 p-3 border border-primary/20"
              )}>
                <img 
                  src={message.avatar} 
                  alt={message.username}
                  className="w-8 h-8 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn(
                      "font-mono text-xs",
                      message.isSystem ? "text-primary" : "text-chrome"
                    )}>
                      @{message.username}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {formatTime(message.timestamp)}
                    </span>
                  </div>
                  <p className="font-mono text-sm text-silver break-words">{message.content}</p>
                  
                  {/* Downvote button (not for system messages or own messages) */}
                  {!message.isSystem && user && message.userId !== user.id && (
                    <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => handleDownvote(message.id)}
                        disabled={message.downvotedBy.includes(user.id)}
                        className={cn(
                          "flex items-center gap-1 px-2 py-1 font-mono text-[10px] transition-colors",
                          message.downvotedBy.includes(user.id)
                            ? "text-muted-foreground cursor-not-allowed"
                            : "text-silver hover:text-destructive hover:bg-destructive/10"
                        )}
                      >
                        <ThumbsDown className="w-3 h-3" />
                        {message.downvotes > 0 && message.downvotes}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="p-4 glass-card border-t border-silver/30">
        {!isAuthenticated ? (
          <button
            onClick={() => login("google")}
            disabled={isLoading}
            className="w-full py-3 px-4 bg-secondary border border-silver/50 font-mono text-sm text-chrome flex items-center justify-center gap-3 hover:bg-secondary/80 transition-colors disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-5 h-5 border-2 border-primary border-t-transparent animate-spin" />
                CONNECTING...
              </>
            ) : (
              <>
                <GoogleIcon className="w-5 h-5" />
                LOGIN WITH GOOGLE TO CHAT
              </>
            )}
          </button>
        ) : currentUserSuspended ? (
          <div className="p-4 bg-destructive/10 border border-destructive/30">
            <div className="flex items-center gap-2 text-destructive mb-2">
              <Lock className="w-5 h-5" />
              <span className="font-mono text-sm">Account suspended</span>
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              System Interruption: Awaiting Manual Justification by Admin
            </p>
          </div>
        ) : (
          <>
            {/* Emoji bar */}
            <div className="flex items-center gap-1 mb-2 overflow-x-auto pb-1">
              {presetEmojis.map((emoji, i) => (
                <button
                  key={i}
                  onClick={() => setInputValue(prev => prev + emoji)}
                  className="p-1.5 hover:bg-secondary transition-colors text-lg"
                >
                  {emoji}
                </button>
              ))}
            </div>
            
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Type a message..."
                className="flex-1 bg-secondary border border-silver/30 px-4 py-2 font-mono text-sm text-chrome placeholder:text-muted-foreground focus:outline-none focus:border-primary"
                maxLength={500}
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="px-4 py-2 bg-primary text-background font-mono text-sm hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="mt-2 font-mono text-[10px] text-muted-foreground text-center">
              Text and app-native emojis only | Image uploads disabled for security
            </p>
          </>
        )}
      </div>

      {/* System status ticker */}
      <div className="fixed bottom-20 left-0 right-0 z-30 overflow-hidden">
        <div className="bg-background/90 border-t border-silver/20 py-1 px-4">
          <div className="flex items-center justify-center gap-4 font-mono text-[10px] text-primary animate-pulse">
            <span>[SYSTEM_SECURE]</span>
            <span className="text-silver">|</span>
            <span>[COMMUNITY_MODERATION_ACTIVE]</span>
            <span className="text-silver">|</span>
            <span className="text-muted-foreground flex items-center gap-1">
              <CheckCircle className="w-3 h-3" />
              JUSTICE_SYSTEM_ONLINE
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
