"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Calendar, Instagram, LayoutGrid, ChevronRight, ExternalLink, Heart, MessageCircle, Users, Verified, Grid3X3, Play, Clock, MapPin, Cake, Star, Bell } from "lucide-react"

type HubTab = "calendar" | "social"
type Member = "all" | "karina" | "winter" | "giselle" | "ningning"

// ===== CALENDAR DATA =====
interface ScheduleEvent {
  id: string
  title: string
  date: string
  time: string
  type: "concert" | "broadcast" | "release" | "vlive" | "fansign" | "birthday" | "solo"
  member: Member[]
  isLive?: boolean
  countdown?: boolean
}

const mockSchedule: ScheduleEvent[] = [
  { id: "1", title: "SYNK: PARALLEL LINE WORLD TOUR - SEOUL", date: "2025-01-11", time: "18:00", type: "concert", member: ["all"], countdown: true },
  { id: "2", title: "45th Golden Disc Awards", date: "2025-01-04", time: "18:00", type: "broadcast", member: ["all"] },
  { id: "3", title: "SYNK TOUR - TOKYO DOME", date: "2025-02-15", time: "18:00", type: "concert", member: ["all"] },
  { id: "4", title: "SYNK TOUR - BANGKOK", date: "2025-03-08", time: "19:00", type: "concert", member: ["all"] },
  { id: "5", title: "Karina Birthday V-Live", date: "2025-04-11", time: "20:00", type: "birthday", member: ["karina"] },
  { id: "6", title: "NEW MINI ALBUM Release", date: "2025-05-16", time: "18:00", type: "release", member: ["all"], countdown: true },
  { id: "7", title: "SYNK TOUR - LONDON", date: "2025-06-07", time: "19:00", type: "concert", member: ["all"] },
  { id: "8", title: "aespa 5th Anniversary Fan Meeting", date: "2025-11-17", time: "18:00", type: "fansign", member: ["all"], countdown: true },
  { id: "9", title: "MAMA Awards 2025", date: "2025-12-06", time: "18:00", type: "broadcast", member: ["all"] },
  { id: "10", title: "Winter Birthday", date: "2026-01-01", time: "00:00", type: "birthday", member: ["winter"] },
  { id: "11", title: "Full Album Vol. 2 Release", date: "2026-02-14", time: "18:00", type: "release", member: ["all"], countdown: true },
  { id: "12", title: "SYNK: EVOLUTION - MSG", date: "2026-05-09", time: "19:00", type: "concert", member: ["all"] },
]

const eventTypeColors: Record<string, string> = {
  concert: "border-primary text-primary bg-primary/10",
  broadcast: "border-blue-500 text-blue-400 bg-blue-500/10",
  release: "border-green-500 text-green-400 bg-green-500/10",
  vlive: "border-purple-500 text-purple-400 bg-purple-500/10",
  fansign: "border-pink-500 text-pink-400 bg-pink-500/10",
  birthday: "border-yellow-500 text-yellow-400 bg-yellow-500/10",
  solo: "border-orange-500 text-orange-400 bg-orange-500/10",
}

// ===== SOCIAL DATA =====
interface MemberProfile {
  id: string
  name: string
  stageName: string
  username: string
  avatar: string
  followers: string
  posts: string
  bio: string
  verified: boolean
  color: string
  lastPostMinutesAgo: number
}

interface InstagramPost {
  id: string
  imageUrl: string
  likes: string
  comments: string
  isVideo: boolean
  caption: string
  timestamp: string
  minutesAgo: number
}

const members: MemberProfile[] = [
  { id: "all", name: "All Members", stageName: "ALL", username: "aespa_official", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=ALL&backgroundColor=D7FF00&textColor=000000", followers: "19.8M", posts: "542", bio: "aespa Official", verified: true, color: "#D7FF00", lastPostMinutesAgo: 15 },
  { id: "karina", name: "Yu Jimin", stageName: "KARINA", username: "katarinabluu", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=KR&backgroundColor=FF6B9D&textColor=ffffff", followers: "16.2M", posts: "89", bio: "aespa KARINA", verified: true, color: "#FF6B9D", lastPostMinutesAgo: 45 },
  { id: "winter", name: "Kim Minjeong", stageName: "WINTER", username: "imwinter", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=WT&backgroundColor=06B6D4&textColor=ffffff", followers: "15.1M", posts: "72", bio: "aespa WINTER", verified: true, color: "#06B6D4", lastPostMinutesAgo: 120 },
  { id: "giselle", name: "Uchinaga Aeri", stageName: "GISELLE", username: "gigichuu_", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=GS&backgroundColor=8B5CF6&textColor=ffffff", followers: "12.8M", posts: "67", bio: "aespa GISELLE", verified: true, color: "#8B5CF6", lastPostMinutesAgo: 30 },
  { id: "ningning", name: "Ning Yizhuo", stageName: "NINGNING", username: "ningning_nn", avatar: "https://api.dicebear.com/7.x/initials/svg?seed=NN&backgroundColor=F59E0B&textColor=ffffff", followers: "11.9M", posts: "58", bio: "aespa NINGNING", verified: true, color: "#F59E0B", lastPostMinutesAgo: 180 }
]

const generateMockPosts = (memberId: string, color: string): InstagramPost[] => {
  const captions = ["MY, thank you!", "New concept coming soon...", "Behind the scenes", "Practice never stops", "Missing MY so much", "SYNK MODE: ACTIVATED"]
  const timeOffsets = [2, 15, 45, 120, 360, 720]
  return Array.from({ length: 6 }, (_, i) => ({
    id: `${memberId}-${i}`,
    imageUrl: `https://api.dicebear.com/7.x/shapes/svg?seed=${memberId}${i}&backgroundColor=${color.replace('#', '')}`,
    likes: `${Math.floor(Math.random() * 900 + 100)}K`,
    comments: `${Math.floor(Math.random() * 50 + 5)}K`,
    isVideo: i % 4 === 0,
    caption: captions[i % captions.length],
    timestamp: timeOffsets[i] < 60 ? `${timeOffsets[i]}M_AGO` : timeOffsets[i] < 1440 ? `${Math.floor(timeOffsets[i] / 60)}H_AGO` : `${Math.floor(timeOffsets[i] / 1440)}D_AGO`,
    minutesAgo: timeOffsets[i]
  }))
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

// ===== CALENDAR VIEW COMPONENT =====
function CalendarView() {
  const now = new Date()
  const sortedEvents = [...mockSchedule].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const upcomingEvents = sortedEvents.filter(e => new Date(e.date) >= now).slice(0, 8)

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const getDaysUntil = (dateStr: string) => {
    const eventDate = new Date(dateStr)
    const diff = Math.ceil((eventDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24))
    return diff
  }

  return (
    <div className="space-y-3">
      {upcomingEvents.map((event) => {
        const daysUntil = getDaysUntil(event.date)
        return (
          <div 
            key={event.id}
            className={cn(
              "glass-card p-4 border-l-4 transition-all hover:bg-secondary/50",
              eventTypeColors[event.type]
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn("px-2 py-0.5 font-mono text-[10px] uppercase border", eventTypeColors[event.type])}>
                    {event.type}
                  </span>
                  {event.countdown && daysUntil <= 30 && (
                    <span className="px-2 py-0.5 bg-primary/20 text-primary font-mono text-[10px] border border-primary/50">
                      D-{daysUntil}
                    </span>
                  )}
                </div>
                <h4 className="font-sans text-lg tracking-wider text-chrome truncate">{event.title}</h4>
                <div className="flex items-center gap-3 mt-2 font-mono text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {formatDate(event.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {event.time} KST
                  </span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
            </div>
          </div>
        )
      })}
    </div>
  )
}

// ===== SOCIAL VIEW COMPONENT =====
function SocialView() {
  const [activeMember, setActiveMember] = useState(members[0])
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null)
  const posts = generateMockPosts(activeMember.id, activeMember.color)

  return (
    <div>
      {/* Member tabs */}
      <div className="overflow-x-auto scrollbar-hide border-b border-silver/30 bg-secondary/30 -mx-4 px-4">
        <div className="flex items-center gap-2 py-2 min-w-max">
          {members.map((member) => {
            const isLive = member.lastPostMinutesAgo <= 60
            const isActive = activeMember.id === member.id
            return (
              <button
                key={member.id}
                onClick={() => setActiveMember(member)}
                className={cn(
                  "flex flex-col items-center gap-1 p-2 transition-all shrink-0",
                  isActive ? "scale-105" : "opacity-60 hover:opacity-100"
                )}
              >
                <div className="relative">
                  {isLive && (
                    <div className="absolute -inset-1 rounded-full bg-primary/50 animate-pulse blur-sm" />
                  )}
                  <div 
                    className={cn("relative w-10 h-10 p-0.5", isActive && "ring-2 ring-offset-1 ring-offset-background")}
                    style={{ background: isActive ? `linear-gradient(135deg, ${member.color}, ${member.color}80)` : isLive ? '#D7FF00' : 'var(--border)', ringColor: member.color }}
                  >
                    <img src={member.avatar} alt={member.stageName} className="w-full h-full object-cover bg-secondary" style={{ filter: 'grayscale(0.5) contrast(1.2)' }} />
                  </div>
                  {isLive && <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 px-1 py-0.5 bg-primary text-background text-[6px] font-mono">LIVE</div>}
                </div>
                <span className={cn("font-mono text-[8px] tracking-wider", isActive ? "text-chrome" : "text-muted-foreground")}>{member.stageName}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Profile header */}
      <div className="py-4 border-b border-silver/30">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 p-0.5 shrink-0" style={{ background: `linear-gradient(135deg, ${activeMember.color}, ${activeMember.color}80)` }}>
            <img src={activeMember.avatar} alt={activeMember.stageName} className="w-full h-full object-cover bg-secondary" style={{ filter: 'grayscale(0.3) contrast(1.2)' }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-sans text-xl tracking-wider text-chrome">{activeMember.stageName}</h3>
              {activeMember.verified && <Verified className="w-4 h-4 text-primary" />}
            </div>
            <div className="flex items-center gap-1 mb-2">
              <InstagramIcon className="w-3 h-3 text-muted-foreground" />
              <span className="font-mono text-xs text-muted-foreground">@{activeMember.username}</span>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs">
              <span><strong className="text-chrome">{activeMember.posts}</strong> <span className="text-muted-foreground">posts</span></span>
              <span><strong className="text-chrome">{activeMember.followers}</strong> <span className="text-muted-foreground">followers</span></span>
            </div>
          </div>
        </div>
        <a
          href={`https://instagram.com/${activeMember.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 w-full py-2 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] font-mono text-xs text-white text-center flex items-center justify-center gap-2 hover:opacity-90"
        >
          <ExternalLink className="w-3 h-3" />
          OPEN INSTAGRAM
        </a>
      </div>

      {/* Post grid */}
      <div className="grid grid-cols-3 gap-0.5 -mx-4 mt-3">
        {posts.map((post) => (
          <button key={post.id} onClick={() => setSelectedPost(post)} className="relative aspect-square bg-secondary overflow-hidden group">
            <img src={post.imageUrl} alt="Post" className="w-full h-full object-cover" style={{ filter: 'grayscale(0.4) contrast(1.25)' }} />
            {post.isVideo && <Play className="absolute top-2 right-2 w-4 h-4 text-white drop-shadow-lg" fill="currentColor" />}
            <div className="absolute bottom-1 left-1 px-1 py-0.5 bg-background/80 font-mono text-[7px] text-primary">SYNC: {post.timestamp}</div>
            <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
              <span className="flex items-center gap-1 font-mono text-xs text-chrome"><Heart className="w-3 h-3" fill="currentColor" />{post.likes}</span>
              <span className="flex items-center gap-1 font-mono text-xs text-chrome"><MessageCircle className="w-3 h-3" fill="currentColor" />{post.comments}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Post modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/95" onClick={() => setSelectedPost(null)}>
          <div className="glass-card max-w-md w-full mx-4 overflow-hidden animate-in fade-in zoom-in-95" onClick={e => e.stopPropagation()}>
            <img src={selectedPost.imageUrl} alt="Post" className="w-full aspect-square object-cover" style={{ filter: 'grayscale(0.3) contrast(1.2)' }} />
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 font-mono text-sm text-primary"><Heart className="w-4 h-4" />{selectedPost.likes}</span>
                  <span className="flex items-center gap-1 font-mono text-sm text-silver"><MessageCircle className="w-4 h-4" />{selectedPost.comments}</span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">SYNC: {selectedPost.timestamp}</span>
              </div>
              <p className="font-mono text-sm text-muted-foreground">{selectedPost.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ===== MAIN HUB COMPONENT =====
export function SynkHub() {
  const [activeTab, setActiveTab] = useState<HubTab>("calendar")

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Header */}
      <div className="p-4 glass-card border-b border-silver/30">
        <div className="flex items-center gap-2 mb-2">
          <LayoutGrid className="w-5 h-5 text-primary" />
          <h2 className="font-sans text-2xl tracking-wider text-chrome">SYNK_HUB</h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Calendar + Member Social | Unified Command Center
        </p>
      </div>

      {/* Tab selector */}
      <div className="flex border-b border-silver/30">
        <button
          onClick={() => setActiveTab("calendar")}
          className={cn(
            "flex-1 py-3 px-4 flex items-center justify-center gap-2 font-mono text-sm transition-all",
            activeTab === "calendar" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-chrome hover:bg-secondary/50"
          )}
        >
          <Calendar className="w-4 h-4" />
          SCHEDULE
        </button>
        <button
          onClick={() => setActiveTab("social")}
          className={cn(
            "flex-1 py-3 px-4 flex items-center justify-center gap-2 font-mono text-sm transition-all",
            activeTab === "social" ? "text-primary border-b-2 border-primary bg-primary/5" : "text-muted-foreground hover:text-chrome hover:bg-secondary/50"
          )}
        >
          <Instagram className="w-4 h-4" />
          SOCIAL
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {activeTab === "calendar" ? <CalendarView /> : <SocialView />}
      </div>
    </div>
  )
}
