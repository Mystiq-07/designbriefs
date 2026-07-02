"use client"

import type React from "react"
import Link from "next/link"
import { useState, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import Layout from "@/components/layout"

function SignInForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const redirect = searchParams.get("redirect") || "/dashboard"

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setError(error.message)
      setIsLoading(false)
      return
    }

    router.push(redirect)
    router.refresh()
  }

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="w-full max-w-md px-4">
          <div className="border-4 border-black p-8 bg-[#4ECDC4]">
            <h1 className="text-3xl font-black tracking-tight font-mono uppercase mb-2">Sign In</h1>
            <p className="font-mono text-sm text-black/60 mb-8">Welcome back.</p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="font-mono font-bold text-sm">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com"
                  className="border-2 border-black rounded-none font-mono bg-white"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="font-mono font-bold text-sm">Password</Label>
                  <Link href="/forgot-password" className="font-mono text-xs underline underline-offset-4">
                    Forgot password?
                  </Link>
                </div>
                <Input id="password" type="password" placeholder="••••••••"
                  className="border-2 border-black rounded-none font-mono bg-white"
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>

              {error && (
                <div className="border-2 border-black bg-[#FF6B6B] p-3">
                  <p className="font-mono text-sm font-bold">{error}</p>
                </div>
              )}

              <Button type="submit" disabled={isLoading}
                className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-base py-5 transition-all hover:-translate-y-0.5">
                {isLoading ? "Signing in..." : "Sign In"}
              </Button>
            </form>

            <p className="font-mono text-sm text-center mt-6">
              No account?{" "}
              <Link href="/sign-up" className="font-bold underline underline-offset-4">Sign up</Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInForm />
    </Suspense>
  )
}
