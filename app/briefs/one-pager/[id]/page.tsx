"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Bookmark, Calendar, Clock, Download, Share2, Users, Star, Globe } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import Layout from "@/components/layout"

export default function OnePagerBriefPage({ params }: { params: { id: string } }) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // In a real app, you would fetch the brief data based on the ID
  const brief = {
    id: params.id,
    company: "GreenEats",
    logo: "/placeholder.svg?height=64&width=64&text=GE",
    title: "RESTAURANT LANDING PAGE",
    description:
      "Design a one-page website for a local sustainable restaurant that highlights their farm-to-table approach.",
    category: "Web Design",
    difficulty: "Beginner",
    daysAgo: 1,
    deadline: "July 10, 2025",
    timeEstimate: "15-20 hours",
    participants: 18,
    companyDescription:
      "GreenEats is a farm-to-table restaurant focused on sustainable, locally-sourced ingredients. They work directly with local farmers to provide fresh, seasonal dishes.",
    background:
      "GreenEats needs a new website to showcase their commitment to sustainability and local sourcing. The website should attract new customers and communicate their values effectively.",
    objectives: [
      "Design a visually appealing one-page website that reflects the restaurant's sustainable ethos",
      "Showcase the farm-to-table concept and relationships with local producers",
      "Include sections for menu highlights, about us, sustainability practices, and reservations",
      "Ensure the design is mobile-responsive and accessible",
    ],
    deliverables: [
      "High-fidelity mockups for desktop and mobile",
      "Interactive prototype showing navigation and key interactions",
      "Design system with typography, colors, and components",
      "Brief explanation of design decisions",
    ],
    resources: [
      {
        name: "Restaurant Photos",
        type: "ZIP",
        size: "8.2 MB",
      },
      {
        name: "Brand Guidelines",
        type: "PDF",
        size: "2.5 MB",
      },
      {
        name: "Menu Items",
        type: "DOC",
        size: "1.3 MB",
      },
    ],
    sections: [
      "Hero Section with reservation CTA",
      "About Us & Sustainability Story",
      "Featured Menu Items",
      "Meet the Farmers",
      "Testimonials",
      "Location & Hours",
      "Contact & Reservation Form",
    ],
    color: "#4ECDC4",
  }

  return (
    <Layout>
      <div className="container px-4 py-12 md:px-6 md:py-16">
        <div
          className={`flex flex-col gap-8 transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}
        >
          <div>
            <Link
              href="/briefs"
              className="inline-flex items-center text-sm font-mono font-bold hover:underline underline-offset-4 mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              BACK TO BRIEFS
            </Link>

            <div className="flex flex-col md:flex-row gap-8">
              <div className="md:w-2/3">
                <div
                  className="border-4 border-black p-8 mb-8 relative overflow-hidden"
                  style={{ backgroundColor: brief.color }}
                >
                  <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 font-mono text-sm">
                    ONE PAGER WEBSITE
                  </div>

                  <div className="flex items-start gap-4 mb-6">
                    <div className="flex h-16 w-16 items-center justify-center border-4 border-black bg-white">
                      <Image src={brief.logo || "/placeholder.svg"} alt={brief.company} width={64} height={64} />
                    </div>
                    <div>
                      <h1 className="text-3xl font-black font-mono mb-1">{brief.title}</h1>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold">{brief.company}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <span className="inline-flex items-center border-2 border-black bg-white px-3 py-1 text-sm font-mono font-bold">
                      {brief.category}
                    </span>
                    <span className="inline-flex items-center border-2 border-black bg-white px-3 py-1 text-sm font-mono font-bold">
                      {brief.difficulty}
                    </span>
                  </div>

                  <p className="font-mono text-lg mb-6">{brief.description}</p>

                  <div className="flex flex-wrap gap-4">
                    <Button
                      variant="outline"
                      className="gap-2 rounded-none border-2 border-black bg-white font-mono hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                    >
                      <Bookmark className="h-4 w-4" />
                      SAVE
                    </Button>
                    <Button
                      variant="outline"
                      className="gap-2 rounded-none border-2 border-black bg-white font-mono hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                    >
                      <Share2 className="h-4 w-4" />
                      SHARE
                    </Button>
                  </div>
                </div>

                <Tabs defaultValue="brief" className="w-full">
                  <TabsList className="w-full grid grid-cols-3 rounded-none border-4 border-black bg-[#FFFAF0] p-0 font-mono">
                    <TabsTrigger
                      value="brief"
                      className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3"
                    >
                      BRIEF DETAILS
                    </TabsTrigger>
                    <TabsTrigger
                      value="sections"
                      className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3"
                    >
                      WEBSITE SECTIONS
                    </TabsTrigger>
                    <TabsTrigger
                      value="submissions"
                      className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3"
                    >
                      SUBMISSIONS
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="brief" className="border-4 border-black p-6 mt-4">
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">BACKGROUND</h2>
                        <p className="font-mono">{brief.background}</p>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">OBJECTIVES</h2>
                        <ul className="space-y-2 font-mono">
                          {brief.objectives.map((objective, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                                <span className="font-bold">{index + 1}</span>
                              </div>
                              <span>{objective}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">DELIVERABLES</h2>
                        <ul className="space-y-2 font-mono">
                          {brief.deliverables.map((deliverable, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#4ECDC4] shrink-0 mt-0.5">
                                <Star className="h-3 w-3" />
                              </div>
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">RESOURCES</h2>
                        <div className="space-y-3">
                          {brief.resources.map((resource, index) => (
                            <div key={index} className="flex items-center justify-between p-4 border-2 border-black">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center border-2 border-black bg-[#FFD166]">
                                  <span className="text-xs font-mono font-bold">{resource.type}</span>
                                </div>
                                <div>
                                  <p className="font-mono font-bold">{resource.name}</p>
                                  <p className="text-xs font-mono">{resource.size}</p>
                                </div>
                              </div>
                              <Button
                                variant="outline"
                                size="sm"
                                className="gap-1 rounded-none border-2 border-black font-mono hover:bg-black hover:text-white"
                              >
                                <Download className="h-4 w-4" />
                                DOWNLOAD
                              </Button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="sections" className="border-4 border-black p-6 mt-4">
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">WEBSITE SECTIONS</h2>
                        <p className="font-mono mb-6">
                          Your one-page website design should include these key sections. Consider how they flow
                          together and create a cohesive user experience.
                        </p>

                        <div className="space-y-4">
                          {brief.sections.map((section, index) => (
                            <div key={index} className="border-2 border-black p-4">
                              <div className="flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center border-2 border-black bg-[#4ECDC4]">
                                  <span className="font-mono font-bold">{index + 1}</span>
                                </div>
                                <div>
                                  <h3 className="font-mono font-bold">{section}</h3>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">DESIGN CONSIDERATIONS</h2>
                        <ul className="space-y-2 font-mono">
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <Globe className="h-3 w-3" />
                            </div>
                            <span>Ensure the design reflects the restaurant's sustainable and natural ethos</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <Globe className="h-3 w-3" />
                            </div>
                            <span>Use imagery that highlights fresh ingredients and farm-to-table concept</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <Globe className="h-3 w-3" />
                            </div>
                            <span>Create clear calls-to-action for reservations and contact</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <Globe className="h-3 w-3" />
                            </div>
                            <span>Design for both desktop and mobile experiences</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="submissions" className="border-4 border-black p-6 mt-4">
                    <div className="flex flex-col items-center justify-center py-12 text-center">
                      <div className="mb-4 p-4 border-4 border-black bg-[#4ECDC4]">
                        <Users className="h-12 w-12 text-black" />
                      </div>
                      <h3 className="text-xl font-black font-mono mb-2">SUBMISSIONS WILL BE VISIBLE HERE</h3>
                      <p className="font-mono max-w-md mb-6">
                        Once you accept this brief and submit your work, you'll be able to see other designers'
                        submissions after the deadline.
                      </p>
                      <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                        ACCEPT BRIEF
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>

              <div className="md:w-1/3">
                <div className="border-4 border-black p-6 mb-6 sticky top-28">
                  <h3 className="font-black font-mono text-xl mb-4">BRIEF DETAILS</h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-black mt-0.5" />
                      <div>
                        <p className="font-mono font-bold">Deadline</p>
                        <p className="font-mono text-sm">{brief.deadline}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-black mt-0.5" />
                      <div>
                        <p className="font-mono font-bold">Time Estimate</p>
                        <p className="font-mono text-sm">{brief.timeEstimate}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-black mt-0.5" />
                      <div>
                        <p className="font-mono font-bold">Participants</p>
                        <p className="font-mono text-sm">{brief.participants} designers working on this</p>
                      </div>
                    </div>
                  </div>

                  <Separator className="border-t-2 border-black my-6" />

                  <div className="mb-6">
                    <h3 className="font-black font-mono text-xl mb-4">WHAT YOU'LL GET</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Experience with real business requirements</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Practice with responsive web design</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#4ECDC4] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Community feedback</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Portfolio-ready case study</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">$</span>
                        </div>
                        <span>Expert feedback (Premium)</span>
                      </li>
                    </ul>
                  </div>

                  <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                    ACCEPT BRIEF
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
