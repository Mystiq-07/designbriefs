"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Bookmark, Calendar, Clock, Download, Share2, Users, Star, Smartphone } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import Layout from "@/components/layout"

export default function ReplicateBriefPage({ params }: { params: { id: string } }) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // In a real app, you would fetch the brief data based on the ID
  const brief = {
    id: params.id,
    company: "Spotify",
    logo: "/placeholder.svg?height=64&width=64&text=SP",
    title: "MUSIC PLAYER UI",
    description:
      "Recreate the Spotify music player interface with attention to detail on transitions and micro-interactions.",
    category: "UI/UX",
    difficulty: "Beginner",
    daysAgo: 2,
    deadline: "June 15, 2025",
    timeEstimate: "10-15 hours",
    participants: 42,
    companyDescription:
      "Spotify is a digital music streaming service that gives you access to millions of songs, podcasts and videos from artists all over the world.",
    background:
      "The Spotify music player interface is known for its clean design and smooth interactions. This brief focuses on recreating the main player screen with all its interactive elements.",
    objectives: [
      "Recreate the Spotify music player UI with pixel-perfect accuracy",
      "Implement the play/pause, skip, and volume control interactions",
      "Design the album art display and song information layout",
      "Include the playlist view and queue functionality",
    ],
    deliverables: [
      "High-fidelity mockups of all screens",
      "Interactive prototype showing transitions",
      "Design system components used",
      "Brief explanation of your process",
    ],
    resources: [
      {
        name: "Spotify App Screenshots",
        type: "ZIP",
        size: "3.5 MB",
      },
      {
        name: "UI Guidelines",
        type: "PDF",
        size: "1.2 MB",
      },
      {
        name: "Interaction Specifications",
        type: "PDF",
        size: "0.8 MB",
      },
    ],
    screens: [
      "/placeholder.svg?height=600&width=300&text=Player+Screen",
      "/placeholder.svg?height=600&width=300&text=Playlist+View",
      "/placeholder.svg?height=600&width=300&text=Queue+Screen",
    ],
    color: "#FF6B6B",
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
                    REPLICATE SCREENS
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
                      value="screens"
                      className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3"
                    >
                      SCREENS TO REPLICATE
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

                  <TabsContent value="screens" className="border-4 border-black p-6 mt-4">
                    <div className="space-y-6">
                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">SCREENS TO REPLICATE</h2>
                        <p className="font-mono mb-6">
                          Study these screens carefully and recreate them with attention to detail. Focus on the layout,
                          typography, spacing, and interactive elements.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                          {brief.screens.map((screen, index) => (
                            <div key={index} className="flex flex-col items-center">
                              <div className="border-4 border-black p-2 bg-white mb-2">
                                <div className="relative">
                                  <Smartphone className="absolute top-0 left-0 right-0 w-full h-full text-black opacity-10" />
                                  <Image
                                    src={screen || "/placeholder.svg"}
                                    alt={`Screen ${index + 1}`}
                                    width={300}
                                    height={600}
                                    className="w-full h-auto"
                                  />
                                </div>
                              </div>
                              <span className="font-mono font-bold text-sm">Screen {index + 1}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">REPLICATION TIPS</h2>
                        <ul className="space-y-2 font-mono">
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">1</span>
                            </div>
                            <span>Start by analyzing the layout structure and component hierarchy</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">2</span>
                            </div>
                            <span>Pay attention to spacing, typography, and color details</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">3</span>
                            </div>
                            <span>Consider the interactive states and micro-interactions</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">4</span>
                            </div>
                            <span>Document your process and any challenges you encountered</span>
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
                        <span>Practice with real-world UI patterns</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Improve your attention to detail</span>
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

                  <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                    ACCEPT BRIEF
                  </Button>
                  <p className="text-xs font-mono text-center mt-3">
                    By accepting, you agree to complete this brief by the deadline
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
