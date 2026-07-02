import Link from "next/link"
import { redirect } from "next/navigation"
import { ArrowRight, Lock } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import MainLayout from "@/components/layout"
import { Button } from "@/components/ui/button"

const cardColors = ["#FF6B6B", "#FFD166", "#4ECDC4"]

export default async function DashboardPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect("/sign-in")

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .single()

  // Fetch purchased briefs
  const { data: purchases } = await supabase
    .from("purchases")
    .select("brief_id, created_at, briefs(id, title, company_name, difficulty, category, color)")
    .eq("user_id", user.id)
    .eq("status", "completed")
    .order("created_at", { ascending: false })

  const unlockedBriefs = purchases?.map((p) => ({ ...(p.briefs as any), purchasedAt: p.created_at })) ?? []

  return (
    <MainLayout>
      <div className="min-h-screen bg-[#FFFAF0]">
        <div className="border-b-4 border-black bg-[#FFD166] py-10">
          <div className="container px-4 md:px-6">
            <p className="font-mono text-xs uppercase tracking-widest text-black/50 mb-1">Dashboard</p>
            <h1 className="text-3xl md:text-4xl font-black font-mono uppercase">
              {profile?.full_name ? `Hey, ${profile.full_name.split(" ")[0]}.` : "Your briefs."}
            </h1>
          </div>
        </div>

        <div className="container px-4 md:px-6 py-10">
          {unlockedBriefs.length === 0 ? (
            <div className="border-4 border-black bg-white p-12 text-center max-w-lg mx-auto">
              <Lock className="h-8 w-8 mx-auto mb-4 text-black/30" />
              <h3 className="text-xl font-black font-mono uppercase mb-3">No briefs yet</h3>
              <p className="font-mono text-sm text-black/60 mb-8">
                You haven't unlocked any briefs. Browse the collection and pick one.
              </p>
              <Link href="/briefs">
                <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all">
                  Browse Briefs <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-mono font-black text-lg uppercase">
                  {unlockedBriefs.length} Unlocked Brief{unlockedBriefs.length !== 1 ? "s" : ""}
                </h2>
                <Link href="/briefs">
                  <Button variant="outline" size="sm"
                    className="font-mono font-bold border-2 border-black rounded-none hover:bg-black hover:text-white transition-all text-xs">
                    Browse more
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {unlockedBriefs.map((brief, index) => (
                  <Link href={`/briefs/${brief.id}`} key={brief.id} className="group">
                    <div
                      className="border-4 border-black h-full hover:-translate-y-1 transition-transform hover:shadow-[6px_6px_0px_0px_rgba(0,0,0)]"
                      style={{ backgroundColor: brief.color || cardColors[index % cardColors.length] }}
                    >
                      <div className="p-6 flex flex-col h-full">
                        <div className="flex items-center gap-2 mb-3">
                          {brief.category && (
                            <span className="border-2 border-black bg-white px-2 py-0.5 text-xs font-mono font-bold">
                              {brief.category}
                            </span>
                          )}
                          <span className="border-2 border-black bg-black text-white px-2 py-0.5 text-xs font-mono font-bold">
                            UNLOCKED
                          </span>
                        </div>
                        <p className="font-mono text-xs text-black/60 mb-1">{brief.company_name}</p>
                        <h3 className="text-lg font-black font-mono uppercase mb-2 group-hover:underline underline-offset-2 leading-tight flex-1">
                          {brief.title}
                        </h3>
                        <div className="mt-4 pt-3 border-t-2 border-black flex items-center justify-between">
                          <span className="font-mono text-xs text-black/50">{brief.category}</span>
                          <span className="font-mono text-xs font-bold flex items-center gap-1">
                            Open <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  )
}
