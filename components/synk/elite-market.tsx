"use client"

import { useState, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"
import { 
  Eye, 
  EyeOff, 
  Sparkles,
  Package,
  X,
  MessageCircle,
  Instagram,
  Upload,
  Filter,
  Grid3X3,
  Zap,
  ArrowRight,
  Users,
  RefreshCw
} from "lucide-react"

type StatusTag = "flex" | "trade"

interface GalleryItem {
  id: string
  name: string
  member: "karina" | "winter" | "giselle" | "ningning" | "ot4"
  era: string
  imageUrl?: string
  status: StatusTag
  owner: {
    username: string
    social: string
    socialType: "instagram" | "threads"
  }
  sparks: number
  uploadedAt: string
  isUserSparked?: boolean
}

interface ActivityFeedItem {
  id: string
  message: string
  timestamp: string
}

const memberColors: Record<string, { text: string; border: string; bg: string }> = {
  karina: { text: "text-[#FF6B9D]", border: "border-[#FF6B9D]", bg: "bg-[#FF6B9D]" },
  winter: { text: "text-[#87CEEB]", border: "border-[#87CEEB]", bg: "bg-[#87CEEB]" },
  giselle: { text: "text-[#9B59B6]", border: "border-[#9B59B6]", bg: "bg-[#9B59B6]" },
  ningning: { text: "text-[#FFD700]", border: "border-[#FFD700]", bg: "bg-[#FFD700]" },
  ot4: { text: "text-primary", border: "border-primary", bg: "bg-primary" },
}

const mockGalleryItems: GalleryItem[] = [
  { 
    id: "1", 
    name: "Karina Whiplash PC #1", 
    member: "karina", 
    era: "Whiplash",
    status: "flex", 
    owner: { username: "MY_SEOUL_01", social: "my_seoul_collector", socialType: "instagram" },
    sparks: 127,
    uploadedAt: "2 hours ago"
  },
  { 
    id: "2", 
    name: "Winter Holographic Set", 
    member: "winter", 
    era: "Supernova",
    status: "trade", 
    owner: { username: "SYNK_TRADER", social: "synk.trader", socialType: "threads" },
    sparks: 256,
    uploadedAt: "5 hours ago"
  },
  { 
    id: "3", 
    name: "Giselle Signed Polaroid", 
    member: "giselle", 
    era: "Drama",
    status: "flex", 
    owner: { username: "ELITE_COLL", social: "elite_aespa", socialType: "instagram" },
    sparks: 412,
    uploadedAt: "1 day ago"
  },
  { 
    id: "4", 
    name: "NingNing Drama Era PC", 
    member: "ningning", 
    era: "Drama",
    status: "trade", 
    owner: { username: "MY_CHINA_42", social: "ningning_collector", socialType: "threads" },
    sparks: 89,
    uploadedAt: "3 hours ago"
  },
  { 
    id: "5", 
    name: "OT4 Concert Bundle", 
    member: "ot4", 
    era: "SYNK Tour",
    status: "trade", 
    owner: { username: "KWANGYA_FAN", social: "kwangya_shop", socialType: "instagram" },
    sparks: 334,
    uploadedAt: "12 hours ago"
  },
  { 
    id: "6", 
    name: "Karina Black Mamba Era", 
    member: "karina", 
    era: "Black Mamba",
    status: "flex", 
    owner: { username: "OG_MY_2020", social: "og_my_collector", socialType: "instagram" },
    sparks: 567,
    uploadedAt: "2 days ago"
  },
  { 
    id: "7", 
    name: "Winter Girls Variant", 
    member: "winter", 
    era: "Girls",
    status: "trade", 
    owner: { username: "ICE_WINTER", social: "ice.winter.my", socialType: "threads" },
    sparks: 145,
    uploadedAt: "6 hours ago"
  },
  { 
    id: "8", 
    name: "Giselle Savage PC", 
    member: "giselle", 
    era: "Savage",
    status: "flex", 
    owner: { username: "PURPLE_MY", social: "purple_giselle", socialType: "instagram" },
    sparks: 203,
    uploadedAt: "1 day ago"
  },
]

const mockActivityFeed: ActivityFeedItem[] = [
  { id: "a1", message: "User_88 just uploaded a rare Karina PC", timestamp: "2m ago" },
  { id: "a2", message: "User_HK is looking for Winter 'Whiplash' variants", timestamp: "5m ago" },
  { id: "a3", message: "SYNK_TRADER received 50 sparks on their collection", timestamp: "8m ago" },
  { id: "a4", message: "New OT4 Drama bundle uploaded by MY_SEOUL", timestamp: "12m ago" },
  { id: "a5", message: "User_JP sparked Giselle Signed Polaroid", timestamp: "15m ago" },
  { id: "a6", message: "ELITE_COLL is open for NingNing trades", timestamp: "18m ago" },
  { id: "a7", message: "Rare Black Mamba era PC spotted in the vault", timestamp: "22m ago" },
  { id: "a8", message: "User_LA looking for Supernova photocards", timestamp: "25m ago" },
]

// Activity Feed Ticker Component
function ActivityTicker({ items }: { items: ActivityFeedItem[] }) {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [items.length])

  return (
    <div className="glass-card border-b border-silver/30 py-2 px-4 overflow-hidden">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1 shrink-0">
          <Zap className="w-3 h-3 text-primary animate-pulse" />
          <span className="font-mono text-[10px] text-primary">LIVE</span>
        </div>
        <div className="relative h-5 flex-1 overflow-hidden">
          <div 
            className="absolute inset-0 flex items-center transition-transform duration-500"
            style={{ transform: `translateY(-${currentIndex * 100}%)` }}
          >
            {items.map((item, idx) => (
              <div 
                key={item.id}
                className="absolute w-full h-5 flex items-center font-mono text-xs text-chrome"
                style={{ top: `${idx * 100}%` }}
              >
                <span className="truncate">{item.message}</span>
                <span className="ml-2 text-muted-foreground shrink-0">{item.timestamp}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// Gallery Card Component with Whiplash Filter
function GalleryCard({ 
  item, 
  ghostMode, 
  onSelect, 
  onSpark 
}: { 
  item: GalleryItem
  ghostMode: boolean
  onSelect: (item: GalleryItem) => void
  onSpark: (id: string) => void 
}) {
  const colors = memberColors[item.member] || memberColors.ot4
  const glowIntensity = Math.min(item.sparks / 100, 5)
  
  return (
    <div
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelect(item) }}
      className={cn(
        "glass-card p-3 text-left transition-all group relative",
        "hover:border-primary/50 cursor-pointer",
        colors.border,
        "border-opacity-30"
      )}
      style={{
        boxShadow: item.sparks > 100 
          ? `0 0 ${glowIntensity * 4}px ${glowIntensity}px ${item.member === 'karina' ? '#FF6B9D' : item.member === 'winter' ? '#87CEEB' : item.member === 'giselle' ? '#9B59B6' : item.member === 'ningning' ? '#FFD700' : '#D7FF00'}40`
          : undefined
      }}
    >
      {/* Item image with Whiplash Filter */}
      <div className="aspect-square bg-secondary mb-3 relative overflow-hidden">
        {item.imageUrl ? (
          <img 
            src={item.imageUrl} 
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              filter: "contrast(1.1) saturate(0.8) brightness(1.05)",
            }}
          />
        ) : (
          <div 
            className="absolute inset-0 flex items-center justify-center"
            style={{
              filter: "contrast(1.1) saturate(0.8) brightness(1.05)",
              background: "linear-gradient(135deg, rgba(192,192,192,0.1) 0%, transparent 50%)"
            }}
          >
            <Package className="w-8 h-8 text-muted-foreground" />
          </div>
        )}
        
        {/* Chrome overlay filter */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-chrome/5 via-transparent to-chrome/10" />
        
        {/* Status Tag */}
        <div className={cn(
          "absolute top-2 left-2 px-2 py-1 font-mono text-[9px] font-bold tracking-wider",
          item.status === "flex" 
            ? "bg-chrome/90 text-background" 
            : "bg-primary/90 text-background"
        )}>
          [{item.status.toUpperCase()}]
        </div>

        {/* Member Tag */}
        <div className={cn(
          "absolute top-2 right-2 px-2 py-0.5 font-mono text-[8px]",
          colors.bg,
          "bg-opacity-80 text-background"
        )}>
          {item.member.toUpperCase()}
        </div>

        {/* Spark Button */}
        <button
          onClick={(e) => {
            e.stopPropagation()
            onSpark(item.id)
          }}
          className={cn(
            "absolute bottom-2 right-2 p-2 transition-all",
            item.isUserSparked 
              ? "bg-primary text-background" 
              : "bg-black/60 text-chrome hover:bg-primary/80 hover:text-background"
          )}
        >
          <Sparkles className="w-4 h-4" />
        </button>
      </div>

      {/* Item info */}
      <h4 className="font-sans text-sm tracking-wider text-chrome line-clamp-1 group-hover:text-primary transition-colors">
        {item.name}
      </h4>
      <p className="font-mono text-[10px] text-muted-foreground mt-1">ERA: {item.era}</p>
      
      <div className="flex items-center justify-between mt-2">
        <span className="font-mono text-xs text-muted-foreground">
          @{ghostMode ? "***" : item.owner.username.slice(0, 8)}
        </span>
        <div className="flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-primary" />
          <span className="font-mono text-xs text-primary">{item.sparks}</span>
        </div>
      </div>
    </div>
  )
}

export function EliteMarket() {
  const [ghostMode, setGhostMode] = useState(false)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)
  const [activeFilter, setActiveFilter] = useState<"all" | "flex" | "trade">("all")
  const [memberFilter, setMemberFilter] = useState<string>("all")
  const [galleryItems, setGalleryItems] = useState(mockGalleryItems)
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadPreview, setUploadPreview] = useState<string | null>(null)
  const [uploadFileName, setUploadFileName] = useState<string | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadForm, setUploadForm] = useState({
    itemName: "",
    member: "KARINA",
    era: "Whiplash",
    status: "flex" as "flex" | "trade",
    socialPlatform: "instagram",
    socialHandle: ""
  })
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setUploadFileName(file.name)
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setUploadFileName(file.name)
      const reader = new FileReader()
      reader.onloadend = () => {
        setUploadPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const clearUpload = () => {
    setUploadPreview(null)
    setUploadFileName(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const closeUploadModal = () => {
    setShowUploadModal(false)
    clearUpload()
    setUploadForm({
      itemName: "",
      member: "KARINA",
      era: "Whiplash",
      status: "flex",
      socialPlatform: "instagram",
      socialHandle: ""
    })
  }

  const handleUploadSubmit = () => {
    if (!uploadPreview || !uploadForm.itemName.trim()) {
      return
    }

    setIsUploading(true)

    // Simulate upload delay
    setTimeout(() => {
      const newItem: GalleryItem = {
        id: `upload-${Date.now()}`,
        name: uploadForm.itemName.trim(),
        imageUrl: uploadPreview,
        member: uploadForm.member.toLowerCase() as GalleryItem["member"],
        era: uploadForm.era,
        status: uploadForm.status,
        owner: {
          username: uploadForm.socialHandle || "ANON_USER",
          social: uploadForm.socialHandle || "anonymous",
          socialType: uploadForm.socialPlatform as "instagram" | "threads"
        },
        sparks: 0,
        uploadedAt: "Just now",
        isUserSparked: false
      }

      setGalleryItems(prev => [newItem, ...prev])
      setIsUploading(false)
      closeUploadModal()
    }, 1500)
  }

  const handleSpark = (id: string) => {
    setGalleryItems(items => 
      items.map(item => 
        item.id === id 
          ? { 
              ...item, 
              sparks: item.isUserSparked ? item.sparks - 1 : item.sparks + 1,
              isUserSparked: !item.isUserSparked 
            }
          : item
      )
    )
  }

  const filteredItems = galleryItems
    .filter(item => activeFilter === "all" || item.status === activeFilter)
    .filter(item => memberFilter === "all" || item.member === memberFilter)
    .sort((a, b) => b.sparks - a.sparks)

  const totalSparks = galleryItems.reduce((acc, item) => acc + item.sparks, 0)
  const totalCollectors = new Set(galleryItems.map(item => item.owner.username)).size

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Live Activity Ticker */}
      <ActivityTicker items={mockActivityFeed} />

      {/* Vault Header */}
      <div className="glass-card border-b border-silver/30 p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="font-sans text-2xl tracking-wider text-chrome">COMMUNITY_VAULT</h2>
            <p className="font-mono text-xs text-muted-foreground mt-1">FAN GALLERY & SHOWCASE</p>
          </div>
          <div className="flex items-center gap-2">
            {/* Ghost mode toggle */}
            <button
              onClick={() => setGhostMode(!ghostMode)}
              className={cn(
                "p-2 border transition-all",
                ghostMode ? "border-primary bg-primary/10" : "border-silver/30"
              )}
              title="Ghost Mode - Hide usernames"
            >
              {ghostMode ? <EyeOff className="w-5 h-5 text-primary" /> : <Eye className="w-5 h-5" />}
            </button>
            {/* Upload Button */}
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-background font-mono text-xs"
            >
              <Upload className="w-4 h-4" />
              UPLOAD
            </button>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-secondary p-3 text-center">
            <p className="font-mono text-[10px] text-muted-foreground">TOTAL_SPARKS</p>
            <p className="font-sans text-lg text-primary">{totalSparks.toLocaleString()}</p>
          </div>
          <div className="bg-secondary p-3 text-center">
            <p className="font-mono text-[10px] text-muted-foreground">COLLECTORS</p>
            <p className="font-sans text-lg text-chrome">{totalCollectors}</p>
          </div>
          <div className="bg-secondary p-3 text-center">
            <p className="font-mono text-[10px] text-muted-foreground">ITEMS</p>
            <p className="font-sans text-lg text-chrome">{galleryItems.length}</p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="sticky top-14 z-30 glass-card border-b border-silver/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {(["all", "flex", "trade"] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-4 py-2 font-mono text-xs tracking-wider whitespace-nowrap transition-all",
                  "border border-silver/30",
                  activeFilter === filter
                    ? filter === "flex" 
                      ? "bg-chrome text-background border-chrome" 
                      : filter === "trade"
                      ? "bg-primary text-background border-primary"
                      : "bg-primary text-background border-primary"
                    : "bg-secondary hover:border-primary/50"
                )}
              >
                {filter === "flex" ? "[FLEX]" : filter === "trade" ? "[OPEN FOR TRADE]" : "ALL"}
              </button>
            ))}
          </div>
          
          {/* Member Filter */}
          <div className="flex items-center gap-1 ml-2">
            <Filter className="w-4 h-4 text-muted-foreground" />
            <select
              value={memberFilter}
              onChange={(e) => setMemberFilter(e.target.value)}
              className="bg-secondary border border-silver/30 font-mono text-xs px-2 py-1 text-chrome"
            >
              <option value="all">ALL</option>
              <option value="karina">KARINA</option>
              <option value="winter">WINTER</option>
              <option value="giselle">GISELLE</option>
              <option value="ningning">NINGNING</option>
              <option value="ot4">OT4</option>
            </select>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-2 mb-4">
          <Grid3X3 className="w-5 h-5 text-primary" />
          <h3 className="font-sans text-xl tracking-wider text-chrome">FAN_GALLERY</h3>
          <span className="font-mono text-xs text-muted-foreground ml-auto">
            {filteredItems.length} items
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {filteredItems.map((item) => (
            <GalleryCard
              key={item.id}
              item={item}
              ghostMode={ghostMode}
              onSelect={setSelectedItem}
              onSpark={handleSpark}
            />
          ))}
        </div>
      </div>

      {/* Item Detail Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80" onClick={() => setSelectedItem(null)}>
          <div 
            className="w-full max-w-lg glass-card border-t border-silver/50 p-6 animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={cn(
                    "font-mono text-xs px-2 py-1",
                    selectedItem.status === "flex" 
                      ? "bg-chrome text-background" 
                      : "bg-primary text-background"
                  )}>
                    [{selectedItem.status.toUpperCase()}]
                  </span>
                  <span className={cn(
                    "font-mono text-xs px-2 py-1",
                    memberColors[selectedItem.member].bg,
                    "bg-opacity-80 text-background"
                  )}>
                    {selectedItem.member.toUpperCase()}
                  </span>
                </div>
                <h3 className="font-sans text-2xl tracking-wider text-chrome">{selectedItem.name}</h3>
                <p className="font-mono text-sm text-muted-foreground">ERA: {selectedItem.era}</p>
              </div>
              <button onClick={() => setSelectedItem(null)} className="p-2 hover:bg-secondary">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Item preview with Whiplash Filter */}
            <div 
              className="aspect-video bg-secondary border border-silver/30 mb-4 flex items-center justify-center relative overflow-hidden"
              style={{
                filter: "contrast(1.1) saturate(0.8) brightness(1.05)"
              }}
            >
              <Package className="w-12 h-12 text-muted-foreground" />
              <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-chrome/5 via-transparent to-chrome/10" />
            </div>

            {/* Collector info */}
            <div className="flex items-center justify-between mb-4 p-3 bg-secondary border border-silver/30">
              <div>
                <p className="font-mono text-[10px] text-muted-foreground">COLLECTOR</p>
                <p className="font-sans text-lg text-chrome">
                  {ghostMode ? "***" : selectedItem.owner.username}
                </p>
                <p className="font-mono text-xs text-muted-foreground">
                  @{ghostMode ? "***" : selectedItem.owner.social}
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 justify-end">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span className="font-sans text-xl text-primary">{selectedItem.sparks}</span>
                </div>
                <p className="font-mono text-[10px] text-muted-foreground">SPARKS</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button 
                onClick={() => handleSpark(selectedItem.id)}
                className={cn(
                  "flex-1 py-3 font-mono text-sm tracking-wider flex items-center justify-center gap-2 transition-all",
                  selectedItem.isUserSparked 
                    ? "bg-primary/20 text-primary border border-primary" 
                    : "bg-secondary border border-silver/30 hover:border-primary"
                )}
              >
                <Sparkles className="w-4 h-4" />
                {selectedItem.isUserSparked ? "SPARKED" : "SPARK IT"}
              </button>
              
              {selectedItem.status === "trade" && (
                <a
                  href={`https://${selectedItem.owner.socialType === 'instagram' ? 'instagram.com' : 'threads.net'}/${selectedItem.owner.social}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-3 bg-primary text-background font-mono text-sm tracking-wider flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors"
                >
                  {selectedItem.owner.socialType === 'instagram' ? (
                    <Instagram className="w-4 h-4" />
                  ) : (
                    <MessageCircle className="w-4 h-4" />
                  )}
                  CONTACT COLLECTOR
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {selectedItem.status === "flex" && (
              <p className="text-center font-mono text-xs text-muted-foreground mt-3">
                This collector is just showing off - not open for trades
              </p>
            )}
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={closeUploadModal}>
          <div 
            className="w-full max-w-md glass-card border border-silver/50 overflow-hidden animate-in zoom-in-95 duration-300 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-primary/20 to-transparent p-6 border-b border-silver/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-sans text-2xl tracking-wider text-chrome">UPLOAD_TO_VAULT</h3>
                  <p className="font-mono text-xs text-muted-foreground mt-1">SHARE YOUR COLLECTION</p>
                </div>
                <button onClick={closeUploadModal} className="p-2 hover:bg-secondary">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* Hidden file input */}
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {/* Upload Area */}
              {uploadPreview ? (
                <div className="relative border-2 border-primary/50 overflow-hidden">
                  <img 
                    src={uploadPreview} 
                    alt="Preview" 
                    className="w-full aspect-square object-cover"
                    style={{
                      filter: "contrast(1.1) saturate(0.8) brightness(1.05)"
                    }}
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-chrome/5 via-transparent to-chrome/10" />
                  <button 
                    onClick={clearUpload}
                    className="absolute top-2 right-2 p-2 bg-black/60 hover:bg-black/80 transition-colors"
                  >
                    <X className="w-4 h-4 text-chrome" />
                  </button>
                  <div className="absolute bottom-2 left-2 right-2 bg-black/60 p-2">
                    <p className="font-mono text-xs text-chrome truncate">{uploadFileName}</p>
                  </div>
                </div>
              ) : (
                <div 
                  onClick={() => fileInputRef.current?.click()}
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                  className="border-2 border-dashed border-silver/30 p-8 text-center hover:border-primary/50 transition-colors cursor-pointer"
                >
                  <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                  <p className="font-mono text-sm text-chrome mb-1">DROP IMAGE HERE</p>
                  <p className="font-mono text-xs text-muted-foreground">or tap to browse</p>
                  <p className="font-mono text-[10px] text-primary mt-2">Supports: JPG, PNG, WebP</p>
                </div>
              )}

              {/* Form Fields */}
              <div className="space-y-3">
                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1">ITEM NAME *</label>
                  <input 
                    type="text" 
                    placeholder="e.g., Karina Whiplash PC #1"
                    value={uploadForm.itemName}
                    onChange={(e) => setUploadForm(prev => ({ ...prev, itemName: e.target.value }))}
                    className="w-full bg-secondary border border-silver/30 p-3 font-mono text-sm text-chrome placeholder:text-muted-foreground focus:border-primary outline-none"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-xs text-muted-foreground block mb-1">MEMBER</label>
                    <select 
                      value={uploadForm.member}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, member: e.target.value }))}
                      className="w-full bg-secondary border border-silver/30 p-3 font-mono text-sm text-chrome"
                    >
                      <option>KARINA</option>
                      <option>WINTER</option>
                      <option>GISELLE</option>
                      <option>NINGNING</option>
                      <option>OT4</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-mono text-xs text-muted-foreground block mb-1">ERA</label>
                    <select 
                      value={uploadForm.era}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, era: e.target.value }))}
                      className="w-full bg-secondary border border-silver/30 p-3 font-mono text-sm text-chrome"
                    >
                      <option>Whiplash</option>
                      <option>Supernova</option>
                      <option>Drama</option>
                      <option>Girls</option>
                      <option>Savage</option>
                      <option>Black Mamba</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1">STATUS</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      type="button"
                      onClick={() => setUploadForm(prev => ({ ...prev, status: "flex" }))}
                      className={cn(
                        "p-3 font-mono text-xs tracking-wider transition-all",
                        uploadForm.status === "flex" 
                          ? "bg-chrome text-background border-2 border-chrome" 
                          : "bg-secondary text-chrome border border-silver/30 hover:border-primary/50"
                      )}
                    >
                      [FLEX]
                    </button>
                    <button 
                      type="button"
                      onClick={() => setUploadForm(prev => ({ ...prev, status: "trade" }))}
                      className={cn(
                        "p-3 font-mono text-xs tracking-wider transition-all",
                        uploadForm.status === "trade" 
                          ? "bg-primary text-background border-2 border-primary" 
                          : "bg-secondary text-chrome border border-silver/30 hover:border-primary/50"
                      )}
                    >
                      [OPEN FOR TRADE]
                    </button>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-xs text-muted-foreground block mb-1">YOUR SOCIAL HANDLE</label>
                  <div className="flex gap-2">
                    <select 
                      value={uploadForm.socialPlatform}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, socialPlatform: e.target.value }))}
                      className="bg-secondary border border-silver/30 p-3 font-mono text-sm text-chrome"
                    >
                      <option value="instagram">Instagram</option>
                      <option value="threads">Threads</option>
                    </select>
                    <input 
                      type="text" 
                      placeholder="@username"
                      value={uploadForm.socialHandle}
                      onChange={(e) => setUploadForm(prev => ({ ...prev, socialHandle: e.target.value }))}
                      className="flex-1 bg-secondary border border-silver/30 p-3 font-mono text-sm text-chrome placeholder:text-muted-foreground focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              <button 
                onClick={handleUploadSubmit}
                disabled={!uploadPreview || !uploadForm.itemName.trim() || isUploading}
                className={cn(
                  "w-full py-4 font-sans text-lg tracking-wider transition-colors flex items-center justify-center gap-2",
                  (!uploadPreview || !uploadForm.itemName.trim() || isUploading)
                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                    : "bg-primary text-background hover:bg-primary/90"
                )}
              >
                {isUploading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                    UPLOADING...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    UPLOAD TO VAULT
                  </>
                )}
              </button>

              <p className="font-mono text-[10px] text-muted-foreground text-center">
                Your image will receive the WHIPLASH filter for aesthetic consistency
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
