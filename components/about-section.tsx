"use client"

import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface AboutSectionProps {
  bio: string
  skills: string[]
}

export function AboutSection({ bio, skills }: AboutSectionProps) {
  return (
    <section id="about-section" className="py-16 sm:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Bio */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">About Me</h2>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">{bio}</p>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              <Card className="p-6 text-center bg-white border border-border hover:shadow-md transition-shadow"  style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-3xl font-bold text-primary">7.5</div>
                <p className="text-sm text-muted-foreground mt-2">Years of Experience</p>
              </Card>
              <Card className="p-6 text-center bg-white border border-border hover:shadow-md transition-shadow" style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-3xl font-bold text-primary">4+</div>
                <p className="text-sm text-muted-foreground mt-2">Publications</p>
              </Card>
              <Card className="p-6 text-center bg-white border border-border hover:shadow-md transition-shadow" style={{ backgroundImage: "url('/bg.jpg')" }}>
                <div className="text-3xl font-bold text-accent">8+</div>
                <p className="text-sm text-muted-foreground mt-2">Courses Taught</p>
              </Card>
            </div>
          </div>

          {/* Skills */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-foreground mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-secondary/10 text-secondary hover:bg-secondary/20">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
