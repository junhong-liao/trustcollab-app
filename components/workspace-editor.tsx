"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { SaveIcon, CheckIcon } from "lucide-react"

interface WorkspaceEditorProps {
  task: {
    id: string
    title: string
    description: string
    status: "pending" | "in-progress" | "completed"
  }
  onSave: (content: string) => void
  onComplete: () => void
}

export function WorkspaceEditor({ task, onSave, onComplete }: WorkspaceEditorProps) {
  const [content, setContent] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  const handleSave = () => {
    setIsSaving(true)
    onSave(content)
    setTimeout(() => setIsSaving(false), 500)
  }

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-1">
            <h2 className="text-lg font-semibold text-foreground text-balance">{task.title}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">{task.description}</p>
          </div>
          <Badge
            variant="secondary"
            className={
              task.status === "completed"
                ? "bg-green-100 text-green-700"
                : task.status === "in-progress"
                  ? "bg-primary/10 text-primary"
                  : "bg-muted text-muted-foreground"
            }
          >
            {task.status === "completed" ? "Completed" : task.status === "in-progress" ? "In Progress" : "Pending"}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="work-content" className="text-sm font-medium text-foreground">
            Your Work
          </label>
          <Textarea
            id="work-content"
            placeholder="Write your solution, paste code, add notes, or describe your approach..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className="font-mono text-sm"
          />
        </div>
        <div className="flex gap-2">
          <Button onClick={handleSave} variant="outline" disabled={isSaving} className="flex-1 bg-transparent">
            <SaveIcon className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save Progress"}
          </Button>
          {task.status !== "completed" && (
            <Button onClick={onComplete} className="flex-1">
              <CheckIcon className="mr-2 h-4 w-4" />
              Mark Complete
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
