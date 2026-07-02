import { createAdminClient } from "@/lib/supabase/admin"
import { NextResponse } from "next/server"

export async function POST(request: Request) {
  const { email, brief_id } = await request.json()
  if (!email || !brief_id) {
    return NextResponse.json({ error: "email and brief_id required" }, { status: 400 })
  }

  const admin = createAdminClient()

  // Look up user by email
  const { data: { users } } = await admin.auth.admin.listUsers()
  const target = users.find((u) => u.email === email)
  if (!target) {
    return NextResponse.json({ error: `No user found with email: ${email}` }, { status: 404 })
  }

  // Upsert a completed purchase record
  const { error } = await admin.from("purchases").upsert({
    user_id: target.id,
    brief_id,
    amount: 0,
    status: "completed",
  }, { onConflict: "user_id,brief_id" })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ success: true, granted_to: email })
}
