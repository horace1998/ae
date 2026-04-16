"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

interface SystemBreachProps {
  onComplete: () => void
}

export function SystemBreach({ onComplete }: SystemBreachProps) {
  const [phase, setPhase] = useState(0)
  const [glitchText, setGlitchText] = useState("SYNK_PORTAL")

  useEffect(() => {
    const glitchChars = "!@#$%^&*()_+-=[]{}|;':\",./<>?0123456789"
    const targetText = "SYNK_PORTAL"
    
    if (phase === 0) {
      // Glitch text effect
      let iterations = 0
      const interval = setInterval(() => {
        setGlitchText(
          targetText
            .split("")
            .map((char, index) => {
              if (index < iterations) return targetText[index]
              return glitchChars[Math.floor(Math.random() * glitchChars.length)]
            })
            .join("")
        )
        iterations += 1 / 3
        if (iterations >= targetText.length) {
          clearInterval(interval)
          setTimeout(() => setPhase(1), 300)
        }
      }, 30)
      return () => clearInterval(interval)
    }

    if (phase === 1) {
      const timer = setTimeout(() => setPhase(2), 800)
      return () => clearTimeout(timer)
    }

    if (phase === 2) {
      const timer = setTimeout(() => setPhase(3), 600)
      return () => clearTimeout(timer)
    }

    if (phase === 3) {
      const timer = setTimeout(() => onComplete(), 500)
      return () => clearTimeout(timer)
    }
  }, [phase, onComplete])

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-background transition-opacity duration-500",
        phase === 3 && "opacity-0 pointer-events-none"
      )}
    >
      <div className="scanline" />
      
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      
      {/* Animated lines */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-gradient-to-r from-transparent via-primary to-transparent"
            style={{
              top: `${20 + i * 15}%`,
              left: "-100%",
              right: "0",
              animation: `slideRight ${1 + i * 0.2}s ease-out ${i * 0.1}s forwards`,
            }}
          />
        ))}
      </div>

      <div className="relative text-center">
        {/* Main title */}
        <div
          className={cn(
            "relative transition-all duration-500",
            phase >= 1 && "scale-100 opacity-100",
            phase < 1 && "scale-110 opacity-80"
          )}
        >
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-sans tracking-wider text-chrome">
            {glitchText}
          </h1>
          
          {/* Glitch layers */}
          {phase < 2 && (
            <>
              <h1
                className="absolute inset-0 text-6xl md:text-8xl lg:text-9xl font-sans tracking-wider text-primary opacity-70"
                style={{
                  animation: "glitch 0.3s infinite",
                  clipPath: "inset(40% 0 40% 0)",
                }}
              >
                {glitchText}
              </h1>
              <h1
                className="absolute inset-0 text-6xl md:text-8xl lg:text-9xl font-sans tracking-wider text-silver opacity-70"
                style={{
                  animation: "glitch 0.3s infinite reverse",
                  clipPath: "inset(60% 0 20% 0)",
                }}
              >
                {glitchText}
              </h1>
            </>
          )}
        </div>

        {/* Status text */}
        <div
          className={cn(
            "mt-8 font-mono text-sm tracking-widest transition-all duration-300",
            phase >= 1 ? "opacity-100" : "opacity-0"
          )}
        >
          <span className="text-muted-foreground">{">"}</span>
          <span className="text-primary ml-2">
            {phase === 1 && "INITIALIZING NEURAL LINK..."}
            {phase === 2 && "BREACH SUCCESSFUL"}
            {phase >= 3 && "WELCOME, MY"}
          </span>
          <span className="animate-pulse text-primary">_</span>
        </div>

        {/* Progress bar */}
        <div
          className={cn(
            "mt-6 mx-auto w-64 h-1 bg-secondary overflow-hidden transition-opacity duration-300",
            phase >= 1 ? "opacity-100" : "opacity-0"
          )}
        >
          <div
            className="h-full bg-primary transition-all duration-700 ease-out"
            style={{ width: phase >= 2 ? "100%" : "60%" }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes slideRight {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(200%);
          }
        }
      `}</style>
    </div>
  )
}
