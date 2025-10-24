import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { ArrowRightIcon, CalendarIcon, ClockIcon, MessageSquareIcon } from "lucide-react"

interface CandidateActivityCardProps {
  id: string
  name: string
  role: string
  trialTitle: string
  stage: "in-progress" | "awaiting-review" | "completed"
  tasksCompleted: number
  totalTasks: number
  lastActivity: string
  currentTask?: string
  workspaceId: string
  timeRemaining?: string
  recentMessageSnippet?: string
}

const stageBadgeStyles = {
  "in-progress": "bg-primary/10 text-primary",
  "awaiting-review": "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
  completed: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
}

const stageLabels = {
  "in-progress": "In Progress",
  "awaiting-review": "Awaiting Review",
  completed: "Completed",
}

export function CandidateActivityCard({
  id,
  name,
  role,
  trialTitle,
  stage,
  tasksCompleted,
  totalTasks,
  lastActivity,
  currentTask,
  workspaceId,
  timeRemaining,
  recentMessageSnippet,
}: CandidateActivityCardProps) {
  const progress = totalTasks > 0 ? Math.round((tasksCompleted / totalTasks) * 100) : 0

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
              {name.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1">
              <p className="font-semibold text-foreground leading-tight">{name}</p>
              <p className="text-sm text-muted-foreground">{role}</p>
            </div>
          </div>
          <Badge variant="secondary" className={stageBadgeStyles[stage]}>
            {stageLabels[stage]}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarIcon className="h-4 w-4" />
            <span>{trialTitle}</span>
          </div>
          {currentTask && (
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <ArrowRightIcon className="h-4 w-4 mt-0.5" />
              <span>
                <span className="text-foreground font-medium">Current task:</span> {currentTask}
              </span>
            </div>
          )}
          {recentMessageSnippet && (
            <div className="flex items-start gap-2 text-sm text-muted-foreground">
              <MessageSquareIcon className="h-4 w-4 mt-0.5" />
              <span className="italic line-clamp-2">“{recentMessageSnippet}”</span>
            </div>
          )}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Progress</span>
            <span className="font-medium text-foreground">
              {tasksCompleted}/{totalTasks} tasks
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <ClockIcon className="h-3.5 w-3.5" />
            <span>Last activity: {lastActivity}</span>
          </div>
          {timeRemaining && <span>{timeRemaining} remaining</span>}
        </div>

        <Button asChild variant="outline" className="w-full bg-transparent">
          <Link href={`/workspace/${workspaceId}`}>Open Workspace</Link>
        </Button>
      </CardContent>
    </Card>
  )
}
