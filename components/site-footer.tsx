import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function SiteFooter() {
  return (
    <footer className="bg-black border-t-4 border-black">

      {/* CTA */}
      <div className="container px-4 md:px-6 py-16 text-center border-b border-white/10">
        <h2 className="text-4xl md:text-6xl font-black font-mono uppercase text-white mb-5 leading-none">
          Build the portfolio
          <br />
          you actually want.
        </h2>
        <p className="font-mono text-white/40 text-base mb-10 max-w-md mx-auto leading-relaxed">
          Stop explaining why your portfolio project is fictional. Work on something real.
        </p>
        <Link href="/briefs">
          <Button size="lg"
            className="bg-[#FF6B6B] text-black hover:bg-white hover:text-black rounded-none border-4 border-[#FF6B6B] hover:border-white font-mono font-bold text-base px-10 py-6 transition-all hover:-translate-y-1 group">
            Browse Briefs <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </div>

      {/* Footer links */}
      <div className="container px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-white text-black p-1.5 font-mono font-black text-sm">DB</div>
              <span className="font-mono font-black text-lg uppercase text-white">Designbriefs</span>
            </div>
            <p className="font-mono text-sm text-white/40 max-w-xs leading-relaxed">
              Real design challenges from real companies. Build a portfolio that gets you hired.
            </p>
          </div>

          <div>
            <h3 className="font-mono font-bold text-xs uppercase mb-4 tracking-widest text-white/30">Platform</h3>
            <ul className="space-y-2 font-mono text-sm text-white/50">
              <li><Link href="/briefs" className="hover:text-white transition-colors">Browse Briefs</Link></li>
              <li><Link href="/showcase" className="hover:text-white transition-colors">Showcase</Link></li>
              <li><Link href="/resources" className="hover:text-white transition-colors">Resources</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono font-bold text-xs uppercase mb-4 tracking-widest text-white/30">Legal</h3>
            <ul className="space-y-2 font-mono text-sm text-white/50">
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-mono text-xs text-white/20">© 2026 Designbriefs. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="https://twitter.com/designbriefs" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/30 hover:text-white transition-colors">Twitter</Link>
            <Link href="https://instagram.com/designbriefs" target="_blank" rel="noopener noreferrer" className="font-mono text-xs text-white/30 hover:text-white transition-colors">Instagram</Link>
          </div>
        </div>
      </div>

    </footer>
  )
}
