import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ClockIcon, UsersIcon, CheckCircle2Icon, BotIcon } from "lucide-react"
import { getCollaborationLevelLabel } from "@/lib/collaboration-level"
import type { AssistLevel } from "@/lib/types"

interface TrialCardProps {
  id: string
  title: string
  role: string
  status: "draft" | "active" | "completed"
  candidates: number
  daysRemaining?: number
  completedTasks?: number
  totalTasks?: number
  assistLevel?: "low" | "medium" | "high"
  lastActivity?: string
}

export function TrialCard({
  id,
  title,
  role,
  status,
  candidates,
  daysRemaining,
  totalTasks,
  assistLevel,
  lastActivity,
}: TrialCardProps) {
  const statusColors = {
    draft: "bg-muted text-muted-foreground",
    active: "bg-primary/10 text-primary",
    completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  }

  const collaborationLevelColors: Record<AssistLevel, string> = {
    LOW: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
    MEDIUM: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
    HIGH: "bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400",
  }

  const normalizedAssistLevel = assistLevel ? (assistLevel.toUpperCase() as AssistLevel) : null
  const collaborationLabel = normalizedAssistLevel ? getCollaborationLevelLabel(normalizedAssistLevel) : null

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <h3 className="font-semibold text-foreground text-balance">{title}</h3>
            <p className="text-sm text-muted-foreground">{role}</p>
          </div>
          <Badge variant="secondary" className={statusColors[status]}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <UsersIcon className="h-4 w-4" />
            <span>{candidates} candidates</span>
          </div>
          {daysRemaining !== undefined && (
            <div className="flex items-center gap-1.5">
              <ClockIcon className="h-4 w-4" />
              <span>{daysRemaining} days left</span>
            </div>
          )}
          {totalTasks !== undefined && (
            <div className="flex items-center gap-1.5">
              <CheckCircle2Icon className="h-4 w-4" />
              <span>{totalTasks} Tasks</span>
            </div>
          )}
        </div>

        {(collaborationLabel || lastActivity) && (
          <div className="flex flex-wrap items-center gap-2 text-xs">
            {normalizedAssistLevel && collaborationLabel && (
              <Badge variant="outline" className={`gap-1 ${collaborationLevelColors[normalizedAssistLevel]}`}>
                <BotIcon className="h-3 w-3" />
                Collaboration: {collaborationLabel}
              </Badge>
            )}
            {lastActivity && <span className="text-muted-foreground">Last activity: {lastActivity}</span>}
          </div>
        )}

        <Button asChild variant="outline" className="w-full bg-transparent">
          <Link href={`/trials/${id}`}>View Trial</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
