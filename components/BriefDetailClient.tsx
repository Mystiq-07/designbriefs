"use client"

import Link from "next/link"
import { Lock, ArrowLeft, ExternalLink, CheckSquare } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { useRouter } from "next/navigation"

type Brief = {
  id: string
  title: string
  company_name: string
  company_logo_url: string | null
  estimated_time: string | null
  reference_url: string | null
  the_company: string | null
  the_user: string | null
  the_problem: string | null
  why_it_matters: string | null
  your_task: string | null
  constraints: string | null
  what_good_looks_like: string | null
  out_of_scope: string | null
  screens: Array<{ label: string; url: string }> | null
  resources: Array<{ name: string; type: string; url: string }> | null
  difficulty: "beginner" | "intermediate" | "advanced"
  category: string
  color: string
}

const difficultyColor: Record<string, string> = {
  beginner: "#4ECDC4",
  intermediate: "#FFD166",
  advanced: "#FF6B6B",
}

type Tab = "details" | "screens" | "resources"

export default function BriefDetailClient({
  brief,
  isUnlocked,
  userId,
}: {
  brief: Brief
  isUnlocked: boolean
  userId: string | null
}) {
  const [activeTab, setActiveTab] = useState<Tab>("details")
  const router = useRouter()

  const handleUnlock = () => {
    if (!userId) {
      router.push(`/sign-in?redirect=/briefs/${brief.id}`)
    }
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: "details", label: "Brief Details" },
    { id: "screens", label: "Screens" },
    { id: "resources", label: "Resources" },
  ]

  return (
    <div className="min-h-screen bg-[#FFFAF0]">
      {/* Back nav */}
      <div className="border-b-4 border-black bg-[#FFFAF0] py-4">
        <div className="container px-4 md:px-6">
          <Link href="/briefs"
            className="inline-flex items-center gap-2 font-mono text-sm font-bold uppercase tracking-wide hover:underline underline-offset-4">
            <ArrowLeft className="h-4 w-4" /> Back to Briefs
          </Link>
        </div>
      </div>

      <div className="container px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 max-w-6xl mx-auto">

          {/* ── LEFT: Main content ── */}
          <div className="min-w-0">

            {/* Hero card */}
            <div className="border-4 border-black p-8 mb-6" style={{ backgroundColor: brief.color }}>
              <div className="flex items-start gap-4 mb-4">
                {/* Company logo or placeholder */}
                <div className="h-14 w-14 border-4 border-black bg-white flex items-center justify-center shrink-0 overflow-hidden">
                  {brief.company_logo_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={brief.company_logo_url} alt={brief.company_name} className="h-10 w-10 object-contain" />
                  ) : (
                    <span className="font-mono font-black text-lg">
                      {brief.company_name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-mono text-sm text-black/60 mb-0.5">{brief.company_name}</p>
                  <h1 className="text-2xl md:text-4xl font-black font-mono uppercase leading-tight">
                    {brief.title}
                  </h1>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="border-2 border-black px-2 py-0.5 text-xs font-mono font-bold capitalize"
                  style={{ backgroundColor: difficultyColor[brief.difficulty] }}>
                  {brief.difficulty}
                </span>
                {brief.category && (
                  <span className="border-2 border-black bg-white px-2 py-0.5 text-xs font-mono font-bold">
                    {brief.category}
                  </span>
                )}
              </div>

              {brief.estimated_time && (
                <p className="font-mono text-xs text-black/60 mt-2">Est. time: {brief.estimated_time}</p>
              )}
            </div>

            {/* Tabs */}
            <div className="border-4 border-black mb-0">
              <div className="grid grid-cols-3 border-b-4 border-black">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`font-mono font-black text-xs uppercase tracking-widest py-4 transition-colors border-r-4 last:border-r-0 border-black ${
                      activeTab === tab.id
                        ? "bg-black text-white"
                        : "bg-white text-black/50 hover:text-black hover:bg-black/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <div className="border-black bg-white">

                {/* ── DETAILS TAB ── */}
                {activeTab === "details" && (
                  <div>
                    {isUnlocked ? (
                      <div className="divide-y-4 divide-black">
                        {[
                          { label: "01 · The Company", value: brief.the_company },
                          { label: "02 · The User", value: brief.the_user },
                          { label: "03 · The Problem", value: brief.the_problem },
                          { label: "04 · Why It Matters", value: brief.why_it_matters },
                          { label: "05 · Your Task", value: brief.your_task },
                          { label: "06 · Constraints", value: brief.constraints },
                          { label: "07 · What Good Looks Like", value: brief.what_good_looks_like },
                          { label: "08 · What's Out of Scope", value: brief.out_of_scope },
                        ].map(({ label, value }) =>
                          value ? (
                            <div key={label} className="p-8">
                              <h2 className="font-mono font-black text-xs uppercase tracking-widest mb-4 text-black/40">{label}</h2>
                              <p className="font-mono text-sm leading-relaxed text-black/80 whitespace-pre-line">{value}</p>
                            </div>
                          ) : null
                        )}
                        {brief.reference_url && (
                          <div className="p-8">
                            <h2 className="font-mono font-black text-xs uppercase tracking-widest mb-4 text-black/40">Reference</h2>
                            <a href={brief.reference_url} target="_blank" rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 font-mono font-bold text-sm border-2 border-black px-3 py-1.5 bg-[#FFFAF0] hover:-translate-y-0.5 transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                              <ExternalLink className="h-4 w-4" /> View live site
                            </a>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="p-8 relative">
                        {/* Blurred preview */}
                        <div className="blur-sm pointer-events-none select-none mb-6 space-y-6">
                          <div>
                            <h2 className="font-mono font-black text-xs uppercase tracking-widest mb-3 text-black/40">01 · The Company</h2>
                            <p className="font-mono text-sm leading-relaxed text-black/50">
                              This company is building a product that directly affects how real users get things done every day. Understanding their context is key to designing a solution that fits their world.
                            </p>
                          </div>
                          <div>
                            <h2 className="font-mono font-black text-xs uppercase tracking-widest mb-3 text-black/40">03 · The Problem</h2>
                            <p className="font-mono text-sm leading-relaxed text-black/50">
                              Users are dropping off at a critical step in the flow. The current design creates friction that the team hasn't been able to resolve internally.
                            </p>
                          </div>
                          <div>
                            <h2 className="font-mono font-black text-xs uppercase tracking-widest mb-3 text-black/40">05 · Your Task</h2>
                            <p className="font-mono text-sm leading-relaxed text-black/50">
                              Redesign the core screen so that users can complete this action without confusion or drop-off.
                            </p>
                          </div>
                        </div>
                        {/* Lock overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
                          <div className="border-4 border-black bg-[#FFFAF0] p-6 text-center max-w-xs shadow-[6px_6px_0px_0px_rgba(0,0,0)]">
                            <Lock className="h-6 w-6 mx-auto mb-3" />
                            <p className="font-mono font-black text-sm uppercase mb-1">Locked</p>
                            <p className="font-mono text-xs text-black/50 mb-4">Unlock to read all 8 sections — the company, the user, the problem, constraints, and what good looks like.</p>
                            <Button onClick={handleUnlock} 
                              className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all text-sm">
                              {userId ? "Sign in to unlock" : "Sign in to unlock"}
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── SCREENS TAB ── */}
                {activeTab === "screens" && (
                  <div className="p-8">
                    {isUnlocked ? (
                      brief.screens && brief.screens.length > 0 ? (
                        <div>
                          <h2 className="font-mono font-black text-sm uppercase tracking-widest mb-2 text-black/40">Screens to Reference</h2>
                          <p className="font-mono text-xs text-black/50 mb-6">Study these carefully. Focus on layout, spacing, typography, and interactive states.</p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {brief.screens.map((screen, i) => (
                              <div key={i} className="border-4 border-black">
                                <div className="bg-black/5 aspect-video flex items-center justify-center overflow-hidden">
                                  {screen.url ? (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img src={screen.url} alt={screen.label} className="w-full h-full object-cover" />
                                  ) : (
                                    <span className="font-mono text-xs text-black/30">No image</span>
                                  )}
                                </div>
                                <div className="p-3 border-t-4 border-black bg-white">
                                  <p className="font-mono text-sm font-bold">{screen.label}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="font-mono text-sm text-black/50 text-center py-8">No screens attached to this brief.</p>
                      )
                    ) : (
                      <div className="relative">
                        {/* Blurred placeholder grid */}
                        <div className="blur-sm pointer-events-none select-none grid grid-cols-2 gap-4">
                          {[1, 2, 3].map((i) => (
                            <div key={i} className="border-4 border-black">
                              <div className="aspect-video bg-black/10 flex items-center justify-center">
                                <div className="h-8 w-8 bg-black/20 rounded" />
                              </div>
                              <div className="p-3 border-t-4 border-black">
                                <div className="h-3 bg-black/20 rounded w-2/3" />
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
                          <div className="border-4 border-black bg-[#FFFAF0] p-6 text-center max-w-xs shadow-[6px_6px_0px_0px_rgba(0,0,0)]">
                            <Lock className="h-6 w-6 mx-auto mb-3" />
                            <p className="font-mono font-black text-sm uppercase mb-1">Screens locked</p>
                            <p className="font-mono text-xs text-black/50 mb-4">Unlock to access all reference screens.</p>
                            <Button onClick={handleUnlock} 
                              className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all text-sm">
                              "Sign in to unlock"
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ── RESOURCES TAB ── */}
                {activeTab === "resources" && (
                  <div className="p-8">
                    {isUnlocked ? (
                      brief.resources && brief.resources.length > 0 ? (
                        <div>
                          <h2 className="font-mono font-black text-sm uppercase tracking-widest mb-6 text-black/40">Resources</h2>
                          <div className="space-y-3">
                            {brief.resources.map((res, i) => (
                              <a key={i} href={res.url} target="_blank" rel="noopener noreferrer"
                                className="flex items-center justify-between border-4 border-black bg-[#FFFAF0] p-4 hover:-translate-y-0.5 transition-all hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] group">
                                <div className="flex items-center gap-4">
                                  <div className="border-2 border-black bg-[#FFD166] px-2 py-1 font-mono font-black text-xs uppercase shrink-0">
                                    {res.type}
                                  </div>
                                  <p className="font-mono font-bold text-sm">{res.name}</p>
                                </div>
                                <ExternalLink className="h-4 w-4 shrink-0 text-black/40 group-hover:text-black transition-colors" />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <p className="font-mono text-sm text-black/50 text-center py-8">No resources attached to this brief.</p>
                      )
                    ) : (
                      <div className="relative">
                        <div className="blur-sm pointer-events-none select-none space-y-3">
                          {["Brand style guide", "Component library", "Competitor analysis", "User interview notes"].map((item) => (
                            <div key={item} className="flex items-center justify-between border-4 border-black bg-[#FFFAF0] p-4">
                              <div className="flex items-center gap-4">
                                <div className="border-2 border-black bg-[#FFD166] px-2 py-1 font-mono font-black text-xs">PDF</div>
                                <p className="font-mono font-bold text-sm">{item}</p>
                              </div>
                              <ExternalLink className="h-4 w-4 text-black/40" />
                            </div>
                          ))}
                        </div>
                        <div className="absolute inset-0 flex items-center justify-center bg-white/60 backdrop-blur-[2px]">
                          <div className="border-4 border-black bg-[#FFFAF0] p-6 text-center max-w-xs shadow-[6px_6px_0px_0px_rgba(0,0,0)]">
                            <Lock className="h-6 w-6 mx-auto mb-3" />
                            <p className="font-mono font-black text-sm uppercase mb-1">Resources locked</p>
                            <p className="font-mono text-xs text-black/50 mb-4">Unlock to access all design resources.</p>
                            <Button onClick={handleUnlock} 
                              className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all text-sm">
                              "Sign in to unlock"
                            </Button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              </div>
            </div>
          </div>

          {/* ── RIGHT: Sticky sidebar ── */}
          <div className="lg:sticky lg:top-6 h-fit space-y-4">

            {/* Brief meta */}
            <div className="border-4 border-black bg-white p-6">
              <h3 className="font-mono font-black text-sm uppercase tracking-widest mb-4">Brief Details</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-black/50 uppercase tracking-wide">Difficulty</span>
                  <span className="font-mono font-bold text-sm border-2 border-black px-2 py-0.5 capitalize"
                    style={{ backgroundColor: difficultyColor[brief.difficulty] }}>
                    {brief.difficulty}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-black/50 uppercase tracking-wide">Category</span>
                  <span className="font-mono font-bold text-sm">{brief.category}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-black/50 uppercase tracking-wide">Company</span>
                  <span className="font-mono font-bold text-sm">{brief.company_name}</span>
                </div>
              </div>

              <div className="border-t-2 border-black mt-6 pt-6">
                <h3 className="font-mono font-black text-sm uppercase tracking-widest mb-4">What you'll get</h3>
                <ul className="space-y-2">
                  {[
                    "Company & user context",
                    "The problem + why it matters",
                    "Your exact task",
                    "Constraints & scope",
                    "What good looks like",
                    "Screens & resources",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 font-mono text-sm text-black/70">
                      <CheckSquare className="h-4 w-4 shrink-0 text-black/40" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA */}
            <div className="border-4 border-black bg-white p-6">
              {isUnlocked ? (
                <div className="text-center">
                  <div className="border-4 border-black bg-[#4ECDC4] p-4 mb-4 flex items-center justify-center gap-2">
                    <CheckSquare className="h-5 w-5" />
                    <span className="font-mono font-black text-sm uppercase">Brief Unlocked</span>
                  </div>
                  <p className="font-mono text-xs text-black/50">
                    You have full access to this brief. Use the tabs to explore the content.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="font-mono text-sm text-black/60 mb-5 leading-relaxed">Sign in to access this brief.</p>
                  <Link href={`/sign-in?redirect=/briefs/${brief.id}`}>
                    <Button className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-black text-sm py-5 transition-all uppercase tracking-wide">
                      Sign in to unlock
                    </Button>
                  </Link>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}
