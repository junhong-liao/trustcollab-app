import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2Icon, ClockIcon } from "lucide-react"

interface TaskSummary {
  id: string
  title: string
  status: "completed" | "incomplete"
  timeSpent: number
  quality: "excellent" | "good" | "fair" | "poor"
  feedback: string
}

interface ReportTaskSummaryProps {
  tasks: TaskSummary[]
}

export function ReportTaskSummary({ tasks }: ReportTaskSummaryProps) {
  const getQualityBadge = (quality: TaskSummary["quality"]) => {
    const styles = {
      excellent: "bg-green-100 text-green-700",
      good: "bg-primary/10 text-primary",
      fair: "bg-yellow-100 text-yellow-700",
      poor: "bg-red-100 text-red-700",
    }
    return (
      <Badge variant="secondary" className={styles[quality]}>
        {quality.charAt(0).toUpperCase() + quality.slice(1)}
      </Badge>
    )
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-foreground">Task Performance</h3>
        <p className="text-sm text-muted-foreground">
          {tasks.filter((t) => t.status === "completed").length} of {tasks.length} tasks completed
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        {tasks.map((task, index) => (
          <div key={task.id} className="rounded-lg border border-border p-4">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  {task.status === "completed" ? (
                    <CheckCircle2Icon className="mt-0.5 h-5 w-5 text-green-600" />
                  ) : (
                    <ClockIcon className="mt-0.5 h-5 w-5 text-muted-foreground" />
                  )}
                  <div className="flex-1">
                    <p className="font-medium text-foreground">
                      {index + 1}. {task.title}
                    </p>
                    <p className="text-sm text-muted-foreground">Time spent: {task.timeSpent}h</p>
                  </div>
                </div>
                {task.status === "completed" && getQualityBadge(task.quality)}
              </div>
              {task.feedback && (
                <div className="rounded-lg bg-muted p-3">
                  <p className="text-sm text-foreground leading-relaxed">{task.feedback}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
