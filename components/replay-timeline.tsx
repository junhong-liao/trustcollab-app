"use client"

import { useMemo, useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bot, Check, Circle, Eye, FlaskConical, HelpCircle, MessageSquare, Pause, Play } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { motion } from "framer-motion"

interface SessionEvent {
  id: string
  t: number
  type: string
  text: string
  bookmark_id?: string
  artifact_ref?: string
}

interface ReplayTimelineProps {
  events: SessionEvent[]
  currentEventId?: string
  onEventClick: (eventId: string) => void
  isPlaying?: boolean
  onPlayToggle?: () => void
  playbackSpeed?: number
  onPlaybackChange?: (speed: number) => void
  speedOptions?: number[]
}

export function ReplayTimeline({
  events,
  currentEventId,
  onEventClick,
  isPlaying,
  onPlayToggle,
  playbackSpeed,
  onPlaybackChange,
  speedOptions,
}: ReplayTimelineProps) {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false)
  const [internalSpeed, setInternalSpeed] = useState(1)

  const speeds = useMemo(() => speedOptions ?? [1, 1.25, 1.5], [speedOptions])
  const playing = isPlaying ?? internalIsPlaying
  const activeSpeed = playbackSpeed ?? internalSpeed

  const togglePlay = () => {
    if (onPlayToggle) {
      onPlayToggle()
    } else {
      setInternalIsPlaying((prev) => !prev)
    }
  }

  const handleSpeedChange = (speed: number) => {
    if (onPlaybackChange) {
      onPlaybackChange(speed)
    } else {
      setInternalSpeed(speed)
    }
  }

  const getEventIcon = (type: string): LucideIcon => {
    switch (type) {
      case "prompt":
        return MessageSquare
      case "ai_suggestion":
        return Bot
      case "user_action":
        return Check
      case "test":
        return FlaskConical
      case "clarifying_question":
        return HelpCircle
      case "observation":
        return Eye
      default:
        return Circle
    }
  }

  const getEventColor = (type: string) => {
    switch (type) {
      case "prompt":
        return "bg-primary/10 text-primary border-primary/20"
      case "ai_suggestion":
        return "bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
      case "user_action":
        return "bg-green-100 text-green-800 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
      case "test":
        return "bg-purple-100 text-purple-800 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800"
      case "clarifying_question":
        return "bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800"
      case "observation":
        return "bg-slate-100 text-slate-900 border-slate-200 dark:bg-slate-900/30 dark:text-slate-100 dark:border-slate-700"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="sm" onClick={togglePlay} aria-pressed={playing}>
          {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
        </Button>
        <div className="flex gap-1 rounded-full border border-border/70 bg-background/80 p-1 backdrop-blur">
          {speeds.map((speed) => (
            <Button
              key={speed}
              variant={activeSpeed === speed ? "secondary" : "ghost"}
              size="sm"
              className={activeSpeed === speed ? "bg-primary text-primary-foreground shadow" : "text-muted-foreground"}
              onClick={() => handleSpeedChange(speed)}
            >
              {speed.toFixed(speed % 1 === 0 ? 0 : 2).replace(/\.?0+$/, "")}×
            </Button>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        {events.map((event, index) => {
          const Icon = getEventIcon(event.type)

          return (
            <motion.button
              key={event.id}
              onClick={() => onEventClick(event.id)}
              className={`w-full rounded-lg border p-3 text-left transition-all hover:shadow-sm ${
                currentEventId === event.id ? "shadow-lg ring-2 ring-primary" : ""
              } ${getEventColor(event.type)}`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.01, x: 6 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-start gap-2">
                <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                <div className="flex-1 space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs">
                      {Math.floor(event.t / 60)}:{(event.t % 60).toString().padStart(2, "0")}
                    </Badge>
                    <span className="text-xs font-medium capitalize">{event.type.replace("_", " ")}</span>
                  </div>
                  <p className="text-sm">{event.text}</p>
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}
