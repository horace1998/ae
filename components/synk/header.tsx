"use client"

import { useState, useRef, useEffect } from "react"
import { Bell, Settings, X, Sparkles, Package, Users, Zap, LogIn, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { LoginModal } from "@/components/synk/login-modal"

interface Notification {
  id: string
  type: "spark" | "trade" | "system" | "community"
  title: string
  message: string
  timestamp: string
  read: boolean
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "spark",
    title: "New Spark!",
    message: "SYNK_TRADER sparked your Karina Whiplash PC",
    timestamp: "2m ago",
    read: false
  },
  {
    id: "2",
    type: "trade",
    title: "Trade Interest",
    message: "MY_SEOUL_01 wants to trade for your Winter set",
    timestamp: "15m ago",
    read: false
  },
  {
    id: "3",
    type: "community",
    title: "Trending Item",
    message: "Your OT4 Concert Bundle is trending with 50+ sparks",
    timestamp: "1h ago",
    read: true
  },
  {
    id: "4",
    type: "system",
    title: "Welcome to SYNK",
    message: "Complete your profile to unlock all features",
    timestamp: "2h ago",
    read: true
  },
]

const notificationIcons = {
  spark: Sparkles,
  trade: Package,
  community: Users,
  system: Zap
}

interface HeaderProps {
  title?: string
}

export function Header({ title = "SYNK_PORTAL" }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const { user, isAuthenticated, logout } = useAuth()

  const unreadCount = notifications.filter(n => !n.read).length

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowNotifications(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 glass-card border-b border-silver/30">
      <div className="flex items-center justify-between h-14 md:h-16 px-4 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 flex items-center justify-center">
              <svg viewBox="0 0 32 32" className="w-full h-full">
                <polygon 
                  points="16,2 30,16 16,30 2,16" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="1.5"
                  className="text-primary"
                />
                <polygon 
                  points="16,8 24,16 16,24 8,16" 
                  fill="currentColor"
                  className="text-primary"
                />
              </svg>
            </div>
            <div className="absolute inset-0 bg-primary/30 blur-lg -z-10" />
          </div>
          <h1 className="text-xl md:text-2xl font-sans tracking-widest text-chrome">
            {title}
          </h1>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Notifications */}
          <div className="relative" ref={dropdownRef}>
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-secondary transition-colors relative group"
            >
              <Bell className={cn(
                "w-5 h-5 transition-colors",
                showNotifications ? "text-primary" : "text-silver group-hover:text-primary"
              )} />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-primary animate-pulse" />
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-full mt-2 w-80 max-w-[calc(100vw-2rem)] glass-card border border-silver/30 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="flex items-center justify-between p-3 border-b border-silver/30">
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-primary" />
                    <span className="font-mono text-xs text-chrome">NOTIFICATIONS</span>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 bg-primary text-background font-mono text-[10px]">
                        {unreadCount}
                      </span>
                    )}
                  </div>
                  {unreadCount > 0 && (
                    <button 
                      onClick={markAllAsRead}
                      className="font-mono text-[10px] text-primary hover:underline"
                    >
                      MARK ALL READ
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center">
                      <Bell className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="font-mono text-xs text-muted-foreground">No notifications</p>
                    </div>
                  ) : (
                    notifications.map((notification) => {
                      const Icon = notificationIcons[notification.type]
                      return (
                        <div 
                          key={notification.id}
                          onClick={() => markAsRead(notification.id)}
                          className={cn(
                            "p-3 border-b border-silver/20 cursor-pointer transition-colors hover:bg-secondary/50",
                            !notification.read && "bg-primary/5"
                          )}
                        >
                          <div className="flex items-start gap-3">
                            <div className={cn(
                              "p-1.5 mt-0.5",
                              notification.type === "spark" && "bg-primary/20 text-primary",
                              notification.type === "trade" && "bg-chrome/20 text-chrome",
                              notification.type === "community" && "bg-[#FF6B9D]/20 text-[#FF6B9D]",
                              notification.type === "system" && "bg-silver/20 text-silver"
                            )}>
                              <Icon className="w-3 h-3" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs text-chrome truncate">
                                  {notification.title}
                                </span>
                                <button 
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    clearNotification(notification.id)
                                  }}
                                  className="p-0.5 hover:bg-secondary"
                                >
                                  <X className="w-3 h-3 text-muted-foreground" />
                                </button>
                              </div>
                              <p className="font-mono text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                                {notification.message}
                              </p>
                              <span className="font-mono text-[10px] text-muted-foreground/60 mt-1 block">
                                {notification.timestamp}
                              </span>
                            </div>
                            {!notification.read && (
                              <div className="w-1.5 h-1.5 bg-primary mt-2 shrink-0" />
                            )}
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>
              </div>
            )}
          </div>

          <button className="p-2 hover:bg-secondary transition-colors group">
            <Settings className="w-5 h-5 text-silver group-hover:text-primary transition-colors" />
          </button>

          {/* Auth button */}
          {isAuthenticated ? (
            <div className="flex items-center gap-2">
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-secondary border border-silver/30">
                <img 
                  src={user?.avatar} 
                  alt={user?.displayName}
                  className="w-5 h-5"
                />
                <span className="font-mono text-xs text-chrome truncate max-w-[100px]">
                  @{user?.username}
                </span>
              </div>
              <button 
                onClick={logout}
                className="p-2 hover:bg-secondary transition-colors group"
                title="Logout"
              >
                <LogOut className="w-5 h-5 text-silver group-hover:text-destructive transition-colors" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setShowLoginModal(true)}
              className="flex items-center gap-2 px-3 py-1.5 bg-primary text-background font-mono text-xs hover:bg-primary/90 transition-colors"
            >
              <LogIn className="w-4 h-4" />
              <span className="hidden md:inline">LOGIN</span>
            </button>
          )}
        </div>
      </div>

      {/* Login Modal */}
      <LoginModal 
        isOpen={showLoginModal} 
        onClose={() => setShowLoginModal(false)} 
      />
    </header>
  )
}
