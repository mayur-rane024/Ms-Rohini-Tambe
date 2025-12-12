import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { AboutSection } from "@/components/about-section"
import { FeaturedSection } from "@/components/featured-section"
import { Footer } from "@/components/footer"
import { SkipToContent } from "@/components/skip-to-content"
import content from "@/content.json"

export default function Home() {
  return (
    <div className="bg-background">
      <SkipToContent />
      <div className="relative">
        <Hero />
        <div className="absolute top-0 left-0 right-0 z-50">
          <Navbar />
        </div>
      </div>
      <main id="main-content">
        <AboutSection bio={content.bio} skills={content.skills} />
        <FeaturedSection />
      </main>
      <Footer />
    </div>
  )
}
