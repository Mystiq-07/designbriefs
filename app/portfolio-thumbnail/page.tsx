import Link from "next/link"
import { ArrowLeft, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function PortfolioThumbnail() {
  return (
    <div className="min-h-screen bg-[#FFFAF0] dark:bg-[#121212] py-8">
      <div className="container px-4 md:px-6">
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-mono hover:underline">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </div>

        <div className="flex justify-center">
          <div
            className="relative border-4 border-black shadow-[12px_12px_0px_0px_#000] overflow-hidden"
            style={{ width: "540px", height: "680px", backgroundColor: "#E7DBCC" }}
          >
            {/* Refined Bauhaus Geometric Shapes */}
            <div className="absolute inset-0">
              {/* Large Red Circle - More Sophisticated */}
              <div className="absolute top-24 right-16 w-32 h-32 bg-red-600 rounded-full opacity-90"></div>

              {/* Yellow Triangle - Subtle */}
              <div className="absolute bottom-40 right-20 w-0 h-0 border-l-[40px] border-l-transparent border-r-[40px] border-r-transparent border-b-[60px] border-b-yellow-600"></div>

              {/* Black Squares - Professional */}
              <div className="absolute top-40 left-40 w-12 h-12 bg-black"></div>
              <div className="absolute bottom-56 left-28 w-8 h-8 bg-black transform rotate-45"></div>

              {/* Red Rectangle - Subtle */}
              <div className="absolute top-72 right-28 w-24 h-12 bg-red-600 transform rotate-6"></div>

              {/* Blue Circle - Smaller */}
              <div className="absolute bottom-20 left-20 w-16 h-16 bg-blue-700 rounded-full"></div>

              {/* Yellow Rectangle - Header accent */}
              <div className="absolute top-12 left-28 w-36 h-6 bg-yellow-600"></div>

              {/* Subtle Grid Lines */}
              <div className="absolute top-0 left-60 w-px h-full bg-black opacity-15"></div>
              <div className="absolute top-0 left-120 w-px h-full bg-black opacity-15"></div>
              <div className="absolute top-52 left-0 w-full h-px bg-black opacity-15"></div>

              {/* Refined Accent Shapes */}
              <div className="absolute top-28 right-44 w-4 h-4 bg-yellow-600 rounded-full"></div>
              <div className="absolute bottom-28 right-12 w-6 h-6 bg-red-600"></div>
              <div className="absolute top-64 left-20 w-3 h-12 bg-blue-700"></div>
            </div>

            {/* Content Layer */}
            <div className="relative z-10 p-10 h-full flex flex-col">
              {/* Professional Header */}
              <div className="mb-10">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-6 bg-black flex items-center justify-center">
                    <Briefcase className="h-4 w-4 text-white" />
                  </div>
                  <div className="w-6 h-6 bg-red-600"></div>
                  <div className="w-6 h-6 bg-blue-700 rounded-full"></div>
                  <div className="w-6 h-6 bg-yellow-600"></div>
                </div>
                <h2 className="font-black text-xl uppercase tracking-[0.2em] text-black">DesignBriefs.in</h2>
              </div>

              {/* Sophisticated Typography */}
              <div className="flex-1 flex flex-col justify-center">
                <div className="mb-16">
                  <div className="relative mb-2">
                    <h1 className="font-black text-5xl leading-none text-black tracking-tight">REAL</h1>
                    <div className="absolute -top-1 -right-1 w-12 h-12 bg-red-600 rounded-full opacity-70"></div>
                  </div>

                  <div className="relative ml-6 mb-2">
                    <h1 className="font-black text-5xl leading-none text-black tracking-tight">CASE</h1>
                  </div>

                  <div className="relative ml-12">
                    <h1 className="font-black text-5xl leading-none text-black tracking-tight">STUDIES</h1>
                    <div className="absolute -bottom-1 -right-1 w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-b-[24px] border-b-yellow-600"></div>
                  </div>
                </div>

                {/* Professional Text Block */}
                <div className="relative max-w-md">
                  <div className="bg-black text-white p-8 font-mono text-base leading-relaxed">
                    Built for designers looking for real case studies.
                  </div>
                  <div className="absolute -top-2 -right-2 w-4 h-4 bg-yellow-600"></div>
                  <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-red-600 rounded-full"></div>
                </div>
              </div>

              {/* Refined Bottom Elements */}
              <div className="flex justify-between items-end">
                <div className="flex gap-1">
                  <div className="w-3 h-12 bg-red-600"></div>
                  <div className="w-3 h-8 bg-blue-700"></div>
                  <div className="w-3 h-16 bg-yellow-600"></div>
                  <div className="w-3 h-6 bg-black"></div>
                </div>

                <div className="flex items-center gap-1">
                  <div className="w-6 h-6 bg-blue-700 rounded-full"></div>
                  <div className="w-8 h-6 bg-red-600"></div>
                  <div className="w-6 h-8 bg-yellow-600"></div>
                </div>
              </div>
            </div>

            {/* Refined Corner Elements */}
            <div className="absolute top-0 left-0 w-0 h-0 border-l-[24px] border-l-red-600 border-b-[24px] border-b-transparent"></div>
            <div className="absolute bottom-0 right-0 w-0 h-0 border-r-[24px] border-r-blue-700 border-t-[24px] border-t-transparent"></div>
            <div className="absolute top-0 right-0 w-6 h-6 bg-yellow-600"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 bg-black"></div>
          </div>
        </div>

        <div className="text-center mt-8">
          <p className="font-mono text-sm text-gray-600 dark:text-gray-400 mb-4">
            Professional Bauhaus-style portfolio thumbnail (540×680px)
          </p>
          <Button
            asChild
            className="font-mono bg-red-600 hover:bg-red-700 text-white border-2 border-black shadow-[4px_4px_0px_0px_#000]"
          >
            <Link href="/">View Live Project</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
