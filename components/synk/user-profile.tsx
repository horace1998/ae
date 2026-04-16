"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"
import { 
  User, 
  Shield, 
  MapPin, 
  Calendar, 
  Activity, 
  ShoppingBag,
  Share2,
  Settings,
  ChevronRight,
  Image as ImageIcon,
  Award,
  LogOut
} from "lucide-react"

const defaultProfile = {
  username: "SYNK_MY_001",
  tier: "DEVOTEE",
  joinDate: "2023-08-15",
  loginStreak: 45,
  stamps: 4,
  totalPhotos: 127,
  eventsAttended: 8,
  tradesCompleted: 23,
  achievements: [
    { id: "1", name: "FIRST SYNC", description: "Completed first login", unlocked: true },
    { id: "2", name: "DEVOTED ONE", description: "30-day login streak", unlocked: true },
    { id: "3", name: "GLOBE TROTTER", description: "Collect 3 regional stamps", unlocked: true },
    { id: "4", name: "ELITE TRADER", description: "Complete 50 trades", unlocked: false },
    { id: "5", name: "CONCERT GOER", description: "Attend 10 events", unlocked: false },
    { id: "6", name: "PHOTO MASTER", description: "Upload 200 photos", unlocked: false },
  ],
}

const quickStats = [
  { icon: MapPin, label: "VENUES", value: "12" },
  { icon: Calendar, label: "EVENTS", value: "8" },
  { icon: Activity, label: "STREAMS", value: "1.2K" },
  { icon: ShoppingBag, label: "TRADES", value: "23" },
]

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

function LoginGate({ onLogin, isLoading }: { onLogin: () => void; isLoading: boolean }) {
  return (
    <div className="min-h-screen pb-24 pt-16 flex items-center justify-center">
      <div className="glass-card p-8 max-w-sm w-full mx-4 text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-secondary border border-primary/50 flex items-center justify-center">
          <User className="w-10 h-10 text-primary" />
        </div>
        
        <h2 className="font-sans text-2xl tracking-wider text-chrome mb-2">SYNK_PROFILE</h2>
        <p className="font-mono text-xs text-muted-foreground mb-6">
          Connect with Google to access your profile and sync your MY journey across devices.
        </p>

        <button
          onClick={onLogin}
          disabled={isLoading}
          className="w-full py-3 px-4 bg-secondary border border-silver/50 font-mono text-sm text-chrome flex items-center justify-center gap-3 hover:bg-secondary/80 hover:border-primary/50 transition-all disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-primary border-t-transparent animate-spin" />
              SYNCING...
            </>
          ) : (
            <>
              <GoogleIcon className="w-5 h-5" />
              CONNECT WITH GOOGLE
            </>
          )}
        </button>

        <div className="mt-6 p-3 bg-primary/5 border border-primary/20">
          <p className="font-mono text-[10px] text-primary">
            Your data is encrypted and stored securely. We only access your email and display name.
          </p>
        </div>
      </div>
    </div>
  )
}

export function UserProfile() {
  const [showExportModal, setShowExportModal] = useState(false)
  const { user, isAuthenticated, login, logout, isLoading } = useAuth()

  // Show login gate if not authenticated
  if (!isAuthenticated) {
    return <LoginGate onLogin={() => login("google")} isLoading={isLoading} />
  }

  // Use user data from auth, with fallbacks to default profile
  const userProfile = {
    ...defaultProfile,
    username: user?.displayName?.toUpperCase().replace(/\s+/g, '_') || defaultProfile.username,
    avatar: user?.avatar,
  }

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Profile header */}
      <div className="glass-card border-b border-silver/30 p-6">
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="w-20 h-20 bg-secondary border-2 border-primary flex items-center justify-center shrink-0 overflow-hidden">
            {user?.avatar ? (
              <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
            ) : (
              <User className="w-10 h-10 text-primary" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h2 className="font-sans text-2xl tracking-wider text-chrome">{userProfile.username}</h2>
              <Shield className="w-5 h-5 text-primary" />
            </div>
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs px-2 py-0.5 bg-primary/20 text-primary border border-primary/50">
                {userProfile.tier}
              </span>
              <span className="font-mono text-xs text-muted-foreground">
                SINCE {userProfile.joinDate}
              </span>
            </div>
            <div className="flex items-center gap-1 text-primary font-mono text-sm">
              <Activity className="w-4 h-4" />
              <span>{userProfile.loginStreak} DAY STREAK</span>
            </div>
          </div>

          <button 
            onClick={logout}
            className="p-2 border border-silver/30 hover:border-destructive/50 hover:bg-destructive/10 transition-colors group"
            title="Logout"
          >
            <LogOut className="w-5 h-5 text-muted-foreground group-hover:text-destructive" />
          </button>
        </div>

        {/* Connected account indicator */}
        <div className="mt-4 p-3 bg-primary/5 border border-primary/20 flex items-center gap-3">
          <GoogleIcon className="w-5 h-5" />
          <div className="flex-1">
            <p className="font-mono text-xs text-chrome">Connected via Google</p>
            <p className="font-mono text-[10px] text-muted-foreground">{user?.email}</p>
          </div>
          <span className="px-2 py-0.5 bg-green-500/20 text-green-400 font-mono text-[10px] border border-green-500/50">SYNCED</span>
        </div>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-2 mt-6">
          {quickStats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-secondary p-3 text-center">
                <Icon className="w-4 h-4 text-primary mx-auto mb-1" />
                <p className="font-sans text-lg text-chrome">{stat.value}</p>
                <p className="font-mono text-[8px] text-muted-foreground">{stat.label}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* Mission Report Export */}
      <div className="px-4 py-4">
        <button
          onClick={() => setShowExportModal(true)}
          className="w-full glass-card p-4 flex items-center justify-between hover:border-primary/50 transition-all group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 flex items-center justify-center">
              <Share2 className="w-5 h-5 text-primary" />
            </div>
            <div className="text-left">
              <h3 className="font-sans text-lg tracking-wider text-chrome group-hover:text-primary transition-colors">
                GENERATE MISSION REPORT
              </h3>
              <p className="font-mono text-xs text-muted-foreground">
                Create shareable status card for social flex
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
        </button>
      </div>

      {/* Achievements */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-primary" />
          <h3 className="font-sans text-xl tracking-wider text-chrome">ACHIEVEMENTS</h3>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {userProfile.achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={cn(
                "glass-card p-4 transition-all",
                achievement.unlocked ? "border-primary/30" : "opacity-50"
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={cn(
                  "w-8 h-8 flex items-center justify-center border",
                  achievement.unlocked ? "border-primary bg-primary/20" : "border-silver/30 bg-secondary"
                )}>
                  <Award className={cn(
                    "w-4 h-4",
                    achievement.unlocked ? "text-primary" : "text-muted-foreground"
                  )} />
                </div>
                {achievement.unlocked && (
                  <span className="font-mono text-[8px] text-primary">UNLOCKED</span>
                )}
              </div>
              <h4 className={cn(
                "font-sans text-sm tracking-wider",
                achievement.unlocked ? "text-chrome" : "text-muted-foreground"
              )}>
                {achievement.name}
              </h4>
              <p className="font-mono text-[10px] text-muted-foreground mt-1">
                {achievement.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Activity summary */}
      <div className="px-4 pb-4">
        <h3 className="font-sans text-xl tracking-wider text-chrome mb-4">RECENT_ACTIVITY</h3>
        
        <div className="space-y-2">
          {[
            { action: "Visited KWANGYA SEOUL", time: "2h ago", icon: MapPin },
            { action: "Uploaded 3 photos", time: "5h ago", icon: ImageIcon },
            { action: "Completed trade #23", time: "1d ago", icon: ShoppingBag },
            { action: "Unlocked JP-OSA stamp", time: "3d ago", icon: Award },
          ].map((activity, i) => {
            const Icon = activity.icon
            return (
              <div key={i} className="glass-card p-3 flex items-center gap-3">
                <div className="w-8 h-8 bg-secondary flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1">
                  <p className="font-mono text-sm text-chrome">{activity.action}</p>
                  <p className="font-mono text-[10px] text-muted-foreground">{activity.time}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setShowExportModal(false)}>
          <div 
            className="w-full max-w-sm animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mission Report Card Preview */}
            <div className="glass-card border border-primary overflow-hidden">
              <div className="bg-gradient-to-r from-primary/30 to-transparent p-4 border-b border-primary/30">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary animate-pulse" />
                  <span className="font-mono text-xs text-primary tracking-widest">SYNK_PORTAL // MISSION REPORT</span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-secondary border border-primary flex items-center justify-center overflow-hidden">
                    {user?.avatar ? (
                      <img src={user.avatar} alt={user.displayName} className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-6 h-6 text-primary" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-sans text-xl tracking-wider text-chrome">{userProfile.username}</h4>
                    <p className="font-mono text-xs text-primary">{userProfile.tier}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-4">
                  <div className="bg-secondary p-2 text-center">
                    <p className="font-sans text-2xl text-primary">{userProfile.loginStreak}</p>
                    <p className="font-mono text-[8px] text-muted-foreground">DAY STREAK</p>
                  </div>
                  <div className="bg-secondary p-2 text-center">
                    <p className="font-sans text-2xl text-chrome">{userProfile.stamps}</p>
                    <p className="font-mono text-[8px] text-muted-foreground">STAMPS</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 justify-center">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={cn(
                        "w-8 h-8 border flex items-center justify-center font-mono text-xs",
                        i <= userProfile.stamps ? "border-primary bg-primary/20 text-primary" : "border-silver/30 text-muted-foreground"
                      )}
                    >
                      {i <= userProfile.stamps ? "KR" : "?"}
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-secondary px-4 py-2 flex items-center justify-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">GENERATED VIA SYNK_PORTAL</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 py-3 border border-silver/30 font-mono text-sm hover:border-primary/50 transition-colors"
              >
                CANCEL
              </button>
              <button className="flex-1 py-3 bg-primary text-primary-foreground font-mono text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                <Share2 className="w-4 h-4" />
                EXPORT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
