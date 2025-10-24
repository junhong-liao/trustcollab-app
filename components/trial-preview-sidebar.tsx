"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ClockIcon, DollarSignIcon } from "lucide-react"
import { getCollaborationLevelLabel } from "@/lib/collaboration-level"
import type { Task, AssistLevel } from "@/lib/types"

interface TrialPreviewSidebarProps {
  trialName: string
  role: string
  duration: number
  compensation: number
  assistLevel: AssistLevel
  tasks: Task[]
}

const collaborationLevelColors = {
  LOW: "bg-green-100 text-green-700",
  MEDIUM: "bg-yellow-100 text-yellow-700",
  HIGH: "bg-orange-100 text-orange-700",
}

export function TrialPreviewSidebar({
  trialName,
  role,
  duration,
  compensation,
  assistLevel,
  tasks,
}: TrialPreviewSidebarProps) {
  const totalHours = tasks.reduce((sum, task) => sum + (task.estHours || 0), 0)

  return (
    <div className="sticky top-8 space-y-4">
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-foreground">Preview</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Trial Name</p>
            <p className="font-medium text-foreground">{trialName || "Untitled Trial"}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Role</p>
            <p className="font-medium text-foreground">{role || "—"}</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <div className="flex items-center gap-1 mt-1">
                <ClockIcon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">{duration || 0}d</span>
              </div>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Payout</p>
              <div className="flex items-center gap-1 mt-1">
                <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                <span className="font-medium text-foreground">${compensation || 0}</span>
              </div>
            </div>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Collaboration Level</p>
            <Badge variant="secondary" className={`mt-1 ${collaborationLevelColors[assistLevel]}`}>
              {getCollaborationLevelLabel(assistLevel)}
            </Badge>
          </div>
        </CardContent>
      </Card>

      {tasks.length > 0 && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Tasks</h3>
              <span className="text-sm text-muted-foreground">{tasks.length} selected</span>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {tasks.map((task, index) => (
                <div key={task.id} className="flex items-start gap-2 text-sm">
                  <div className="flex h-5 w-5 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground flex-shrink-0">
                    {index + 1}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground leading-snug">{task.title}</p>
                    {task.estHours && <p className="text-xs text-muted-foreground">{task.estHours}h</p>}
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Total: <span className="font-medium text-foreground">{totalHours}h</span>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
