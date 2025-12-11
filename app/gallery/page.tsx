"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { GalleryImage } from "@/components/gallery-image"
import { Button } from "@/components/ui/button"

const galleryImages = [
  {
    src: "/classroom-teaching-session-with-students.jpg",
    alt: "Interactive Classroom Session",
    category: "Teaching",
  },
  {
    src: "/computer-lab-with-workstations.jpg",
    alt: "Computer Laboratory Setup",
    category: "Labs",
  },
  {
    src: "/students-working-on-programming-projects.jpg",
    alt: "Student Project Work",
    category: "Teaching",
  },
  {
    src: "/workshop-training-session-participants.jpg",
    alt: "RPA Training Workshop",
    category: "Workshops",
  },
  {
    src: "/university-campus-event-gathering.jpg",
    alt: "Department Event",
    category: "Events",
  },
  {
    src: "/hands-on-lab-demonstration.jpg",
    alt: "Hands-on Lab Demonstration",
    category: "Labs",
  },
  {
    src: "/student-mentoring-session.jpg",
    alt: "Mentoring & Guidance",
    category: "Teaching",
  },
  {
    src: "/academic-conference.png",
    alt: "Research Presentation",
    category: "Events",
  },
]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const categories = ["All", ...new Set(galleryImages.map((img) => img.category))]

  const filteredImages =
    activeCategory === "All" ? galleryImages : galleryImages.filter((img) => img.category === activeCategory)

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Gallery"
          subtitle="A visual journey through teaching, research, and academic engagement"
        />

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? "default" : "outline"}
              className={`${
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "border-primary text-primary hover:bg-primary/5"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredImages.map((image) => (
            <GalleryImage key={image.src} {...image} />
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No images in this category yet.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}
