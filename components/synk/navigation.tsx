"use client"

import { cn } from "@/lib/utils"
import { Map, Activity, ShoppingBag, User, LayoutGrid } from "lucide-react"

interface NavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

const navItems = [
  { id: "map", label: "MAP", icon: Map },
  { id: "hub", label: "HUB", icon: LayoutGrid },
  { id: "pulse", label: "PULSE", icon: Activity },
  { id: "market", label: "MARKET", icon: ShoppingBag },
  { id: "profile", label: "PROFILE", icon: User },
]

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 glass-card border-t border-silver/30">
      <div className="flex items-center justify-around h-16 md:h-20 max-w-lg mx-auto px-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeTab === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-3 py-2 transition-all duration-200",
                "hover:text-primary",
                isActive ? "text-primary" : "text-muted-foreground"
              )}
            >
              <div className="relative">
                <Icon 
                  className={cn(
                    "w-5 h-5 md:w-6 md:h-6 transition-all duration-200",
                    isActive && "neon-pulse"
                  )} 
                />
                {isActive && (
                  <div className="absolute -inset-1 bg-primary/20 blur-md -z-10" />
                )}
              </div>
              <span className={cn(
                "text-[10px] md:text-xs font-mono tracking-wider",
                isActive && "text-glow"
              )}>
                {item.label}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
