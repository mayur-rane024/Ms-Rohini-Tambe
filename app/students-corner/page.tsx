import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { ResourceCard } from "@/components/resource-card"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { BookMarked, Code2 } from "lucide-react"

export default function StudentsCornPage() {
  const resources = [
    {
      title: "Lab Manuals",
      description:
        "Comprehensive lab manuals for hands-on programming and practical work in Computer Engineering courses.",
      type: "Documentation",
      icon: <BookMarked size={24} className="text-primary" />,
    },
    {
      title: "Code Samples",
      description:
        "Well-documented code examples demonstrating key concepts in Java, C++, Python, and database operations.",
      type: "Code Repository",
      icon: <Code2 size={24} className="text-secondary" />,
    },
    {
      title: "Assignment Templates",
      description: "Ready-to-use templates and assignment briefs for your coursework and projects.",
      type: "Templates",
      icon: <BookMarked size={24} className="text-accent" />,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Students Corner"
          subtitle="Resources, mentorship, and support to help you excel in your studies"
        />

        {/* Resources Section */}
        <div className="mb-20">
          <div className="rounded-lg overflow-hidden bg-cover bg-center min-h-[280px]" >
            <div className="bg-white/30 p-8 min-h-[280px]">
              <h2 className="text-3xl font-bold text-foreground mb-8">Learning Resources</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {resources.map((resource) => (
                  <ResourceCard key={resource.title} {...resource} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Office Hours & Mentorship */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">Office Hours</h3>
            <p className="text-muted-foreground mb-6">
              Meet with me during scheduled office hours for course clarifications, project guidance, and academic
              advice.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground mb-6">
              <p>
                <span className="font-semibold text-foreground">Monday & Wednesday:</span> 2:00 PM - 4:00 PM
              </p>
              <p>
                <span className="font-semibold text-foreground">Location:</span> Department Office
              </p>
            </div>
            <p className="text-xs text-muted-foreground">By appointment - Email to schedule</p>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-secondary/5 to-secondary/10 border border-secondary/20">
            <h3 className="text-2xl font-bold text-foreground mb-4">Mentorship Program</h3>
            <p className="text-muted-foreground mb-6">
              Personalized guidance for career development, project selection, and skill enhancement in Computer
              Engineering.
            </p>
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm text-muted-foreground">Career planning and guidance</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm text-muted-foreground">Research opportunities</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-secondary rounded-full" />
                <span className="text-sm text-muted-foreground">Internship & placement support</span>
              </div>
            </div>
            <Button asChild className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              <Link href="/contact">Request Mentorship</Link>
            </Button>
          </Card>
        </div>

        {/* Announcements */}
        <Card className="p-0 border border-border bg-cover bg-center overflow-hidden" >
          <div className="p-8" style={{ backgroundImage: "url('/bg.jpg')" }}>
            <h3 className="text-2xl font-bold text-foreground mb-6">Recent Announcements</h3>
            <div className="space-y-4" >
              <div className="pb-4 border-b border-border last:border-b-0">
                <p className="text-xs font-semibold text-secondary mb-1">December 11, 2025</p>
                <p className="text-foreground font-semibold mb-1">Lab Session Schedule Updated</p>
                <p className="text-sm text-muted-foreground">
                  Check the updated lab timings for next semester on the course portal.
                </p>
              </div>
              <div className="pb-4 border-b border-border last:border-b-0">
                <p className="text-xs font-semibold text-secondary mb-1">December 8, 2025</p>
                <p className="text-foreground font-semibold mb-1">New Code Samples Available</p>
                <p className="text-sm text-muted-foreground">
                  Advanced algorithms and design patterns examples have been uploaded.
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-secondary mb-1">December 1, 2025</p>
                <p className="text-foreground font-semibold mb-1">Mentorship Registrations Open</p>
                <p className="text-sm text-muted-foreground">
                  Register for the mentorship program to get personalized career guidance.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
