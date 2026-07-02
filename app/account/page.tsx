"use client"

import Link from "next/link"
import Image from "next/image"
import { Clock, Heart, MessageSquare, Settings, User, LogOut, FileText, Award } from "lucide-react"
import { useState, useEffect } from "react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import AuthLayout from "@/components/auth-layout"

export default function AccountPage() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const activeBriefs = [
    {
      id: 1,
      title: "MOBILE APP REDESIGN",
      company: "TechStart",
      logo: "/placeholder.svg?height=40&width=40&text=TS",
      deadline: "June 15, 2025",
      progress: 65,
      color: "#FF6B6B",
    },
    {
      id: 2,
      title: "LANDING PAGE OPTIMIZATION",
      company: "GrowthLabs",
      logo: "/placeholder.svg?height=40&width=40&text=GL",
      deadline: "July 2, 2025",
      progress: 30,
      color: "#4ECDC4",
    },
  ]

  const savedBriefs = [
    {
      id: 3,
      title: "FINANCIAL DASHBOARD",
      company: "FutureFinance",
      logo: "/placeholder.svg?height=40&width=40&text=FF",
      category: "Product Design",
      difficulty: "Advanced",
      color: "#FFD166",
    },
    {
      id: 4,
      title: "PATIENT PORTAL REDESIGN",
      company: "HealthTech",
      logo: "/placeholder.svg?height=40&width=40&text=HT",
      category: "UX Design",
      difficulty: "Intermediate",
      color: "#FF6B6B",
    },
  ]

  const feedbacks = [
    {
      id: 1,
      brief: "MOBILE APP REDESIGN",
      company: "TechStart",
      logo: "/placeholder.svg?height=40&width=40&text=TS",
      reviewer: "Sarah Johnson",
      reviewerRole: "Lead Designer",
      date: "May 10, 2025",
      unread: true,
      color: "#FF6B6B",
    },
    {
      id: 2,
      brief: "LANDING PAGE OPTIMIZATION",
      company: "GrowthLabs",
      logo: "/placeholder.svg?height=40&width=40&text=GL",
      reviewer: "Michael Chen",
      reviewerRole: "Marketing Director",
      date: "May 8, 2025",
      unread: false,
      color: "#4ECDC4",
    },
  ]

  return (
    <AuthLayout>
      <div className="container px-4 py-8 md:px-6 md:py-12">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="md:w-1/4">
            <div className="border-4 border-black dark:border-[#E0E0E0] p-6 bg-white dark:bg-[#1E1E1E] sticky top-28">
              <div className="flex flex-col items-center mb-6">
                <div className="h-24 w-24 border-4 border-black dark:border-[#E0E0E0] overflow-hidden mb-4">
                  <Image
                    src="/placeholder.svg?height=96&width=96&text=JD"
                    alt="User"
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h2 className="font-mono font-bold text-xl dark:text-[#E0E0E0]">Jane Designer</h2>
                <p className="font-mono text-sm dark:text-[#E0E0E0]">UI/UX Designer</p>
              </div>

              <nav className="space-y-2">
                <Link
                  href="/account"
                  className="flex items-center gap-2 p-3 bg-black text-white dark:bg-[#E0E0E0] dark:text-[#121212] font-mono"
                >
                  <User className="h-5 w-5" /> Dashboard
                </Link>
                <Link
                  href="/account/portfolio"
                  className="flex items-center gap-2 p-3 border-2 border-black dark:border-[#E0E0E0] hover:bg-black hover:text-white dark:hover:bg-[#E0E0E0] dark:hover:text-[#121212] transition-colors font-mono dark:text-[#E0E0E0]"
                >
                  <Award className="h-5 w-5" /> Portfolio
                </Link>
                <Link
                  href="/account/submissions"
                  className="flex items-center gap-2 p-3 border-2 border-black dark:border-[#E0E0E0] hover:bg-black hover:text-white dark:hover:bg-[#E0E0E0] dark:hover:text-[#121212] transition-colors font-mono dark:text-[#E0E0E0]"
                >
                  <FileText className="h-5 w-5" /> Submissions
                </Link>
                <Link
                  href="/account/settings"
                  className="flex items-center gap-2 p-3 border-2 border-black dark:border-[#E0E0E0] hover:bg-black hover:text-white dark:hover:bg-[#E0E0E0] dark:hover:text-[#121212] transition-colors font-mono dark:text-[#E0E0E0]"
                >
                  <Settings className="h-5 w-5" /> Settings
                </Link>
                <Link
                  href="/sign-out"
                  className="flex items-center gap-2 p-3 border-2 border-black dark:border-[#E0E0E0] hover:bg-black hover:text-white dark:hover:bg-[#E0E0E0] dark:hover:text-[#121212] transition-colors font-mono dark:text-[#E0E0E0]"
                >
                  <LogOut className="h-5 w-5" /> Sign Out
                </Link>
              </nav>

              <div className="mt-6 p-4 border-2 border-black dark:border-[#E0E0E0] bg-[#FFD166] dark:bg-[#FFE08A]">
                <h3 className="font-mono font-bold mb-2 dark:text-[#121212]">Premium Status</h3>
                <p className="font-mono text-sm mb-4 dark:text-[#121212]">Free Plan</p>
                <Button className="w-full bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-2 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                  UPGRADE TO PREMIUM
                </Button>
              </div>
            </div>
          </div>

          <div className="md:w-3/4">
            <div className={`transition-opacity duration-1000 ${isLoaded ? "opacity-100" : "opacity-0"}`}>
              <h1 className="text-3xl font-black tracking-tight font-mono uppercase mb-8 dark:text-[#E0E0E0]">
                DASHBOARD
              </h1>

              <Tabs defaultValue="active" className="w-full">
                <TabsList className="w-full grid grid-cols-3 rounded-none border-4 border-black dark:border-[#E0E0E0] bg-[#FFFAF0] dark:bg-[#121212] p-0 font-mono mb-6">
                  <TabsTrigger
                    value="active"
                    className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-[#E0E0E0] dark:data-[state=active]:text-[#121212] py-3 flex items-center gap-2 dark:text-[#E0E0E0]"
                  >
                    <Clock className="h-4 w-4" /> ACTIVE BRIEFS
                  </TabsTrigger>
                  <TabsTrigger
                    value="saved"
                    className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-[#E0E0E0] dark:data-[state=active]:text-[#121212] py-3 flex items-center gap-2 dark:text-[#E0E0E0]"
                  >
                    <Heart className="h-4 w-4" /> SAVED BRIEFS
                  </TabsTrigger>
                  <TabsTrigger
                    value="feedback"
                    className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white dark:data-[state=active]:bg-[#E0E0E0] dark:data-[state=active]:text-[#121212] py-3 flex items-center gap-2 dark:text-[#E0E0E0]"
                  >
                    <MessageSquare className="h-4 w-4" /> FEEDBACK
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="active" className="space-y-6">
                  {activeBriefs.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                      {activeBriefs.map((brief) => (
                        <div
                          key={brief.id}
                          className="border-4 border-black dark:border-[#E0E0E0] overflow-hidden transition-all hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[8px_8px_0px_0px_rgba(224,224,224,0.8)]"
                          style={{ backgroundColor: brief.color }}
                        >
                          <div className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                              <div className="h-12 w-12 border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] flex items-center justify-center">
                                <Image
                                  src={brief.logo || "/placeholder.svg"}
                                  alt={brief.company}
                                  width={40}
                                  height={40}
                                  className="w-8 h-8 object-cover"
                                />
                              </div>
                              <div>
                                <h3 className="font-mono font-bold dark:text-[#121212]">{brief.title}</h3>
                                <p className="font-mono text-sm dark:text-[#121212]">{brief.company}</p>
                              </div>
                            </div>

                            <div className="mb-4">
                              <div className="flex justify-between items-center mb-2">
                                <span className="font-mono text-sm dark:text-[#121212]">Progress</span>
                                <span className="font-mono text-sm font-bold dark:text-[#121212]">
                                  {brief.progress}%
                                </span>
                              </div>
                              <div className="h-4 w-full border-2 border-black dark:border-[#121212] bg-white dark:bg-[#1E1E1E]">
                                <div
                                  className="h-full bg-black dark:bg-[#E0E0E0]"
                                  style={{ width: `${brief.progress}%` }}
                                ></div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-2">
                                <Clock className="h-4 w-4 dark:text-[#121212]" />
                                <span className="font-mono text-sm dark:text-[#121212]">
                                  Deadline: {brief.deadline}
                                </span>
                              </div>
                              <Link href={`/account/briefs/${brief.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-none border-2 border-black dark:border-[#121212] font-mono text-xs bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all dark:text-[#121212]"
                                >
                                  CONTINUE WORK
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border-4 border-black dark:border-[#E0E0E0] p-8 text-center bg-white dark:bg-[#1E1E1E]">
                      <div className="flex justify-center mb-4">
                        <div className="h-16 w-16 border-4 border-black dark:border-[#E0E0E0] bg-[#4ECDC4] dark:bg-[#66D9D0] flex items-center justify-center">
                          <Clock className="h-8 w-8 dark:text-[#121212]" />
                        </div>
                      </div>
                      <h3 className="font-mono font-bold text-xl mb-2 dark:text-[#E0E0E0]">NO ACTIVE BRIEFS</h3>
                      <p className="font-mono mb-6 dark:text-[#E0E0E0]">
                        You haven't accepted any briefs yet. Browse our collection to get started.
                      </p>
                      <Link href="/briefs">
                        <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                          BROWSE BRIEFS
                        </Button>
                      </Link>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="saved" className="space-y-6">
                  {savedBriefs.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {savedBriefs.map((brief) => (
                        <div
                          key={brief.id}
                          className="border-4 border-black dark:border-[#E0E0E0] overflow-hidden transition-all hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[8px_8px_0px_0px_rgba(224,224,224,0.8)]"
                          style={{ backgroundColor: brief.color }}
                        >
                          <div className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                              <div className="h-12 w-12 border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] flex items-center justify-center">
                                <Image
                                  src={brief.logo || "/placeholder.svg"}
                                  alt={brief.company}
                                  width={40}
                                  height={40}
                                  className="w-8 h-8 object-cover"
                                />
                              </div>
                              <div>
                                <h3 className="font-mono font-bold dark:text-[#121212]">{brief.title}</h3>
                                <p className="font-mono text-sm dark:text-[#121212]">{brief.company}</p>
                              </div>
                              <Button
                                variant="outline"
                                size="icon"
                                className="ml-auto border-2 border-black dark:border-[#121212] rounded-none bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all"
                              >
                                <Heart className="h-4 w-4 fill-current dark:text-[#121212]" />
                              </Button>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-4">
                              <span className="inline-flex items-center border-2 border-black dark:border-[#121212] bg-white dark:bg-[#1E1E1E] px-2 py-1 text-xs font-mono font-bold dark:text-[#E0E0E0]">
                                {brief.category}
                              </span>
                              <span className="inline-flex items-center border-2 border-black dark:border-[#121212] bg-white dark:bg-[#1E1E1E] px-2 py-1 text-xs font-mono font-bold dark:text-[#E0E0E0]">
                                {brief.difficulty}
                              </span>
                            </div>

                            <div className="flex justify-end">
                              <Link href={`/briefs/${brief.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-none border-2 border-black dark:border-[#121212] font-mono text-xs bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all dark:text-[#E0E0E0]"
                                >
                                  VIEW BRIEF
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border-4 border-black dark:border-[#E0E0E0] p-8 text-center bg-white dark:bg-[#1E1E1E]">
                      <div className="flex justify-center mb-4">
                        <div className="h-16 w-16 border-4 border-black dark:border-[#E0E0E0] bg-[#FF6B6B] dark:bg-[#FF8080] flex items-center justify-center">
                          <Heart className="h-8 w-8 dark:text-[#121212]" />
                        </div>
                      </div>
                      <h3 className="font-mono font-bold text-xl mb-2 dark:text-[#E0E0E0]">NO SAVED BRIEFS</h3>
                      <p className="font-mono mb-6 dark:text-[#E0E0E0]">
                        You haven't saved any briefs yet. Browse our collection and save briefs for later.
                      </p>
                      <Link href="/briefs">
                        <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                          BROWSE BRIEFS
                        </Button>
                      </Link>
                    </div>
                  )}
                </TabsContent>

                <TabsContent value="feedback" className="space-y-6">
                  {feedbacks.length > 0 ? (
                    <div className="grid grid-cols-1 gap-6">
                      {feedbacks.map((feedback) => (
                        <div
                          key={feedback.id}
                          className="border-4 border-black dark:border-[#E0E0E0] overflow-hidden transition-all hover:-translate-y-2 hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[8px_8px_0px_0px_rgba(224,224,224,0.8)]"
                          style={{ backgroundColor: feedback.color }}
                        >
                          <div className="p-6">
                            <div className="flex items-center gap-4 mb-4">
                              <div className="h-12 w-12 border-2 border-black dark:border-[#E0E0E0] bg-white dark:bg-[#1E1E1E] flex items-center justify-center">
                                <Image
                                  src={feedback.logo || "/placeholder.svg"}
                                  alt={feedback.company}
                                  width={40}
                                  height={40}
                                  className="w-8 h-8 object-cover"
                                />
                              </div>
                              <div>
                                <h3 className="font-mono font-bold dark:text-[#121212]">{feedback.brief}</h3>
                                <p className="font-mono text-sm dark:text-[#121212]">{feedback.company}</p>
                              </div>
                              {feedback.unread && (
                                <div className="ml-auto px-3 py-1 bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] font-mono text-xs">
                                  NEW
                                </div>
                              )}
                            </div>

                            <div className="flex items-center gap-3 mb-4">
                              <MessageSquare className="h-4 w-4 dark:text-[#121212]" />
                              <p className="font-mono text-sm dark:text-[#121212]">
                                Feedback from <span className="font-bold">{feedback.reviewer}</span>,{" "}
                                {feedback.reviewerRole}
                              </p>
                            </div>

                            <div className="flex items-center justify-between">
                              <span className="font-mono text-xs dark:text-[#121212]">{feedback.date}</span>
                              <Link href={`/account/feedback/${feedback.id}`}>
                                <Button
                                  variant="outline"
                                  size="sm"
                                  className="rounded-none border-2 border-black dark:border-[#121212] font-mono text-xs bg-white dark:bg-[#1E1E1E] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all dark:text-[#E0E0E0]"
                                >
                                  VIEW FEEDBACK
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="border-4 border-black dark:border-[#E0E0E0] p-8 text-center bg-white dark:bg-[#1E1E1E]">
                      <div className="flex justify-center mb-4">
                        <div className="h-16 w-16 border-4 border-black dark:border-[#E0E0E0] bg-[#FFD166] dark:bg-[#FFE08A] flex items-center justify-center">
                          <MessageSquare className="h-8 w-8 dark:text-[#121212]" />
                        </div>
                      </div>
                      <h3 className="font-mono font-bold text-xl mb-2 dark:text-[#E0E0E0]">NO FEEDBACK YET</h3>
                      <p className="font-mono mb-6 dark:text-[#E0E0E0]">
                        You haven't received any feedback yet. Submit your work on active briefs to get feedback.
                      </p>
                      <Link href="/account">
                        <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                          GO TO ACTIVE BRIEFS
                        </Button>
                      </Link>
                    </div>
                  )}
                </TabsContent>
              </Tabs>

              <div className="mt-12 border-4 border-black dark:border-[#E0E0E0] p-6 bg-[#4ECDC4] dark:bg-[#66D9D0]">
                <h2 className="text-2xl font-black font-mono mb-4 dark:text-[#121212]">PORTFOLIO ANALYSIS</h2>
                <p className="font-mono mb-6 dark:text-[#121212]">
                  Upload your portfolio for a personalized analysis. We'll help you identify gaps and suggest briefs
                  that will strengthen your portfolio.
                </p>
                <div className="flex flex-col md:flex-row gap-4">
                  <Button className="bg-black text-white hover:bg-white hover:text-black dark:bg-[#E0E0E0] dark:text-[#121212] dark:hover:bg-[#121212] dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)]">
                    UPLOAD PORTFOLIO
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-white dark:bg-[#1E1E1E] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212] transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[4px_4px_0px_0px_rgba(224,224,224,0.8)] dark:text-[#E0E0E0]"
                  >
                    LEARN MORE
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AuthLayout>
  )
}
