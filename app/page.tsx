import Link from "next/link"
import { ArrowRight, Lock, Monitor, Layout as LayoutIcon, Box } from "lucide-react"
import { Button } from "@/components/ui/button"
import Layout from "@/components/layout"
import { createClient } from "@/lib/supabase/server"
import { HeroCards } from "@/components/hero-cards"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export default async function Home() {
  let featuredBriefs = null
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from("briefs")
      .select("id, title, company_name, company_logo_url, difficulty, category, color")
      .eq("is_published", true)
      .limit(3)
    featuredBriefs = data
  } catch (_) {
    // Supabase unavailable — render page without data
  }

  const difficultyColor: Record<string, string> = {
    beginner: "#4ECDC4",
    intermediate: "#FFD166",
    advanced: "#FF6B6B",
  }

  return (
    <Layout>
      {/* ── HERO ── */}
      <section className="w-full py-16 md:py-24 bg-[#FFFAF0] border-b-4 border-black">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left: copy */}
            <Reveal>
              <div className="inline-block bg-black text-white px-3 py-1 text-xs font-mono font-bold mb-6 uppercase tracking-widest">
                YC-backed company briefs
              </div>
              <h1 className="text-5xl md:text-6xl font-black font-mono uppercase leading-none tracking-tight mb-6">
                Design briefs
                <br />
                from companies
                <br />
                <span className="bg-[#FF6B6B] px-2 inline-block mt-1">actually building.</span>
              </h1>
              <p className="font-mono text-base md:text-lg text-black/70 max-w-md mb-8 leading-relaxed">
                Work on real problems from funded startups. Build a case study worth showing. Stop designing for companies that don't exist.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link href="/briefs">
                  <Button size="lg"
                    className="bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold text-base px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] group">
                    Browse Briefs <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline"
                    className="rounded-none border-4 border-black font-mono font-bold text-base px-8 py-6 hover:bg-black hover:text-white transition-all">
                    How it works
                  </Button>
                </a>
              </div>
            </Reveal>

            {/* Right: rotating brief cards */}
            <HeroCards />
          </div>
        </div>
      </section>

      {/* ── BRIEF LEVELS ── */}
      <section className="w-full py-16 border-b-4 border-black bg-white">
        <div className="container px-4 md:px-6">
          <Reveal className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-black/40 mb-2">Three challenge types</p>
            <h2 className="text-3xl md:text-4xl font-black font-mono uppercase">Pick your level.</h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <Monitor className="h-6 w-6" />,
                title: "Replicate a screen",
                description: "Pick a real app. Recreate a screen pixel-perfect. Trains your eye and execution speed.",
                accent: "#FF6B6B",
                tag: "Beginner",
              },
              {
                icon: <LayoutIcon className="h-6 w-6" />,
                title: "Design a landing page",
                description: "A real company, a real product. Design a one-page site that converts.",
                accent: "#FFD166",
                tag: "Intermediate",
              },
              {
                icon: <Box className="h-6 w-6" />,
                title: "Redesign a full product",
                description: "End-to-end. Onboarding, core flows, edge cases. The kind of work that gets you hired.",
                accent: "#4ECDC4",
                tag: "Advanced",
              },
            ].map((level, i) => (
              <RevealItem key={i} className="border-4 border-black p-6 bg-[#FFFAF0] hover:-translate-y-1 transition-transform hover:shadow-[6px_6px_0px_0px_rgba(0,0,0)]">
                <div className="h-12 w-12 border-4 border-black flex items-center justify-center mb-4"
                  style={{ backgroundColor: level.accent }}>
                  {level.icon}
                </div>
                <div className="inline-block border-2 border-black px-2 py-0.5 text-xs font-mono font-bold mb-3"
                  style={{ backgroundColor: level.accent }}>
                  {level.tag}
                </div>
                <h3 className="text-xl font-black font-mono mb-2">{level.title}</h3>
                <p className="font-mono text-sm leading-relaxed text-black/70">{level.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── FEATURED BRIEFS ── */}
      {featuredBriefs && featuredBriefs.length > 0 && (
        <section className="w-full py-16 border-b-4 border-black bg-[#FFFAF0]">
          <div className="container px-4 md:px-6">
            <Reveal className="flex items-end justify-between mb-10">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-black/40 mb-2">Latest briefs</p>
                <h2 className="text-3xl md:text-4xl font-black font-mono uppercase">What's available now.</h2>
              </div>
              <Link href="/briefs" className="hidden md:flex items-center gap-2 font-mono font-bold text-sm hover:underline underline-offset-4">
                All briefs <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
            <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {featuredBriefs.map((brief) => (
                <RevealItem key={brief.id}>
                  <Link href={`/briefs/${brief.id}`} className="group">
                    <div className="border-4 border-black p-6 bg-white hover:-translate-y-1 transition-transform hover:shadow-[6px_6px_0px_0px_rgba(0,0,0)] h-full">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex flex-wrap gap-2">
                          <span className="border-2 border-black px-2 py-0.5 text-xs font-mono font-bold capitalize"
                            style={{ backgroundColor: difficultyColor[brief.difficulty] || "#FFFAF0" }}>
                            {brief.difficulty}
                          </span>
                          {brief.category && (
                            <span className="border-2 border-black bg-[#FFFAF0] px-2 py-0.5 text-xs font-mono font-bold">
                              {brief.category}
                            </span>
                          )}
                        </div>
                        <Lock className="h-4 w-4 shrink-0 mt-0.5 text-black/40" />
                      </div>
                      <p className="font-mono text-xs text-black/50 mb-1 uppercase tracking-wider">{brief.company_name}</p>
                      <h3 className="text-lg font-black font-mono uppercase mb-3 group-hover:underline underline-offset-2">
                        {brief.title}
                      </h3>
                      <div className="mt-4 pt-4 border-t-2 border-black flex items-center justify-between">
                        <span className="font-mono font-black text-sm">{brief.difficulty}</span>
                        <span className="font-mono text-xs font-bold flex items-center gap-1 group-hover:gap-2 transition-all">
                          View brief <ArrowRight className="h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </section>
      )}

      {/* ── HOW IT WORKS ── */}
      <section id="how-it-works" className="w-full py-16 border-b-4 border-black bg-white">
        <div className="container px-4 md:px-6">
          <Reveal className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-black/40 mb-2">Simple process</p>
            <h2 className="text-3xl md:text-4xl font-black font-mono uppercase">How it works.</h2>
          </Reveal>
          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                n: "01",
                title: "Browse and pick a brief",
                body: "Filter by type and difficulty. Every brief shows the company, challenge type, and what you'll be designing — before you pay.",
              },
              {
                n: "02",
                title: "Unlock for ₹699",
                body: "Pay once and the brief is yours forever. You get the full problem statement, company context, screens to reference, and design resources.",
              },
              {
                n: "03",
                title: "Build your case study",
                body: "Work on the brief, document your process, and add it to your portfolio. Real company, real brief — zero explaining needed.",
              },
            ].map((step, i) => (
              <RevealItem key={i} className="border-4 border-black bg-[#FFFAF0] p-6 hover:-translate-y-1 transition-transform hover:shadow-[6px_6px_0px_0px_rgba(0,0,0)]">
                <div className="font-mono font-black text-5xl text-black/10 mb-4">{step.n}</div>
                <h3 className="text-xl font-black font-mono uppercase mb-3">{step.title}</h3>
                <p className="font-mono text-sm leading-relaxed text-black/70">{step.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="w-full py-16 border-b-4 border-black bg-[#FFFAF0]">
        <div className="container px-4 md:px-6">
          <Reveal className="mb-10">
            <p className="font-mono text-xs uppercase tracking-widest text-black/40 mb-2">Pricing</p>
            <h2 className="text-3xl md:text-4xl font-black font-mono uppercase">How you can get in.</h2>
          </Reveal>

          <RevealGroup className="flex flex-col md:flex-row gap-6 justify-center items-stretch max-w-4xl mx-auto">

            {/* Card 1: Subscription ₹399 */}
            <RevealItem className="flex-1 border-4 border-black bg-white p-8 flex flex-col shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className="mb-1">
                <div className="font-mono font-black text-5xl leading-none">₹399<span className="text-xl font-bold">/mo</span></div>
                <div className="font-mono text-xs text-black/40 uppercase tracking-wide mt-1">cancel anytime</div>
              </div>
              <div className="border-t-2 border-black my-6" />
              <p className="font-mono font-black text-base uppercase mb-4">Just the library.</p>
              <p className="font-mono text-sm text-black/60 leading-relaxed mb-6">
                No briefs included. Access the showcase gallery, curated resources, and community feed. Good if you already know what you want to work on.
              </p>
              <ul className="space-y-1.5 font-mono text-sm text-black/50 flex-1 mb-8">
                {["Showcase gallery", "Resources library", "Monthly additions", "Community feed"].map((item) => (
                  <li key={item} className="flex gap-2 items-start">
                    <span className="font-bold text-black shrink-0">—</span>{item}
                  </li>
                ))}
              </ul>
              <Link href="/sign-up">
                <Button className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all">
                  Get started
                </Button>
              </Link>
            </RevealItem>

            {/* Card 2: One Brief ₹499 */}
            <RevealItem className="flex-1 border-4 border-black bg-white p-8 flex flex-col shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className="mb-1">
                <div className="font-mono font-black text-5xl leading-none">₹499</div>
                <div className="font-mono text-xs text-black/40 uppercase tracking-wide mt-1">one brief · yours forever</div>
              </div>
              <div className="border-t-2 border-black my-6" />
              <p className="font-mono font-black text-base uppercase mb-4">One brief.</p>
              <p className="font-mono text-sm text-black/60 leading-relaxed mb-6">
                Pick a real problem from a real company. Full brief — problem statement, company context, screens, and resources. Pay once, keep it forever.
              </p>
              <ul className="space-y-1.5 font-mono text-sm text-black/50 flex-1 mb-8">
                {["Full problem statement", "Company context", "Screens to reference", "Design resources", "Yours forever"].map((item) => (
                  <li key={item} className="flex gap-2 items-start">
                    <span className="font-bold text-black shrink-0">—</span>{item}
                  </li>
                ))}
              </ul>
              <Link href="/briefs">
                <Button className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all">
                  Get started
                </Button>
              </Link>
            </RevealItem>

            {/* Card 3: Two briefs + 2 months ₹599 — best value, red offset shadow */}
            <RevealItem className="flex-1 relative">
              <div className="absolute top-2 left-2 w-full h-full bg-[#FF6B6B] border-4 border-black" />
              <div className="relative border-4 border-black bg-white p-8 flex flex-col h-full">
                <div className="flex items-start justify-between mb-1">
                  <div>
                    <div className="font-mono font-black text-5xl leading-none">₹599</div>
                    <div className="font-mono text-xs text-black/40 uppercase tracking-wide mt-1">one-time · no renewal</div>
                  </div>
                  <span className="border-2 border-black bg-[#FF6B6B] font-mono font-black text-xs px-2 py-0.5 uppercase tracking-wider shrink-0 ml-3 mt-1 whitespace-nowrap">
                    Best value
                  </span>
                </div>
                <div className="border-t-2 border-black my-6" />
                <p className="font-mono font-black text-base uppercase mb-4">Two briefs. Two months in.</p>
                <p className="font-mono text-sm text-black/60 leading-relaxed mb-6">
                  Two briefs of your choice plus two months of full subscription access. Build two case studies and use the library while you work. Saves ₹1,197 vs buying separately.
                </p>
                <ul className="space-y-1.5 font-mono text-sm text-black/50 flex-1 mb-8">
                  {["2 briefs, pick any", "2 months subscription", "Showcase + resources access", "Saves ₹1,197 vs buying separate"].map((item) => (
                    <li key={item} className="flex gap-2 items-start">
                      <span className="font-bold text-black shrink-0">—</span>{item}
                    </li>
                  ))}
                </ul>
                <Link href="/sign-up">
                  <Button className="w-full bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all">
                    Get started
                  </Button>
                </Link>
              </div>
            </RevealItem>

          </RevealGroup>
        </div>
      </section>
    </Layout>
  )
}
