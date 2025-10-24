"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, DollarSign, Monitor, Server, BarChart3, Palette } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { Template } from "@/lib/types"

const templateIconMap: Record<Template["icon"], LucideIcon> = {
  monitor: Monitor,
  server: Server,
  "bar-chart-3": BarChart3,
  palette: Palette,
}

interface TemplateCardProps {
  template: Template
  selected?: boolean
  onClick: () => void
}

export function TemplateCard({ template, selected, onClick }: TemplateCardProps) {
  const Icon = templateIconMap[template.icon] ?? Monitor

  return (
    <Card
      className={`cursor-pointer transition-all hover:border-primary ${selected ? "border-primary bg-primary/5" : ""}`}
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <Icon className="h-8 w-8 text-primary" aria-hidden />
            {selected && (
              <Badge variant="secondary" className="bg-primary/10 text-primary">
                Selected
              </Badge>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-foreground">{template.title}</h3>
            <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{template.description}</p>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Clock className="h-4 w-4" aria-hidden />
              <span>{template.defaultDuration}d</span>
            </div>
            <div className="flex items-center gap-1">
              <DollarSign className="h-4 w-4" aria-hidden />
              <span>${template.defaultCompensation}</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
