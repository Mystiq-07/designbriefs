import { notFound } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import BriefDetailClient from "@/components/BriefDetailClient"
import MainLayout from "@/components/layout"

export default async function BriefDetailPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: brief, error } = await supabase
    .from("briefs")
    .select("*")
    .eq("id", params.id)
    .eq("is_published", true)
    .single()

  if (error || !brief) notFound()

  const { data: { user } } = await supabase.auth.getUser()

  // TODO: re-enable auth check before going live
  const isUnlocked = true

  return (
    <MainLayout>
      <BriefDetailClient brief={brief} isUnlocked={isUnlocked} userId={user?.id ?? null} />
    </MainLayout>
  )
}
