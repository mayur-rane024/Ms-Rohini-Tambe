import type React from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download } from "lucide-react"

interface ResourceCardProps {
  title: string
  description: string
  type: string
  icon?: React.ReactNode
}

export function ResourceCard({ title, description, type, icon }: ResourceCardProps) {
  return (
    <Card className="p-6 bg-white border border-border hover:shadow-lg transition-all duration-300 flex flex-col justify-between" style={{ backgroundImage: "url('/bg.jpg')" }}>
      <div className="flex items-start gap-4 mb-4">
        <div className="p-3 bg-primary/10 rounded-lg">{icon || <FileText size={24} className="text-primary" />}</div>
        <div className="flex-1">
          <p className="text-xs font-semibold text-secondary mb-1">{type}</p>
          <h3 className="text-lg font-bold text-foreground">{title}</h3>
        </div>
      </div>

      <p className="text-sm text-muted-foreground mb-6">{description}</p>

      <Button
        className="w-full bg-primary hover:bg-accent text-primary-foreground flex items-center justify-center gap-2"
        disabled
      >
        <Download size={16} />
        Download Coming Soon
      </Button>
    </Card>
  )
}
