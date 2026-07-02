import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function GET() {

  const admin = createAdminClient()

  const { data: purchases, error } = await admin
    .from("purchases")
    .select("id, user_id, brief_id, amount, status, created_at, briefs(title, company_name)")
    .order("created_at", { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  // Fetch user emails via auth admin API
  const { data: { users } } = await admin.auth.admin.listUsers()
  const emailMap = Object.fromEntries(users.map((u) => [u.id, u.email]))

  const enriched = purchases?.map((p) => ({
    ...p,
    user_email: emailMap[p.user_id] ?? "unknown",
  }))

  return NextResponse.json(enriched)
}
