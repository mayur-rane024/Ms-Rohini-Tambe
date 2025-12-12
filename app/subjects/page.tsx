import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { SectionHeader } from "@/components/section-header"
import { SubjectCard } from "@/components/subject-card"
import content from "@/content.json"

export default function SubjectsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <SectionHeader
          title="Subjects Taught"
          subtitle="Comprehensive courses in Computer Engineering, from foundational programming to advanced topics"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" >
          {content.subjects.map((subject) => (
            <SubjectCard key={subject.title} {...subject} />
          ))}
        </div>
      </main>

      <Footer />
    </div>
  )
}
