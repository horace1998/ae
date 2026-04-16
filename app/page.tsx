"use client"

import { useState, useCallback } from "react"
import { SystemBreach } from "@/components/synk/system-breach"
import { Header } from "@/components/synk/header"
import { Navigation } from "@/components/synk/navigation"
import { SynkMap } from "@/components/synk/synk-map"
import { StreamPulse } from "@/components/synk/stream-pulse"
import { EliteMarket } from "@/components/synk/elite-market"
import { UserProfile } from "@/components/synk/user-profile"
import { SynkHub } from "@/components/synk/synk-hub"

const moduleNames: Record<string, string> = {
  map: "SYNK_MAP",
  hub: "SYNK_HUB",
  pulse: "STREAM_PULSE",
  market: "ELITE_MARKET",
  profile: "USER_PROFILE",
}

export default function SynkPortal() {
  const [showBreach, setShowBreach] = useState(true)
  const [activeTab, setActiveTab] = useState("map")

  const handleBreachComplete = useCallback(() => {
    setShowBreach(false)
  }, [])

  const renderContent = () => {
    switch (activeTab) {
      case "map":
        return <SynkMap />
      case "hub":
        return <SynkHub />
      case "pulse":
        return <StreamPulse />
      case "market":
        return <EliteMarket />
      case "profile":
        return <UserProfile />
      default:
        return <SynkMap />
    }
  }

  return (
    <main className="min-h-screen bg-background grid-bg">
      {/* System Breach Animation */}
      {showBreach && <SystemBreach onComplete={handleBreachComplete} />}
      
      {/* Scanline effect */}
      <div className="scanline" />

      {/* Header */}
      <Header title={moduleNames[activeTab]} />

      {/* Main content area */}
      <div className="animate-in fade-in duration-500">
        {renderContent()}
      </div>

      {/* Bottom navigation */}
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
    </main>
  )
}
