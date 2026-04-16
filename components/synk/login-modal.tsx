"use client"

import { useState } from "react"
import { X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { useAuth } from "@/lib/auth-context"

interface LoginModalProps {
  isOpen: boolean
  onClose: () => void
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

function ThreadsIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.581-1.28-.876-2.28-.876h-.04c-.748.003-1.727.185-2.377.992l-1.574-1.246c.985-1.22 2.49-1.86 4.36-1.86h.06c1.69 0 3.035.574 3.998 1.708.916 1.078 1.403 2.572 1.445 4.439.036-.003.072-.007.109-.009 1.62-.103 2.924.242 3.88.99.749.585 1.456 1.52 1.873 2.958.199.69.296 1.458.296 2.313 0 4.659-2.533 8.09-6.646 8.996-1.298.287-2.735.33-4.266.128l.292-2.093c1.264.167 2.434.137 3.476-.089 3.267-.72 5.268-3.455 5.268-7.194 0-.656-.071-1.234-.211-1.718-.264-.91-.715-1.47-1.152-1.81-.495-.386-1.18-.612-2.04-.612h-.019a5.32 5.32 0 0 0-.177.002c.02.386.024.77.012 1.15-.08 2.473-.936 4.354-2.548 5.595-1.352 1.042-3.156 1.521-5.212 1.387-1.793-.116-3.35-.699-4.506-1.689-1.248-1.07-1.927-2.5-1.912-4.028.015-1.478.71-2.881 1.958-3.95 1.313-1.125 3.14-1.79 5.14-1.87a16.607 16.607 0 0 1 3.44.17c.091-.536.136-1.06.136-1.569 0-.645-.044-1.27-.13-1.87-1.09-.164-2.22-.24-3.37-.225-2.496.047-4.632.758-6.183 2.057-1.77 1.483-2.75 3.616-2.73 5.938.017 2.136.91 4.036 2.51 5.35 1.527 1.253 3.65 1.97 5.98 2.02l-.003 2.117zM8.52 12.846c.015.793.36 1.418.996 1.803.584.352 1.346.51 2.148.447 1.093-.088 1.943-.47 2.53-1.135.526-.597.834-1.453.917-2.544-.55-.067-1.108-.1-1.666-.1h-.063c-1.053.037-1.932.326-2.542.835-.556.463-.83 1.06-.82 1.694z"/>
    </svg>
  )
}

export function LoginModal({ isOpen, onClose }: LoginModalProps) {
  const { login, isLoading } = useAuth()
  const [loadingPlatform, setLoadingPlatform] = useState<"instagram" | "threads" | null>(null)

  const handleLogin = async (platform: "instagram" | "threads") => {
    setLoadingPlatform(platform)
    await login(platform)
    setLoadingPlatform(null)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/90 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative glass-card border border-silver/50 w-full max-w-md mx-4 animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-silver/30">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-primary animate-pulse" />
            <h2 className="font-sans text-xl tracking-wider text-chrome">AUTHENTICATE</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-1 hover:bg-secondary transition-colors"
          >
            <X className="w-5 h-5 text-silver" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <p className="font-mono text-sm text-muted-foreground mb-6 text-center">
            Connect your social account to access exclusive SYNK features
          </p>

          <div className="space-y-3">
            {/* Instagram Login */}
            <button
              onClick={() => handleLogin("instagram")}
              disabled={isLoading}
              className={cn(
                "w-full p-4 glass-card border border-silver/30 flex items-center gap-4",
                "hover:border-[#E4405F]/50 hover:bg-[#E4405F]/10 transition-all",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "group"
              )}
            >
              {loadingPlatform === "instagram" ? (
                <Loader2 className="w-8 h-8 animate-spin text-[#E4405F]" />
              ) : (
                <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-1.5">
                  <InstagramIcon className="w-full h-full text-white" />
                </div>
              )}
              <div className="text-left flex-1">
                <p className="font-sans text-lg tracking-wider text-chrome group-hover:text-[#E4405F] transition-colors">
                  INSTAGRAM
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  Connect via Meta OAuth
                </p>
              </div>
              <div className="font-mono text-[10px] text-muted-foreground">
                RECOMMENDED
              </div>
            </button>

            {/* Threads Login */}
            <button
              onClick={() => handleLogin("threads")}
              disabled={isLoading}
              className={cn(
                "w-full p-4 glass-card border border-silver/30 flex items-center gap-4",
                "hover:border-chrome/50 hover:bg-chrome/10 transition-all",
                "disabled:opacity-50 disabled:cursor-not-allowed",
                "group"
              )}
            >
              {loadingPlatform === "threads" ? (
                <Loader2 className="w-8 h-8 animate-spin text-chrome" />
              ) : (
                <div className="w-8 h-8 flex items-center justify-center bg-foreground p-1.5">
                  <ThreadsIcon className="w-full h-full text-background" />
                </div>
              )}
              <div className="text-left flex-1">
                <p className="font-sans text-lg tracking-wider text-chrome group-hover:text-foreground transition-colors">
                  THREADS
                </p>
                <p className="font-mono text-[10px] text-muted-foreground">
                  Connect via Meta OAuth
                </p>
              </div>
            </button>
          </div>

          {/* Info */}
          <div className="mt-6 p-3 bg-secondary border border-silver/20">
            <p className="font-mono text-[10px] text-muted-foreground text-center leading-relaxed">
              By connecting, you agree to share your public profile information with SYNK_PORTAL. 
              We never post without your permission.
            </p>
          </div>
        </div>

        {/* Footer decoration */}
        <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      </div>
    </div>
  )
}
