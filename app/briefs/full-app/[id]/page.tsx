"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, Bookmark, Calendar, Clock, Download, Share2, Users, Star, Smartphone, Layers } from "lucide-react"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Separator } from "@/components/ui/separator"
import Layout from "@/components/layout"

export default function FullAppBriefPage({ params }: { params: { id: string } }) {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  // In a real app, you would fetch the brief data based on the ID
  const brief = {
    id: params.id,
    company: "FitTrack",
    logo: "/placeholder.svg?height=64&width=64&text=FT",
    title: "FITNESS TRACKING APP",
    description:
      "Design a complete fitness tracking app with onboarding, workout tracking, progress visualization, and social features.",
    category: "Product Design",
    difficulty: "Advanced",
    daysAgo: 2,
    deadline: "August 20, 2025",
    timeEstimate: "40-50 hours",
    participants: 12,
    isPremium: false,
    companyDescription:
      "FitTrack is a startup focused on helping people achieve their fitness goals through technology. They're looking to create a comprehensive fitness tracking app that stands out in a crowded market.",
    background:
      "The fitness app market is saturated, but most apps focus on either workout tracking OR nutrition OR social features. FitTrack wants to create a comprehensive solution that combines all these elements with a focus on user experience and motivation.",
    objectives: [
      "Design a complete app with all screens and user flows",
      "Create an engaging onboarding experience that collects user goals and preferences",
      "Design workout tracking interfaces that are easy to use during exercise",
      "Develop progress visualization that motivates users",
      "Incorporate social features that encourage accountability",
    ],
    deliverables: [
      "Complete user flows for all main features",
      "High-fidelity mockups for all screens",
      "Interactive prototype demonstrating key user journeys",
      "Design system with components and guidelines",
      "Comprehensive case study documenting your process",
    ],
    resources: [
      {
        name: "Market Research",
        type: "PDF",
        size: "2.8 MB",
      },
      {
        name: "User Personas",
        type: "PDF",
        size: "1.5 MB",
      },
      {
        name: "Brand Guidelines",
        type: "ZIP",
        size: "4.2 MB",
      },
    ],
    userFlows: [
      "Onboarding & User Setup",
      "Workout Planning & Scheduling",
      "Workout Execution & Tracking",
      "Progress Visualization",
      "Social Sharing & Community",
      "Goal Setting & Achievements",
    ],
    screens: [
      {
        name: "Onboarding Screens",
        description: "Welcome, goal setting, user preferences, body metrics",
        image: "/placeholder.svg?height=600&width=300&text=Onboarding",
      },
      {
        name: "Dashboard & Home",
        description: "Main app interface showing progress, upcoming workouts, and quick actions",
        image: "/placeholder.svg?height=600&width=300&text=Dashboard",
      },
      {
        name: "Workout Library",
        description: "Browse and search for workouts, filtering options",
        image: "/placeholder.svg?height=600&width=300&text=Workouts",
      },
      {
        name: "Active Workout",
        description: "Interface during workout, exercise details, timer, progress",
        image: "/placeholder.svg?height=600&width=300&text=Active+Workout",
      },
      {
        name: "Progress & Analytics",
        description: "Charts, graphs, and visualizations of user progress",
        image: "/placeholder.svg?height=600&width=300&text=Progress",
      },
      {
        name: "Social & Community",
        description: "Friend connections, challenges, sharing achievements",
        image: "/placeholder.svg?height=600&width=300&text=Social",
      },
      {
        name: "Settings & Profile",
        description: "User profile, app settings, preferences",
        image: "/placeholder.svg?height=600&width=300&text=Settings",
      },
      {
        name: "Edge Cases",
        description: "Empty states, error messages, offline mode",
        image: "/placeholder.svg?height=600&width=300&text=Edge+Cases",
      },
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
                    {brief.isPremium ? "PREMIUM BRIEF" : "FREE BRIEF"}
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
                    <span className="inline-flex items-center border-2 border-black bg-white px-3 py-1 text-sm font-mono font-bold">
                      FULL APP
                    </span>
                  </div>

                  <p className="font-mono text-lg mb-6">{brief.description}</p>

                  <div className="flex flex-wrap gap-4">
                    <Button
                      variant="outline"
                      className="gap-2 rounded-none border-2 border-black bg-white font-mono hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                      onClick={() => alert("Brief saved to your account!")}
                    >
                      <Bookmark className="h-4 w-4" />
                      SAVE
                    </Button>
                    <Button
                      variant="outline"
                      className="gap-2 rounded-none border-2 border-black bg-white font-mono hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                      onClick={() => alert("Share link copied to clipboard!")}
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
                      APP SCREENS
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
                        <h2 className="text-xl font-black font-mono mb-3">USER FLOWS</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {brief.userFlows.map((flow, index) => (
                            <div key={index} className="flex items-start gap-2">
                              <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#4ECDC4] shrink-0 mt-0.5">
                                <Layers className="h-3 w-3" />
                              </div>
                              <span className="font-mono">{flow}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h2 className="text-xl font-black font-mono mb-3">DELIVERABLES</h2>
                        <ul className="space-y-2 font-mono">
                          {brief.deliverables.map((deliverable, index) => (
                            <li key={index} className="flex items-start gap-2">
                              <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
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
                                onClick={() => alert(`Downloading ${resource.name}...`)}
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
                        <h2 className="text-xl font-black font-mono mb-3">REQUIRED APP SCREENS</h2>
                        <p className="font-mono mb-6">
                          Your app design should include all of these key screens and states. Consider the user flow
                          between screens and how they connect to create a cohesive experience.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          {brief.screens.map((screen, index) => (
                            <div key={index} className="border-2 border-black p-4">
                              <div className="flex items-start gap-3 mb-3">
                                <div className="flex h-10 w-10 items-center justify-center border-2 border-black bg-[#4ECDC4] shrink-0 mt-0.5">
                                  <Smartphone className="h-5 w-5" />
                                </div>
                                <div>
                                  <h3 className="font-mono font-bold">{screen.name}</h3>
                                  <p className="font-mono text-sm">{screen.description}</p>
                                </div>
                              </div>
                              <div className="border-2 border-black p-2 bg-white">
                                <Image
                                  src={screen.image || "/placeholder.svg"}
                                  alt={screen.name}
                                  width={300}
                                  height={600}
                                  className="w-full h-auto"
                                />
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
                              <span className="font-bold">1</span>
                            </div>
                            <span>
                              Consider all states: empty states, loading states, error states, and success states
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">2</span>
                            </div>
                            <span>
                              Design for both new users (onboarding) and returning users (familiar with the app)
                            </span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">3</span>
                            </div>
                            <span>Pay attention to accessibility considerations throughout the app</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                              <span className="font-bold">4</span>
                            </div>
                            <span>
                              Ensure the design is consistent across all screens and follows the brand guidelines
                            </span>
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
                      <Button
                        className="bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                        onClick={() => alert("Brief accepted! You can now start working on this project.")}
                      >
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
                        <span>Experience with complex app design</span>
                      </li>
                      <li className="flex items-start gap-2 font-mono">
                        <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                          <span className="text-xs font-bold">✓</span>
                        </div>
                        <span>Practice with user flows and states</span>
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
                      {brief.isPremium ? (
                        <li className="flex items-start gap-2 font-mono">
                          <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                            <span className="text-xs font-bold">✓</span>
                          </div>
                          <span>Expert feedback included</span>
                        </li>
                      ) : (
                        <li className="flex items-start gap-2 font-mono">
                          <div className="h-5 w-5 flex items-center justify-center border-2 border-black bg-[#FFD166] shrink-0 mt-0.5">
                            <span className="text-xs font-bold">$</span>
                          </div>
                          <span>Expert feedback (Premium)</span>
                        </li>
                      )}
                    </ul>
                  </div>

                  <Button
                    className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                    onClick={() => alert("Brief accepted! You can now start working on this project.")}
                  >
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
