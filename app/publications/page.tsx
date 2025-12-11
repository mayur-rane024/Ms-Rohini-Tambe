"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { PublicationCard } from "@/components/publication-card"
import { Button } from "@/components/ui/button"
import content from "@/content.json"

export default function PublicationsPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const allTags = ["All", "IEEE", "IoT", "Machine Learning", "Healthcare"]

  const filteredPublications =
    activeFilter === "All"
      ? content.publications
      : content.publications.filter((pub) => {
          if (activeFilter === "IEEE") return pub.type === "IEEE"
          return pub.tags.includes(activeFilter)
        })

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Research & Publications"
          subtitle="A collection of academic and applied research contributions in IoT, Machine Learning, Healthcare, and Intelligent Systems"
        />

        {/* Filter Tags */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {allTags.map((tag) => (
            <Button
              key={tag}
              onClick={() => setActiveFilter(tag)}
              variant={activeFilter === tag ? "default" : "outline"}
              className={`${
                activeFilter === tag
                  ? "bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary/5"
              } text-sm`}
            >
              {tag}
            </Button>
          ))}
        </div>

        {/* Publications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPublications.map((publication) => (
            <PublicationCard key={publication.title} {...publication} />
          ))}
        </div>

        {filteredPublications.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No publications found in this category.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
