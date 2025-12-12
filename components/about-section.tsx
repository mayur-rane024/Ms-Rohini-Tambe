"use client"

import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface AboutSectionProps {
  bio: string
  skills: string[]
}

export function AboutSection({ bio, skills }: AboutSectionProps) {
  return (
    <section id="about-section" className="py-16 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Bio */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-4 sm:mb-6">About Me</h2>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed mb-6 sm:mb-8">{bio}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-8">
              <Card className="p-4 sm:p-6 text-center bg-white border border-border hover:shadow-md transition-shadow"  style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-2xl sm:text-3xl font-bold text-primary">7.5</div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">Years of Experience</p>
              </Card>
              <Card className="p-4 sm:p-6 text-center bg-white border border-border hover:shadow-md transition-shadow" style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-2xl sm:text-3xl font-bold text-primary">4+</div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">Publications</p>
              </Card>
              <Card className="p-4 sm:p-6 text-center bg-white border border-border hover:shadow-md transition-shadow" style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-2xl sm:text-3xl font-bold text-accent">8+</div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1 sm:mt-2">Courses Taught</p>
              </Card>
            </div>
          </div>

          {/* Gallery Button */}
          <div className="lg:col-span-1 flex flex-col items-start w-full lg:w-auto">
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-accent text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
            >
              <Link href="/gallery">View Gallery</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
