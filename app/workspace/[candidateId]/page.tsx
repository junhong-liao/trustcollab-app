"use client"

import { useEffect, useMemo, useState } from "react"
import { Header } from "@/components/header"
import { WorkspaceTaskList } from "@/components/workspace-task-list"
import { Progress } from "@/components/ui/progress"
import { ReplayTimeline } from "@/components/replay-timeline"
import { WorkspaceLivePlayer } from "@/components/workspace-live-player"

type SessionEvent = {
  id: string
  t: number
  type: "prompt" | "ai_suggestion" | "user_action" | "test" | "clarifying_question" | "observation"
  text: string
  taskId?: string
}

export default function WorkspacePage({ params }: { params: { candidateId: string } }) {
  void params
  // Mock data - will be replaced with real data later
  const [tasks] = useState([
    {
      id: "1",
      title: "Build responsive navigation component",
      description: "Create a mobile-friendly navigation bar with dropdown menus and search functionality",
      estimatedHours: 4,
      status: "completed" as const,
    },
    {
      id: "2",
      title: "Implement user authentication flow",
      description: "Build login, signup, and password reset pages with form validation",
      estimatedHours: 6,
      status: "in-progress" as const,
    },
    {
      id: "3",
      title: "Create data visualization dashboard",
      description: "Build interactive charts and graphs using a charting library",
      estimatedHours: 8,
      status: "pending" as const,
    },
    {
      id: "4",
      title: "Optimize application performance",
      description: "Identify and fix performance bottlenecks, implement code splitting",
      estimatedHours: 5,
      status: "pending" as const,
    },
  ])

  const [currentTaskId, setCurrentTaskId] = useState("2")
  const sessionEvents = useMemo<SessionEvent[]>(
    () => [
      {
        id: "evt_prompt",
        t: 0,
        type: "observation",
        text: "Observer noted the candidate reviewed requirements for the responsive navigation component.",
        taskId: "1",
      },
      {
        id: "evt_ai_suggestion_1",
        t: 45,
        type: "observation",
        text: "Candidate sketched the desktop layout and planned the Tailwind structure aloud.",
        taskId: "1",
      },
      {
        id: "evt_user_action_1",
        t: 120,
        type: "observation",
        text: "Candidate scaffolded the navigation component and wired the mobile toggle state.",
        taskId: "1",
      },
      {
        id: "evt_ai_suggestion_2",
        t: 180,
        type: "observation",
        text: "Candidate compared animation approaches and selected CSS transitions for the slide-out menu.",
        taskId: "1",
      },
      {
        id: "evt_user_action_2",
        t: 195,
        type: "observation",
        text: "Candidate refactored styles for smoother mobile performance and removed unused variants.",
        taskId: "1",
      },
      {
        id: "evt_question",
        t: 240,
        type: "observation",
        text: "Candidate confirmed accessibility expectations and queued follow-up items in notes.",
        taskId: "2",
      },
    ],
    [],
  )

  const [currentEventId, setCurrentEventId] = useState(() => sessionEvents[0]?.id)
  const [isTimelinePlaying, setIsTimelinePlaying] = useState(true)
  const [timelineSpeed, setTimelineSpeed] = useState(1)
  const [highlightedTaskId, setHighlightedTaskId] = useState<string>()

  useEffect(() => {
    if (!isTimelinePlaying || !currentEventId || !sessionEvents.length) {
      return
    }

    const currentIndex = sessionEvents.findIndex((event) => event.id === currentEventId)
    const nextEvent = sessionEvents[(currentIndex + 1) % sessionEvents.length]
    const timeout = window.setTimeout(() => {
      setCurrentEventId(nextEvent.id)
    }, Math.max(1200, 4200 / timelineSpeed))

    return () => window.clearTimeout(timeout)
  }, [isTimelinePlaying, currentEventId, sessionEvents, timelineSpeed])

  useEffect(() => {
    const event = sessionEvents.find((item) => item.id === currentEventId)
    if (!event?.taskId) {
      setHighlightedTaskId(undefined)
      return
    }

    setHighlightedTaskId(event.taskId)
    const timeout = window.setTimeout(() => setHighlightedTaskId(undefined), 1500)
    return () => window.clearTimeout(timeout)
  }, [currentEventId, sessionEvents])

  const completedTasks = tasks.filter((t) => t.status === "completed").length
  const progress = (completedTasks / tasks.length) * 100

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-[1800px] px-6 py-8">
        <div className="space-y-6">
          {/* Progress Header */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <h1 className="text-3xl font-semibold text-foreground text-balance">Your Workspace</h1>
                <p className="mt-1 text-muted-foreground">Senior Frontend Developer Trial</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-card/70 px-5 py-3 text-right shadow-sm backdrop-blur">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Overall Progress</p>
                <p className="text-2xl font-semibold text-foreground">
                  {completedTasks}/{tasks.length}
                </p>
              </div>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Workspace Grid */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <WorkspaceLivePlayer />
              <WorkspaceTaskList
                tasks={tasks}
                currentTaskId={currentTaskId}
                highlightedTaskId={highlightedTaskId}
                onTaskSelect={setCurrentTaskId}
              />
            </div>

            <div className="lg:col-span-4">
              <div className="flex h-full min-h-[60vh] flex-col rounded-3xl border border-border/50 bg-card/85 p-6 shadow-sm backdrop-blur">
                <div className="mb-4">
                  <h2 className="text-lg font-semibold text-foreground">Timeline</h2>
                  <p className="text-sm text-muted-foreground">Observer feed of candidate activity</p>
                </div>
                <div className="flex-1 overflow-hidden">
                  <div className="h-full overflow-y-auto pr-1">
                    <ReplayTimeline
                      events={sessionEvents}
                      currentEventId={currentEventId}
                      onEventClick={(eventId) => {
                        setCurrentEventId(eventId)
                        const matchingEvent = sessionEvents.find((event) => event.id === eventId)
                        if (matchingEvent?.taskId) {
                          setCurrentTaskId(matchingEvent.taskId)
                        }
                        setIsTimelinePlaying(false)
                      }}
                      isPlaying={isTimelinePlaying}
                      onPlayToggle={() => setIsTimelinePlaying((prev) => !prev)}
                      playbackSpeed={timelineSpeed}
                      onPlaybackChange={(speed) => setTimelineSpeed(speed)}
                      speedOptions={[1, 1.35, 1.6]}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
