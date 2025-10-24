"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2Icon, CircleIcon, ClockIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Task {
  id: string
  title: string
  description: string
  estimatedHours: number
  status: "pending" | "in-progress" | "completed"
}

interface WorkspaceTaskListProps {
  tasks: Task[]
  currentTaskId?: string
  onTaskSelect: (taskId: string) => void
  highlightedTaskId?: string
}

export function WorkspaceTaskList({ tasks, currentTaskId, onTaskSelect, highlightedTaskId }: WorkspaceTaskListProps) {
  const getStatusIcon = (status: Task["status"]) => {
    switch (status) {
      case "completed":
        return <CheckCircle2Icon className="h-5 w-5 text-green-600" />
      case "in-progress":
        return <ClockIcon className="h-5 w-5 text-primary" />
      case "pending":
        return <CircleIcon className="h-5 w-5 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: Task["status"]) => {
    const styles = {
      completed: "bg-green-100 text-green-700",
      "in-progress": "bg-primary/10 text-primary",
      pending: "bg-muted text-muted-foreground",
    }
    const labels = {
      completed: "Completed",
      "in-progress": "In Progress",
      pending: "Pending",
    }
    return (
      <Badge variant="secondary" className={styles[status]}>
        {labels[status]}
      </Badge>
    )
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-foreground">Tasks</h2>
          <p className="text-sm text-muted-foreground">
            {tasks.filter((t) => t.status === "completed").length} of {tasks.length} completed
          </p>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {tasks.map((task, index) => (
          <button
            key={task.id}
            onClick={() => onTaskSelect(task.id)}
            className={cn(
              "w-full rounded-xl border p-4 text-left transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:bg-muted/40 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 focus-visible:ring-offset-2",
              currentTaskId === task.id ? "border-primary bg-primary/10 shadow-sm" : "border-border",
              highlightedTaskId === task.id ? "ring-2 ring-primary/40" : "",
            )}
          >
            <div className="flex items-start gap-3">
              {getStatusIcon(task.status)}
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <p className="font-medium text-foreground text-balance">
                      {index + 1}. {task.title}
                    </p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{task.description}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted-foreground">{task.estimatedHours}h estimated</p>
                  {getStatusBadge(task.status)}
                </div>
              </div>
            </div>
          </button>
        ))}
      </CardContent>
    </Card>
  )
}
