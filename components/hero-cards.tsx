"use client"

import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Lock, ArrowRight, FileText, Layers, Zap } from "lucide-react"

const CARDS = [
  {
    id: "brief-1",
    type: "brief",
    company: "Lunchclub · YC W20",
    title: "Redesign the onboarding flow",
    briefType: "Full App",
    difficulty: "Advanced",
    difficultyColor: "#FF6B6B",
    teaser: "Lunchclub drops 40% of signups before their first AI-match. Fix the first-run experience.",
    price: "₹699",
  },
  {
    id: "resources",
    type: "resources",
  },
  {
    id: "brief-2",
    type: "brief",
    company: "Brex · YC W17",
    title: "Fix the expense submission flow",
    briefType: "Fix a Flow",
    difficulty: "Intermediate",
    difficultyColor: "#FFD166",
    teaser: "Brex users abandon expense reports halfway. 9 steps across 3 screens. Get it under 4.",
    price: "₹699",
  },
]

// Fixed card dimensions — all cards render to exactly this height
const CARD_HEIGHT = 320

export function HeroCards() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % CARDS.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  const card = CARDS[index]

  return (
    <motion.div
      className="relative hidden md:block select-none"
      style={{ height: CARD_HEIGHT + 16 }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Offset shadow (static — never moves) */}
      <div
        className="absolute border-4 border-black bg-[#FFD166]"
        style={{ top: 8, left: 8, width: "100%", height: CARD_HEIGHT }}
      />

      {/* Card container — fixed size, crossfade + slide on change */}
      <div
        className="absolute top-0 left-0 w-full border-4 border-black bg-white overflow-hidden"
        style={{ height: CARD_HEIGHT }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 0.72, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            {card.type === "brief" ? (
              <BriefCard card={card as BriefCardType} height={CARD_HEIGHT} />
            ) : (
              <ResourcesCard height={CARD_HEIGHT} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dot indicators */}
      <div className="absolute flex gap-1.5" style={{ bottom: -4, left: 0 }}>
        {CARDS.map((_, i) => (
          <motion.div
            key={i}
            className="h-1.5 border border-black"
            animate={{
              width: i === index ? 20 : 6,
              backgroundColor: i === index ? "#000000" : "rgba(0,0,0,0)",
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

type BriefCardType = {
  company: string
  title: string
  briefType: string
  difficulty: string
  difficultyColor: string
  teaser: string
  price: string
}

function BriefCard({ card, height }: { card: BriefCardType; height: number }) {
  return (
    <div className="flex flex-col justify-between p-6" style={{ height }}>
      {/* Top */}
      <div>
        <div className="flex items-start justify-between mb-4">
          <div className="flex gap-2 flex-wrap">
            <span className="border-2 border-black bg-[#FFFAF0] px-2 py-0.5 text-xs font-mono font-bold">
              {card.briefType}
            </span>
            <span
              className="border-2 border-black px-2 py-0.5 text-xs font-mono font-bold"
              style={{ backgroundColor: card.difficultyColor }}
            >
              {card.difficulty}
            </span>
          </div>
          <Lock className="h-4 w-4 text-black/40 shrink-0" />
        </div>
        <p className="font-mono text-xs text-black/50 mb-1 uppercase tracking-wider">{card.company}</p>
        <h3 className="text-xl font-black font-mono uppercase leading-tight mb-3">{card.title}</h3>
        <p className="font-mono text-sm text-black/60 leading-relaxed line-clamp-3">{card.teaser}</p>
      </div>
      {/* Bottom */}
      <div className="border-t-2 border-black pt-4 flex items-center justify-between">
        <span className="font-mono font-black">{card.price}</span>
        <span className="font-mono text-xs font-bold flex items-center gap-1 bg-black text-white px-3 py-1.5">
          Unlock brief <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </div>
  )
}

function ResourcesCard({ height }: { height: number }) {
  const items = [
    { icon: <FileText className="h-3.5 w-3.5" />, label: "Brand style guide", tag: "PDF" },
    { icon: <Layers className="h-3.5 w-3.5" />, label: "Component library", tag: "Figma" },
    { icon: <Zap className="h-3.5 w-3.5" />, label: "Competitor teardown", tag: "Doc" },
    { icon: <FileText className="h-3.5 w-3.5" />, label: "User interview notes", tag: "PDF" },
  ]
  return (
    <div className="flex flex-col justify-between p-6" style={{ height }}>
      <div>
        <div className="flex items-start justify-between mb-4">
          <span className="border-2 border-black bg-[#4ECDC4] px-2 py-0.5 text-xs font-mono font-bold">
            Included with brief
          </span>
          <Lock className="h-4 w-4 text-black/40 shrink-0" />
        </div>
        <p className="font-mono text-xs text-black/50 mb-1 uppercase tracking-wider">Resources</p>
        <h3 className="text-xl font-black font-mono uppercase mb-4 leading-tight">What you get inside</h3>
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center justify-between border-2 border-black p-2 bg-[#FFFAF0]">
              <div className="flex items-center gap-2">
                <span className="text-black/40">{item.icon}</span>
                <span className="font-mono text-sm font-bold" style={{ filter: "blur(4px)", userSelect: "none" }}>
                  {item.label}
                </span>
              </div>
              <span className="border border-black px-1.5 py-0.5 text-xs font-mono"
                style={{ filter: "blur(3px)", userSelect: "none" }}>
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t-2 border-black pt-4">
        <span className="font-mono text-xs text-black/50">Unlock to access all resources</span>
      </div>
    </div>
  )
}
