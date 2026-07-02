"use client"

import type React from "react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Analytics } from "@vercel/analytics/react"

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFAF0] dark:bg-[#121212]">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      
      <Analytics /> 
    </div>
  )
}
