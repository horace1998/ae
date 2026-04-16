"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import { Calendar, Clock, Users, User, ChevronDown, Bell, ExternalLink, Cake, Star, Instagram, Heart } from "lucide-react"

type Member = "all" | "karina" | "winter" | "giselle" | "ningning"
type ViewMode = "timeline" | "members"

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

interface MemberProfile {
  id: Member
  name: string
  koreanName: string
  position: string
  birthday: string
  zodiac: string
  color: string
  colorHex: string
  instagram: string
  upcomingEvents: number
  soloProjects: string[]
}

const mockSchedule: ScheduleEvent[] = [
  // 2025 Events
  { 
    id: "1", 
    title: "SYNK: PARALLEL LINE WORLD TOUR - SEOUL (Day 1)", 
    date: "2025-01-11", 
    time: "18:00", 
    type: "concert", 
    member: ["all"],
    countdown: true
  },
  { 
    id: "2", 
    title: "SYNK: PARALLEL LINE WORLD TOUR - SEOUL (Day 2)", 
    date: "2025-01-12", 
    time: "17:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "3", 
    title: "45th Golden Disc Awards", 
    date: "2025-01-04", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "4", 
    title: "SYNK TOUR - TOKYO DOME (Day 1)", 
    date: "2025-02-15", 
    time: "18:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "5", 
    title: "SYNK TOUR - TOKYO DOME (Day 2)", 
    date: "2025-02-16", 
    time: "17:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "6", 
    title: "SYNK TOUR - OSAKA", 
    date: "2025-02-22", 
    time: "18:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "7", 
    title: "SYNK TOUR - BANGKOK", 
    date: "2025-03-08", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "8", 
    title: "SYNK TOUR - SINGAPORE", 
    date: "2025-03-15", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "9", 
    title: "SYNK TOUR - JAKARTA", 
    date: "2025-03-22", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "10", 
    title: "Karina Birthday V-Live", 
    date: "2025-04-11", 
    time: "20:00", 
    type: "birthday", 
    member: ["karina"]
  },
  { 
    id: "11", 
    title: "SYNK TOUR - LOS ANGELES (Day 1)", 
    date: "2025-04-19", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "12", 
    title: "SYNK TOUR - LOS ANGELES (Day 2)", 
    date: "2025-04-20", 
    time: "18:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "13", 
    title: "SYNK TOUR - NEWARK", 
    date: "2025-04-26", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "14", 
    title: "NEW MINI ALBUM Release", 
    date: "2025-05-16", 
    time: "18:00", 
    type: "release", 
    member: ["all"],
    countdown: true
  },
  { 
    id: "15", 
    title: "Comeback Show - M Countdown", 
    date: "2025-05-22", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "16", 
    title: "SYNK TOUR - LONDON", 
    date: "2025-06-07", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "17", 
    title: "SYNK TOUR - PARIS", 
    date: "2025-06-14", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "18", 
    title: "SYNK TOUR - BERLIN", 
    date: "2025-06-21", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "19", 
    title: "aespa at Glastonbury Festival", 
    date: "2025-06-28", 
    time: "20:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "20", 
    title: "SYNK TOUR - MANILA", 
    date: "2025-07-12", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "21", 
    title: "SYNK TOUR - TAIPEI", 
    date: "2025-07-19", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "22", 
    title: "SYNK TOUR - HONG KONG", 
    date: "2025-07-26", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "23", 
    title: "Summer Special Album Release", 
    date: "2025-08-08", 
    time: "18:00", 
    type: "release", 
    member: ["all"]
  },
  { 
    id: "24", 
    title: "SYNK TOUR - SYDNEY", 
    date: "2025-08-23", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "25", 
    title: "SYNK TOUR - MELBOURNE", 
    date: "2025-08-30", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "26", 
    title: "aespa 5th Anniversary Fan Meeting", 
    date: "2025-11-17", 
    time: "18:00", 
    type: "fansign", 
    member: ["all"],
    countdown: true
  },
  { 
    id: "27", 
    title: "NingNing Birthday V-Live", 
    date: "2025-10-23", 
    time: "20:00", 
    type: "birthday", 
    member: ["ningning"]
  },
  { 
    id: "28", 
    title: "Giselle Birthday Stream", 
    date: "2025-10-30", 
    time: "20:00", 
    type: "birthday", 
    member: ["giselle"]
  },
  { 
    id: "29", 
    title: "MAMA Awards 2025", 
    date: "2025-12-06", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "30", 
    title: "SBS Gayo Daejeon", 
    date: "2025-12-25", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "31", 
    title: "MBC Gayo Daejejeon", 
    date: "2025-12-31", 
    time: "20:00", 
    type: "broadcast", 
    member: ["all"]
  },
  // 2026 Events
  { 
    id: "32", 
    title: "Winter Birthday Celebration", 
    date: "2026-01-01", 
    time: "00:00", 
    type: "birthday", 
    member: ["winter"]
  },
  { 
    id: "33", 
    title: "46th Golden Disc Awards", 
    date: "2026-01-10", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "34", 
    title: "Full Album Vol. 2 Release", 
    date: "2026-02-14", 
    time: "18:00", 
    type: "release", 
    member: ["all"],
    countdown: true
  },
  { 
    id: "35", 
    title: "SYNK: EVOLUTION WORLD TOUR - SEOUL (Day 1)", 
    date: "2026-03-14", 
    time: "18:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "36", 
    title: "SYNK: EVOLUTION WORLD TOUR - SEOUL (Day 2)", 
    date: "2026-03-15", 
    time: "17:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "37", 
    title: "SYNK EVOLUTION - TOKYO DOME (Day 1)", 
    date: "2026-04-04", 
    time: "18:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "38", 
    title: "SYNK EVOLUTION - TOKYO DOME (Day 2)", 
    date: "2026-04-05", 
    time: "17:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "39", 
    title: "Karina Birthday V-Live 2026", 
    date: "2026-04-11", 
    time: "20:00", 
    type: "birthday", 
    member: ["karina"]
  },
  { 
    id: "40", 
    title: "SYNK EVOLUTION - LOS ANGELES", 
    date: "2026-05-02", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "41", 
    title: "SYNK EVOLUTION - NEW YORK (Madison Square Garden)", 
    date: "2026-05-09", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "42", 
    title: "SYNK EVOLUTION - CHICAGO", 
    date: "2026-05-16", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "43", 
    title: "Summer Mini Album Release", 
    date: "2026-06-12", 
    time: "18:00", 
    type: "release", 
    member: ["all"]
  },
  { 
    id: "44", 
    title: "SYNK EVOLUTION - LONDON (Wembley)", 
    date: "2026-06-27", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "45", 
    title: "SYNK EVOLUTION - AMSTERDAM", 
    date: "2026-07-04", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "46", 
    title: "SYNK EVOLUTION - SAO PAULO", 
    date: "2026-07-18", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "47", 
    title: "SYNK EVOLUTION - MEXICO CITY", 
    date: "2026-07-25", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "48", 
    title: "Lollapalooza Chicago - Headliner", 
    date: "2026-08-01", 
    time: "21:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "49", 
    title: "SYNK EVOLUTION - BANGKOK", 
    date: "2026-08-15", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "50", 
    title: "SYNK EVOLUTION - SINGAPORE", 
    date: "2026-08-22", 
    time: "19:00", 
    type: "concert", 
    member: ["all"]
  },
  { 
    id: "51", 
    title: "Fall Comeback - Repackage Album", 
    date: "2026-09-18", 
    time: "18:00", 
    type: "release", 
    member: ["all"]
  },
  { 
    id: "52", 
    title: "NingNing Birthday V-Live 2026", 
    date: "2026-10-23", 
    time: "20:00", 
    type: "birthday", 
    member: ["ningning"]
  },
  { 
    id: "53", 
    title: "Giselle Birthday Stream 2026", 
    date: "2026-10-30", 
    time: "20:00", 
    type: "birthday", 
    member: ["giselle"]
  },
  { 
    id: "54", 
    title: "aespa 6th Anniversary Fan Meeting", 
    date: "2026-11-17", 
    time: "18:00", 
    type: "fansign", 
    member: ["all"]
  },
  { 
    id: "55", 
    title: "MAMA Awards 2026", 
    date: "2026-12-05", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "56", 
    title: "Year-End Special Album Release", 
    date: "2026-12-18", 
    time: "18:00", 
    type: "release", 
    member: ["all"]
  },
  { 
    id: "57", 
    title: "KBS Gayo Daechukje", 
    date: "2026-12-18", 
    time: "20:30", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "58", 
    title: "SBS Gayo Daejeon 2026", 
    date: "2026-12-25", 
    time: "18:00", 
    type: "broadcast", 
    member: ["all"]
  },
  { 
    id: "59", 
    title: "MBC Gayo Daejejeon 2026", 
    date: "2026-12-31", 
    time: "20:00", 
    type: "broadcast", 
    member: ["all"]
  },
]

const memberColors: Record<Member, string> = {
  all: "text-primary border-primary bg-primary/20",
  karina: "text-[#FF6B9D] border-[#FF6B9D] bg-[#FF6B9D]/20",
  winter: "text-[#87CEEB] border-[#87CEEB] bg-[#87CEEB]/20",
  giselle: "text-[#9B59B6] border-[#9B59B6] bg-[#9B59B6]/20",
  ningning: "text-[#FFD700] border-[#FFD700] bg-[#FFD700]/20",
}

const memberProfiles: MemberProfile[] = [
  {
    id: "karina",
    name: "KARINA",
    koreanName: "카리나",
    position: "Leader, Main Dancer, Lead Vocalist",
    birthday: "April 11, 2000",
    zodiac: "Aries",
    color: "Red / Deep Rose",
    colorHex: "#FF6B9D",
    instagram: "@katarinabluu",
    upcomingEvents: 14,
    soloProjects: ["Prada Global Ambassador", "Met Gala 2025/2026", "Vogue/W Korea Covers", "Solo OST"]
  },
  {
    id: "winter",
    name: "WINTER",
    koreanName: "윈터",
    position: "Lead Vocalist, Lead Dancer",
    birthday: "January 1, 2001",
    zodiac: "Capricorn",
    color: "Blue / Ice Blue",
    colorHex: "#87CEEB",
    instagram: "@imwinter",
    upcomingEvents: 14,
    soloProjects: ["Clio Global Ambassador", "Solo Single 'Frozen Heart'", "Netflix Documentary", "Dance Practices"]
  },
  {
    id: "giselle",
    name: "GISELLE",
    koreanName: "지젤",
    position: "Main Rapper, Sub Vocalist",
    birthday: "October 30, 2000",
    zodiac: "Scorpio",
    color: "Purple / Amethyst",
    colorHex: "#9B59B6",
    instagram: "@__giselle.a",
    upcomingEvents: 14,
    soloProjects: ["Solo EP 'UCHINOKO'", "Givenchy Ambassador", "Fashion Week Regular", "Radio MC"]
  },
  {
    id: "ningning",
    name: "NINGNING",
    koreanName: "닝닝",
    position: "Main Vocalist, Maknae",
    birthday: "October 23, 2002",
    zodiac: "Scorpio",
    color: "Yellow / Gold",
    colorHex: "#FFD700",
    instagram: "@ningning_0_",
    upcomingEvents: 14,
    soloProjects: ["Solo Single 'Whisper'", "China Promotions", "Singer 2026 Guest", "Vocal Covers"]
  }
]

const memberSchedules: Record<Exclude<Member, "all">, ScheduleEvent[]> = {
  karina: [
    // 2025
    { id: "k1", title: "Prada F/W 2025 Ambassador Event", date: "2025-01-20", time: "14:00", type: "solo", member: ["karina"] },
    { id: "k2", title: "W Korea Cover Reveal", date: "2025-02-10", time: "12:00", type: "broadcast", member: ["karina"] },
    { id: "k3", title: "Instagram Live Q&A", date: "2025-03-05", time: "21:00", type: "vlive", member: ["karina"] },
    { id: "k4", title: "Birthday V-Live 2025", date: "2025-04-11", time: "20:00", type: "birthday", member: ["karina"], countdown: true },
    { id: "k5", title: "Met Gala 2025", date: "2025-05-05", time: "19:00", type: "solo", member: ["karina"] },
    { id: "k6", title: "Vogue Korea Solo Cover", date: "2025-06-01", time: "12:00", type: "broadcast", member: ["karina"] },
    { id: "k7", title: "Prada S/S 2026 Show - Milan", date: "2025-09-18", time: "16:00", type: "solo", member: ["karina"] },
    { id: "k8", title: "Knowing Bros Solo Guest", date: "2025-11-08", time: "21:00", type: "broadcast", member: ["karina"] },
    // 2026
    { id: "k9", title: "Prada F/W 2026 Campaign Launch", date: "2026-01-15", time: "14:00", type: "solo", member: ["karina"] },
    { id: "k10", title: "BAZAAR Korea Solo Photoshoot", date: "2026-03-01", time: "10:00", type: "broadcast", member: ["karina"] },
    { id: "k11", title: "Birthday V-Live 2026", date: "2026-04-11", time: "20:00", type: "birthday", member: ["karina"], countdown: true },
    { id: "k12", title: "Solo OST Release - Drama 'Starlight'", date: "2026-05-20", time: "18:00", type: "release", member: ["karina"] },
    { id: "k13", title: "Met Gala 2026", date: "2026-05-04", time: "19:00", type: "solo", member: ["karina"] },
    { id: "k14", title: "Elle Korea 10th Anniversary Cover", date: "2026-09-01", time: "12:00", type: "broadcast", member: ["karina"] },
  ],
  winter: [
    // 2025
    { id: "w1", title: "Birthday Celebration 2025", date: "2025-01-01", time: "00:00", type: "birthday", member: ["winter"], countdown: true },
    { id: "w2", title: "Clio New Year Fansign Event", date: "2025-01-18", time: "14:00", type: "fansign", member: ["winter"] },
    { id: "w3", title: "OST Recording - Drama 'Winter Garden'", date: "2025-02-28", time: "10:00", type: "solo", member: ["winter"] },
    { id: "w4", title: "Solo Dance Practice Release - 'Ice Queen'", date: "2025-03-15", time: "18:00", type: "release", member: ["winter"] },
    { id: "w5", title: "Marie Claire Cover Shoot", date: "2025-04-20", time: "10:00", type: "broadcast", member: ["winter"] },
    { id: "w6", title: "Clio Summer Campaign Launch", date: "2025-06-15", time: "14:00", type: "solo", member: ["winter"] },
    { id: "w7", title: "I Live Alone Guest", date: "2025-08-22", time: "21:00", type: "broadcast", member: ["winter"] },
    { id: "w8", title: "Weverse Live - Solo Dance Practice Behind", date: "2025-10-10", time: "20:00", type: "vlive", member: ["winter"] },
    // 2026
    { id: "w9", title: "Birthday Celebration 2026", date: "2026-01-01", time: "00:00", type: "birthday", member: ["winter"], countdown: true },
    { id: "w10", title: "Clio Global Ambassador Renewal", date: "2026-02-01", time: "14:00", type: "solo", member: ["winter"] },
    { id: "w11", title: "Solo Single Release - 'Frozen Heart'", date: "2026-04-18", time: "18:00", type: "release", member: ["winter"] },
    { id: "w12", title: "Netflix Documentary Feature", date: "2026-06-01", time: "00:00", type: "broadcast", member: ["winter"] },
    { id: "w13", title: "Vogue Japan Solo Cover", date: "2026-08-15", time: "12:00", type: "broadcast", member: ["winter"] },
    { id: "w14", title: "Year-End Special Dance Practice", date: "2026-12-20", time: "18:00", type: "release", member: ["winter"] },
  ],
  giselle: [
    // 2025
    { id: "g1", title: "ELLE Japan Photoshoot", date: "2025-01-25", time: "10:00", type: "solo", member: ["giselle"] },
    { id: "g2", title: "Paris Fashion Week - Givenchy", date: "2025-03-02", time: "16:00", type: "solo", member: ["giselle"] },
    { id: "g3", title: "Songwriting Camp - LA", date: "2025-04-15", time: "10:00", type: "solo", member: ["giselle"] },
    { id: "g4", title: "NYX Cosmetics Ambassador Announcement", date: "2025-05-10", time: "14:00", type: "solo", member: ["giselle"] },
    { id: "g5", title: "Rap Feature - K-Hip Hop Collab", date: "2025-06-28", time: "18:00", type: "release", member: ["giselle"] },
    { id: "g6", title: "Milan Fashion Week - Versace", date: "2025-09-20", time: "16:00", type: "solo", member: ["giselle"] },
    { id: "g7", title: "Birthday Stream 2025", date: "2025-10-30", time: "20:00", type: "birthday", member: ["giselle"], countdown: true },
    { id: "g8", title: "Year-End Rap Compilation Release", date: "2025-12-15", time: "18:00", type: "release", member: ["giselle"] },
    // 2026
    { id: "g9", title: "Givenchy S/S 2026 Campaign", date: "2026-01-20", time: "14:00", type: "solo", member: ["giselle"] },
    { id: "g10", title: "Solo EP Announcement", date: "2026-03-15", time: "12:00", type: "broadcast", member: ["giselle"] },
    { id: "g11", title: "Paris Fashion Week - Dior", date: "2026-03-01", time: "16:00", type: "solo", member: ["giselle"] },
    { id: "g12", title: "Solo EP Release - 'UCHINOKO'", date: "2026-05-29", time: "18:00", type: "release", member: ["giselle"] },
    { id: "g13", title: "Radio Show MC Debut", date: "2026-07-01", time: "22:00", type: "broadcast", member: ["giselle"] },
    { id: "g14", title: "Birthday Stream 2026", date: "2026-10-30", time: "20:00", type: "birthday", member: ["giselle"], countdown: true },
  ],
  ningning: [
    // 2025
    { id: "n1", title: "Weverse New Year Live", date: "2025-01-05", time: "20:00", type: "vlive", member: ["ningning"] },
    { id: "n2", title: "China Spring Festival Gala", date: "2025-01-29", time: "20:00", type: "broadcast", member: ["ningning"] },
    { id: "n3", title: "Vocal Cover Release - 'Dreams'", date: "2025-03-01", time: "18:00", type: "release", member: ["ningning"] },
    { id: "n4", title: "China Fan Meeting - Shanghai", date: "2025-04-12", time: "19:00", type: "fansign", member: ["ningning"] },
    { id: "n5", title: "OST Release - C-Drama 'Moonlight'", date: "2025-06-05", time: "18:00", type: "release", member: ["ningning"] },
    { id: "n6", title: "Douyin Live Concert Special", date: "2025-08-08", time: "20:00", type: "vlive", member: ["ningning"] },
    { id: "n7", title: "Birthday Party V-Live 2025", date: "2025-10-23", time: "20:00", type: "birthday", member: ["ningning"], countdown: true },
    { id: "n8", title: "Vocal Performance - Golden Disc Awards", date: "2025-12-06", time: "19:00", type: "broadcast", member: ["ningning"] },
    // 2026
    { id: "n9", title: "China Spring Festival Performance", date: "2026-02-17", time: "20:00", type: "broadcast", member: ["ningning"] },
    { id: "n10", title: "Solo Digital Single - 'Whisper'", date: "2026-03-28", time: "18:00", type: "release", member: ["ningning"] },
    { id: "n11", title: "China Fan Meeting - Beijing", date: "2026-05-08", time: "19:00", type: "fansign", member: ["ningning"] },
    { id: "n12", title: "Weverse Mid-Year Live", date: "2026-06-20", time: "20:00", type: "vlive", member: ["ningning"] },
    { id: "n13", title: "Chinese Variety Show - 'Singer 2026' Guest", date: "2026-08-12", time: "21:00", type: "broadcast", member: ["ningning"] },
    { id: "n14", title: "Birthday Party V-Live 2026", date: "2026-10-23", time: "20:00", type: "birthday", member: ["ningning"], countdown: true },
  ],
}

const eventTypeIcons: Record<string, string> = {
  concert: "CONCERT",
  broadcast: "BROADCAST",
  release: "RELEASE",
  vlive: "V-LIVE",
  fansign: "FANSIGN",
  birthday: "BIRTHDAY",
  solo: "SOLO",
}

function MemberCard({ profile, onSelect }: { profile: MemberProfile; onSelect: (member: Member) => void }) {
  const memberEvents = memberSchedules[profile.id as Exclude<Member, "all">]
  const nextEvent = memberEvents[0]
  const birthdayEvent = memberEvents.find(e => e.type === "birthday")

  return (
    <div 
      className="glass-card p-4 hover:border-primary/30 transition-all cursor-pointer group"
      style={{ borderColor: `${profile.colorHex}30` }}
      onClick={() => onSelect(profile.id)}
    >
      {/* Member Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <div 
            className="w-12 h-12 flex items-center justify-center font-sans text-xl font-bold mb-2"
            style={{ backgroundColor: `${profile.colorHex}20`, color: profile.colorHex, border: `1px solid ${profile.colorHex}50` }}
          >
            {profile.name[0]}
          </div>
          <h3 className="font-sans text-xl tracking-wider" style={{ color: profile.colorHex }}>
            {profile.name}
          </h3>
          <p className="font-mono text-xs text-muted-foreground">{profile.koreanName}</p>
        </div>
        <div className="text-right">
          <span className="font-mono text-[10px] px-2 py-1 border" style={{ borderColor: `${profile.colorHex}50`, color: profile.colorHex }}>
            {profile.upcomingEvents} EVENTS
          </span>
        </div>
      </div>

      {/* Member Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Star className="w-3 h-3" style={{ color: profile.colorHex }} />
          <span>{profile.position}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Cake className="w-3 h-3" style={{ color: profile.colorHex }} />
          <span>{profile.birthday} ({profile.zodiac})</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Instagram className="w-3 h-3" style={{ color: profile.colorHex }} />
          <span>{profile.instagram}</span>
        </div>
        <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
          <Heart className="w-3 h-3" style={{ color: profile.colorHex }} />
          <span>Color: {profile.color}</span>
        </div>
      </div>

      {/* Solo Projects */}
      <div className="mb-4">
        <p className="font-mono text-[10px] text-muted-foreground mb-2">ACTIVE_PROJECTS</p>
        <div className="flex flex-wrap gap-1">
          {profile.soloProjects.map((project, idx) => (
            <span 
              key={idx}
              className="font-mono text-[9px] px-2 py-0.5 bg-secondary border border-silver/20"
            >
              {project}
            </span>
          ))}
        </div>
      </div>

      {/* Next Event Preview */}
      {nextEvent && (
        <div className="p-3 bg-secondary border border-silver/20">
          <p className="font-mono text-[10px] text-muted-foreground mb-1">NEXT_SCHEDULE</p>
          <p className="font-sans text-sm tracking-wider text-chrome">{nextEvent.title}</p>
          <div className="flex items-center gap-2 mt-1 font-mono text-[10px] text-muted-foreground">
            <Calendar className="w-3 h-3" />
            <span>{nextEvent.date}</span>
            <Clock className="w-3 h-3 ml-2" />
            <span>{nextEvent.time} KST</span>
          </div>
        </div>
      )}

      {/* Birthday Countdown */}
      {birthdayEvent && (
        <div className="mt-3 p-2 border" style={{ borderColor: `${profile.colorHex}30`, backgroundColor: `${profile.colorHex}10` }}>
          <div className="flex items-center gap-2">
            <Cake className="w-3 h-3" style={{ color: profile.colorHex }} />
            <span className="font-mono text-[10px]" style={{ color: profile.colorHex }}>
              BIRTHDAY: {birthdayEvent.date}
            </span>
          </div>
        </div>
      )}

      {/* View Full Schedule Link */}
      <div className="mt-4 flex items-center justify-between">
        <span className="font-mono text-[10px] text-muted-foreground group-hover:text-primary transition-colors">
          VIEW FULL SCHEDULE
        </span>
        <ExternalLink className="w-3 h-3 text-muted-foreground group-hover:text-primary transition-colors" />
      </div>
    </div>
  )
}

function MemberCalendarGroup({ onSelectMember }: { onSelectMember: (member: Member) => void }) {
  return (
    <div className="px-4 py-6">
      {/* Section Header */}
      <div className="mb-6">
        <h2 className="font-sans text-2xl tracking-wider text-chrome">MEMBER_PROFILES</h2>
        <p className="font-mono text-xs text-muted-foreground mt-1">
          SELECT A MEMBER TO VIEW INDIVIDUAL SCHEDULE
        </p>
      </div>

      {/* Member Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {memberProfiles.map((profile) => (
          <MemberCard key={profile.id} profile={profile} onSelect={onSelectMember} />
        ))}
      </div>

      {/* Group Schedule Summary */}
      <div className="mt-8 glass-card p-4">
        <h3 className="font-sans text-lg tracking-wider text-chrome mb-4">GROUP_OVERVIEW</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {memberProfiles.map((profile) => (
            <div 
              key={profile.id}
              className="text-center p-3 bg-secondary border"
              style={{ borderColor: `${profile.colorHex}30` }}
            >
              <div 
                className="text-2xl font-sans font-bold"
                style={{ color: profile.colorHex }}
              >
                {profile.upcomingEvents}
              </div>
              <div className="font-mono text-[10px] text-muted-foreground mt-1">
                {profile.name}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 p-3 bg-primary/10 border border-primary/30">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-muted-foreground">TOTAL GROUP EVENTS</span>
            <span className="font-sans text-xl text-primary font-bold">
              {memberProfiles.reduce((acc, p) => acc + p.upcomingEvents, 0)}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, mins: 0, secs: 0 })

  useEffect(() => {
    const calculateTime = () => {
      const target = new Date(targetDate).getTime()
      const now = new Date().getTime()
      const diff = target - now

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          mins: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
          secs: Math.floor((diff % (1000 * 60)) / 1000),
        })
      }
    }

    calculateTime()
    const interval = setInterval(calculateTime, 1000)
    return () => clearInterval(interval)
  }, [targetDate])

  return (
    <div className="flex items-center gap-2 font-mono text-sm">
      <div className="flex flex-col items-center px-2 py-1 bg-primary/20 border border-primary/50">
        <span className="text-lg text-primary font-bold">{String(timeLeft.days).padStart(2, "0")}</span>
        <span className="text-[8px] text-muted-foreground">DAYS</span>
      </div>
      <span className="text-primary">:</span>
      <div className="flex flex-col items-center px-2 py-1 bg-primary/20 border border-primary/50">
        <span className="text-lg text-primary font-bold">{String(timeLeft.hours).padStart(2, "0")}</span>
        <span className="text-[8px] text-muted-foreground">HRS</span>
      </div>
      <span className="text-primary">:</span>
      <div className="flex flex-col items-center px-2 py-1 bg-primary/20 border border-primary/50">
        <span className="text-lg text-primary font-bold">{String(timeLeft.mins).padStart(2, "0")}</span>
        <span className="text-[8px] text-muted-foreground">MIN</span>
      </div>
      <span className="text-primary">:</span>
      <div className="flex flex-col items-center px-2 py-1 bg-primary/20 border border-primary/50">
        <span className="text-lg text-primary font-bold animate-pulse">{String(timeLeft.secs).padStart(2, "0")}</span>
        <span className="text-[8px] text-muted-foreground">SEC</span>
      </div>
    </div>
  )
}

export function NeuralCalendar() {
  const [selectedMember, setSelectedMember] = useState<Member>("all")
  const [showMemberDropdown, setShowMemberDropdown] = useState(false)
  const [viewMode, setViewMode] = useState<ViewMode>("timeline")

  const filteredSchedule = selectedMember === "all"
    ? mockSchedule
    : mockSchedule.filter(event => event.member.includes(selectedMember) || event.member.includes("all"))

  const nextCountdownEvent = mockSchedule.find(e => e.countdown)

  const handleMemberSelect = (member: Member) => {
    setSelectedMember(member)
    setViewMode("timeline")
  }

  return (
    <div className="min-h-screen pb-24 pt-16">
      {/* View Mode Toggle */}
      <div className="glass-card border-b border-silver/30 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("timeline")}
            className={cn(
              "px-4 py-2 font-mono text-xs tracking-wider transition-all",
              viewMode === "timeline"
                ? "bg-primary text-background"
                : "border border-silver/30 hover:border-primary/50"
            )}
          >
            TIMELINE
          </button>
          <button
            onClick={() => setViewMode("members")}
            className={cn(
              "px-4 py-2 font-mono text-xs tracking-wider transition-all",
              viewMode === "members"
                ? "bg-primary text-background"
                : "border border-silver/30 hover:border-primary/50"
            )}
          >
            MEMBER_GROUP
          </button>
        </div>
      </div>

      {/* Member Calendar Group View */}
      {viewMode === "members" && (
        <MemberCalendarGroup onSelectMember={handleMemberSelect} />
      )}

      {/* Timeline View */}
      {viewMode === "timeline" && (
        <>
          {/* Header section with countdown */}
          <div className="glass-card border-b border-silver/30 p-4">
            <div className="mb-4">
              <h2 className="font-sans text-2xl tracking-wider text-chrome">NEXT_EVENT</h2>
              <p className="font-mono text-xs text-muted-foreground mt-1">LIVE COUNTDOWN ACTIVE</p>
            </div>

        {nextCountdownEvent && (
          <div className="bg-secondary p-4 border border-primary/30">
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="font-mono text-[10px] px-2 py-0.5 bg-primary/20 text-primary border border-primary/50">
                  {eventTypeIcons[nextCountdownEvent.type]}
                </span>
                <h3 className="font-sans text-xl tracking-wider text-chrome mt-2">
                  {nextCountdownEvent.title}
                </h3>
                <p className="font-mono text-xs text-muted-foreground mt-1">
                  {nextCountdownEvent.date} // {nextCountdownEvent.time} KST
                </p>
              </div>
              <button className="p-2 border border-silver/30 hover:border-primary/50 transition-colors">
                <Bell className="w-4 h-4" />
              </button>
            </div>
            <CountdownTimer targetDate={`${nextCountdownEvent.date}T${nextCountdownEvent.time}`} />
          </div>
        )}
      </div>

      {/* Member filter */}
      <div className="sticky top-14 z-30 glass-card border-b border-silver/30 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="relative">
            <button
              onClick={() => setShowMemberDropdown(!showMemberDropdown)}
              className="flex items-center gap-2 px-4 py-2 border border-silver/30 hover:border-primary/50 transition-colors"
            >
              {selectedMember === "all" ? (
                <Users className="w-4 h-4 text-primary" />
              ) : (
                <User className={cn("w-4 h-4", memberColors[selectedMember].split(" ")[0])} />
              )}
              <span className="font-mono text-sm tracking-wider">
                {selectedMember.toUpperCase()}
              </span>
              <ChevronDown className={cn(
                "w-4 h-4 transition-transform",
                showMemberDropdown && "rotate-180"
              )} />
            </button>

            {showMemberDropdown && (
              <div className="absolute top-full left-0 mt-1 w-48 glass-card border border-silver/50 z-50">
                {(["all", "karina", "winter", "giselle", "ningning"] as Member[]).map((member) => (
                  <button
                    key={member}
                    onClick={() => {
                      setSelectedMember(member)
                      setShowMemberDropdown(false)
                    }}
                    className={cn(
                      "w-full px-4 py-3 text-left font-mono text-sm tracking-wider hover:bg-secondary transition-colors flex items-center gap-2",
                      selectedMember === member && "bg-secondary"
                    )}
                  >
                    <div className={cn(
                      "w-2 h-2",
                      member === "all" ? "bg-primary" : memberColors[member].split(" ")[0].replace("text-", "bg-")
                    )} />
                    {member.toUpperCase()}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <span className="font-mono text-xs text-muted-foreground">
              {filteredSchedule.length} EVENTS
            </span>
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-4 py-6">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-silver/30 to-transparent" />

          <div className="space-y-6">
            {filteredSchedule.map((event, index) => (
              <div key={event.id} className="relative pl-10">
                {/* Timeline dot */}
                <div className={cn(
                  "absolute left-2 top-3 w-4 h-4 border-2 transform -translate-x-1/2",
                  event.isLive ? "bg-primary border-primary animate-pulse" : "bg-background border-silver/50"
                )}>
                  {event.isLive && (
                    <div className="absolute inset-0 bg-primary animate-ping opacity-50" />
                  )}
                </div>

                {/* Event card */}
                <div className={cn(
                  "glass-card p-4 hover:border-primary/30 transition-all cursor-pointer group",
                  event.isLive && "border-primary/50"
                )}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Tags */}
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span className="font-mono text-[10px] px-2 py-0.5 bg-secondary border border-silver/30">
                          {eventTypeIcons[event.type]}
                        </span>
                        {event.member.map((m) => (
                          <span
                            key={m}
                            className={cn(
                              "font-mono text-[10px] px-2 py-0.5 border",
                              memberColors[m]
                            )}
                          >
                            {m.toUpperCase()}
                          </span>
                        ))}
                        {event.isLive && (
                          <span className="font-mono text-[10px] px-2 py-0.5 bg-red-500/20 text-red-500 border border-red-500/50 animate-pulse">
                            LIVE NOW
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="font-sans text-lg tracking-wider text-chrome group-hover:text-primary transition-colors">
                        {event.title}
                      </h3>

                      {/* Time */}
                      <div className="flex items-center gap-3 mt-2 font-mono text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {event.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {event.time} KST
                        </span>
                      </div>
                    </div>

                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </>
      )}
    </div>
  )
}
