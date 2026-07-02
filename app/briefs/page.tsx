import Link from "next/link"
import { Lock, Search, ArrowRight } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import MainLayout from "@/components/layout"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

const difficultyColor: Record<string, string> = {
  beginner: "#4ECDC4",
  intermediate: "#FFD166",
  advanced: "#FF6B6B",
}

const cardColors = ["#FF6B6B", "#FFD166", "#4ECDC4"]

export default async function BriefsPage() {
  let briefs: any[] | null = null
  let purchasedBriefIds: string[] = []

  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("briefs")
      .select("id, title, company_name, company_logo_url, difficulty, category, color, estimated_time, created_at")
      .eq("is_published", true)
      .order("created_at", { ascending: false })
    briefs = data

    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data: purchases } = await supabase
        .from("purchases")
        .select("brief_id")
        .eq("user_id", user.id)
        .eq("status", "completed")
      purchasedBriefIds = purchases?.map((p) => p.brief_id) ?? []
    }
  } catch (_) {
    // Supabase unavailable — render page without data
  }

  const isEmpty = !briefs || briefs.length === 0
  const count = briefs?.length ?? 0

  // Grid class based on number of briefs
  const gridClass =
    count === 1
      ? "flex justify-center"
      : count === 2
      ? "grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"

  return (
    <MainLayout>
      {/* Header — no bottom padding, flows straight into grid */}
      <section className="w-full pt-16 md:pt-20 pb-10 border-b-4 border-black bg-[#FFFAF0]">
        <div className="container px-4 md:px-6">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-widest text-black/50 mb-3">All briefs</p>
            <h1 className="text-4xl md:text-5xl font-black font-mono uppercase mb-4 leading-none">
              Find your next<br />design challenge.
            </h1>
            <p className="font-mono text-base text-black/60 max-w-xl">
              Real problems from real companies. Pick a brief and build something worth showing.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Brief grid — tight top padding to close the gap */}
      <section className="w-full py-10 bg-[#FFFAF0]">
        <div className="container px-4 md:px-6">

          {isEmpty || !briefs ? (
            <Reveal className="border-4 border-black p-16 text-center bg-white max-w-lg mx-auto">
              <Search className="h-10 w-10 mx-auto mb-4 text-black/30" />
              <h3 className="text-xl font-black font-mono uppercase mb-2">Briefs coming soon</h3>
              <p className="font-mono text-sm text-black/60">
                We're curating the first batch. Check back shortly.
              </p>
            </Reveal>
          ) : (
            <RevealGroup className={gridClass}>
              {briefs.map((brief, index) => {
                const isUnlocked = purchasedBriefIds.includes(brief.id)
                const cardColor = brief.color || cardColors[index % cardColors.length]
                return (
                  <RevealItem key={brief.id} className={count === 1 ? "w-full max-w-sm" : ""}>
                    <Link href={`/briefs/${brief.id}`} className="group block h-full">
                      <div
                        className="border-4 border-black h-full hover:-translate-y-1 transition-transform hover:shadow-[6px_6px_0px_0px_rgba(0,0,0)]"
                        style={{ backgroundColor: cardColor }}
                      >
                        <div className="p-6 flex flex-col h-full min-h-[220px]">

                          {/* Tags */}
                          <div className="flex items-center gap-2 mb-5 flex-wrap">
                            <span
                              className="border-2 border-black px-2 py-0.5 text-xs font-mono font-bold capitalize"
                              style={{ backgroundColor: difficultyColor[brief.difficulty] || "#fff" }}
                            >
                              {brief.difficulty}
                            </span>
                            {brief.category && (
                              <span className="border-2 border-black bg-white px-2 py-0.5 text-xs font-mono font-bold uppercase tracking-wide">
                                {brief.category}
                              </span>
                            )}
                            {isUnlocked && (
                              <span className="border-2 border-black bg-black text-white px-2 py-0.5 text-xs font-mono font-bold">
                                UNLOCKED
                              </span>
                            )}
                          </div>

                          {/* Company + Title */}
                          <p className="font-mono text-xs font-bold uppercase tracking-widest text-black/50 mb-1.5">
                            {brief.company_name}
                          </p>
                          <h2 className="text-xl font-black font-mono uppercase leading-tight flex-1 group-hover:underline underline-offset-2">
                            {brief.title}
                          </h2>

                          {/* Footer */}
                          <div className="mt-5 pt-4 border-t-2 border-black flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-black/50">
                              {!isUnlocked && <Lock className="h-3.5 w-3.5 shrink-0" />}
                              <span className="font-mono text-xs font-bold uppercase tracking-wide">
                                {isUnlocked ? "Unlocked" : brief.estimated_time ?? ""}
                              </span>
                            </div>
                            <span className="font-mono text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                              Open Brief <ArrowRight className="h-3 w-3" />
                            </span>
                          </div>

                        </div>
                      </div>
                    </Link>
                  </RevealItem>
                )
              })}
            </RevealGroup>
          )}
        </div>
      </section>
    </MainLayout>
  )
}
