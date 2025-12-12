"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { TimelineItem } from "@/components/timeline-item"
import { Button } from "@/components/ui/button"
import content from "@/content.json"

export default function ExperiencePage() {
  const [filter, setFilter] = useState<"All" | "Academia" | "Corporate">("All")

  const filteredExperience =
    filter === "All" ? content.experience : content.experience.filter((exp) => exp.type === filter)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Professional Experience"
          subtitle="7.5 years of experience in academic and corporate environments"
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {["All", "Academia", "Corporate"].map((type) => (
            <Button
              key={type}
              onClick={() => setFilter(type as "All" | "Academia" | "Corporate")}
              variant={filter === type ? "default" : "outline"}
              className={`${
                filter === type
                  ? "bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary/5"
              }`}
            >
              {type}
            </Button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line for desktop */}
          <div className="absolute left-4 md:left-4 top-0 bottom-0 w-0.5 bg-border hidden md:block" />

          {/* Timeline items */}
          <div className="space-y-0">
            {filteredExperience.map((exp, index) => (
              <TimelineItem key={index} {...exp} type={exp.type as "Academia" | "Corporate"} />
            ))}
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-20 pt-12 border-t border-border">
          <h2 className="text-3xl font-bold text-foreground mb-8">Education</h2>
          <div className="space-y-4">
            {content.education.map((edu) => (
              <div key={edu.degree} className="p-6 bg-white border border-border rounded-lg">
                <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                <p className="text-primary font-semibold">{edu.university}</p>
                <p className="text-sm text-muted-foreground">{edu.years}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
