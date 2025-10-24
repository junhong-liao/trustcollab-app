"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { ClockIcon, DollarSignIcon, CalendarIcon, GripVerticalIcon, PlusIcon, TrashIcon } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  estimatedHours: number
}

interface TrialConfigurationProps {
  trial: {
    name: string
    role: string
    duration: number
    compensation: number
    description: string
    startDate: string
    endDate: string
    tasks: Task[]
  }
  onSave: (data: any) => void
  hasChanges: boolean
}

export function TrialConfiguration({ trial, onSave, hasChanges }: TrialConfigurationProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: trial.name,
    role: trial.role,
    description: trial.description,
    duration: trial.duration,
    compensation: trial.compensation,
    tasks: trial.tasks,
  })

  const handleSave = () => {
    onSave(formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setFormData({
      name: trial.name,
      role: trial.role,
      description: trial.description,
      duration: trial.duration,
      compensation: trial.compensation,
      tasks: trial.tasks,
    })
    setIsEditing(false)
  }

  const addTask = () => {
    setFormData({
      ...formData,
      tasks: [
        ...formData.tasks,
        {
          id: `task-${Date.now()}`,
          title: "",
          description: "",
          estimatedHours: 4,
        },
      ],
    })
  }

  const removeTask = (taskId: string) => {
    setFormData({
      ...formData,
      tasks: formData.tasks.filter((t) => t.id !== taskId),
    })
  }

  const updateTask = (taskId: string, field: keyof Task, value: string | number) => {
    setFormData({
      ...formData,
      tasks: formData.tasks.map((t) => (t.id === taskId ? { ...t, [field]: value } : t)),
    })
  }

  if (!isEditing) {
    return (
      <div className="space-y-6">
        <div className="flex justify-end">
          <Button onClick={() => setIsEditing(true)}>Edit Configuration</Button>
        </div>

        {/* Basic Info */}
        <Card>
          <CardHeader>
            <h3 className="font-semibold text-foreground">Trial Details</h3>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Trial Name</p>
              <p className="font-medium text-foreground">{trial.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Role</p>
              <p className="font-medium text-foreground">{trial.role}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Description</p>
              <p className="text-foreground leading-relaxed">{trial.description}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <p className="text-sm text-muted-foreground">Duration</p>
                <div className="flex items-center gap-2">
                  <ClockIcon className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium text-foreground">{trial.duration} days</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Compensation</p>
                <div className="flex items-center gap-2">
                  <DollarSignIcon className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium text-foreground">${trial.compensation}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Timeline</p>
                <div className="flex items-center gap-2">
                  <CalendarIcon className="h-4 w-4 text-muted-foreground" />
                  <p className="font-medium text-foreground">
                    {trial.startDate} - {trial.endDate}
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Tasks */}
        <Card>
          <CardHeader>
            <div>
              <h3 className="font-semibold text-foreground">Tasks</h3>
              <p className="text-sm text-muted-foreground">{trial.tasks.length} tasks defined</p>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {trial.tasks.map((task, index) => (
                <div key={task.id} className="flex items-start gap-3 rounded-lg border border-border p-4">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                    {index + 1}
                  </div>
                  <div className="flex-1 space-y-1">
                    <p className="font-medium text-foreground">{task.title}</p>
                    <p className="text-sm text-muted-foreground leading-relaxed">{task.description}</p>
                    <p className="text-xs text-muted-foreground">Estimated: {task.estimatedHours} hours</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={handleCancel}>
          Cancel
        </Button>
        <Button onClick={handleSave}>Save Changes</Button>
      </div>

      {/* Basic Info - Editable */}
      <Card>
        <CardHeader>
          <h3 className="font-semibold text-foreground">Trial Details</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Trial Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (days)</Label>
              <Input
                id="duration"
                type="number"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: Number.parseInt(e.target.value) })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="compensation">Compensation ($)</Label>
              <Input
                id="compensation"
                type="number"
                value={formData.compensation}
                onChange={(e) => setFormData({ ...formData, compensation: Number.parseInt(e.target.value) })}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tasks - Editable */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">Tasks</h3>
              <p className="text-sm text-muted-foreground">{formData.tasks.length} tasks defined</p>
            </div>
            <Button variant="outline" size="sm" onClick={addTask}>
              <PlusIcon className="mr-2 h-4 w-4" />
              Add Task
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {formData.tasks.map((task, index) => (
              <div key={task.id} className="flex items-start gap-3 rounded-lg border border-border p-4">
                <GripVerticalIcon className="mt-2 h-5 w-5 text-muted-foreground" />
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground">
                  {index + 1}
                </div>
                <div className="flex-1 space-y-3">
                  <Input
                    placeholder="Task title"
                    value={task.title}
                    onChange={(e) => updateTask(task.id, "title", e.target.value)}
                  />
                  <Textarea
                    placeholder="Task description"
                    value={task.description}
                    onChange={(e) => updateTask(task.id, "description", e.target.value)}
                    rows={2}
                  />
                  <Input
                    type="number"
                    placeholder="Estimated hours"
                    value={task.estimatedHours}
                    onChange={(e) => updateTask(task.id, "estimatedHours", Number.parseInt(e.target.value))}
                    className="w-32"
                  />
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeTask(task.id)}>
                  <TrashIcon className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
