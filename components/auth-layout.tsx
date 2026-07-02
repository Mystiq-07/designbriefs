"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { Briefcase, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

interface AuthLayoutProps {
  children: React.ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-[#FFFAF0] dark:bg-[#121212]">
      <header className="px-4 lg:px-6 h-20 flex items-center justify-between border-b-4 border-black dark:border-[#E0E0E0] sticky top-0 z-50 bg-[#FFFAF0] dark:bg-[#121212]">
        <Link href="/" className="flex items-center gap-2 hover:scale-105 transition-transform">
          <div className="bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] p-2 rounded-none">
            <Briefcase className="h-6 w-6" />
          </div>
          <span className="font-mono font-black text-xl uppercase tracking-tight dark:text-[#E0E0E0]">
            design briefs
          </span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link
            href="/briefs"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] dark:hover:text-[#FF8080] transition-colors dark:text-[#E0E0E0]"
          >
            Browse Briefs
          </Link>
          <Link
            href="/showcase"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] dark:hover:text-[#FF8080] transition-colors dark:text-[#E0E0E0]"
          >
            Showcase
          </Link>
          <Link
            href="/resources"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] dark:hover:text-[#FF8080] transition-colors dark:text-[#E0E0E0]"
          >
            Resources
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            size="icon"
            className="relative border-2 border-black dark:border-[#E0E0E0] rounded-none hover:bg-black hover:text-white transition-all"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#FF6B6B] border-2 border-black"></span>
          </Button>
          <Link href="/account">
            <div className="h-10 w-10 border-2 border-black dark:border-[#E0E0E0] overflow-hidden hover:scale-105 transition-transform">
              <Image
                src="/placeholder.svg?height=40&width=40&text=JD"
                alt="User"
                width={40}
                height={40}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t-4 border-black dark:border-[#E0E0E0] bg-[#FFFAF0] dark:bg-[#121212] py-12">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] p-2">
                  <Briefcase className="h-6 w-6" />
                </div>
                <span className="font-mono font-black text-xl uppercase dark:text-[#E0E0E0]">design briefs</span>
              </div>
              <p className="font-mono text-sm mb-4 dark:text-[#E0E0E0]">
                Created to solve the problem of finding authentic design briefs for portfolio projects. Part of the 10K
                designers vibe-coding run.
              </p>
              <div className="flex gap-4">
                <Link href="https://twitter.com/designbriefs" className="hover:scale-110 transition-transform">
                  <div className="h-10 w-10 border-2 border-black dark:border-[#E0E0E0] flex items-center justify-center bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-colors dark:text-[#E0E0E0]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                    </svg>
                  </div>
                </Link>
                <Link href="https://instagram.com/designbriefs" className="hover:scale-110 transition-transform">
                  <div className="h-10 w-10 border-2 border-black dark:border-[#E0E0E0] flex items-center justify-center bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-colors dark:text-[#E0E0E0]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                    </svg>
                  </div>
                </Link>
                <Link href="https://linkedin.com/company/designbriefs" className="hover:scale-110 transition-transform">
                  <div className="h-10 w-10 border-2 border-black dark:border-[#E0E0E0] flex items-center justify-center bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-colors dark:text-[#E0E0E0]">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                      <rect x="2" y="9" width="4" height="12"></rect>
                      <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                  </div>
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-mono font-bold text-lg mb-4 uppercase dark:text-[#E0E0E0]">Quick Links</h3>
              <ul className="space-y-2 font-mono dark:text-[#E0E0E0]">
                <li>
                  <Link href="/briefs" className="hover:underline">
                    Browse Briefs
                  </Link>
                </li>
                <li>
                  <Link href="/showcase" className="hover:underline">
                    Showcase
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:underline">
                    Resources
                  </Link>
                </li>
                <li>
                  <Link href="/account" className="hover:underline">
                    My Account
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono font-bold text-lg mb-4 uppercase dark:text-[#E0E0E0]">Legal</h3>
              <ul className="space-y-2 font-mono dark:text-[#E0E0E0]">
                <li>
                  <Link href="/terms" className="hover:underline">
                    Terms of Service
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:underline">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/cookies" className="hover:underline">
                    Cookie Policy
                  </Link>
                </li>
              </ul>

              <div className="mt-6">
                <h3 className="font-mono font-bold text-lg mb-2 uppercase dark:text-[#E0E0E0]">Founder</h3>
                <Link href="https://twitter.com/founder" className="flex items-center gap-2 hover:underline">
                  <div className="h-8 w-8 border-2 border-black dark:border-[#E0E0E0] overflow-hidden">
                    <Image
                      src="/placeholder.svg?height=32&width=32&text=F"
                      alt="Founder"
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-mono dark:text-[#E0E0E0]">@founder</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t-2 border-black dark:border-[#E0E0E0] mt-8 pt-8 text-center">
            <p className="font-mono text-sm dark:text-[#E0E0E0]">
              © 2025 design briefs. All rights reserved. Created as part of{" "}
              <Link href="https://10kdesigners.com" className="underline">
                10K designers
              </Link>{" "}
              vibe-coding run.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
