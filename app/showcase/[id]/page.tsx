import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Heart, Share2, Award, TrendingUp, Users, Star, ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import Layout from "@/components/layout"

// This would normally come from a database
const getProjectById = (id: string) => {
  const projects = [
    {
      id: "1",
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
      description:
        "PayQuick approached me to redesign their mobile app with a focus on improving user engagement and reducing drop-off rates. The existing app had a complex navigation structure and users were struggling to complete basic payment tasks.",
      challenge:
        "The main challenge was to simplify the payment flow while maintaining all the necessary security features and compliance requirements. Additionally, the app needed to appeal to both tech-savvy users and those less familiar with digital banking.",
      process: [
        {
          title: "Research & Discovery",
          description:
            "Conducted user interviews, analyzed app analytics, and reviewed competitor apps to identify pain points and opportunities for improvement.",
        },
        {
          title: "Information Architecture",
          description:
            "Restructured the app navigation to create a more intuitive flow, reducing the number of steps required to complete common tasks.",
        },
        {
          title: "UI Design",
          description:
            "Created a clean, modern interface with clear visual hierarchy and consistent design patterns to improve usability.",
        },
        {
          title: "Usability Testing",
          description:
            "Conducted multiple rounds of testing with real users to validate design decisions and make iterative improvements.",
        },
      ],
      solution:
        "The redesigned app features a streamlined payment flow that reduced the number of steps from 7 to 3, while maintaining all security requirements. A new dashboard provides users with a clear overview of their finances, and personalized insights help users make better financial decisions.",
      results:
        "After launching the redesigned app, PayQuick saw a 45% increase in user engagement, a 28% reduction in drop-off rates, and a 32% increase in conversion rates for premium features. The app store rating improved from 3.2 to 4.8 stars.",
      testimonial: {
        quote:
          "Alex's redesign transformed our app from a functional tool to an engaging financial companion for our users. The results speak for themselves - higher engagement, better retention, and significantly improved user satisfaction.",
        author: "Sarah Williams",
        role: "Product Director at PayQuick",
      },
      mockups: [
        "/placeholder.svg?height=600&width=300&text=Mockup+1",
        "/placeholder.svg?height=600&width=300&text=Mockup+2",
        "/placeholder.svg?height=600&width=300&text=Mockup+3",
      ],
    },
    {
      id: "2",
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
      description:
        "GreenCart wanted to revamp their e-commerce platform to better communicate their eco-friendly values while improving conversion rates and customer retention.",
      challenge:
        "The main challenge was balancing the need for a seamless shopping experience with educating customers about sustainable products and practices. The existing site had high cart abandonment rates and low average order values.",
      process: [
        {
          title: "User Research",
          description:
            "Conducted surveys and interviews with existing customers to understand their motivations and pain points when shopping for eco-friendly products.",
        },
        {
          title: "Competitive Analysis",
          description:
            "Analyzed both eco-focused and mainstream e-commerce platforms to identify best practices and opportunities for differentiation.",
        },
        {
          title: "Wireframing & Prototyping",
          description:
            "Created low and high-fidelity prototypes focusing on the product discovery and checkout processes.",
        },
        {
          title: "User Testing",
          description:
            "Conducted usability tests with target users to refine the design and ensure it met both business and user needs.",
        },
      ],
      solution:
        "The redesigned platform features a streamlined checkout process, personalized sustainable product recommendations, and clear communication of environmental impact throughout the shopping journey.",
      results:
        "After implementation, GreenCart saw a 24% reduction in cart abandonment, a 15% increase in average order value, and a 42% increase in repeat purchases within the first three months.",
      testimonial: {
        quote:
          "Sarah's redesign perfectly balanced our eco-conscious mission with a frictionless shopping experience. Our customers now find it easier to make sustainable choices, and our business metrics have improved significantly.",
        author: "Michael Green",
        role: "CEO at GreenCart",
      },
      mockups: [
        "/placeholder.svg?height=600&width=800&text=Homepage",
        "/placeholder.svg?height=600&width=800&text=Product+Page",
        "/placeholder.svg?height=600&width=800&text=Checkout",
      ],
    },
    {
      id: "6",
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
      description:
        "QuickBite needed to redesign their food delivery app to compete with larger players in the market. They wanted to focus on speed, personalization, and local restaurant discovery.",
      challenge:
        "The main challenges were reducing the time from app open to order completion, improving restaurant discovery for users with different preferences, and creating a more engaging experience that would increase order frequency.",
      process: [
        {
          title: "Competitive Analysis",
          description:
            "Analyzed leading food delivery apps to identify strengths, weaknesses, and opportunities for differentiation.",
        },
        {
          title: "User Journey Mapping",
          description:
            "Created detailed user journeys to identify friction points in the ordering process and opportunities for improvement.",
        },
        {
          title: "Design System Creation",
          description:
            "Developed a comprehensive design system to ensure consistency across the app and enable faster iterations.",
        },
        {
          title: "Prototyping & Testing",
          description:
            "Created interactive prototypes and conducted usability testing with frequent food delivery app users.",
        },
      ],
      solution:
        "The redesigned app features a personalized home screen, streamlined checkout process, improved restaurant discovery with AI-powered recommendations, and a redesigned tracking experience.",
      results:
        "After launching the redesigned app, QuickBite saw an 18% reduction in average delivery time, a 27% increase in user satisfaction scores, and a 35% increase in order frequency among existing users.",
      testimonial: {
        quote:
          "Emma's redesign transformed our app from an also-ran to a category leader. The focus on personalization and local discovery has resonated strongly with our users, and the business results have exceeded our expectations.",
        author: "David Lee",
        role: "Product Lead at QuickBite",
      },
      mockups: [
        "/placeholder.svg?height=600&width=300&text=Home+Screen",
        "/placeholder.svg?height=600&width=300&text=Restaurant+Page",
        "/placeholder.svg?height=600&width=300&text=Order+Tracking",
      ],
    },
  ]

  return projects.find((project) => project.id === id)
}

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = getProjectById(params.id)

  if (!project) {
    return (
      <Layout>
        <div className="container py-12">
          <h1 className="text-2xl font-bold">Project not found</h1>
          <Link href="/showcase" className="text-blue-500 hover:underline">
            Back to showcase
          </Link>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="w-full py-12 md:py-20 bg-[#FFD166] border-b-4 border-black">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <Link href="/showcase" className="inline-flex items-center gap-2 font-mono text-black mb-6 hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to showcase
            </Link>

            <div className="flex items-center gap-4 mb-6">
              <div className="h-16 w-16 border-2 border-black overflow-hidden bg-white">
                <Image
                  src={project.designerImage || "/placeholder.svg"}
                  alt={project.designer}
                  width={64}
                  height={64}
                  className="w-full h-full object-cover filter grayscale"
                />
              </div>
              <div>
                <h3 className="font-mono font-bold text-lg">{project.designer}</h3>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-mono">{project.category}</span>
                </div>
              </div>
            </div>

            <h1 className="text-4xl md:text-5xl font-black font-mono mb-6">{project.title}</h1>

            <div className="flex items-center gap-3 mb-8">
              <div className="h-10 w-10 border-2 border-black bg-white flex items-center justify-center">
                <Image
                  src={project.companyLogo || "/placeholder.svg"}
                  alt={project.company}
                  width={24}
                  height={24}
                  className="w-6 h-6 object-cover filter grayscale"
                />
              </div>
              <span className="font-mono font-bold">{project.company}</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono">
                <Heart className="h-4 w-4 mr-2" /> Like ({project.likes})
              </Button>
              <Button
                variant="outline"
                className="bg-transparent text-black hover:bg-black hover:text-white rounded-none border-2 border-black font-mono"
              >
                <Share2 className="h-4 w-4 mr-2" /> Share
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Achievement */}
      <section className="w-full py-12 bg-cream border-b-4 border-black">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-black text-white px-3 py-1 mb-4">
              <Award className="h-4 w-4" />
              <span className="font-mono text-sm font-bold">KEY ACHIEVEMENT</span>
            </div>
            <p className="font-mono text-xl md:text-2xl">{project.achievement}</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {project.stats.map((stat, i) => (
                <div key={i} className="bg-white border-2 border-black p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="h-8 w-8 flex items-center justify-center border-2 border-black">{stat.icon}</div>
                    <span className="font-mono">{stat.label}</span>
                  </div>
                  <span className="font-mono font-bold text-3xl">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="w-full py-12 bg-cream">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="space-y-12">
              {/* Overview */}
              <div>
                <h2 className="text-2xl font-black font-mono mb-4 uppercase">Overview</h2>
                <p className="font-mono text-lg">{project.description}</p>
              </div>

              {/* Challenge */}
              <div>
                <h2 className="text-2xl font-black font-mono mb-4 uppercase">The Challenge</h2>
                <p className="font-mono text-lg">{project.challenge}</p>
              </div>

              {/* Process */}
              <div>
                <h2 className="text-2xl font-black font-mono mb-6 uppercase">Design Process</h2>
                <div className="space-y-8">
                  {project.process.map((step, i) => (
                    <div key={i} className="flex gap-6">
                      <div className="h-12 w-12 flex-shrink-0 flex items-center justify-center border-2 border-black font-mono font-bold text-lg">
                        {i + 1}
                      </div>
                      <div>
                        <h3 className="font-mono font-bold text-lg mb-2">{step.title}</h3>
                        <p className="font-mono">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mockups */}
              <div>
                <h2 className="text-2xl font-black font-mono mb-6 uppercase">Design Solution</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {project.mockups.map((mockup, i) => (
                    <div key={i} className="border-2 border-black overflow-hidden">
                      <Image
                        src={mockup || "/placeholder.svg"}
                        alt={`${project.title} mockup ${i + 1}`}
                        width={800}
                        height={600}
                        className="w-full h-auto filter grayscale"
                      />
                    </div>
                  ))}
                </div>
                <p className="font-mono text-lg mt-8">{project.solution}</p>
              </div>

              {/* Results */}
              <div>
                <h2 className="text-2xl font-black font-mono mb-4 uppercase">Results</h2>
                <p className="font-mono text-lg">{project.results}</p>
              </div>

              {/* Testimonial */}
              <div className="bg-black text-white p-8 border-l-4 border-[#FF6B6B]">
                <p className="font-mono text-xl italic mb-4">"{project.testimonial.quote}"</p>
                <div>
                  <p className="font-mono font-bold">{project.testimonial.author}</p>
                  <p className="font-mono text-sm">{project.testimonial.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next Steps */}
      <section className="w-full py-12 bg-[#FFD166] border-t-4 border-black">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-black font-mono mb-6 uppercase">Explore More Work</h2>
            <div className="flex flex-col md:flex-row gap-6">
              <Link href="/showcase" className="flex-1">
                <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono font-bold py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]">
                  BACK TO SHOWCASE
                </Button>
              </Link>
              <Link href="/briefs" className="flex-1">
                <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-2 border-black font-mono font-bold py-6 transition-all hover:-translate-y-1 hover:shadow-[2px_2px_0px_0px_rgba(0,0,0)]">
                  BROWSE BRIEFS <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}
