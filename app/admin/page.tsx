"use client"

import type React from "react"
import { useState, useEffect, useCallback } from "react"
import { Plus, Trash2, Eye, EyeOff, ArrowLeft, Users, BookOpen, ShoppingBag, IndianRupee, RefreshCw, Check, X, Upload, Link2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Tab = "overview" | "briefs" | "purchases" | "grant" | "new-brief"

type Brief = {
  id: string
  title: string
  company_name: string
  brief_type: string
  difficulty: string
  category: string
  color: string
  is_published: boolean
  created_at: string
  estimated_time: string | null
  reference_url: string | null
  the_company: string | null
  the_user: string | null
  the_problem: string | null
  why_it_matters: string | null
  your_task: string | null
  constraints: string | null
  what_good_looks_like: string | null
  out_of_scope: string | null
  screens: { label: string; url: string }[]
  resources: { name: string; type: string; url: string }[]
}

type Purchase = {
  id: string
  user_email: string
  brief_id: string
  amount: number
  status: string
  created_at: string
  briefs: { title: string; company_name: string } | null
}

type Stats = {
  totalUsers: number
  publishedBriefs: number
  draftBriefs: number
  totalPurchases: number
  totalRevenue: number
}

const COLORS = [
  { hex: "#FF6B6B", name: "Red" },
  { hex: "#FFD166", name: "Yellow" },
  { hex: "#4ECDC4", name: "Teal" },
]

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>("overview")
  const [stats, setStats] = useState<Stats | null>(null)
  const [briefs, setBriefs] = useState<Brief[]>([])
  const [purchases, setPurchases] = useState<Purchase[]>([])
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null)

  // New brief form state
  const [isSaving, setIsSaving] = useState(false)
  const [selectedColor, setSelectedColor] = useState("#FF6B6B")
  const [screens, setScreens] = useState([{ label: "", url: "" }])
  const [resources, setResources] = useState([{ name: "", type: "", url: "" }])

  // Logo field
  const [logoMode, setLogoMode] = useState<"url" | "upload">("url")
  const [logoUrl, setLogoUrl] = useState("")
  const [logoUploading, setLogoUploading] = useState(false)

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setLogoUploading(true)
    const fd = new FormData()
    fd.append("file", file)
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd })
    const body = await res.json()
    if (res.ok) {
      setLogoUrl(body.url)
      showToast("Logo uploaded")
    } else {
      showToast(body.error || "Upload failed", false)
    }
    setLogoUploading(false)
  }

  // Grant form
  const [grantEmail, setGrantEmail] = useState("")
  const [grantBriefId, setGrantBriefId] = useState("")
  const [granting, setGranting] = useState(false)

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok })
    setTimeout(() => setToast(null), 3000)
  }

  const loadStats = useCallback(async () => {
    const res = await fetch("/api/admin/stats")
    if (res.ok) setStats(await res.json())
  }, [])

  const loadBriefs = useCallback(async () => {
    setLoading(true)
    const res = await fetch("/api/admin/briefs")
    if (res.ok) setBriefs(await res.json())
    setLoading(false)
  }, [])

  const loadPurchases = useCallback(async () => {
    setLoading(true)
    const res = await fetch("/api/admin/purchases")
    if (res.ok) setPurchases(await res.json())
    setLoading(false)
  }, [])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  useEffect(() => {
    if (tab === "briefs" || tab === "grant") loadBriefs()
    if (tab === "purchases") loadPurchases()
  }, [tab, loadBriefs, loadPurchases])

  const togglePublish = async (brief: Brief) => {
    const res = await fetch(`/api/admin/briefs/${brief.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ is_published: !brief.is_published }),
    })
    if (res.ok) {
      setBriefs((prev) => prev.map((b) => b.id === brief.id ? { ...b, is_published: !b.is_published } : b))
      showToast(`${brief.title} ${!brief.is_published ? "published" : "unpublished"}`)
      loadStats()
    }
  }

  const deleteBrief = async (brief: Brief) => {
    if (!confirm(`Delete "${brief.title}"? This cannot be undone.`)) return
    const res = await fetch(`/api/admin/briefs/${brief.id}`, { method: "DELETE" })
    if (res.ok) {
      setBriefs((prev) => prev.filter((b) => b.id !== brief.id))
      showToast(`"${brief.title}" deleted`)
      loadStats()
    }
  }

  const handleGrant = async (e: React.FormEvent) => {
    e.preventDefault()
    setGranting(true)
    const res = await fetch("/api/admin/grant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: grantEmail, brief_id: grantBriefId }),
    })
    const body = await res.json()
    if (res.ok) {
      showToast(`Access granted to ${grantEmail}`)
      setGrantEmail("")
      setGrantBriefId("")
    } else {
      showToast(body.error || "Something went wrong", false)
    }
    setGranting(false)
  }

  const handleNewBrief = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSaving(true)
    const form = e.currentTarget
    const data = new FormData(form)
    const payload = {
      title: data.get("title") as string,
      company_name: data.get("company_name") as string,
      company_logo_url: logoUrl || null,
      estimated_time: data.get("estimated_time") as string || null,
      reference_url: data.get("reference_url") as string || null,
      the_company: data.get("the_company") as string || null,
      the_user: data.get("the_user") as string || null,
      the_problem: data.get("the_problem") as string || null,
      why_it_matters: data.get("why_it_matters") as string || null,
      your_task: data.get("your_task") as string || null,
      constraints: data.get("constraints") as string || null,
      what_good_looks_like: data.get("what_good_looks_like") as string || null,
      out_of_scope: data.get("out_of_scope") as string || null,
      difficulty: data.get("difficulty") as string,
      category: data.get("category") as string,
      color: selectedColor,
      is_published: data.get("is_published") === "on",
      screens: screens.filter((s) => s.label || s.url),
      resources: resources.filter((r) => r.name || r.url),
    }
    const res = await fetch("/api/admin/briefs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
    if (res.ok) {
      showToast("Brief created")
      form.reset()
      setScreens([{ label: "", url: "" }])
      setResources([{ name: "", type: "", url: "" }])
      setLogoUrl("")
      setLogoMode("url")
      loadBriefs()
      loadStats()
      setTab("briefs")
    } else {
      const body = await res.json().catch(() => ({}))
      showToast(body.error || "Failed to save", false)
    }
    setIsSaving(false)
  }

  const TABS: { id: Tab; label: string }[] = [
    { id: "overview", label: "Overview" },
    { id: "briefs", label: `Briefs${briefs.length ? ` (${briefs.length})` : ""}` },
    { id: "purchases", label: "Purchases" },
    { id: "grant", label: "Grant Access" },
    { id: "new-brief", label: "+ New Brief" },
  ]

  return (
    <div className="min-h-screen bg-[#FFFAF0]">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[100] border-4 border-black px-5 py-3 font-mono font-bold text-sm flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(0,0,0)] ${toast.ok ? "bg-[#4ECDC4]" : "bg-[#FF6B6B]"}`}>
          {toast.ok ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <header className="border-b-4 border-black bg-black px-4 md:px-6 h-14 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <div className="bg-[#FF6B6B] text-black p-1 font-mono font-black text-sm px-2">GOD MODE</div>
          <span className="font-mono text-white text-sm font-bold">Designbriefs Admin</span>
        </div>
        <Link href="/">
          <Button variant="outline" size="sm"
            className="font-mono font-bold border-2 border-white text-white bg-transparent rounded-none hover:bg-white hover:text-black transition-all text-xs">
            <ArrowLeft className="h-3 w-3 mr-1" /> View site
          </Button>
        </Link>
      </header>

      <main className="container px-4 md:px-6 py-8 max-w-6xl mx-auto">
        {/* Tabs */}
        <div className="flex border-b-4 border-black mb-8 overflow-x-auto">
          {TABS.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`font-mono font-black text-xs uppercase px-5 py-3 border-r-4 border-black whitespace-nowrap transition-colors ${tab === t.id ? "bg-black text-white" : "bg-[#FFFAF0] hover:bg-black/5"}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-mono font-black text-2xl uppercase">Overview</h1>
              <button onClick={loadStats} className="border-2 border-black p-1.5 hover:bg-black hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Users", value: stats?.totalUsers ?? "—", icon: <Users className="h-5 w-5" />, color: "#4ECDC4" },
                { label: "Published Briefs", value: stats?.publishedBriefs ?? "—", icon: <BookOpen className="h-5 w-5" />, color: "#FFD166" },
                { label: "Draft Briefs", value: stats?.draftBriefs ?? "—", icon: <BookOpen className="h-5 w-5" />, color: "#FFFAF0" },
                { label: "Revenue", value: stats ? `₹${Math.floor(stats.totalRevenue / 100)}` : "—", icon: <IndianRupee className="h-5 w-5" />, color: "#FF6B6B" },
              ].map((s) => (
                <div key={s.label} className="border-4 border-black p-5 hover:-translate-y-0.5 transition-transform hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                  style={{ backgroundColor: s.color }}>
                  <div className="flex items-start justify-between mb-3">
                    {s.icon}
                    <span className="font-mono font-black text-3xl">{s.value}</span>
                  </div>
                  <p className="font-mono text-xs font-bold uppercase tracking-wide">{s.label}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 border-4 border-black bg-white p-6">
              <p className="font-mono font-black text-sm uppercase mb-3">Quick actions</p>
              <div className="flex flex-wrap gap-3">
                <Button onClick={() => setTab("new-brief")}
                  className="bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold text-xs transition-all">
                  + New Brief
                </Button>
                <Button onClick={() => setTab("briefs")} variant="outline"
                  className="rounded-none border-4 border-black font-mono font-bold text-xs hover:bg-black hover:text-white transition-all">
                  Manage Briefs
                </Button>
                <Button onClick={() => setTab("grant")} variant="outline"
                  className="rounded-none border-4 border-black font-mono font-bold text-xs hover:bg-black hover:text-white transition-all">
                  Grant Access
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* ── BRIEFS ── */}
        {tab === "briefs" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-mono font-black text-2xl uppercase">Briefs</h1>
              <div className="flex gap-2">
                <button onClick={loadBriefs} className="border-2 border-black p-1.5 hover:bg-black hover:text-white transition-colors">
                  <RefreshCw className="h-4 w-4" />
                </button>
                <Button onClick={() => setTab("new-brief")}
                  className="bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold text-xs transition-all">
                  <Plus className="h-3 w-3 mr-1" /> New Brief
                </Button>
              </div>
            </div>

            {loading ? (
              <p className="font-mono text-sm text-black/50">Loading...</p>
            ) : briefs.length === 0 ? (
              <div className="border-4 border-black bg-white p-10 text-center">
                <p className="font-mono font-bold text-black/50">No briefs yet.</p>
                <Button onClick={() => setTab("new-brief")} className="mt-4 bg-black text-white rounded-none border-4 border-black font-mono font-bold text-xs hover:bg-[#FF6B6B] hover:text-black transition-all">
                  Create your first brief
                </Button>
              </div>
            ) : (
              <div className="border-4 border-black bg-white overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 px-4 py-2 border-b-4 border-black bg-black text-white">
                  <span className="font-mono font-black text-xs uppercase">Brief</span>
                  <span className="font-mono font-black text-xs uppercase">Type</span>
                  <span className="font-mono font-black text-xs uppercase">Difficulty</span>
                  <span className="font-mono font-black text-xs uppercase">Status</span>
                  <span className="font-mono font-black text-xs uppercase">Actions</span>
                </div>
                {briefs.map((brief, i) => (
                  <div key={brief.id}
                    className={`grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-4 py-3 ${i !== briefs.length - 1 ? "border-b-2 border-black/20" : ""} hover:bg-black/5 transition-colors`}>
                    <div>
                      <p className="font-mono font-black text-sm leading-tight">{brief.title}</p>
                      <p className="font-mono text-xs text-black/50">{brief.company_name}</p>
                    </div>
                    <span className="font-mono text-xs border-2 border-black px-2 py-0.5 whitespace-nowrap">{brief.brief_type}</span>
                    <span className="font-mono text-xs border-2 border-black px-2 py-0.5" style={{
                      backgroundColor: brief.difficulty === "beginner" ? "#4ECDC4" : brief.difficulty === "intermediate" ? "#FFD166" : "#FF6B6B"
                    }}>{brief.difficulty}</span>
                    <span className={`font-mono text-xs font-bold px-2 py-0.5 border-2 border-black ${brief.is_published ? "bg-[#4ECDC4]" : "bg-black/10"}`}>
                      {brief.is_published ? "Live" : "Draft"}
                    </span>
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => togglePublish(brief)}
                        title={brief.is_published ? "Unpublish" : "Publish"}
                        className="border-2 border-black p-1 hover:bg-black hover:text-white transition-colors">
                        {brief.is_published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                      </button>
                      <button
                        onClick={() => deleteBrief(brief)}
                        title="Delete"
                        className="border-2 border-black p-1 hover:bg-[#FF6B6B] transition-colors">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── PURCHASES ── */}
        {tab === "purchases" && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h1 className="font-mono font-black text-2xl uppercase">Purchases</h1>
              <button onClick={loadPurchases} className="border-2 border-black p-1.5 hover:bg-black hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            {loading ? (
              <p className="font-mono text-sm text-black/50">Loading...</p>
            ) : purchases.length === 0 ? (
              <div className="border-4 border-black bg-white p-10 text-center">
                <p className="font-mono font-bold text-black/50">No purchases yet.</p>
              </div>
            ) : (
              <div className="border-4 border-black bg-white overflow-hidden overflow-x-auto">
                <div className="grid grid-cols-[1fr_1fr_auto_auto] gap-4 px-4 py-2 border-b-4 border-black bg-black text-white min-w-[600px]">
                  <span className="font-mono font-black text-xs uppercase">User</span>
                  <span className="font-mono font-black text-xs uppercase">Brief</span>
                  <span className="font-mono font-black text-xs uppercase">Amount</span>
                  <span className="font-mono font-black text-xs uppercase">Status</span>
                </div>
                {purchases.map((p, i) => (
                  <div key={p.id}
                    className={`grid grid-cols-[1fr_1fr_auto_auto] gap-4 items-center px-4 py-3 min-w-[600px] ${i !== purchases.length - 1 ? "border-b-2 border-black/20" : ""} hover:bg-black/5 transition-colors`}>
                    <span className="font-mono text-sm truncate">{p.user_email}</span>
                    <div>
                      <p className="font-mono text-sm font-bold leading-tight">{p.briefs?.title ?? "—"}</p>
                      <p className="font-mono text-xs text-black/50">{p.briefs?.company_name}</p>
                    </div>
                    <span className="font-mono text-sm font-bold">
                      {p.amount === 0 ? "Granted" : `₹${Math.floor(p.amount / 100)}`}
                    </span>
                    <span className={`font-mono text-xs font-bold border-2 border-black px-2 py-0.5 ${p.status === "completed" ? "bg-[#4ECDC4]" : p.status === "pending" ? "bg-[#FFD166]" : "bg-[#FF6B6B]"}`}>
                      {p.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── GRANT ACCESS ── */}
        {tab === "grant" && (
          <div>
            <h1 className="font-mono font-black text-2xl uppercase mb-2">Grant Access</h1>
            <p className="font-mono text-sm text-black/50 mb-8">Manually unlock a brief for a user. Use for comps, support issues, or offline payments.</p>

            <form onSubmit={handleGrant} className="border-4 border-black bg-white p-8 max-w-lg space-y-5">
              <div className="space-y-1.5">
                <Label className="font-mono font-bold text-sm">User Email *</Label>
                <Input
                  value={grantEmail}
                  onChange={(e) => setGrantEmail(e.target.value)}
                  placeholder="user@example.com"
                  required
                  className="border-2 border-black rounded-none font-mono" />
              </div>
              <div className="space-y-1.5">
                <Label className="font-mono font-bold text-sm">Brief *</Label>
                <select
                  value={grantBriefId}
                  onChange={(e) => setGrantBriefId(e.target.value)}
                  required
                  className="w-full border-2 border-black rounded-none font-mono p-2 h-10 bg-white">
                  <option value="">Select a brief</option>
                  {briefs.map((b) => (
                    <option key={b.id} value={b.id}>{b.company_name} — {b.title}</option>
                  ))}
                </select>
              </div>
              <Button type="submit" disabled={granting}
                className="bg-black text-white hover:bg-[#4ECDC4] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all w-full">
                {granting ? "Granting..." : "Grant access"}
              </Button>
            </form>
          </div>
        )}

        {/* ── NEW BRIEF ── */}
        {tab === "new-brief" && (
          <div>
            <h1 className="font-mono font-black text-2xl uppercase mb-2">New Brief</h1>
            <p className="font-mono text-sm text-black/50 mb-8">Fill every field before publishing.</p>

            <form onSubmit={handleNewBrief} className="space-y-6 max-w-2xl">
              {/* Basic info */}
              <div className="border-4 border-black bg-white p-6 space-y-4">
                <h2 className="font-mono font-black uppercase text-xs tracking-widest text-black/40">Basic Info</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Brief Title *</Label>
                    <Input name="title" placeholder="e.g. Redesign the checkout flow" required className="border-2 border-black rounded-none font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Company Name *</Label>
                    <Input name="company_name" placeholder="e.g. Stripe" required className="border-2 border-black rounded-none font-mono" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono font-bold text-sm">Company Logo</Label>
                  {/* Toggle */}
                  <div className="flex border-2 border-black w-fit">
                    <button type="button" onClick={() => setLogoMode("url")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-mono font-bold text-xs transition-colors ${logoMode === "url" ? "bg-black text-white" : "bg-white hover:bg-black/5"}`}>
                      <Link2 className="h-3 w-3" /> URL
                    </button>
                    <button type="button" onClick={() => setLogoMode("upload")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 font-mono font-bold text-xs border-l-2 border-black transition-colors ${logoMode === "upload" ? "bg-black text-white" : "bg-white hover:bg-black/5"}`}>
                      <Upload className="h-3 w-3" /> Upload
                    </button>
                  </div>
                  {logoMode === "url" ? (
                    <Input
                      value={logoUrl}
                      onChange={(e) => setLogoUrl(e.target.value)}
                      placeholder="https://logo.clearbit.com/stripe.com"
                      className="border-2 border-black rounded-none font-mono" />
                  ) : (
                    <div className="flex items-center gap-3">
                      <label className={`flex items-center gap-2 border-2 border-black px-4 py-2 font-mono font-bold text-sm cursor-pointer transition-colors ${logoUploading ? "opacity-50" : "hover:bg-black hover:text-white"}`}>
                        <Upload className="h-4 w-4" />
                        {logoUploading ? "Uploading..." : "Choose file"}
                        <input type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} disabled={logoUploading} />
                      </label>
                      {logoUrl && <span className="font-mono text-xs text-black/50 truncate max-w-[200px]">✓ Uploaded</span>}
                    </div>
                  )}
                  {/* Preview */}
                  {logoUrl && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <div className="flex items-center gap-3 mt-1">
                      <img src={logoUrl} alt="Logo preview" className="h-10 w-10 object-contain border-2 border-black p-1" />
                      <button type="button" onClick={() => setLogoUrl("")} className="font-mono text-xs text-black/50 hover:text-black underline">Remove</button>
                    </div>
                  )}
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Estimated Time</Label>
                    <Input name="estimated_time" placeholder="e.g. 1–2 weeks" className="border-2 border-black rounded-none font-mono" />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Reference URL</Label>
                    <Input name="reference_url" placeholder="https://happypet.care" className="border-2 border-black rounded-none font-mono" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Difficulty *</Label>
                    <select name="difficulty" required className="w-full border-2 border-black rounded-none font-mono p-2 h-10 bg-white">
                      <option value="">Select</option>
                      <option value="beginner">Beginner</option>
                      <option value="intermediate">Intermediate</option>
                      <option value="advanced">Advanced</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">Category *</Label>
                    <Input name="category" required placeholder="e.g. Mobile App, Marketing Site, SaaS Dashboard" className="border-2 border-black rounded-none font-mono" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label className="font-mono font-bold text-sm">Card Color</Label>
                  <div className="flex gap-3">
                    {COLORS.map((c) => (
                      <button key={c.hex} type="button" onClick={() => setSelectedColor(c.hex)}
                        className={`h-10 w-10 border-4 transition-transform hover:scale-110 ${selectedColor === c.hex ? "border-black scale-110" : "border-black/30"}`}
                        style={{ backgroundColor: c.hex }} title={c.name} />
                    ))}
                  </div>
                </div>
              </div>

              {/* 8-section brief content */}
              <div className="border-4 border-black bg-[#FF6B6B] p-6 space-y-5">
                <h2 className="font-mono font-black uppercase text-xs tracking-widest">Brief Content (locked behind payment)</h2>
                {[
                  { name: "the_company", label: "01 · The Company", placeholder: "What do they do, who do they serve. One paragraph, no jargon." },
                  { name: "the_user", label: "02 · The User", placeholder: "Who is actually using this. Not a persona. What do they want, what's frustrating them." },
                  { name: "the_problem", label: "03 · The Problem", placeholder: "One clear statement. What is broken or missing, written as an observed fact." },
                  { name: "why_it_matters", label: "04 · Why It Matters", placeholder: "Stakes. Why does this problem hurt the user or the business?" },
                  { name: "your_task", label: "05 · Your Task", placeholder: "Exactly what the designer is being asked to design. Specific. Not 'improve the experience.'" },
                  { name: "constraints", label: "06 · Constraints", placeholder: "What's fixed. Platform, brand, what they cannot change." },
                  { name: "what_good_looks_like", label: "07 · What Good Looks Like", placeholder: "3–5 observable qualities. How does the designer know their solution is working?" },
                  { name: "out_of_scope", label: "08 · What's Out of Scope", placeholder: "Explicitly name what they should not solve." },
                ].map((field) => (
                  <div key={field.name} className="space-y-1.5">
                    <Label className="font-mono font-bold text-sm">{field.label}</Label>
                    <Textarea name={field.name} placeholder={field.placeholder} className="border-2 border-black rounded-none font-mono bg-white min-h-[100px]" />
                  </div>
                ))}
              </div>

              {/* Screens */}
              <div className="border-4 border-black bg-[#FFD166] p-6 space-y-4">
                <h2 className="font-mono font-black uppercase text-xs tracking-widest">Reference Screens</h2>
                {screens.map((screen, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex-1 grid grid-cols-2 gap-3">
                      <Input placeholder="Label (e.g. Home screen)" value={screen.label}
                        onChange={(e) => setScreens(screens.map((s, j) => j === i ? { ...s, label: e.target.value } : s))}
                        className="border-2 border-black rounded-none font-mono bg-white" />
                      <Input placeholder="Image URL" value={screen.url}
                        onChange={(e) => setScreens(screens.map((s, j) => j === i ? { ...s, url: e.target.value } : s))}
                        className="border-2 border-black rounded-none font-mono bg-white" />
                    </div>
                    {screens.length > 1 && (
                      <button type="button" onClick={() => setScreens(screens.filter((_, j) => j !== i))}
                        className="border-2 border-black bg-white p-2 hover:bg-black hover:text-white transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={() => setScreens([...screens, { label: "", url: "" }])}
                  className="flex items-center gap-2 font-mono font-bold text-sm border-2 border-black bg-white px-3 py-1.5 hover:bg-black hover:text-white transition-colors">
                  <Plus className="h-4 w-4" /> Add screen
                </button>
              </div>

              {/* Resources */}
              <div className="border-4 border-black bg-[#4ECDC4] p-6 space-y-4">
                <h2 className="font-mono font-black uppercase text-xs tracking-widest">Resources</h2>
                {resources.map((res, i) => (
                  <div key={i} className="flex gap-3 items-start">
                    <div className="flex-1 grid grid-cols-3 gap-3">
                      <Input placeholder="Name" value={res.name}
                        onChange={(e) => setResources(resources.map((r, j) => j === i ? { ...r, name: e.target.value } : r))}
                        className="border-2 border-black rounded-none font-mono bg-white" />
                      <Input placeholder="Type (PDF, Figma...)" value={res.type}
                        onChange={(e) => setResources(resources.map((r, j) => j === i ? { ...r, type: e.target.value } : r))}
                        className="border-2 border-black rounded-none font-mono bg-white" />
                      <Input placeholder="URL" value={res.url}
                        onChange={(e) => setResources(resources.map((r, j) => j === i ? { ...r, url: e.target.value } : r))}
                        className="border-2 border-black rounded-none font-mono bg-white" />
                    </div>
                    {resources.length > 1 && (
                      <button type="button" onClick={() => setResources(resources.filter((_, j) => j !== i))}
                        className="border-2 border-black bg-white p-2 hover:bg-black hover:text-white transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                ))}
                <button type="button" onClick={() => setResources([...resources, { name: "", type: "", url: "" }])}
                  className="flex items-center gap-2 font-mono font-bold text-sm border-2 border-black bg-white px-3 py-1.5 hover:bg-black hover:text-white transition-colors">
                  <Plus className="h-4 w-4" /> Add resource
                </button>
              </div>

              {/* Publish + Submit */}
              <div className="border-4 border-black bg-white p-6 flex items-center justify-between">
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" name="is_published" className="h-5 w-5 border-2 border-black accent-black" />
                  <span className="font-mono font-bold text-sm">Publish immediately</span>
                </label>
                <Button type="submit" disabled={isSaving}
                  className="bg-black text-white hover:bg-[#FF6B6B] hover:text-black rounded-none border-4 border-black font-mono font-bold transition-all px-8">
                  {isSaving ? "Saving..." : "Save Brief"}
                </Button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  )
}
