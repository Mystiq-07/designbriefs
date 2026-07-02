"use client"

import Link from "next/link"
import Image from "next/image"
import { BookOpen, Video, FileText, Lightbulb, ExternalLink, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import Layout from "@/components/layout"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export default function ResourcesPage() {
  const articles = [
    {
      id: 1,
      title: "How to Create a Case Study That Impresses Recruiters",
      excerpt:
        "Learn the key components of a compelling case study that showcases your design thinking and problem-solving skills.",
      author: "Sarah Johnson",
      authorImage:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      readTime: "8 min read",
      category: "Case Studies",
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      color: "#FF6B6B", // Pink
    },
    {
      id: 2,
      title: "Understanding Design Briefs: A Comprehensive Guide",
      excerpt:
        "Breaking down the anatomy of a design brief and how to extract the most important information to guide your work.",
      author: "Michael Chen",
      authorImage:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      readTime: "12 min read",
      category: "Design Process",
      image:
        "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      color: "#FFD166", // Yellow
    },
    {
      id: 3,
      title: "Portfolio Tips: Showcasing Your Process, Not Just Final Designs",
      excerpt:
        "Why showing your design process is crucial and how to effectively document your journey from concept to completion.",
      author: "Emma Rodriguez",
      authorImage:
        "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      readTime: "10 min read",
      category: "Portfolios",
      image:
        "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      color: "#4ECDC4", // Green
    },
  ]

  const videos = [
    {
      id: 1,
      title: "Tackling a Real-World UX Design Brief",
      duration: "24:15",
      creator: "Design Academy",
      thumbnail:
        "https://images.unsplash.com/photo-1551650975-87deedd944c3?q=80&w=1974&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      color: "#FFD166", // Yellow
    },
    {
      id: 2,
      title: "How to Present Your Design Work to Clients",
      duration: "18:42",
      creator: "Design Mastery",
      thumbnail:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop&cs=tinysrgb&fm=jpg&monochrome=1",
      color: "#FF6B6B", // Pink
    },
    {
      id: 3,
      title: "Creating a Design System from a Brief",
      duration: "32:07",
      creator: "UI Breakdown",
      thumbnail: "/placeholder.svg?height=400&width=600&text=Design+System+Video",
      color: "#FF6B6B", // Red
    },
  ]

  const templates = [
    {
      id: 1,
      title: "Case Study Documentation Template",
      format: "Figma",
      description: "A comprehensive template for documenting your design process and decisions.",
      image: "/placeholder.svg?height=300&width=400&text=Case+Study+Template",
      color: "#4ECDC4", // Green
    },
    {
      id: 2,
      title: "User Research Framework",
      format: "PDF",
      description: "A structured approach to conducting and documenting user research for your brief.",
      image: "/placeholder.svg?height=300&width=400&text=Research+Framework",
      color: "#FFD166", // Yellow
    },
    {
      id: 3,
      title: "Design Presentation Deck",
      format: "Figma",
      description: "A professional template for presenting your design solutions to clients or in your portfolio.",
      image: "/placeholder.svg?height=300&width=400&text=Presentation+Deck",
      color: "#FF6B6B", // Pink instead of Purple
    },
  ]

  return (
    <Layout>
      <section className="w-full py-12 md:py-24 bg-[#FF6B6B] border-b-4 border-black">
        <div className="container px-4 md:px-6">
          <Reveal className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
              TOOLS FOR SUCCESS
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tight sm:text-5xl font-mono uppercase">
                RESOURCES TO ELEVATE
                <br />
                YOUR DESIGN CAREER
              </h1>
              <p className="max-w-[900px] text-xl font-mono">
                Practical guides, tutorials, and templates to help you tackle design briefs and build a standout
                portfolio.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full py-12 md:py-16">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="articles" className="w-full">
            <TabsList className="w-full grid grid-cols-3 max-w-md mx-auto mb-8 rounded-none border-4 border-black bg-[#FFFAF0] p-0 font-mono">
              <TabsTrigger
                value="articles"
                className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3 flex items-center gap-2"
              >
                <BookOpen className="h-4 w-4" /> ARTICLES
              </TabsTrigger>
              <TabsTrigger
                value="videos"
                className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3 flex items-center gap-2"
              >
                <Video className="h-4 w-4" /> VIDEOS
              </TabsTrigger>
              <TabsTrigger
                value="templates"
                className="rounded-none data-[state=active]:bg-black data-[state=active]:text-white py-3 flex items-center gap-2"
              >
                <FileText className="h-4 w-4" /> TEMPLATES
              </TabsTrigger>
            </TabsList>

            <TabsContent value="articles" className="space-y-8">
              <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map((article) => (
                  <RevealItem
                    key={article.id}
                    className="border-4 border-black overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                    style={{ backgroundColor: article.color }}
                  >
                    <div className="relative">
                      <Image
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover filter grayscale"
                      />
                      <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 font-mono text-xs">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-6 bg-[#FFFAF0]">
                      <h2 className="text-xl font-black font-mono mb-3">{article.title}</h2>
                      <p className="font-mono text-sm mb-4 line-clamp-3">{article.excerpt}</p>

                      <div className="flex items-center justify-between mt-4 pt-4 border-t-2 border-black">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 border-2 border-black overflow-hidden">
                            <Image
                              src={article.authorImage || "/placeholder.svg"}
                              alt={article.author}
                              width={32}
                              height={32}
                              className="w-full h-full object-cover filter grayscale"
                            />
                          </div>
                          <div>
                            <p className="text-xs font-mono font-bold">{article.author}</p>
                            <p className="text-xs font-mono">{article.readTime}</p>
                          </div>
                        </div>

                        <Link href={`/resources/articles/${article.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-none border-2 border-black font-mono text-xs bg-[#FFFAF0] hover:bg-black hover:text-white transition-all"
                            onClick={() => alert(`Reading article: ${article.title}`)}
                          >
                            READ ARTICLE
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <div className="flex justify-center mt-8">
                <Link href="/resources/articles">
                  <Button
                    className="bg-black text-white hover:bg-[#FFFAF0] hover:text-black rounded-none border-4 border-black font-mono font-bold px-8 py-4 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                    onClick={() => alert("Exploring all design articles...")}
                  >
                    EXPLORE ALL ARTICLES <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="videos" className="space-y-8">
              <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {videos.map((video) => (
                  <RevealItem
                    key={video.id}
                    className="border-4 border-black overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                    style={{ backgroundColor: video.color }}
                  >
                    <div className="relative">
                      <Image
                        src={video.thumbnail || "/placeholder.svg"}
                        alt={video.title}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover filter grayscale"
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="h-16 w-16 bg-black bg-opacity-75 rounded-full flex items-center justify-center">
                          <div className="h-14 w-14 border-2 border-white rounded-full flex items-center justify-center">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="24"
                              height="24"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <polygon points="5 3 19 12 5 21 5 3"></polygon>
                            </svg>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-0 right-0 bg-black text-white px-3 py-1 font-mono text-xs">
                        {video.duration}
                      </div>
                    </div>

                    <div className="p-6 bg-[#FFFAF0]">
                      <h2 className="text-xl font-black font-mono mb-3">{video.title}</h2>
                      <p className="font-mono text-sm">By {video.creator}</p>

                      <div className="flex justify-end mt-4 pt-4 border-t-2 border-black">
                        <Link href={`/resources/videos/${video.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-none border-2 border-black font-mono text-xs bg-[#FFFAF0] hover:bg-black hover:text-white transition-all"
                            onClick={() => alert(`Watching video: ${video.title}`)}
                          >
                            WATCH VIDEO
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <div className="flex justify-center mt-8">
                <Link href="/resources/videos">
                  <Button
                    className="bg-black text-white hover:bg-[#FFFAF0] hover:text-black rounded-none border-4 border-black font-mono font-bold px-8 py-4 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                    onClick={() => alert("Exploring all design tutorials...")}
                  >
                    EXPLORE ALL VIDEOS <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </TabsContent>

            <TabsContent value="templates" className="space-y-8">
              <RevealGroup className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {templates.map((template) => (
                  <RevealItem
                    key={template.id}
                    className="border-4 border-black overflow-hidden transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                    style={{ backgroundColor: template.color }}
                  >
                    <div className="relative">
                      <Image
                        src={template.image || "/placeholder.svg"}
                        alt={template.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover filter grayscale"
                      />
                      <div className="absolute top-0 right-0 bg-black text-white px-3 py-1 font-mono text-xs">
                        {template.format}
                      </div>
                    </div>

                    <div className="p-6 bg-[#FFFAF0]">
                      <h2 className="text-xl font-black font-mono mb-3">{template.title}</h2>
                      <p className="font-mono text-sm mb-4">{template.description}</p>

                      <div className="flex justify-end mt-4 pt-4 border-t-2 border-black">
                        <Link href={`/resources/templates/${template.id}`}>
                          <Button
                            variant="outline"
                            size="sm"
                            className="rounded-none border-2 border-black font-mono text-xs bg-[#FFFAF0] hover:bg-black hover:text-white transition-all flex items-center gap-1"
                            onClick={() => alert(`Downloading template: ${template.title}`)}
                          >
                            DOWNLOAD <ExternalLink className="h-3 w-3" />
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <div className="flex justify-center mt-8">
                <Link href="/resources/templates">
                  <Button
                    className="bg-black text-white hover:bg-[#FFFAF0] hover:text-black rounded-none border-4 border-black font-mono font-bold px-8 py-4 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                    onClick={() => alert("Exploring all design templates...")}
                  >
                    EXPLORE ALL TEMPLATES <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-[#4ECDC4] border-t-4 border-b-4 border-black">
        <div className="container px-4 md:px-6">
          <Reveal className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/2">
              <div className="space-y-4">
                <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold rotate-2">
                  EXPERT ADVICE
                </div>
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl font-mono uppercase">
                  STRATEGIES FOR
                  <br />
                  DESIGN SUCCESS
                </h2>

                <div className="space-y-6 mt-6">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 flex items-center justify-center border-2 border-black bg-[#FFFAF0] shrink-0 mt-1">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-lg mb-1">Understand the Business Goals</h3>
                      <p className="font-mono">
                        Look beyond the visual requirements to understand the underlying business objectives and user
                        needs that drive the brief.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 flex items-center justify-center border-2 border-black bg-[#FFFAF0] shrink-0 mt-1">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-lg mb-1">Document Your Journey</h3>
                      <p className="font-mono">
                        Capture your process from research to final design. Your thinking and iterations are just as
                        valuable as the final product.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 flex items-center justify-center border-2 border-black bg-[#FFFAF0] shrink-0 mt-1">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-mono font-bold text-lg mb-1">Seek Clarification Early</h3>
                      <p className="font-mono">
                        Don't hesitate to ask questions about unclear aspects of the brief. It demonstrates critical
                        thinking and thoroughness.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:w-1/2">
              <div className="relative">
                <div className="absolute inset-0 border-4 border-black bg-[#FFD166] rotate-3 translate-x-4 translate-y-4"></div>
                <div className="relative border-4 border-black overflow-hidden -rotate-2">
                  <Image
                    src="/placeholder.svg?height=600&width=500&text=Designer+Working+on+Brief"
                    alt="Designer working on a brief"
                    width={500}
                    height={600}
                    className="object-cover filter grayscale"
                  />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full py-12 md:py-24 bg-[#FFD166]">
        <div className="container px-4 md:px-6">
          <Reveal className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
              START YOUR JOURNEY
            </div>
            <div className="space-y-2">
              <h2 className="text-4xl font-black tracking-tight sm:text-5xl font-mono uppercase">
                READY TO BUILD A
                <br />
                PORTFOLIO THAT STANDS OUT?
              </h2>
              <p className="max-w-[900px] text-xl font-mono">
                Apply what you've learned by tackling real design briefs and creating authentic case studies.
              </p>
            </div>
            <div className="flex flex-col gap-4 min-[400px]:flex-row mt-6">
              <Link href="/briefs">
                <Button
                  size="lg"
                  className="bg-black text-white hover:bg-[#FFFAF0] hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                  onClick={() => alert("Finding your next design challenge...")}
                >
                  FIND A DESIGN BRIEF <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/sign-up">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-[#FFFAF0] rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]"
                  onClick={() => alert("Creating your design briefs account...")}
                >
                  JOIN OUR COMMUNITY
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </Layout>
  )
}
