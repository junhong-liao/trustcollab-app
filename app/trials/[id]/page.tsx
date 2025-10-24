"use client"

import { use, useEffect, useState } from "react"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrialTabs } from "@/components/trial-tabs"
import { TrialConfiguration } from "@/components/trial-configuration"
import { TrialCandidates } from "@/components/trial-candidates"
import { TrialActivity } from "@/components/trial-activity"
import { SaveBar } from "@/components/save-bar"
import { ConflictModal } from "@/components/conflict-modal"
import { ArrowLeftIcon, MoreVerticalIcon } from "lucide-react"
import Link from "next/link"

const LOCAL_STORAGE_KEY = "demo-trials"

export default function TrialDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const [hasChanges, setHasChanges] = useState(false)
  const [showConflictModal, setShowConflictModal] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  // Mock data - will be replaced with real data later
  const [trial, setTrial] = useState({
    id,
    name: "Senior Frontend Developer Trial",
    role: "Frontend Engineer",
    status: "active" as const,
    duration: 7,
    compensation: 500,
    description:
      "This trial evaluates frontend development skills through real-world tasks including component building, state management, and API integration.",
    startDate: "Jan 15, 2025",
    endDate: "Jan 22, 2025",
    tasks: [
      {
        id: "1",
        title: "Build responsive navigation component",
        description: "Create a mobile-friendly navigation bar with dropdown menus and search functionality",
        estimatedHours: 4,
      },
      {
        id: "2",
        title: "Implement user authentication flow",
        description: "Build login, signup, and password reset pages with form validation",
        estimatedHours: 6,
      },
      {
        id: "3",
        title: "Create data visualization dashboard",
        description: "Build interactive charts and graphs using a charting library",
        estimatedHours: 8,
      },
      {
        id: "4",
        title: "Optimize application performance",
        description: "Identify and fix performance bottlenecks, implement code splitting",
        estimatedHours: 5,
      },
    ],
  })

  const [candidates, setCandidates] = useState([
    {
      id: "1",
      name: "Sarah Chen",
      email: "sarah@example.com",
      status: "in-progress" as const,
      progress: 75,
      tasksCompleted: 3,
      totalTasks: 4,
      lastActive: "2 hours ago",
      isPaid: false,
    },
    {
      id: "2",
      name: "Michael Rodriguez",
      email: "michael@example.com",
      status: "in-progress" as const,
      progress: 50,
      tasksCompleted: 2,
      totalTasks: 4,
      lastActive: "5 hours ago",
      isPaid: false,
    },
    {
      id: "3",
      name: "Emily Watson",
      email: "emily@example.com",
      status: "invited" as const,
      progress: 0,
      tasksCompleted: 0,
      totalTasks: 4,
      isPaid: false,
    },
  ])

  const [activities, setActivities] = useState([
    {
      id: "1",
      type: "task_completed" as const,
      user: "Sarah Chen",
      description: "completed Build responsive navigation component",
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      type: "message" as const,
      user: "Michael Rodriguez",
      description: "asked a question about API integration",
      timestamp: "5 hours ago",
    },
    {
      id: "3",
      type: "task_completed" as const,
      user: "Sarah Chen",
      description: "completed Implement user authentication flow",
      timestamp: "1 day ago",
    },
    {
      id: "4",
      type: "candidate_invited" as const,
      user: "You",
      description: "invited Emily Watson to the trial",
      timestamp: "2 days ago",
    },
  ])

  useEffect(() => {
    if (typeof window === "undefined") {
      return
    }

    try {
      const storedRaw = window.localStorage.getItem(LOCAL_STORAGE_KEY)
      if (!storedRaw) {
        return
      }

      const storedTrials = JSON.parse(storedRaw)
      const storedTrial = Array.isArray(storedTrials)
        ? storedTrials.find((record) => record?.id === id)
        : undefined

      if (!storedTrial) {
        return
      }

      setTrial((prev) => ({
        ...prev,
        ...storedTrial,
        tasks:
          Array.isArray(storedTrial.tasks) && storedTrial.tasks.length > 0
            ? storedTrial.tasks
            : prev.tasks,
      }))

      if (Array.isArray(storedTrial.candidates)) {
        setCandidates(storedTrial.candidates)
      } else {
        setCandidates([])
      }

      if (Array.isArray(storedTrial.activities)) {
        setActivities(storedTrial.activities)
      } else {
        setActivities([])
      }
    } catch (error) {
      console.error("[v0] Failed to load stored trial:", error)
    }
  }, [id])

  const handleSave = (data: any) => {
    const candidatesInProgress = candidates.filter((c) => c.status === "in-progress").length

    if (trial.status === "active" && candidatesInProgress > 0) {
      setShowConflictModal(true)
    } else {
      performSave(data)
    }
  }

  const performSave = (data: any) => {
    setIsSaving(true)
    // Simulate API call
    setTimeout(() => {
      setTrial({ ...trial, ...data })
      setHasChanges(false)
      setIsSaving(false)
    }, 1000)
  }

  const handleDiscard = () => {
    setHasChanges(false)
  }

  const handleInviteCandidates = (newCandidates: { name: string; email: string }[], message: string) => {
    const invited = newCandidates.map((c, index) => ({
      id: `candidate-${Date.now()}-${index}`,
      name: c.name,
      email: c.email,
      status: "invited" as const,
      progress: 0,
      tasksCompleted: 0,
      totalTasks: trial.tasks.length,
      isPaid: false,
    }))
    setCandidates([...candidates, ...invited])
  }

  const handleRemoveCandidate = (candidateId: string) => {
    if (confirm("Are you sure you want to remove this candidate?")) {
      setCandidates(candidates.filter((c) => c.id !== candidateId))
    }
  }

  const handleMarkPaid = (candidateId: string) => {
    setCandidates(candidates.map((c) => (c.id === candidateId ? { ...c, isPaid: true } : c)))
  }

  const statusColors = {
    draft: "bg-muted text-muted-foreground",
    active: "bg-primary/10 text-primary",
    completed: "bg-green-100 text-green-700",
  }

  const candidatesInProgress = candidates.filter((c) => c.status === "in-progress").length
  const statusClass = statusColors[trial.status as keyof typeof statusColors] ?? statusColors.draft
  const statusLabel = trial.status
    ? trial.status.charAt(0).toUpperCase() + trial.status.slice(1)
    : "Draft"

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/">
                    <ArrowLeftIcon className="h-4 w-4" />
                  </Link>
                </Button>
                <h1 className="text-3xl font-semibold text-foreground text-balance">{trial.name}</h1>
                <Badge variant="secondary" className={statusClass}>
                  {statusLabel}
                </Badge>
              </div>
              <p className="ml-12 text-muted-foreground">{trial.role}</p>
            </div>
            <Button variant="ghost" size="sm">
              <MoreVerticalIcon className="h-5 w-5" />
            </Button>
          </div>

          {/* Tabs */}
          <TrialTabs
            trialId={trial.id}
            configurationContent={<TrialConfiguration trial={trial} onSave={handleSave} hasChanges={hasChanges} />}
            candidatesContent={
              <TrialCandidates
                candidates={candidates}
                onInvite={handleInviteCandidates}
                onRemove={handleRemoveCandidate}
                onMarkPaid={handleMarkPaid}
              />
            }
            activityContent={<TrialActivity activities={activities} />}
          />
        </div>
      </main>

      <SaveBar isVisible={hasChanges} onSave={() => handleSave(trial)} onDiscard={handleDiscard} isSaving={isSaving} />

      <ConflictModal
        isOpen={showConflictModal}
        onClose={() => setShowConflictModal(false)}
        onClone={() => {
          console.log("Clone trial")
          setShowConflictModal(false)
        }}
        onApply={() => {
          performSave(trial)
          setShowConflictModal(false)
        }}
        onForce={() => {
          performSave(trial)
          setShowConflictModal(false)
        }}
        candidatesInProgress={candidatesInProgress}
      />
    </div>
  )
}
