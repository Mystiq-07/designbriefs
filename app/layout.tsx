import type { Metadata } from 'next'
import { Space_Mono } from 'next/font/google'
import './globals.css'

const spaceMono = Space_Mono({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-space-mono',
})

export const metadata: Metadata = {
  title: 'Designbriefs — Real briefs from real companies',
  description: 'Work on authentic design challenges from YC-backed startups. Build a portfolio that actually means something.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={spaceMono.variable}>
      <body className="bg-[#FFFAF0] text-black antialiased">{children}</body>
    </html>
  )
}
