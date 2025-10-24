import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2Icon, MessageSquareIcon, FileTextIcon, UserPlusIcon } from "lucide-react"

interface ActivityItem {
  id: string
  type: "task_completed" | "message" | "report_generated" | "candidate_invited"
  user: string
  description: string
  timestamp: string
}

interface TrialActivityProps {
  activities: ActivityItem[]
}

export function TrialActivity({ activities }: TrialActivityProps) {
  const getIcon = (type: ActivityItem["type"]) => {
    switch (type) {
      case "task_completed":
        return <CheckCircle2Icon className="h-5 w-5 text-green-600" />
      case "message":
        return <MessageSquareIcon className="h-5 w-5 text-primary" />
      case "report_generated":
        return <FileTextIcon className="h-5 w-5 text-muted-foreground" />
      case "candidate_invited":
        return <UserPlusIcon className="h-5 w-5 text-muted-foreground" />
    }
  }

  return (
    <div className="space-y-4">
      {activities.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <p className="text-center text-muted-foreground">No activity yet</p>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              {activities.map((activity, index) => (
                <div key={activity.id} className="flex gap-4">
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                      {getIcon(activity.type)}
                    </div>
                    {index !== activities.length - 1 && (
                      <div className="absolute left-5 top-10 h-full w-px bg-border" />
                    )}
                  </div>
                  <div className="flex-1 space-y-1 pb-4">
                    <p className="text-sm text-foreground">
                      <span className="font-medium">{activity.user}</span> {activity.description}
                    </p>
                    <p className="text-xs text-muted-foreground">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
