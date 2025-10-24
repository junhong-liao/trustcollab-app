"use client"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { BotIcon, SettingsIcon } from "lucide-react"

interface AIConfig {
  model: string
  version: string
  tools: string[]
  assistiveness: string
  assistiveness_description: string
  seeded_mistakes: string
  seeded_mistakes_description: string
}

interface AIColleagueSummaryProps {
  config: AIConfig
}

export function AIColleagueSummary({ config }: AIColleagueSummaryProps) {
  const getAssistivenessColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "low":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
      case "medium":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
      case "high":
        return "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <Badge variant="outline" className="gap-1.5">
        <BotIcon className="h-3 w-3" />
        {config.model} {config.version}
      </Badge>
      <Badge variant="outline">{config.tools.length} Tools</Badge>
      <Badge className={getAssistivenessColor(config.assistiveness)}>Assistiveness: {config.assistiveness}</Badge>
      <Badge variant="secondary">Seeded mistakes: {config.seeded_mistakes}</Badge>
      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs">
            <SettingsIcon className="h-3 w-3" />
            View config
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>AI Colleague Configuration</SheetTitle>
          </SheetHeader>
          <div className="mt-6 space-y-4">
            <div>
              <h4 className="text-sm font-medium text-foreground">Model</h4>
              <p className="text-sm text-muted-foreground">
                {config.model} {config.version}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Tools Available</h4>
              <ul className="mt-1 space-y-1">
                {config.tools.map((tool) => (
                  <li key={tool} className="text-sm text-muted-foreground">
                    • {tool}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Assistiveness Level</h4>
              <p className="text-sm text-muted-foreground">
                {config.assistiveness} - {config.assistiveness_description}
              </p>
            </div>
            <div>
              <h4 className="text-sm font-medium text-foreground">Seeded Mistakes</h4>
              <p className="text-sm text-muted-foreground">
                {config.seeded_mistakes} - {config.seeded_mistakes_description}
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
