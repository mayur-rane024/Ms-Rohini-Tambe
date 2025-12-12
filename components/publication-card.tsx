import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { BookOpen, Lightbulb } from "lucide-react"

interface PublicationCardProps {
  title: string
  type: string
  tags: string[]
}

export function PublicationCard({ title, type, tags }: PublicationCardProps) {
  const typeConfig = {
    IEEE: { icon: BookOpen, color: "text-primary", bg: "bg-primary/10" },
    Research: { icon: Lightbulb, color: "text-secondary", bg: "bg-secondary/10" },
    Project: { icon: Lightbulb, color: "text-accent", bg: "bg-accent/10" },
  }

  const config = typeConfig[type as keyof typeof typeConfig] || typeConfig.Research
  const IconComponent = config.icon

  return (
    <Card className="p-6 bg-white border border-border hover:shadow-lg hover:border-primary/30 transition-all duration-300" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="flex gap-4 mb-4" >
        <div className={`${config.bg} p-3 rounded-lg`}>
          <IconComponent size={24} className={config.color} />
        </div>
        <Badge variant="outline" className="h-fit">
          {type}
        </Badge>
      </div>

      <h3 className="text-lg font-bold text-foreground mb-4 leading-relaxed">{title}</h3>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="bg-secondary/10 text-secondary text-xs">
            {tag}
          </Badge>
        ))}
      </div>
    </Card>
  )
}
