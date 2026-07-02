"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { usePathname, useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import type { User } from "@supabase/supabase-js"

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const pathname = usePathname()
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser()
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))

    let subscription: { unsubscribe: () => void } | undefined
    try {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        setUser(session?.user ?? null)
      })
      subscription = data.subscription
    } catch {
      // Supabase unavailable — stay signed out
    }
    return () => subscription?.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    try {
      await supabase.auth.signOut()
    } catch {
      // Supabase unavailable — proceed with local redirect anyway
    }
    router.push('/')
    router.refresh()
  }

  const isActive = (path: string) => pathname === path || pathname.startsWith(`${path}/`)

  const navItems = [
    { name: "Briefs", path: "/briefs" },
    { name: "Showcase", path: "/showcase" },
    { name: "Resources", path: "/resources" },
  ]

  return (
    <header className="px-4 lg:px-6 h-16 flex items-center justify-between border-b-4 border-black sticky top-0 z-50 bg-[#FFFAF0]">
      <Link href="/" className="flex items-center gap-2 group">
        <div className="bg-black text-white p-1.5 font-mono font-black text-sm tracking-tighter">DB</div>
        <span className="font-mono font-black text-lg uppercase tracking-tight">Designbriefs</span>
      </Link>

      {/* Desktop nav */}
      <nav className="hidden md:flex gap-8">
        {navItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`text-sm font-mono font-bold uppercase tracking-wide transition-colors ${
              isActive(item.path)
                ? "underline underline-offset-4"
                : "hover:underline underline-offset-4 text-black/70 hover:text-black"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Auth buttons */}
      <div className="hidden md:flex items-center gap-3">
        {user ? (
          <>
            <Link href="/dashboard">
              <Button variant="outline" size="sm"
                className="font-mono font-bold border-2 border-black rounded-none hover:bg-black hover:text-white transition-all text-xs">
                Dashboard
              </Button>
            </Link>
            <Button size="sm" onClick={handleSignOut}
              className="font-mono font-bold bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black transition-all text-xs">
              Sign Out
            </Button>
          </>
        ) : (
          <>
            <Link href="/sign-in">
              <Button variant="outline" size="sm"
                className="font-mono font-bold border-2 border-black rounded-none hover:bg-black hover:text-white transition-all text-xs">
                Sign In
              </Button>
            </Link>
            <Link href="/sign-up">
              <Button size="sm"
                className="font-mono font-bold bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black transition-all text-xs">
                Get Started
              </Button>
            </Link>
          </>
        )}
      </div>

      {/* Mobile toggle */}
      <button
        className="md:hidden h-9 w-9 border-2 border-black flex items-center justify-center"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
      </button>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="md:hidden fixed inset-0 top-16 z-50 bg-[#FFFAF0] border-t-4 border-black"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
          >
          <div className="flex flex-col p-6 gap-6">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}
                className="text-lg font-mono font-bold uppercase"
                onClick={() => setMobileMenuOpen(false)}>
                {item.name}
              </Link>
            ))}
            <div className="pt-4 border-t-2 border-black flex flex-col gap-3">
              {user ? (
                <>
                  <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full font-mono font-bold rounded-none border-2 border-black bg-white text-black hover:bg-black hover:text-white">Dashboard</Button>
                  </Link>
                  <Button className="w-full font-mono font-bold bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black" onClick={handleSignOut}>Sign Out</Button>
                </>
              ) : (
                <>
                  <Link href="/sign-in" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full font-mono font-bold border-2 border-black rounded-none hover:bg-black hover:text-white">Sign In</Button>
                  </Link>
                  <Link href="/sign-up" onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full font-mono font-bold bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black">Get Started</Button>
                  </Link>
                </>
              )}
            </div>
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
