import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ms. Rohini Tambe — Assistant Professor (M.E. - Computer)",
  description:
    "A dedicated educator with 7.5 years of teaching and corporate training experience in Computer Engineering and RPA.",
  openGraph: {
    title: "Ms. Rohini Tambe — Assistant Professor",
    description: "Computer Engineering Educator | RPA Trainer | Researcher",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#2563eb" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#1e40af" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`font-sans antialiased ${geist.className}`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
