import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowRight } from "lucide-react"

export function FeaturedSection() {
  return (
    <section className="py-16 sm:py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {/* Featured: Teaching & Research */}
          <Card className="p-6 sm:p-8 bg-white border border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between" style={{ backgroundImage: "url('/bg.jpg')" }}>
            <div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">Academic Excellence</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6">
                Teaching a diverse range of Computer Engineering subjects from foundational programming to advanced
                topics in graphics, AI, and emerging technologies.
              </p>
            </div>
            <Button asChild variant="ghost" className="w-fit text-primary hover:text-accent">
              <Link href="/subjects" className="flex items-center gap-2">
                Explore Subjects <ArrowRight size={18} />
              </Link>
            </Button>
          </Card>

          {/* Featured: Resources & Mentorship */}
          <Card className="p-6 sm:p-8 bg-white border border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between" style={{ backgroundImage: "url('/bg.jpg')" }}>
            <div>
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-secondary rounded" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-3">Student Resources</h3>
              <p className="text-sm sm:text-base text-muted-foreground mb-6">
                Comprehensive learning materials, lab manuals, code samples, and mentorship opportunities designed to
                support your academic success.
              </p>
            </div>
            <Button asChild variant="ghost" className="w-fit text-secondary hover:text-secondary/80">
              <Link href="/students-corner" className="flex items-center gap-2">
                Access Resources <ArrowRight size={18} />
              </Link>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  )
}
