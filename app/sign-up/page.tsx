"use client"

import type React from "react"
import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { createClient } from "@/lib/supabase/client"
import Layout from "@/components/layout"

export default function SignUpPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError(null)

    if (password.length < 8) {
      setError("Password must be at least 8 characters.")
      setIsLoading(false)
      return
    }

    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })

    if (error) {
      setError(error.message)
      setIsLoading(false)
      return
    }

    setSuccess(true)
    setIsLoading(false)
  }

  if (success) {
    return (
      <Layout>
        <div className="flex-1 flex items-center justify-center py-20">
          <div className="w-full max-w-md px-4">
            <div className="border-4 border-black p-8 bg-[#FFD166] text-center">
              <div className="font-mono font-black text-4xl mb-4">✓</div>
              <h2 className="text-2xl font-black font-mono uppercase mb-3">Check your email</h2>
              <p className="font-mono text-sm text-black/70">
                We sent a confirmation link to <strong>{email}</strong>.
                Click it to activate your account.
              </p>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="w-full max-w-md px-4">
          <div className="border-4 border-black p-8 bg-[#FF6B6B]">
            <h1 className="text-3xl font-black tracking-tight font-mono uppercase mb-2">Get Started</h1>
            <p className="font-mono text-sm text-black/70 mb-8">Create your account.</p>

            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-1.5">
                <Label htmlFor="name" className="font-mono font-bold text-sm">Full name</Label>
                <Input id="name" type="text" placeholder="Jane Designer"
                  className="border-2 border-black rounded-none font-mono bg-white"
                  value={name} onChange={(e) => setName(e.target.value)} required />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="email" className="font-mono font-bold text-sm">Email</Label>
                <Input id="email" type="email" placeholder="your@email.com"
                  className="border-2 border-black rounded-none font-mono bg-white"
                  value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="password" className="font-mono font-bold text-sm">Password</Label>
                <Input id="password" type="password" placeholder="Min. 8 characters"
                  className="border-2 border-black rounded-none font-mono bg-white"
                  value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>

              {error && (
                <div className="border-2 border-black bg-white p-3">
                  <p className="font-mono text-sm font-bold">{error}</p>
                </div>
              )}

              <Button type="submit" disabled={isLoading}
                className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-base py-5 transition-all hover:-translate-y-0.5">
                {isLoading ? "Creating account..." : "Create Account"}
              </Button>
            </form>

            <p className="font-mono text-sm text-center mt-6">
              Already have an account?{" "}
              <Link href="/sign-in" className="font-bold underline underline-offset-4">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  )
}
