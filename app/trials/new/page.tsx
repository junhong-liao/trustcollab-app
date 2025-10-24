"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { TemplateCard } from "@/components/template-card"
import { TrialPreviewSidebar } from "@/components/trial-preview-sidebar"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeftIcon, ArrowRightIcon, SearchIcon, GripVerticalIcon, XIcon, PlusIcon } from "lucide-react"
import { COLLABORATION_LEVEL_COPY, COLLABORATION_LEVEL_SEQUENCE } from "@/lib/collaboration-level"
import type { Template, Task, AssistLevel } from "@/lib/types"

const steps = [
  { id: 1, name: "Template & Basics", description: "Choose template and set details" },
  { id: 2, name: "Tasks", description: "Select and order tasks" },
  { id: 3, name: "Review & Launch", description: "Confirm and launch trial" },
]

const collaborationLevelOptions: { value: AssistLevel; label: string; description: string }[] =
  COLLABORATION_LEVEL_SEQUENCE.map((level) => ({
    value: level,
    label: COLLABORATION_LEVEL_COPY[level].label,
    description: COLLABORATION_LEVEL_COPY[level].description,
  }))

const LOCAL_STORAGE_KEY = "demo-trials"

const slugify = (value: string) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")

const formatDisplayDate = (date: Date) =>
  date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })

const deriveNameFromEmail = (email: string) => {
  const localPart = email.split("@")[0] || email
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((segment) => segment.charAt(0).toUpperCase() + segment.slice(1))
    .join(" ")
    .trim() || email
}

export default function NewTrialPage() {
  console.log("[v0] NewTrialPage component rendering")

  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [templates, setTemplates] = useState<Template[]>([])
  const [taskLibrary, setTaskLibrary] = useState<Task[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  // Form state
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)
  const [trialName, setTrialName] = useState("")
  const [role, setRole] = useState("")
  const [description, setDescription] = useState("")
  const [duration, setDuration] = useState(7)
  const [compensation, setCompensation] = useState(500)
  const [assistLevel, setAssistLevel] = useState<AssistLevel>("MEDIUM")
  const [selectedTasks, setSelectedTasks] = useState<Task[]>([])
  const [consentChecked, setConsentChecked] = useState(false)
  const [candidateEmails, setCandidateEmails] = useState("")

  // Load fixtures
  useEffect(() => {
    console.log("[v0] Loading fixtures...")
    fetch("/fixtures/templates.json")
      .then((res) => {
        console.log("[v0] Templates response:", res.status)
        return res.json()
      })
      .then((data) => {
        console.log("[v0] Templates loaded:", data.length, "templates")
        setTemplates(data)
      })
      .catch((err) => console.error("[v0] Error loading templates:", err))

    fetch("/fixtures/task_library.json")
      .then((res) => {
        console.log("[v0] Task library response:", res.status)
        return res.json()
      })
      .then((data) => {
        console.log("[v0] Task library loaded:", data.length, "tasks")
        setTaskLibrary(data)
      })
      .catch((err) => console.error("[v0] Error loading task library:", err))
  }, [])

  useEffect(() => {
    if (selectedTemplate) {
      setTrialName(selectedTemplate.title)
      setRole(selectedTemplate.role)
      setDescription(selectedTemplate.description)
      setDuration(selectedTemplate.defaultDuration)
      setCompensation(selectedTemplate.defaultCompensation)
      setAssistLevel(selectedTemplate.defaultAssistLevel)

      // Pre-select suggested tasks
      const suggested = taskLibrary.filter((task) => selectedTemplate.suggestedTasks.includes(task.id))
      setSelectedTasks(suggested.map((task, index) => ({ ...task, order: index + 1 })))
    }
  }, [selectedTemplate, taskLibrary])

  const canProceedStep1 = trialName && role && duration > 0 && compensation > 0
  const canProceedStep2 = selectedTasks.length >= 1
  const canLaunch = consentChecked

  const handleNext = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const handleSaveDraft = () => {
    console.log("[v0] Saving as draft...")
    router.push("/trials")
  }

  const handleLaunch = () => {
    console.log("[v0] Launching trial...")
    const normalizedDuration = Math.max(duration, 1)
    const slugBase = slugify(trialName || role)
    const trialId = slugBase || `trial-${Date.now()}`
    const today = new Date()
    const endDate = new Date(today.getTime() + normalizedDuration * 24 * 60 * 60 * 1000)
    const fallbackTasks = taskLibrary.slice(0, Math.max(1, Math.min(3, taskLibrary.length)))

    const preparedTasks = (selectedTasks.length > 0 ? selectedTasks : fallbackTasks).map((task, index) => ({
      id: task.id || `task-${index}`,
      title: task.title,
      description: task.brief ?? "",
      estimatedHours: task.estHours ?? 4,
    }))

    const candidateList = candidateEmails
      .split(/[\n,]+/)
      .map((entry) => entry.trim())
      .filter(Boolean)
      .map((email, index) => ({
        id: `candidate-${trialId}-${index}`,
        name: deriveNameFromEmail(email),
        email,
        status: "invited" as const,
        progress: 0,
        tasksCompleted: 0,
        totalTasks: preparedTasks.length,
        isPaid: false,
      }))

    const newTrialRecord = {
      id: trialId,
      name: trialName || "Untitled Trial",
      role: role || "Role TBD",
      description,
      duration: normalizedDuration,
      compensation,
      status: "active",
      assistLevel,
      startDate: formatDisplayDate(today),
      endDate: formatDisplayDate(endDate),
      tasks: preparedTasks,
      candidates: candidateList,
      activities: [
        {
          id: `activity-${Date.now()}`,
          type: "candidate_invited" as const,
          user: "You",
          description: "launched this trial",
          timestamp: "Just now",
        },
        ...candidateList.map((candidate) => ({
          id: `activity-invite-${candidate.id}`,
          type: "candidate_invited" as const,
          user: "You",
          description: `invited ${candidate.name}`,
          timestamp: "Just now",
        })),
      ],
    }

    try {
      const existingRaw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
      const existingRecords: any[] = existingRaw ? JSON.parse(existingRaw) : []
      const filteredRecords = existingRecords.filter((record) => record?.id !== trialId)
      filteredRecords.push(newTrialRecord)
      window.localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(filteredRecords))
    } catch (error) {
      console.error("[v0] Failed to persist new trial record:", error)
    }

    router.push(`/trials/${trialId}`)
  }

  const addTask = (task: Task) => {
    if (!selectedTasks.find((t) => t.id === task.id)) {
      setSelectedTasks([...selectedTasks, { ...task, order: selectedTasks.length + 1 }])
    }
  }

  const removeTask = (taskId: string) => {
    setSelectedTasks(selectedTasks.filter((t) => t.id !== taskId))
  }

  const filteredLibrary = taskLibrary.filter(
    (task) =>
      !selectedTasks.find((t) => t.id === task.id) &&
      (task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.brief?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        task.tags?.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()))),
  )

  console.log("[v0] Render state:", { currentStep, templatesCount: templates.length, tasksCount: taskLibrary.length })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Progress */}
            <div className="flex items-center gap-2">
              {steps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-2 flex-1">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium ${
                      currentStep >= step.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {step.id}
                  </div>
                  <div className="flex-1">
                    <p
                      className={`text-sm font-medium ${currentStep >= step.id ? "text-foreground" : "text-muted-foreground"}`}
                    >
                      {step.name}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`h-px flex-1 ${currentStep > step.id ? "bg-primary" : "bg-border"}`} />
                  )}
                </div>
              ))}
            </div>

            {/* Step 1: Template & Basics */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Choose a Template</h2>
                    <p className="text-sm text-muted-foreground">Start with a pre-configured role template</p>
                  </CardHeader>
                  <CardContent>
                    {templates.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">Loading templates...</p>
                    ) : (
                      <div className="grid gap-4 sm:grid-cols-2">
                        {templates.map((template) => (
                          <TemplateCard
                            key={template.id}
                            template={template}
                            selected={selectedTemplate?.id === template.id}
                            onClick={() => setSelectedTemplate(template)}
                          />
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Trial Details</h2>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="trialName">Trial Name</Label>
                      <Input
                        id="trialName"
                        value={trialName}
                        onChange={(e) => setTrialName(e.target.value)}
                        placeholder="e.g., Senior Frontend Developer Trial"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="role">Role</Label>
                      <Input
                        id="role"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        placeholder="e.g., Frontend Engineer"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="description">Description (optional)</Label>
                      <Textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Brief description of what this trial evaluates..."
                        rows={3}
                      />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="duration">Duration (days)</Label>
                        <Input
                          id="duration"
                          type="number"
                          value={duration}
                          onChange={(e) => setDuration(Number.parseInt(e.target.value) || 0)}
                          min={1}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="compensation">Compensation ($)</Label>
                        <Input
                          id="compensation"
                          type="number"
                          value={compensation}
                          onChange={(e) => setCompensation(Number.parseInt(e.target.value) || 0)}
                          min={0}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Collaboration Level</Label>
                      <div className="space-y-2">
                        {collaborationLevelOptions.map((level) => (
                          <label
                            key={level.value}
                            className={`flex items-start gap-3 rounded-lg border p-3 cursor-pointer transition-colors ${
                              assistLevel === level.value ? "border-primary bg-primary/5" : "border-border"
                            }`}
                          >
                            <input
                              type="radio"
                              name="assistLevel"
                              value={level.value}
                              checked={assistLevel === level.value}
                              onChange={(e) => setAssistLevel(e.target.value as AssistLevel)}
                              className="mt-0.5"
                            />
                            <div>
                              <p className="font-medium text-foreground">{level.label}</p>
                              <p className="text-sm text-muted-foreground">{level.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 2: Tasks */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Selected Tasks</h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedTasks.length} task{selectedTasks.length !== 1 ? "s" : ""} selected (1-5 recommended)
                    </p>
                  </CardHeader>
                  <CardContent>
                    {selectedTasks.length === 0 ? (
                      <p className="text-center text-muted-foreground py-8">No tasks selected yet</p>
                    ) : (
                      <div className="space-y-2">
                        {selectedTasks.map((task, index) => (
                          <div
                            key={task.id}
                            className="flex items-start gap-3 rounded-lg border border-border p-4 bg-card"
                          >
                            <GripVerticalIcon className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground flex-shrink-0">
                              {index + 1}
                            </div>
                            <div className="flex-1 space-y-1">
                              <p className="font-medium text-foreground">{task.title}</p>
                              <p className="text-sm text-muted-foreground leading-relaxed">{task.brief}</p>
                              {task.estHours && (
                                <p className="text-xs text-muted-foreground">Est. {task.estHours} hours</p>
                              )}
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeTask(task.id)}
                              className="flex-shrink-0"
                            >
                              <XIcon className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Task Library</h2>
                    <div className="relative mt-2">
                      <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        placeholder="Search tasks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-9"
                      />
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {filteredLibrary.map((task) => (
                        <div
                          key={task.id}
                          className="flex items-start gap-3 rounded-lg border border-border p-4 hover:border-primary/50 transition-colors"
                        >
                          <div className="flex-1 space-y-1">
                            <p className="font-medium text-foreground">{task.title}</p>
                            <p className="text-sm text-muted-foreground leading-relaxed">{task.brief}</p>
                            <div className="flex items-center gap-2">
                              {task.estHours && (
                                <span className="text-xs text-muted-foreground">Est. {task.estHours}h</span>
                              )}
                              {task.tags && (
                                <div className="flex gap-1">
                                  {task.tags.map((tag) => (
                                    <Badge key={tag} variant="secondary" className="text-xs">
                                      {tag}
                                    </Badge>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                          <Button variant="outline" size="sm" onClick={() => addTask(task)} className="flex-shrink-0">
                            <PlusIcon className="h-4 w-4 mr-1" />
                            Add
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Step 3: Review & Launch */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">AI Colleague Configuration</h2>
                    <p className="text-sm text-muted-foreground">Read-only for demo</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Model</span>
                      <span className="font-medium text-foreground">Claude Sonnet 4.5</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Tools Enabled</span>
                      <span className="font-medium text-foreground">Code Review, Documentation</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Assistiveness</span>
                      <Badge variant="secondary">
                        {COLLABORATION_LEVEL_COPY[assistLevel]?.label ?? assistLevel}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Seeded Mistakes</span>
                      <span className="font-medium text-foreground">Low</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Consent & Payout</h2>
                  </CardHeader>
                  <CardContent>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <Checkbox checked={consentChecked} onCheckedChange={(checked) => setConsentChecked(!!checked)} />
                      <div className="text-sm">
                        <p className="text-foreground">
                          I confirm that candidates will be paid <strong>${compensation}</strong> upon completion. This
                          trial uses synthetic tasks and does not involve production IP.
                        </p>
                      </div>
                    </label>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <h2 className="text-xl font-semibold text-foreground">Invite Candidates (Optional)</h2>
                    <p className="text-sm text-muted-foreground">You can invite candidates now or later</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <Textarea
                      placeholder="Enter email addresses, one per line..."
                      value={candidateEmails}
                      onChange={(e) => setCandidateEmails(e.target.value)}
                      rows={4}
                    />
                    <p className="text-xs text-muted-foreground">Or copy the invite link after launching the trial</p>
                  </CardContent>
                </Card>
              </div>
            )}

            {/* Navigation */}
            <div className="flex items-center justify-between pt-4">
              <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                <ArrowLeftIcon className="mr-2 h-4 w-4" />
                Back
              </Button>
              <div className="flex gap-2">
                <Button variant="outline" onClick={handleSaveDraft}>
                  Save as Draft
                </Button>
                {currentStep < 3 ? (
                  <Button
                    onClick={handleNext}
                    disabled={(currentStep === 1 && !canProceedStep1) || (currentStep === 2 && !canProceedStep2)}
                  >
                    Next
                    <ArrowRightIcon className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button onClick={handleLaunch} disabled={!canLaunch}>
                    Launch Trial
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Preview Sidebar */}
          <div className="lg:col-span-1">
            <TrialPreviewSidebar
              trialName={trialName}
              role={role}
              duration={duration}
              compensation={compensation}
              assistLevel={assistLevel}
              tasks={selectedTasks}
            />
          </div>
        </div>
      </main>
    </div>
  )
}
