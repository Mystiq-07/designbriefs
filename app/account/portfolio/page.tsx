"use client"

import Link from "next/link"
import Image from "next/image"
import { Plus, Edit, Trash2, ExternalLink } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import AuthLayout from "@/components/auth-layout"

export default function PortfolioPage() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Mobile App Redesign",
      company: "TechStart",
      image: "/placeholder.svg?height=400&width=600&text=Mobile+App+Redesign",
      tags: ["UI/UX", "Mobile", "App Redesign"],
      date: "May 2025",
    },
    {
      id: 2,
      title: "Landing Page Optimization",
      company: "GrowthLabs",
      image: "/placeholder.svg?height=400&width=600&text=Landing+Page+Design",
      tags: ["Web Design", "Landing Page", "Conversion"],
      date: "April 2025",
    },
  ])

  return (
    <AuthLayout>
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-black tracking-tight font-mono uppercase mb-2 dark:text-[#E0E0E0]">
                MY PORTFOLIO
              </h1>
              <p className="font-mono dark:text-[#E0E0E0]">Showcase your best work from design briefs</p>
            </div>
            <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
              <Plus className="mr-2 h-4 w-4" /> ADD PROJECT
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="border-4 border-black dark:border-[#E0E0E0] overflow-hidden transition-all hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[8px_8px_0px_0px_rgba(224,224,224,0.8)] bg-white dark:bg-[#1E1E1E]"
              >
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-0 right-0 flex gap-2 p-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-none border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all"
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-none border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-black font-mono mb-1 dark:text-[#E0E0E0]">{project.title}</h2>
                  <p className="font-mono text-sm mb-4 dark:text-[#E0E0E0]">
                    {project.company} • {project.date}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center border-2 border-black dark:border-[#E0E0E0] px-2 py-1 text-xs font-mono font-bold dark:text-[#E0E0E0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex justify-between items-center">
                    <Link href={`/account/portfolio/${project.id}`}>
                      <Button
                        variant="outline"
                        className="rounded-none border-2 border-black dark:border-[#E0E0E0] font-mono text-sm bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all dark:text-[#E0E0E0]"
                      >
                        VIEW DETAILS
                      </Button>
                    </Link>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8 rounded-none border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all"
                    >
                      <ExternalLink className="h-4 w-4 dark:text-[#E0E0E0]" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}

            <div className="border-4 border-dashed border-black dark:border-[#E0E0E0] p-8 flex flex-col items-center justify-center text-center min-h-[300px] hover:border-solid transition-all hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[8px_8px_0px_0px_rgba(224,224,224,0.8)] bg-white dark:bg-[#1E1E1E]">
              <div className="h-16 w-16 border-4 border-black dark:border-[#E0E0E0] flex items-center justify-center mb-4 bg-[#4ECDC4] dark:bg-[#66D9D0]">
                <Plus className="h-8 w-8 dark:text-[#121212]" />
              </div>
              <h3 className="font-mono font-bold text-xl mb-2 dark:text-[#E0E0E0]">ADD NEW PROJECT</h3>
              <p className="font-mono mb-6 dark:text-[#E0E0E0]">
                Showcase your completed design briefs or upload external projects
              </p>
              <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                CREATE PROJECT
              </Button>
            </div>
          </div>

          <div className="mt-8 border-4 border-black dark:border-[#E0E0E0] p-6 bg-[#FFD166] dark:bg-[#FFE08A]">
            <h2 className="text-2xl font-black font-mono mb-4 dark:text-[#121212]">PORTFOLIO ANALYSIS</h2>
            <p className="font-mono mb-6 dark:text-[#121212]">
              Based on your current portfolio, we recommend adding projects that showcase the following skills:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="border-2 border-black dark:border-[#121212] p-4 bg-white dark:bg-[#1E1E1E]">
                <h3 className="font-mono font-bold mb-2 dark:text-[#E0E0E0]">Data Visualization</h3>
                <p className="font-mono text-sm dark:text-[#E0E0E0]">
                  Show your ability to present complex data in an intuitive way.
                </p>
              </div>
              <div className="border-2 border-black dark:border-[#121212] p-4 bg-white dark:bg-[#1E1E1E]">
                <h3 className="font-mono font-bold mb-2 dark:text-[#E0E0E0]">Branding</h3>
                <p className="font-mono text-sm dark:text-[#E0E0E0]">
                  Demonstrate your skills in creating cohesive brand identities.
                </p>
              </div>
              <div className="border-2 border-black dark:border-[#121212] p-4 bg-white dark:bg-[#1E1E1E]">
                <h3 className="font-mono font-bold mb-2 dark:text-[#E0E0E0]">Accessibility</h3>
                <p className="font-mono text-sm dark:text-[#E0E0E0]">
                  Show how you design inclusive experiences for all users.
                </p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <Link href="/briefs">
                <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                  FIND RECOMMENDED BRIEFS
                </Button>
              </Link>
              <Button
                variant="outline"
                className="bg-white dark:bg-[#1E1E1E] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)] dark:text-[#E0E0E0]"
              >
                GET DETAILED ANALYSIS
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
