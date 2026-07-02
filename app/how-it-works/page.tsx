"use client"

import Link from "next/link"
import Image from "next/image"
import { Briefcase, ArrowRight, CheckCircle, Star, Zap, Users, MessageSquare, Award } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Reveal, RevealGroup, RevealItem } from "@/components/reveal"

export default function HowItWorksPage() {
  const steps = [
    {
      number: "01",
      title: "BROWSE & CHOOSE A BRIEF",
      description:
        "Explore our collection of real design briefs from actual companies. Find one that matches your interests and skill level.",
      icon: <Briefcase className="h-8 w-8" />,
      color: "#FF6B6B",
    },
    {
      number: "02",
      title: "ACCEPT THE CHALLENGE",
      description:
        "Commit to the brief and get access to all resources, requirements, and background information you need to start working.",
      icon: <CheckCircle className="h-8 w-8" />,
      color: "#FFD166",
    },
    {
      number: "03",
      title: "DESIGN YOUR SOLUTION",
      description:
        "Work on your design solution following the brief requirements. Use your creativity and skills to solve the real-world problem presented in the brief.",
      icon: <Star className="h-8 w-8" />,
      color: "#4ECDC4",
    },
    {
      number: "04",
      title: "SUBMIT YOUR WORK",
      description:
        "Upload your final design solution along with your process documentation. Make sure to explain your design decisions.",
      icon: <Zap className="h-8 w-8" />,
      color: "#FF6B6B",
    },
    {
      number: "05",
      title: "GET FEEDBACK",
      description:
        "Receive community feedback for free, or upgrade to premium for expert feedback directly from the company's design team.",
      icon: <MessageSquare className="h-8 w-8" />,
      color: "#FFD166",
    },
    {
      number: "06",
      title: "ADD TO YOUR PORTFOLIO",
      description:
        "Use your completed brief as a powerful portfolio piece that showcases your ability to solve real business problems.",
      icon: <Award className="h-8 w-8" />,
      color: "#4ECDC4",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen bg-[#FFFAF0]">
      <header className="px-4 lg:px-6 h-20 flex items-center justify-between border-b-4 border-black sticky top-0 z-50 bg-[#FFFAF0]">
        <Link href="/" className="flex items-center gap-2 hover:scale-105 transition-transform">
          <div className="bg-black text-white p-2 rounded-none">
            <Briefcase className="h-6 w-6" />
          </div>
          <span className="font-mono font-black text-xl uppercase tracking-tight">design briefs</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link
            href="/briefs"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] transition-colors"
          >
            Browse Briefs
          </Link>
          <Link
            href="/how-it-works"
            className="text-sm font-mono font-bold text-[#FF6B6B] underline underline-offset-4 uppercase"
          >
            How It Works
          </Link>
          <Link
            href="/companies"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] transition-colors"
          >
            For Companies
          </Link>
          <Link
            href="/success-stories"
            className="text-sm font-mono font-bold hover:underline underline-offset-4 uppercase hover:text-[#FF6B6B] transition-colors"
          >
            Success Stories
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/sign-in">
            <Button
              variant="outline"
              size="sm"
              className="font-mono font-bold border-2 border-black rounded-none hover:bg-black hover:text-white transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
            >
              Sign In
            </Button>
          </Link>
          <Link href="/sign-up">
            <Button
              size="sm"
              className="font-mono font-bold bg-black text-white rounded-none border-2 border-black hover:bg-white hover:text-black transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
            >
              Sign Up
            </Button>
          </Link>
        </div>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#4ECDC4] border-b-4 border-black">
          <div className="container px-4 md:px-6">
            <Reveal className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
                HOW IT ALL WORKS
              </div>
              <div className="space-y-2">
                <h1 className="text-4xl font-black tracking-tight sm:text-5xl font-mono uppercase">
                  BUILD YOUR PORTFOLIO
                  <br />
                  WITH REAL BRIEFS
                </h1>
                <p className="max-w-[900px] text-xl font-mono">
                  Our platform connects aspiring designers with authentic briefs from real companies. Here's how you can
                  get started and level up your design career.
                </p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-b-4 border-black">
          <div className="container px-4 md:px-6">
            <RevealGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {steps.map((step, index) => (
                <RevealItem
                  key={index}
                  className="border-4 border-black p-6 hover:-translate-y-2 transition-all hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)]"
                  style={{ backgroundColor: step.color }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex h-16 w-16 items-center justify-center border-4 border-black bg-white">
                      {step.icon}
                    </div>
                    <div className="font-mono font-black text-4xl">{step.number}</div>
                  </div>
                  <h3 className="text-xl font-black font-mono mb-3">{step.title}</h3>
                  <p className="font-mono">{step.description}</p>
                </RevealItem>
              ))}
            </RevealGroup>

            <div className="flex justify-center mt-12">
              <Link href="/briefs">
                <Button className="bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                  BROWSE BRIEFS NOW <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#FFD166] border-b-4 border-black">
          <div className="container px-4 md:px-6">
            <Reveal className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
                FREEMIUM MODEL
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black tracking-tight sm:text-4xl font-mono uppercase">
                  FREE BRIEFS, PREMIUM FEEDBACK
                </h2>
                <p className="max-w-[900px] text-xl font-mono">
                  All briefs are free to access. Upgrade to premium for expert feedback directly from company designers.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <RevealItem className="border-4 border-black bg-white p-8 hover:-translate-y-2 transition-all hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)]">
                <div className="bg-[#4ECDC4] border-2 border-black px-4 py-1 inline-block font-mono font-bold mb-4">
                  FREE
                </div>
                <h3 className="text-3xl font-black font-mono mb-6">$0</h3>
                <ul className="space-y-4 mb-8">
                  {[
                    "Access to all design briefs",
                    "Community feedback",
                    "Basic resources",
                    "Portfolio showcase",
                    "Community support",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 font-mono">
                      <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#4ECDC4] shrink-0 mt-0.5">
                        <CheckCircle className="h-3 w-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                  GET STARTED
                </Button>
              </RevealItem>

              <RevealItem className="border-4 border-black bg-white p-8 hover:-translate-y-2 transition-all hover:shadow-[8px_8px_0px_0px_rgba(0,0,0)]">
                <div className="bg-[#FF6B6B] border-2 border-black px-4 py-1 inline-block font-mono font-bold mb-4">
                  PREMIUM
                </div>
                <h3 className="text-3xl font-black font-mono mb-6">
                  $19<span className="text-lg">/month</span>
                </h3>
                <ul className="space-y-4 mb-8">
                  {[
                    "Everything in Free",
                    "Expert feedback from company designers",
                    "Advanced resources & assets",
                    "Priority brief access",
                    "1-on-1 portfolio reviews",
                    "Job opportunity connections",
                  ].map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 font-mono">
                      <div className="h-6 w-6 flex items-center justify-center border-2 border-black bg-[#FF6B6B] shrink-0 mt-0.5">
                        <CheckCircle className="h-3 w-3" />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className="w-full bg-[#FF6B6B] text-black hover:bg-black hover:text-white rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-1 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]">
                  UPGRADE TO PREMIUM
                </Button>
              </RevealItem>
            </RevealGroup>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 border-b-4 border-black">
          <div className="container px-4 md:px-6">
            <Reveal className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <div className="space-y-4">
                  <div className="inline-block bg-[#4ECDC4] border-4 border-black px-4 py-1 text-lg font-mono font-bold rotate-2">
                    FREQUENTLY ASKED QUESTIONS
                  </div>
                  <h2 className="text-3xl font-black tracking-tight sm:text-4xl font-mono uppercase">
                    GOT QUESTIONS?
                    <br />
                    WE'VE GOT ANSWERS
                  </h2>
                  <p className="font-mono text-lg">
                    Everything you need to know about working with design briefs and building your portfolio.
                  </p>
                </div>

                <div className="mt-8 space-y-6">
                  {[
                    {
                      question: "Are these real company briefs?",
                      answer:
                        "Yes! All briefs on our platform come from actual companies and startups looking for fresh design perspectives.",
                    },
                    {
                      question: "Can I use these projects in my portfolio?",
                      answer:
                        "Absolutely. That's the whole point! These are real-world projects you can proudly showcase in your portfolio.",
                    },
                    {
                      question: "How does the feedback system work?",
                      answer:
                        "Free users get community feedback. Premium subscribers receive expert feedback directly from the company's design team.",
                    },
                    {
                      question: "Can I get hired through this platform?",
                      answer:
                        "While we don't guarantee employment, companies often notice exceptional submissions and may reach out with opportunities.",
                    },
                  ].map((faq, index) => (
                    <div key={index} className="border-4 border-black p-6">
                      <h3 className="font-mono font-bold text-lg mb-2">{faq.question}</h3>
                      <p className="font-mono">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:w-1/2">
                <div className="relative">
                  <div className="absolute inset-0 border-4 border-black bg-[#FF6B6B] rotate-3 translate-x-4 translate-y-4"></div>
                  <div className="relative border-4 border-black overflow-hidden -rotate-2">
                    <Image
                      src="/placeholder.svg?height=600&width=500&text=Designer+Working"
                      alt="Designer working on a brief"
                      width={500}
                      height={600}
                      className="object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-[#FFD166] p-4 border-4 border-black rotate-6">
                    <div className="flex items-center gap-2 font-mono font-bold">
                      <Users className="h-5 w-5 text-black" />
                      <span className="uppercase">Join our community</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-[#FF6B6B]">
          <div className="container px-4 md:px-6">
            <Reveal className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="inline-block bg-black text-white px-4 py-1 text-lg font-mono font-bold mb-2 rotate-2">
                GET STARTED TODAY
              </div>
              <div className="space-y-2">
                <h2 className="text-4xl font-black tracking-tight sm:text-5xl font-mono uppercase">
                  READY TO BUILD A PORTFOLIO
                  <br />
                  THAT STANDS OUT?
                </h2>
                <p className="max-w-[900px] text-xl font-mono">
                  Join thousands of designers creating authentic case studies with real briefs.
                </p>
              </div>
              <div className="flex flex-col gap-4 min-[400px]:flex-row mt-6">
                <Link href="/sign-up">
                  <Button
                    size="lg"
                    className="bg-black text-white hover:bg-white hover:text-black rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                  >
                    CREATE FREE ACCOUNT <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link href="/briefs">
                  <Button
                    size="lg"
                    variant="outline"
                    className="bg-white rounded-none border-4 border-black font-mono font-bold text-lg px-8 py-6 hover:bg-black hover:text-white transition-all hover:-translate-y-2 hover:shadow-[4px_4px_0px_0px_rgba(0,0,0)]"
                  >
                    BROWSE BRIEFS
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer className="flex flex-col gap-4 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t-4 border-black bg-[#FFFAF0]">
        <div className="bg-black text-white p-2 font-mono text-xs">© 2025 design briefs. All rights reserved.</div>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link href="/terms" className="text-xs font-mono font-bold hover:underline underline-offset-4">
            TERMS OF SERVICE
          </Link>
          <Link href="/privacy" className="text-xs font-mono font-bold hover:underline underline-offset-4">
            PRIVACY
          </Link>
        </nav>
      </footer>
    </div>
  )
}
