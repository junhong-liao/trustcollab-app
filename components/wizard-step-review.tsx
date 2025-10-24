import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2Icon, UsersIcon, ListTodoIcon, BotIcon, ClockIcon, DollarSignIcon } from "lucide-react"

interface ReviewData {
  basics: {
    trialName: string
    role: string
    duration: string
    compensation: string
    description: string
  }
  tasks: Array<{ id: string; title: string; description: string; estimatedHours: string }>
  participants: Array<{ id: string; name: string; email: string }>
  integrations: {
    aiEnabled: boolean
    aiModel: string
    aiPersonality: string
  }
}

interface WizardStepReviewProps {
  data: ReviewData
}

export function WizardStepReview({ data }: WizardStepReviewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground text-balance">Review & Launch</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Review your trial configuration before sending invitations
        </p>
      </div>

      <div className="space-y-4">
        {/* Basics */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Trial Details</h3>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Trial Name</p>
              <p className="font-medium text-foreground">{data.basics.trialName || "Not set"}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium text-foreground">{data.basics.role || "Not set"}</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium text-foreground">
                    {data.basics.duration ? `${data.basics.duration} days` : "Not set"}
                  </p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Compensation</p>
                <div className="flex items-center gap-2">
                  <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium text-foreground">
                    {data.basics.compensation ? `$${data.basics.compensation}` : "Not set"}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Tasks</h3>
              <Badge variant="secondary">
                <ListTodoIcon className="mr-1 h-3 w-3" />
                {data.tasks.length} tasks
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {data.tasks.length > 0 ? (
              <ul className="space-y-2">
                {data.tasks.map((task, index) => (
                  <li key={task.id} className="flex items-start gap-2">
                    <CheckCircle2Icon className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">{task.title || `Task ${index + 1}`}</p>
                      {task.estimatedHours && (
                        <p className="text-xs text-muted-foreground">{task.estimatedHours} hours</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No tasks added</p>
            )}
          </CardContent>
        </Card>

        {/* Participants */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">Candidates</h3>
              <Badge variant="secondary">
                <UsersIcon className="mr-1 h-3 w-3" />
                {data.participants.length} candidates
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            {data.participants.length > 0 ? (
              <ul className="space-y-2">
                {data.participants.map((participant) => (
                  <li key={participant.id} className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                      {participant.name ? participant.name.charAt(0).toUpperCase() : "?"}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{participant.name || "Unnamed"}</p>
                      <p className="text-xs text-muted-foreground">{participant.email || "No email"}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">No candidates added</p>
            )}
          </CardContent>
        </Card>

        {/* AI Integration */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-foreground">AI Coworker</h3>
              <Badge variant={data.integrations.aiEnabled ? "default" : "secondary"}>
                <BotIcon className="mr-1 h-3 w-3" />
                {data.integrations.aiEnabled ? "Enabled" : "Disabled"}
              </Badge>
            </div>
          </CardHeader>
          {data.integrations.aiEnabled && (
            <CardContent className="space-y-2">
              <div>
                <p className="text-sm text-muted-foreground">Model</p>
                <p className="font-medium text-foreground">{data.integrations.aiModel || "Not set"}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Personality</p>
                <p className="font-medium text-foreground">{data.integrations.aiPersonality || "Not set"}</p>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  )
}
