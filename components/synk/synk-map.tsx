"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { MapPin, Image as ImageIcon, QrCode, X, ChevronRight, Star, Clock, Navigation, ZoomIn, ZoomOut } from "lucide-react"
import dynamic from "next/dynamic"

// Dynamically import map to avoid SSR issues
const MapContainer = dynamic(
  () => import("react-leaflet").then((mod) => mod.MapContainer),
  { ssr: false }
)
const TileLayer = dynamic(
  () => import("react-leaflet").then((mod) => mod.TileLayer),
  { ssr: false }
)
const Marker = dynamic(
  () => import("react-leaflet").then((mod) => mod.Marker),
  { ssr: false }
)
const Popup = dynamic(
  () => import("react-leaflet").then((mod) => mod.Popup),
  { ssr: false }
)
const useMap = dynamic(
  () => import("react-leaflet").then((mod) => mod.useMap),
  { ssr: false }
) as any

interface Venue {
  id: string
  name: string
  type: "cafe" | "popup" | "event"
  city: string
  region: string
  lat: number
  lng: number
  photos: number
  rating: number
  nextEvent?: string
  stamp?: string
}

const mockVenues: Venue[] = [
  { id: "1", name: "KWANGYA SEOUL", type: "event", city: "Seoul", region: "Korea", lat: 37.5665, lng: 126.9780, photos: 2847, rating: 4.9, nextEvent: "2024-03-15", stamp: "KR-SEL" },
  { id: "2", name: "MY CAFE SHIBUYA", type: "cafe", city: "Tokyo", region: "Japan", lat: 35.6762, lng: 139.6503, photos: 1523, rating: 4.8, stamp: "JP-TKY" },
  { id: "3", name: "AESPA POP-UP HK", type: "popup", city: "Hong Kong", region: "China", lat: 22.3193, lng: 114.1694, photos: 892, rating: 4.7, stamp: "HK-001" },
  { id: "4", name: "BLACK MAMBA LOUNGE", type: "cafe", city: "Osaka", region: "Japan", lat: 34.6937, lng: 135.5023, photos: 634, rating: 4.6, stamp: "JP-OSA" },
  { id: "5", name: "SYNK STATION LA", type: "event", city: "Los Angeles", region: "USA", lat: 34.0522, lng: -118.2437, photos: 1102, rating: 4.8, stamp: "US-LAX" },
  { id: "6", name: "NEXT LEVEL CAFE", type: "cafe", city: "Bangkok", region: "Thailand", lat: 13.7563, lng: 100.5018, photos: 445, rating: 4.5, stamp: "TH-BKK" },
]

const regionStamps = [
  { region: "Korea", code: "KR", collected: true, icon: "🇰🇷" },
  { region: "Japan", code: "JP", collected: true, icon: "🇯🇵" },
  { region: "Hong Kong", code: "HK", collected: false, icon: "🇭🇰" },
  { region: "USA", code: "US", collected: false, icon: "🇺🇸" },
  { region: "Thailand", code: "TH", collected: false, icon: "🇹🇭" },
]

// Map controller component for zoom controls
function MapController({ 
  center, 
  zoom,
  onZoomIn,
  onZoomOut 
}: { 
  center: [number, number]
  zoom: number
  onZoomIn: () => void
  onZoomOut: () => void
}) {
  return null
}

export function SynkMap() {
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null)
  const [showPassport, setShowPassport] = useState(false)
  const [activeFilter, setActiveFilter] = useState<"all" | "cafe" | "popup" | "event">("all")
  const [mapReady, setMapReady] = useState(false)
  const [mapCenter, setMapCenter] = useState<[number, number]>([35.6762, 126.9780])
  const [mapZoom, setMapZoom] = useState(3)

  useEffect(() => {
    setMapReady(true)
  }, [])

  const filteredVenues = activeFilter === "all" 
    ? mockVenues 
    : mockVenues.filter(v => v.type === activeFilter)

  const flyToVenue = (venue: Venue) => {
    setMapCenter([venue.lat, venue.lng])
    setMapZoom(12)
    setSelectedVenue(venue)
  }

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Filter tabs */}
      <div className="sticky top-14 z-30 glass-card border-b border-silver/30 px-4 py-3">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(["all", "cafe", "popup", "event"] as const).map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={cn(
                "px-4 py-2 font-mono text-xs tracking-wider whitespace-nowrap transition-all",
                "border border-silver/30",
                activeFilter === filter
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary hover:border-primary/50"
              )}
            >
              {filter.toUpperCase()}
            </button>
          ))}
          <button
            onClick={() => setShowPassport(true)}
            className="ml-auto px-4 py-2 font-mono text-xs tracking-wider border border-primary text-primary flex items-center gap-2 hover:bg-primary/10 transition-colors"
          >
            <QrCode className="w-4 h-4" />
            PASSPORT
          </button>
        </div>
      </div>

      {/* Map visualization */}
      <div className="relative h-72 md:h-96 bg-secondary overflow-hidden">
        {mapReady ? (
          <>
            <link
              rel="stylesheet"
              href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
              integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY="
              crossOrigin=""
            />
            <style jsx global>{`
              .leaflet-container {
                background: #0a0a0a;
                font-family: inherit;
              }
              .leaflet-tile-pane {
                filter: grayscale(100%) invert(100%) contrast(90%) brightness(0.9);
              }
              .leaflet-control-zoom {
                display: none;
              }
              .leaflet-popup-content-wrapper {
                background: rgba(10, 10, 10, 0.95);
                border: 1px solid rgba(192, 192, 192, 0.3);
                border-radius: 0;
                color: #f5f5f5;
              }
              .leaflet-popup-tip {
                background: rgba(10, 10, 10, 0.95);
                border: 1px solid rgba(192, 192, 192, 0.3);
              }
              .leaflet-popup-content {
                margin: 8px 12px;
                font-family: monospace;
                font-size: 11px;
              }
              .custom-marker {
                background: none;
                border: none;
              }
              .marker-pin {
                width: 32px;
                height: 32px;
                display: flex;
                align-items: center;
                justify-content: center;
                background: rgba(10, 10, 10, 0.8);
                border: 2px solid;
                transform: rotate(45deg);
              }
              .marker-pin svg {
                transform: rotate(-45deg);
              }
              .marker-pin.event {
                border-color: #D7FF00;
                box-shadow: 0 0 10px #D7FF00;
              }
              .marker-pin.cafe {
                border-color: #C0C0C0;
              }
              .marker-pin.popup {
                border-color: #FF6B9D;
              }
            `}</style>
            <MapContainer
              key={`${mapCenter[0]}-${mapCenter[1]}-${mapZoom}`}
              center={mapCenter}
              zoom={mapZoom}
              style={{ height: "100%", width: "100%" }}
              zoomControl={false}
              attributionControl={false}
            >
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {filteredVenues.map((venue) => (
                <Marker
                  key={venue.id}
                  position={[venue.lat, venue.lng]}
                  eventHandlers={{
                    click: () => flyToVenue(venue),
                  }}
                >
                  <Popup>
                    <div className="text-center">
                      <div className={cn(
                        "font-mono text-[10px] px-2 py-0.5 mb-1 inline-block",
                        venue.type === "event" && "bg-primary/30 text-primary",
                        venue.type === "cafe" && "bg-silver/30 text-silver",
                        venue.type === "popup" && "bg-[#FF6B9D]/30 text-[#FF6B9D]"
                      )}>
                        {venue.type.toUpperCase()}
                      </div>
                      <div className="font-sans text-sm text-chrome tracking-wider">{venue.name}</div>
                      <div className="text-[10px] text-muted-foreground mt-1">{venue.city}</div>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="font-mono text-sm text-muted-foreground animate-pulse">LOADING MAP...</div>
          </div>
        )}

        {/* Map controls */}
        <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
          <button 
            onClick={() => setMapZoom(prev => Math.min(prev + 1, 18))}
            className="glass-card w-10 h-10 flex items-center justify-center hover:bg-primary/20 transition-colors"
          >
            <ZoomIn className="w-5 h-5 text-chrome" />
          </button>
          <button 
            onClick={() => setMapZoom(prev => Math.max(prev - 1, 2))}
            className="glass-card w-10 h-10 flex items-center justify-center hover:bg-primary/20 transition-colors"
          >
            <ZoomOut className="w-5 h-5 text-chrome" />
          </button>
          <button 
            onClick={() => {
              setMapCenter([35.6762, 126.9780])
              setMapZoom(3)
            }}
            className="glass-card w-10 h-10 flex items-center justify-center hover:bg-primary/20 transition-colors"
          >
            <Navigation className="w-5 h-5 text-chrome" />
          </button>
        </div>

        {/* Map legend */}
        <div className="absolute bottom-4 left-4 z-[1000] glass-card px-3 py-2 text-[10px] font-mono space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary" />
            <span className="text-chrome">EVENT</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-silver" />
            <span className="text-chrome">CAFE</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-[#FF6B9D]" />
            <span className="text-chrome">POP-UP</span>
          </div>
        </div>
      </div>

      {/* Venue list */}
      <div className="px-4 py-4 space-y-3">
        <h2 className="font-sans text-2xl tracking-wider text-chrome">SUPPORT_BASES</h2>
        
        {filteredVenues.map((venue) => (
          <button
            key={venue.id}
            onClick={() => flyToVenue(venue)}
            className="w-full glass-card p-4 flex items-center gap-4 hover:border-primary/50 transition-all group"
          >
            <div className={cn(
              "w-12 h-12 flex items-center justify-center shrink-0",
              venue.type === "event" && "bg-primary/20 text-primary",
              venue.type === "cafe" && "bg-silver/20 text-silver",
              venue.type === "popup" && "bg-chart-4/20 text-chart-4"
            )}>
              <MapPin className="w-6 h-6" />
            </div>
            
            <div className="flex-1 text-left">
              <h3 className="font-sans text-lg tracking-wider text-chrome group-hover:text-primary transition-colors">
                {venue.name}
              </h3>
              <div className="flex items-center gap-4 font-mono text-xs text-muted-foreground mt-1">
                <span className="flex items-center gap-1">
                  <ImageIcon className="w-3 h-3" />
                  {venue.photos}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-primary text-primary" />
                  {venue.rating}
                </span>
                {venue.nextEvent && (
                  <span className="flex items-center gap-1 text-primary">
                    <Clock className="w-3 h-3" />
                    EVENT
                  </span>
                )}
              </div>
            </div>
            
            <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </button>
        ))}
      </div>

      {/* Venue detail modal */}
      {selectedVenue && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80" onClick={() => setSelectedVenue(null)}>
          <div 
            className="w-full max-w-lg glass-card border-t border-silver/50 p-6 animate-in slide-in-from-bottom duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className={cn(
                  "font-mono text-xs px-2 py-1 inline-block mb-2",
                  selectedVenue.type === "event" && "bg-primary/20 text-primary",
                  selectedVenue.type === "cafe" && "bg-silver/20 text-silver",
                  selectedVenue.type === "popup" && "bg-chart-4/20 text-chart-4"
                )}>
                  {selectedVenue.type.toUpperCase()}
                </span>
                <h3 className="font-sans text-2xl tracking-wider text-chrome">{selectedVenue.name}</h3>
                <p className="font-mono text-sm text-muted-foreground">{selectedVenue.city}, {selectedVenue.region}</p>
              </div>
              <button onClick={() => setSelectedVenue(null)} className="p-2 hover:bg-secondary">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Gallery preview */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="aspect-square bg-secondary border border-silver/30 flex items-center justify-center">
                  <ImageIcon className="w-6 h-6 text-muted-foreground" />
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4 font-mono text-sm mb-6">
              <span className="flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-primary" />
                {selectedVenue.photos} PHOTOS
              </span>
              <span className="flex items-center gap-2">
                <Star className="w-4 h-4 fill-primary text-primary" />
                {selectedVenue.rating} RATING
              </span>
            </div>

            <button className="w-full py-4 bg-primary text-primary-foreground font-sans text-lg tracking-wider hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <QrCode className="w-5 h-5" />
              SYNC TO UNLOCK
            </button>
          </div>
        </div>
      )}

      {/* Digital Passport modal */}
      {showPassport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setShowPassport(false)}>
          <div 
            className="w-full max-w-md glass-card border border-silver/50 overflow-hidden animate-in zoom-in-95 duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-primary/20 to-transparent p-6 border-b border-silver/30">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-sans text-3xl tracking-wider text-chrome">DIGITAL_PASSPORT</h3>
                  <p className="font-mono text-xs text-muted-foreground mt-1">SYNK_PORTAL // REGIONAL STAMPS</p>
                </div>
                <button onClick={() => setShowPassport(false)} className="p-2 hover:bg-secondary">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-3 gap-4">
                {regionStamps.map((stamp) => (
                  <div
                    key={stamp.code}
                    className={cn(
                      "aspect-square border flex flex-col items-center justify-center p-3 transition-all",
                      stamp.collected
                        ? "border-primary bg-primary/10"
                        : "border-silver/30 bg-secondary opacity-50"
                    )}
                  >
                    <span className="text-2xl mb-1">{stamp.icon}</span>
                    <span className="font-mono text-xs text-center">{stamp.code}</span>
                    {stamp.collected && (
                      <span className="font-mono text-[8px] text-primary mt-1">VERIFIED</span>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-silver/30">
                <div className="flex items-center justify-between font-mono text-sm">
                  <span className="text-muted-foreground">STAMPS COLLECTED</span>
                  <span className="text-primary">
                    {regionStamps.filter(s => s.collected).length}/{regionStamps.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
