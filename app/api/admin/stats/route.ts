import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function GET() {

  const admin = createAdminClient()

  const [
    { count: totalUsers },
    { data: briefs },
    { data: purchases },
  ] = await Promise.all([
    admin.from("profiles").select("*", { count: "exact", head: true }),
    admin.from("briefs").select("id, is_published"),
    admin.from("purchases").select("amount, status"),
  ])

  const publishedBriefs = briefs?.filter((b) => b.is_published).length ?? 0
  const draftBriefs = (briefs?.length ?? 0) - publishedBriefs
  const completedPurchases = purchases?.filter((p) => p.status === "completed") ?? []
  const totalRevenue = completedPurchases.reduce((sum, p) => sum + p.amount, 0)

  return NextResponse.json({
    totalUsers: totalUsers ?? 0,
    publishedBriefs,
    draftBriefs,
    totalPurchases: completedPurchases.length,
    totalRevenue, // in paise
  })
}
