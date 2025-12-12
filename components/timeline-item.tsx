import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

interface TimelineItemProps {
  role: string
  org: string
  period: string
  summary: string
  type: "Academia" | "Corporate"
}

export function TimelineItem({ role, org, period, summary, type }: TimelineItemProps) {
  const typeBgColor = type === "Academia" ? "bg-primary/10" : "bg-secondary/10"
  const typeTextColor = type === "Academia" ? "text-primary" : "text-secondary"

  return (
    <div className="relative pl-0 md:pl-12 pb-12 last:pb-0" >
      {/* Timeline dot and line */}
      <div className="absolute left-0 top-0 md:left-0 w-6 h-6 md:w-8 md:h-8 rounded-full border-4 border-background bg-primary z-10 hidden md:block" />
      <div className="absolute left-2 md:left-3 top-8 md:top-10 w-0.5 h-full bg-border hidden md:block" />

      {/* Card */}
      <Card className="p-6 bg-white border border-border hover:shadow-lg transition-all duration-300" style={{ backgroundImage: "url('/bg.jpg')" }}>
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-4 mb-3">
          <div>
            <h3 className="text-xl font-bold text-foreground">{role}</h3>
            <p className="text-primary font-semibold">{org}</p>
          </div>
          <Badge className={`${typeBgColor} ${typeTextColor} border-0 whitespace-nowrap`}>{type}</Badge>
        </div>

        <p className="text-sm text-muted-foreground mb-3">{period}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{summary}</p>
      </Card>
    </div>
  )
}
