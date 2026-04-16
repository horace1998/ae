"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { ExternalLink, Heart, MessageCircle, Users, Verified, Grid3X3, Play } from "lucide-react"

interface MemberProfile {
  id: string
  name: string
  stageName: string
  username: string
  avatar: string
  followers: string
  following: string
  posts: string
  bio: string
  verified: boolean
  color: string
  lastPostMinutesAgo: number // For live indicator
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
  {
    id: "all",
    name: "All Members",
    stageName: "ALL",
    username: "aespa_official",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=ALL&backgroundColor=D7FF00&textColor=000000",
    followers: "19.8M",
    following: "0",
    posts: "542",
    bio: "aespa Official | All member posts aggregated",
    verified: true,
    color: "#D7FF00",
    lastPostMinutesAgo: 15
  },
  {
    id: "karina",
    name: "Yu Jimin",
    stageName: "KARINA",
    username: "katarinabluu",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=KR&backgroundColor=FF6B9D&textColor=ffffff",
    followers: "16.2M",
    following: "0",
    posts: "89",
    bio: "aespa KARINA",
    verified: true,
    color: "#FF6B9D",
    lastPostMinutesAgo: 45
  },
  {
    id: "winter",
    name: "Kim Minjeong",
    stageName: "WINTER",
    username: "imwinter",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=WT&backgroundColor=06B6D4&textColor=ffffff",
    followers: "15.1M",
    following: "0",
    posts: "72",
    bio: "aespa WINTER",
    verified: true,
    color: "#06B6D4",
    lastPostMinutesAgo: 120
  },
  {
    id: "giselle",
    name: "Uchinaga Aeri",
    stageName: "GISELLE",
    username: "gigichuu_",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=GS&backgroundColor=8B5CF6&textColor=ffffff",
    followers: "12.8M",
    following: "0",
    posts: "67",
    bio: "aespa GISELLE",
    verified: true,
    color: "#8B5CF6",
    lastPostMinutesAgo: 30
  },
  {
    id: "ningning",
    name: "Ning Yizhuo",
    stageName: "NINGNING",
    username: "ningning_nn",
    avatar: "https://api.dicebear.com/7.x/initials/svg?seed=NN&backgroundColor=F59E0B&textColor=ffffff",
    followers: "11.9M",
    following: "0",
    posts: "58",
    bio: "aespa NINGNING",
    verified: true,
    color: "#F59E0B",
    lastPostMinutesAgo: 180
  }
]

// Generate mock posts for each member with timestamps
const generateMockPosts = (memberId: string, color: string): InstagramPost[] => {
  const captions = [
    "MY, thank you for always supporting us!",
    "New concept coming soon...",
    "Behind the scenes today",
    "Practice never stops",
    "Missing MY so much",
    "SYNK MODE: ACTIVATED",
    "See you at the next concert!",
    "Gratitude to all MY worldwide",
    "New music loading..."
  ]
  
  const timeOffsets = [2, 15, 45, 120, 360, 720, 1440, 2880, 4320]
  
  return Array.from({ length: 9 }, (_, i) => {
    const minutesAgo = timeOffsets[i]
    return {
      id: `${memberId}-${i}`,
      imageUrl: `https://api.dicebear.com/7.x/shapes/svg?seed=${memberId}${i}&backgroundColor=${color.replace('#', '')}`,
      likes: `${Math.floor(Math.random() * 900 + 100)}K`,
      comments: `${Math.floor(Math.random() * 50 + 5)}K`,
      isVideo: i % 4 === 0,
      caption: captions[i % captions.length],
      timestamp: formatTimestamp(minutesAgo),
      minutesAgo
    }
  })
}

function formatTimestamp(minutesAgo: number): string {
  if (minutesAgo < 60) return `${minutesAgo}M_AGO`
  if (minutesAgo < 1440) return `${Math.floor(minutesAgo / 60)}H_AGO`
  return `${Math.floor(minutesAgo / 1440)}D_AGO`
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

function MemberTab({ 
  member, 
  isActive, 
  onClick 
}: { 
  member: MemberProfile
  isActive: boolean
  onClick: () => void 
}) {
  const isLive = member.lastPostMinutesAgo <= 60
  
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1.5 p-2 transition-all shrink-0 relative",
        isActive ? "scale-105" : "opacity-70 hover:opacity-100",
        isActive && "glitch-transition"
      )}
    >
      <div className="relative">
        {/* Live indicator ring */}
        {isLive && (
          <div 
            className="absolute -inset-1 rounded-full animate-pulse"
            style={{ 
              background: `linear-gradient(135deg, #D7FF00, #D7FF0080)`,
              filter: 'blur(2px)'
            }}
          />
        )}
        <div 
          className={cn(
            "relative w-12 h-12 md:w-14 md:h-14 p-0.5 transition-all",
            isActive && "ring-2 ring-offset-1 ring-offset-background"
          )}
          style={{ 
            background: isActive 
              ? `linear-gradient(135deg, ${member.color}, ${member.color}80)` 
              : isLive ? '#D7FF00' : 'var(--border)',
            ringColor: member.color
          }}
        >
          <img 
            src={member.avatar} 
            alt={member.stageName}
            className={cn(
              "w-full h-full object-cover bg-secondary",
              "filter grayscale contrast-125" // Chrome filter effect
            )}
            style={{ filter: isActive ? 'grayscale(0.5) contrast(1.2)' : 'grayscale(0.8) contrast(1.3)' }}
          />
        </div>
        {isLive && (
          <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 px-1.5 py-0.5 bg-primary text-background text-[8px] font-mono">
            LIVE
          </div>
        )}
      </div>
      <span className={cn(
        "font-mono text-[9px] tracking-wider transition-colors",
        isActive ? "text-chrome" : "text-muted-foreground"
      )}>
        {member.stageName}
      </span>
    </button>
  )
}

function ProfileHeader({ member }: { member: MemberProfile }) {
  return (
    <div className="glass-card p-4 md:p-6 border-b border-silver/30">
      <div className="flex items-start gap-4 md:gap-6">
        {/* Avatar with chrome filter */}
        <div 
          className="w-20 h-20 md:w-28 md:h-28 p-0.5 shrink-0"
          style={{ background: `linear-gradient(135deg, ${member.color}, ${member.color}80)` }}
        >
          <img 
            src={member.avatar} 
            alt={member.stageName}
            className="w-full h-full object-cover bg-secondary"
            style={{ filter: 'grayscale(0.3) contrast(1.2)' }}
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h2 className="font-sans text-2xl md:text-3xl tracking-wider text-chrome truncate">
              {member.stageName}
            </h2>
            {member.verified && (
              <Verified className="w-5 h-5 text-primary shrink-0" />
            )}
          </div>
          
          <div className="flex items-center gap-2 mb-3">
            <InstagramIcon className="w-4 h-4 text-muted-foreground" />
            <span className="font-mono text-sm text-muted-foreground">@{member.username}</span>
          </div>

          <p className="font-mono text-xs text-silver mb-4 line-clamp-2">{member.bio}</p>

          {/* Stats */}
          <div className="flex items-center gap-6">
            <div className="text-center">
              <p className="font-sans text-xl text-chrome">{member.posts}</p>
              <p className="font-mono text-[10px] text-muted-foreground">POSTS</p>
            </div>
            <div className="text-center">
              <p className="font-sans text-xl text-chrome">{member.followers}</p>
              <p className="font-mono text-[10px] text-muted-foreground">FOLLOWERS</p>
            </div>
            <div className="text-center">
              <p className="font-sans text-xl text-chrome">{member.following}</p>
              <p className="font-mono text-[10px] text-muted-foreground">FOLLOWING</p>
            </div>
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-3 mt-4">
        <a
          href={`https://instagram.com/${member.username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2 px-4 bg-gradient-to-r from-[#F58529] via-[#DD2A7B] to-[#8134AF] font-mono text-xs text-white text-center flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
        >
          <ExternalLink className="w-3 h-3" />
          OPEN INSTAGRAM
        </a>
        <button 
          className="py-2 px-4 border border-silver/50 font-mono text-xs text-silver hover:bg-secondary transition-colors"
          style={{ borderColor: `${member.color}50` }}
        >
          <Users className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

function PostGrid({ posts }: { posts: InstagramPost[] }) {
  const [selectedPost, setSelectedPost] = useState<InstagramPost | null>(null)

  return (
    <>
      {/* Grid header */}
      <div className="flex items-center justify-center gap-8 py-3 border-b border-silver/30">
        <button className="flex items-center gap-2 text-chrome font-mono text-xs">
          <Grid3X3 className="w-4 h-4" />
          POSTS
        </button>
      </div>

      {/* Post grid */}
      <div className="grid grid-cols-3 gap-0.5">
        {posts.map((post) => (
          <button
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="relative aspect-square bg-secondary overflow-hidden group"
          >
            <img 
              src={post.imageUrl} 
              alt="Post"
              className="w-full h-full object-cover"
              style={{ filter: 'grayscale(0.4) contrast(1.25)' }}
            />
            {post.isVideo && (
              <div className="absolute top-2 right-2">
                <Play className="w-4 h-4 text-white drop-shadow-lg" fill="currentColor" />
              </div>
            )}
            {/* Timestamp overlay */}
            <div className="absolute bottom-1 left-1 px-1 py-0.5 bg-background/80 font-mono text-[8px] text-primary">
              SYNC_TIME: {post.timestamp}
            </div>
            <div className="absolute inset-0 bg-background/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
              <span className="flex items-center gap-1 font-mono text-xs text-chrome">
                <Heart className="w-4 h-4" fill="currentColor" />
                {post.likes}
              </span>
              <span className="flex items-center gap-1 font-mono text-xs text-chrome">
                <MessageCircle className="w-4 h-4" fill="currentColor" />
                {post.comments}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Post modal */}
      {selectedPost && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/95"
          onClick={() => setSelectedPost(null)}
        >
          <div 
            className="glass-card max-w-lg w-full mx-4 overflow-hidden animate-in fade-in zoom-in-95"
            onClick={e => e.stopPropagation()}
          >
            <img 
              src={selectedPost.imageUrl} 
              alt="Post"
              className="w-full aspect-square object-cover"
              style={{ filter: 'grayscale(0.3) contrast(1.2)' }}
            />
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1 font-mono text-sm text-primary">
                    <Heart className="w-5 h-5" />
                    {selectedPost.likes}
                  </span>
                  <span className="flex items-center gap-1 font-mono text-sm text-silver">
                    <MessageCircle className="w-5 h-5" />
                    {selectedPost.comments}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  SYNC_TIME: {selectedPost.timestamp}
                </span>
              </div>
              <p className="font-mono text-sm text-muted-foreground">{selectedPost.caption}</p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export function MembersSocial() {
  const [activeMember, setActiveMember] = useState(members[0])
  const [isTransitioning, setIsTransitioning] = useState(false)
  const posts = generateMockPosts(activeMember.id, activeMember.color)

  const handleMemberChange = (member: MemberProfile) => {
    if (member.id === activeMember.id) return
    setIsTransitioning(true)
    setTimeout(() => {
      setActiveMember(member)
      setIsTransitioning(false)
    }, 150)
  }

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Header */}
      <div className="p-4 glass-card border-b border-silver/30">
        <div className="flex items-center gap-2 mb-2">
          <InstagramIcon className="w-5 h-5 text-primary" />
          <h2 className="font-sans text-2xl tracking-wider text-chrome">MEMBER_SOCIAL</h2>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Official Instagram profiles | Cached Aggregator Model
        </p>
      </div>

      {/* Member tab bar */}
      <div className="overflow-x-auto scrollbar-hide border-b border-silver/30 bg-secondary/50">
        <div className="flex items-center justify-around min-w-max px-2 py-1">
          {members.map((member) => (
            <MemberTab
              key={member.id}
              member={member}
              isActive={activeMember.id === member.id}
              onClick={() => handleMemberChange(member)}
            />
          ))}
        </div>
      </div>

      {/* Content with glitch transition */}
      <div className={cn(
        "transition-all duration-150",
        isTransitioning && "opacity-0 translate-x-2"
      )}>
        {/* Profile */}
        <ProfileHeader member={activeMember} />

        {/* Posts grid */}
        <PostGrid posts={posts} />
      </div>

      {/* System status ticker */}
      <div className="fixed bottom-20 left-0 right-0 z-30 overflow-hidden">
        <div className="bg-background/90 border-t border-silver/20 py-1 px-4">
          <div className="flex items-center justify-center gap-4 font-mono text-[10px] text-primary animate-pulse">
            <span>[SYSTEM_SECURE]</span>
            <span className="text-silver">|</span>
            <span>[CACHE_ACTIVE]</span>
            <span className="text-silver">|</span>
            <span className="text-muted-foreground">LAST_SYNC: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
