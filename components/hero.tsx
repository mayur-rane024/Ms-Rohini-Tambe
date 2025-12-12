"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

export function Hero() {
  const scrollToSection = () => {
    document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative w-full h-[80vh] min-h-screen flex items-center justify-start overflow-hidden">
      {/* Hero Background Image */}
      <Image
        src="/hero-bg2.png"
        alt="Ms. Rohini Tambe in classroom setting"
        fill
        className="absolute inset-0 object-cover"
        priority
        quality={85}
      />

      {/* Gradient Overlay for Text Readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/30 to-background/50" />

      {/* Hero Content */}
      <div className="relative z-10 px-4 sm:px-6 lg:px-8 max-w-3xl mt-16 sm:mt-0">
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-foreground mb-2 sm:mb-4 text-balance">
            Ms. Rohini Tambe
          </h1>

          <p className="text-lg sm:text-xl lg:text-2xl text-primary font-semibold mb-4 sm:mb-6">Assistant Professor · M.E. - Computer</p>

          <p className="text-sm sm:text-base lg:text-lg text-muted-foreground max-w-2xl mb-6 sm:mb-10 leading-relaxed text-balance">
            With 7.5 years of teaching and industry experience, I specialize in Computer Engineering subjects and RPA automation. I am dedicated to helping students build strong technical and problem-solving skills.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-accent text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <Link href="/students-corner">Students Corner</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-2 border-primary text-primary hover:bg-primary/5 transition-all duration-300 bg-transparent"
            >
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToSection}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce"
        aria-label="Scroll to next section"
      >
        <ChevronDown size={32} className="text-primary" />
      </button>
    </section>
  )
}
