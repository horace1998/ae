"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { TrendingUp, Eye, Music, Trophy, ArrowUp, ArrowDown, Activity, BarChart3 } from "lucide-react"
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, AreaChart, Area, Tooltip } from "recharts"

interface TrackStats {
  id: string
  title: string
  views: number
  growth: number
  trending: boolean
  rank?: number
}

const mockTracks: TrackStats[] = [
  { id: "1", title: "Whiplash", views: 89234567, growth: 12.4, trending: true, rank: 1 },
  { id: "2", title: "Supernova", views: 456789123, growth: 2.1, trending: false, rank: 3 },
  { id: "3", title: "Armageddon", views: 234567890, growth: 5.7, trending: true, rank: 2 },
  { id: "4", title: "Drama", views: 345678901, growth: -0.8, trending: false, rank: 5 },
  { id: "5", title: "Next Level", views: 678901234, growth: 1.2, trending: false, rank: 4 },
]

const generateChartData = () => {
  const data = []
  for (let i = 0; i < 24; i++) {
    data.push({
      time: `${i}:00`,
      views: Math.floor(Math.random() * 500000) + 100000,
      momentum: Math.floor(Math.random() * 100) + 50,
    })
  }
  return data
}

const generateWeeklyData = () => {
  const days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"]
  return days.map((day, i) => ({
    day,
    streams: Math.floor(Math.random() * 10000000) + 5000000,
    target: 8000000,
  }))
}

function formatNumber(num: number): string {
  if (num >= 1000000000) return (num / 1000000000).toFixed(1) + "B"
  if (num >= 1000000) return (num / 1000000).toFixed(1) + "M"
  if (num >= 1000) return (num / 1000).toFixed(1) + "K"
  return num.toString()
}

function LiveCounter({ value, label }: { value: number; label: string }) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayValue(prev => prev + Math.floor(Math.random() * 100))
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="glass-card p-4 flex-1">
      <div className="flex items-center gap-2 mb-2">
        <div className="w-2 h-2 bg-primary animate-pulse" />
        <span className="font-mono text-[10px] text-muted-foreground tracking-wider">{label}</span>
      </div>
      <div className="font-sans text-3xl md:text-4xl tracking-wider text-chrome">
        {formatNumber(displayValue)}
      </div>
      <div className="flex items-center gap-1 mt-2 font-mono text-xs text-primary">
        <ArrowUp className="w-3 h-3" />
        <span>LIVE</span>
      </div>
    </div>
  )
}

export function StreamPulse() {
  const [chartData] = useState(generateChartData)
  const [weeklyData] = useState(generateWeeklyData)
  const [activeTrack, setActiveTrack] = useState(mockTracks[0])

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* Hero stats */}
      <div className="p-4 glass-card border-b border-silver/30">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="w-5 h-5 text-primary animate-pulse" />
          <h2 className="font-sans text-2xl tracking-wider text-chrome">STREAM_PULSE</h2>
        </div>
        
        <div className="flex gap-3">
          <LiveCounter value={1234567890} label="TOTAL VIEWS" />
          <LiveCounter value={89234567} label="24H STREAMS" />
        </div>
      </div>

      {/* Momentum chart */}
      <div className="p-4">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-sans text-xl tracking-wider text-chrome">SYNC_MOMENTUM</h3>
              <p className="font-mono text-xs text-muted-foreground mt-1">24H GROWTH VISUALIZATION</p>
            </div>
            <div className="flex items-center gap-2 font-mono text-sm text-primary">
              <TrendingUp className="w-4 h-4" />
              +12.4%
            </div>
          </div>

          <div className="h-48 md:h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D7FF00" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#D7FF00" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="time" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#808080", fontSize: 10 }}
                  interval={5}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#808080", fontSize: 10 }}
                  tickFormatter={(value) => formatNumber(value)}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0a0a0a",
                    border: "1px solid #C0C0C0",
                    borderRadius: 0,
                  }}
                  labelStyle={{ color: "#C0C0C0", fontFamily: "monospace" }}
                  itemStyle={{ color: "#D7FF00" }}
                />
                <Area
                  type="monotone"
                  dataKey="views"
                  stroke="#D7FF00"
                  strokeWidth={2}
                  fill="url(#colorViews)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Weekly performance */}
      <div className="px-4 pb-4">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-sans text-xl tracking-wider text-chrome">WEEKLY_SYNC</h3>
            <span className="font-mono text-xs text-muted-foreground">TARGET: 8M</span>
          </div>

          <div className="h-32">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <XAxis 
                  dataKey="day" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#808080", fontSize: 10 }}
                />
                <YAxis hide />
                <Line
                  type="monotone"
                  dataKey="streams"
                  stroke="#D7FF00"
                  strokeWidth={2}
                  dot={{ fill: "#D7FF00", strokeWidth: 0, r: 4 }}
                  activeDot={{ r: 6, fill: "#D7FF00" }}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#333333"
                  strokeWidth={1}
                  strokeDasharray="5 5"
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Track rankings */}
      <div className="px-4 pb-4">
        <div className="flex items-center gap-2 mb-4">
          <Trophy className="w-5 h-5 text-primary" />
          <h3 className="font-sans text-xl tracking-wider text-chrome">MV_RANKINGS</h3>
        </div>

        <div className="space-y-2">
          {mockTracks.map((track, index) => (
            <button
              key={track.id}
              onClick={() => setActiveTrack(track)}
              className={cn(
                "w-full glass-card p-4 flex items-center gap-4 transition-all",
                activeTrack.id === track.id ? "border-primary/50" : "hover:border-silver/50"
              )}
            >
              {/* Rank */}
              <div className={cn(
                "w-8 h-8 flex items-center justify-center font-sans text-xl shrink-0",
                index === 0 && "text-primary",
                index === 1 && "text-silver",
                index === 2 && "text-[#CD7F32]"
              )}>
                {track.rank}
              </div>

              {/* Track info */}
              <div className="flex-1 text-left">
                <h4 className={cn(
                  "font-sans text-lg tracking-wider",
                  activeTrack.id === track.id ? "text-primary" : "text-chrome"
                )}>
                  {track.title}
                </h4>
                <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground mt-1">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3" />
                    {formatNumber(track.views)}
                  </span>
                  <span className={cn(
                    "flex items-center gap-1",
                    track.growth > 0 ? "text-primary" : "text-destructive"
                  )}>
                    {track.growth > 0 ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
                    {Math.abs(track.growth)}%
                  </span>
                </div>
              </div>

              {/* Trending badge */}
              {track.trending && (
                <div className="px-2 py-1 bg-primary/20 border border-primary/50">
                  <span className="font-mono text-[10px] text-primary">TRENDING</span>
                </div>
              )}

              {/* Mini chart */}
              <div className="w-20 h-8 hidden md:block">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData.slice(-12)}>
                    <Line
                      type="monotone"
                      dataKey="views"
                      stroke={track.growth > 0 ? "#D7FF00" : "#ff4444"}
                      strokeWidth={1.5}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Active track detail */}
      <div className="px-4 pb-4">
        <div className="glass-card p-4 border-primary/30">
          <div className="flex items-center gap-2 mb-4">
            <Music className="w-5 h-5 text-primary" />
            <h3 className="font-sans text-xl tracking-wider text-chrome">ACTIVE_TRACK</h3>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-secondary border border-silver/30 flex items-center justify-center shrink-0">
              <BarChart3 className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h4 className="font-sans text-2xl tracking-wider text-primary">{activeTrack.title}</h4>
              <p className="font-mono text-sm text-muted-foreground">aespa // 2024</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-secondary p-3 text-center">
              <p className="font-mono text-[10px] text-muted-foreground mb-1">TOTAL VIEWS</p>
              <p className="font-sans text-xl text-chrome">{formatNumber(activeTrack.views)}</p>
            </div>
            <div className="bg-secondary p-3 text-center">
              <p className="font-mono text-[10px] text-muted-foreground mb-1">24H GROWTH</p>
              <p className={cn(
                "font-sans text-xl",
                activeTrack.growth > 0 ? "text-primary" : "text-destructive"
              )}>
                {activeTrack.growth > 0 ? "+" : ""}{activeTrack.growth}%
              </p>
            </div>
            <div className="bg-secondary p-3 text-center">
              <p className="font-mono text-[10px] text-muted-foreground mb-1">CHART RANK</p>
              <p className="font-sans text-xl text-chrome">#{activeTrack.rank}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
