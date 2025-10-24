"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { PlusIcon, TrashIcon, GripVerticalIcon } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  estimatedHours: string
}

interface WizardStepTasksProps {
  data: Task[]
  onChange: (data: Task[]) => void
}

export function WizardStepTasks({ data, onChange }: WizardStepTasksProps) {
  const addTask = () => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: "",
      description: "",
      estimatedHours: "",
    }
    onChange([...data, newTask])
  }

  const removeTask = (id: string) => {
    onChange(data.filter((task) => task.id !== id))
  }

  const updateTask = (id: string, field: keyof Task, value: string) => {
    onChange(data.map((task) => (task.id === id ? { ...task, [field]: value } : task)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground text-balance">Define Tasks</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Create the tasks candidates will complete during the trial
        </p>
      </div>

      <div className="space-y-4">
        {data.map((task, index) => (
          <Card key={task.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVerticalIcon className="h-5 w-5 text-muted-foreground" />
                  <span className="text-sm font-medium text-muted-foreground">Task {index + 1}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeTask(task.id)}>
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor={`task-title-${task.id}`}>Task Title</Label>
                <Input
                  id={`task-title-${task.id}`}
                  placeholder="e.g., Build responsive navigation component"
                  value={task.title}
                  onChange={(e) => updateTask(task.id, "title", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`task-description-${task.id}`}>Description</Label>
                <Textarea
                  id={`task-description-${task.id}`}
                  placeholder="Describe what the candidate needs to do..."
                  rows={3}
                  value={task.description}
                  onChange={(e) => updateTask(task.id, "description", e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`task-hours-${task.id}`}>Estimated Hours</Label>
                <Input
                  id={`task-hours-${task.id}`}
                  type="number"
                  placeholder="e.g., 4"
                  value={task.estimatedHours}
                  onChange={(e) => updateTask(task.id, "estimatedHours", e.target.value)}
                />
              </div>
            </CardContent>
          </Card>
        ))}

        <Button onClick={addTask} variant="outline" className="w-full bg-transparent">
          <PlusIcon className="mr-2 h-4 w-4" />
          Add Task
        </Button>
      </div>
    </div>
  )
}
