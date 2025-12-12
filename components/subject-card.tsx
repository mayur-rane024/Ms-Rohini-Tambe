import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Laptop } from "lucide-react"

interface SubjectCardProps {
  title: string
  description: string
  tools: string[]
  labs: string
}

export function SubjectCard({ title, description, tools, labs }: SubjectCardProps) {
  return (
    <Card className="p-6 bg-white border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300 h-full flex flex-col" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="flex items-start gap-3 mb-4">
        <div className="p-2 bg-primary/10 rounded-lg">
          <BookOpen size={24} className="text-primary" />
        </div>
        <h3 className="text-xl font-bold text-foreground">{title}</h3>
      </div>

      <p className="text-sm text-muted-foreground mb-6 flex-grow">{description}</p>

      <div className="space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Laptop size={16} className="text-secondary" />
            <span className="text-xs font-semibold text-foreground">Tools & Technologies</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {tools.map((tool) => (
              <Badge key={tool} variant="outline" className="text-xs">
                {tool}
              </Badge>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <p className="text-xs font-semibold text-primary mb-1">Practical Lab Work</p>
          <p className="text-xs text-muted-foreground">{labs}</p>
        </div>
      </div>
    </Card>
  )
}
