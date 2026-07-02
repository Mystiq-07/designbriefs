"use client"

import Link from "next/link"
import Image from "next/image"
import { Heart, ArrowRight, Award, TrendingUp, Users, Star } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import Layout from "@/components/layout"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export default function ShowcasePage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const showcaseProjects = [
    {
      id: 1,
      title: "FINTECH MOBILE APP REDESIGN",
      designer: "Alex Chen",
      designerImage: "/placeholder.svg?height=40&width=40&text=AC",
      company: "PayQuick",
      companyLogo: "/placeholder.svg?height=40&width=40&text=PQ",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      likes: 243,
      views: 1.2,
      color: "#FF6B6B", // Pink
      category: "UI/UX",
      featured: true,
      stats: [
        { label: "Conversion Rate", value: "+32%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "User Retention", value: "+18%", icon: <Users className="h-4 w-4" /> },
        { label: "App Store Rating", value: "4.8", icon: <Star className="h-4 w-4" /> },
      ],
      achievement:
        "Increased user engagement by 45% and reduced drop-off rates by 28% through intuitive navigation and streamlined payment flows.",
    },
    {
      id: 2,
      title: "ECO-FRIENDLY E-COMMERCE EXPERIENCE",
      designer: "Sarah Johnson",
      designerImage: "/placeholder.svg?height=40&width=40&text=SJ",
      company: "GreenCart",
      companyLogo: "/placeholder.svg?height=40&width=40&text=GC",
      image:
        "https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      likes: 187,
      views: 0.9,
      color: "#4ECDC4", // Green
      category: "Web Design",
      featured: true,
      stats: [
        { label: "Cart Abandonment", value: "-24%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Avg. Order Value", value: "+15%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Repeat Purchases", value: "+42%", icon: <Users className="h-4 w-4" /> },
      ],
      achievement:
        "Redesigned checkout process reduced cart abandonment by 24% and increased average order value by 15% through sustainable product recommendations.",
    },
    {
      id: 6,
      title: "FOOD DELIVERY APP EXPERIENCE",
      designer: "Emma Thompson",
      designerImage: "/placeholder.svg?height=40&width=40&text=ET",
      company: "QuickBite",
      companyLogo: "/placeholder.svg?height=40&width=40&text=QB",
      image:
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1981&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      likes: 231,
      views: 1.1,
      color: "#FFD166", // Yellow
      category: "Product Design",
      featured: true,
      stats: [
        { label: "Delivery Time", value: "-18%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "User Satisfaction", value: "+27%", icon: <TrendingUp className="h-4 w-4" /> },
        { label: "Order Frequency", value: "+35%", icon: <Users className="h-4 w-4" /> },
      ],
      achievement:
        "Streamlined ordering process and improved restaurant discovery, resulting in 35% increase in order frequency and 27% higher user satisfaction scores.",
    },
  ]

  const categories = ["All", "UI/UX", "Web Design", "Product Design", "Branding"]

  const filteredProjects = showcaseProjects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory
    return matchesCategory
  })

  const featuredProjects = filteredProjects.filter((project) => project.featured)

  // Process steps
  const processSteps = [
    {
      number: "01",
      title: "ACCEPT A BRIEF",
      description: "Choose from our collection of real-world design briefs that match your interests and skill level.",
      color: "#FF6B6B", // Pink
    },
    {
      number: "02",
      title: "DESIGN YOUR SOLUTION",
      description: "Work on your design solution, documenting your process and decisions along the way.",
      color: "#FFD166", // Yellow
    },
    {
      number: "03",
      title: "SUBMIT YOUR WORK",
      description: "Upload your completed design and case study to be featured in our showcase.",
      color: "#4ECDC4", // Green
    },
  ]

  return (
    <Layout>
      {/* Hero Section - Changed background to off-red cream color */}
      <section className="w-full py-16 md:py-28 bg-[#FF6B6B] text-white dark:bg-black border-b-4 border-black dark:border-[#E0E0E0]">
        <div className="container px-4 md:px-6">
          <Reveal className="flex flex-col items-center justify-center space-y-6 text-center">
            <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
              SHOWCASE
            </div>
            <div className="space-y-4">
              <h1 className="text-5xl font-black tracking-tight sm:text-6xl font-mono uppercase text-white">
                EXCEPTIONAL DESIGN WORK
              </h1>
              <p className="max-w-[900px] text-xl font-mono text-white">
                Browse outstanding work from designers who've tackled real briefs. See how they solve authentic design
                challenges and deliver measurable results.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 justify-center mt-8">
              <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]">
                BROWSE FEATURED WORK
              </Button>
              <Button
                variant="outline"
                className="bg-transparent text-black hover:bg-black hover:text-white rounded-none border-2 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]"
              >
                SUBMIT YOUR WORK
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Process Steps Section - Removed arrow down icons */}
      <section className="w-full py-12 md:py-16 bg-cream dark:bg-black border-b-4 border-black dark:border-[#E0E0E0]">
        <div className="container px-4 md:px-6">
          <Reveal className="text-center mb-12">
            <h2 className="text-3xl font-black font-mono uppercase dark:text-[#E0E0E0]">HOW IT WORKS</h2>
            <p className="mt-2 text-lg font-mono max-w-2xl mx-auto dark:text-[#E0E0E0]">
              From brief to showcase, here's how designers create portfolio-worthy work
            </p>
          </Reveal>

          <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {processSteps.map((step, index) => (
              <RevealItem key={index} className="flex flex-col items-center text-center">
                <div
                  className="w-20 h-20 flex items-center justify-center border-4 border-black dark:border-[#E0E0E0] mb-4"
                  style={{ backgroundColor: step.color }}
                >
                  <span className="font-mono font-black text-2xl dark:text-[#121212]">{step.number}</span>
                </div>
                <h3 className="text-xl font-black font-mono mb-2 dark:text-[#E0E0E0]">{step.title}</h3>
                <p className="font-mono text-sm mb-4 dark:text-[#E0E0E0]">{step.description}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="w-full py-16 md:py-24 bg-cream dark:bg-black">
        <div className="container px-4 md:px-6">
          <Reveal className="flex items-center justify-between mb-12">
            <div>
              <div className="inline-block bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] px-4 py-1 text-lg font-mono font-bold mb-2 rotate-1">
                SUCCESS STORIES
              </div>
              <h2 className="text-3xl font-black font-mono dark:text-[#E0E0E0]">FEATURED WORK</h2>
            </div>
            <div className="flex flex-wrap gap-4 justify-center">
              {categories.map((category, index) => (
                <Button
                  key={index}
                  variant={category === activeCategory ? "default" : "outline"}
                  className={`rounded-none border-2 border-black dark:border-[#E0E0E0] font-mono text-sm ${
                    category === activeCategory
                      ? "bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] hover:bg-cream dark:hover:bg-[#121212] hover:text-black dark:hover:text-[#E0E0E0]"
                      : "bg-cream dark:bg-[#1E1E1E] text-black dark:text-[#E0E0E0] hover:bg-black dark:hover:bg-[#E0E0E0] hover:text-white dark:hover:text-[#121212]"
                  } transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[2px_2px_0px_0px_rgba(224,224,224,0.8)]`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </Reveal>

          {filteredProjects.length === 0 ? (
            <Reveal className="text-center py-12 border-4 border-black dark:border-[#E0E0E0] bg-cream dark:bg-[#1E1E1E]">
              <h3 className="text-xl font-black font-mono mb-2 dark:text-[#E0E0E0]">NO PROJECTS FOUND</h3>
              <p className="font-mono mb-6 dark:text-[#E0E0E0]">
                We couldn't find any projects matching your current filters.
              </p>
              <Button
                onClick={() => {
                  setActiveCategory("All")
                }}
                className="bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] hover:bg-cream dark:hover:bg-[#121212] hover:text-black dark:hover:text-[#E0E0E0] rounded-none border-2 border-black dark:border-[#E0E0E0] font-mono"
              >
                Reset Filters
              </Button>
            </Reveal>
          ) : (
            <RevealGroup className="grid grid-cols-1 gap-12">
              {featuredProjects.map((project) => (
                <RevealItem key={project.id}>
                  <div
                    className="border-4 border-black dark:border-[#E0E0E0] overflow-hidden"
                    style={{ backgroundColor: project.color }}
                  >
                    <div className="p-8">
                      <div className="flex flex-col md:flex-row gap-8 items-start">
                        {/* Project Info */}
                        <div className="md:w-2/3">
                          <div className="flex items-center gap-4 mb-6">
                            <div className="h-16 w-16 border-2 border-black dark:border-[#E0E0E0] overflow-hidden bg-white">
                              <Image
                                src={project.designerImage || "/placeholder.svg"}
                                alt={project.designer}
                                width={64}
                                height={64}
                                className="w-full h-full object-cover filter grayscale"
                              />
                            </div>
                            <div>
                              <h3 className="font-mono font-bold text-lg dark:text-[#121212]">{project.designer}</h3>
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-mono dark:text-[#121212]">{project.category}</span>
                                <span className="text-sm font-mono dark:text-[#121212]">•</span>
                                <div className="flex items-center gap-1">
                                  <Heart className="h-3 w-3 dark:text-[#121212]" />
                                  <span className="text-sm font-mono dark:text-[#121212]">{project.likes}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <h2 className="text-3xl font-black font-mono mb-4 dark:text-[#121212]">{project.title}</h2>

                          <div className="flex items-center gap-3 mb-6">
                            <div className="h-10 w-10 border-2 border-black dark:border-[#E0E0E0] bg-white flex items-center justify-center">
                              <Image
                                src={project.companyLogo || "/placeholder.svg"}
                                alt={project.company}
                                width={24}
                                height={24}
                                className="w-6 h-6 object-cover filter grayscale"
                              />
                            </div>
                            <span className="font-mono font-bold dark:text-[#121212]">{project.company}</span>
                          </div>

                          <div className="mb-8">
                            <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 mb-4">
                              <Award className="h-4 w-4" />
                              <span className="font-mono text-sm font-bold">KEY ACHIEVEMENT</span>
                            </div>
                            <p className="font-mono text-lg dark:text-[#121212]">{project.achievement}</p>
                          </div>

                          <Link href={`/showcase/${project.id}`}>
                            <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono font-bold px-6 py-3 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]">
                              VIEW CASE STUDY <ArrowRight className="ml-2 h-4 w-4" />
                            </Button>
                          </Link>
                        </div>

                        {/* Stats */}
                        <div className="md:w-1/3 bg-white border-2 border-black p-6">
                          <h4 className="font-mono font-bold text-lg mb-4 uppercase">Results</h4>
                          <div className="space-y-6">
                            {project.stats.map((stat, i) => (
                              <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                  <div className="h-8 w-8 flex items-center justify-center border-2 border-black">
                                    {stat.icon}
                                  </div>
                                  <span className="font-mono">{stat.label}</span>
                                </div>
                                <span className="font-mono font-bold text-xl">{stat.value}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          )}

          {filteredProjects.length > 0 && (
            <div className="flex justify-center mt-12">
              <Button
                className="bg-black dark:bg-[#E0E0E0] text-white dark:text-[#121212] hover:bg-cream dark:hover:bg-[#121212] hover:text-black dark:hover:text-[#E0E0E0] rounded-none border-4 border-black dark:border-[#E0E0E0] font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)] dark:hover:shadow-[2px_2px_0px_0px_rgba(224,224,224,0.8)]"
                onClick={() => alert("Discovering more amazing design work...")}
              >
                EXPLORE MORE WORK
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Hiring Designers Section - Updated CTA with complementary color */}
      <section className="w-full py-12 md:py-24 bg-[#FFD166] border-t-4 border-b-4 border-black dark:border-[#E0E0E0]">
        <div className="container px-4 md:px-6">
          <Reveal className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-2/3">
              <div className="space-y-4">
                <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold rotate-2">
                  HIRING DESIGNERS?
                </div>
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl font-mono uppercase">
                  FIND DESIGNERS WHO
                  <br />
                  SOLVE REAL PROBLEMS
                </h2>
                <p className="font-mono text-lg">
                  Our showcase features designers who've proven their skills on authentic briefs. Connect with talent
                  that has demonstrated practical problem-solving abilities.
                </p>

                <div className="space-y-4 mt-6">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 flex items-center justify-center border-2 border-black bg-cream shrink-0 mt-1">
                      <span className="font-mono font-bold">1</span>
                    </div>
                    <p className="font-mono">
                      <span className="font-bold">Browse real solutions</span> to see how designers think and execute
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 flex items-center justify-center border-2 border-black bg-cream shrink-0 mt-1">
                      <span className="font-mono font-bold">2</span>
                    </div>
                    <p className="font-mono">
                      <span className="font-bold">Contact designers</span> whose work aligns with your needs
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 flex items-center justify-center border-2 border-black bg-cream shrink-0 mt-1">
                      <span className="font-mono font-bold">3</span>
                    </div>
                    <p className="font-mono">
                      <span className="font-bold">Hire with confidence</span>, knowing they can tackle real challenges
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section with complementary color */}
            <div className="md:w-1/3">
              <div className="bg-[#FF6B6B] text-white p-8 border-4 border-black">
                <h3 className="font-mono font-black text-2xl mb-4">CONNECT WITH TOP DESIGN TALENT</h3>
                <p className="font-mono mb-6">
                  Get early access to our recruiter platform and find designers who have proven their skills on real
                  briefs.
                </p>
                <div className="space-y-4">
                  <input
                    type="email"
                    placeholder="Your Email"
                    className="w-full p-3 border-2 border-black bg-white text-black font-mono placeholder:text-gray-500"
                  />
                  <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono font-bold py-3 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,0.8)]">
                    JOIN WAITLIST
                  </Button>
                </div>
                <p className="font-mono text-xs mt-4">
                  We'll notify you when our recruiter platform launches. No spam, ever.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
