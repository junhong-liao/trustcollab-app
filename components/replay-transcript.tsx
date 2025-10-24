"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Paperclip } from "lucide-react"

interface SessionEvent {
  id: string
  t: number
  type: string
  text: string
  bookmark_id?: string
  artifact_ref?: string
}

interface ReplayTranscriptProps {
  events: SessionEvent[]
  currentEventId?: string
}

export function ReplayTranscript({ events, currentEventId }: ReplayTranscriptProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transcript</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {events.map((event) => (
          <div
            key={event.id}
            id={event.id}
            className={`rounded-lg border p-4 transition-all ${
              currentEventId === event.id ? "bg-primary/5 ring-2 ring-primary" : "bg-card"
            }`}
          >
            <div className="mb-2 flex items-center gap-2">
              <Badge variant="outline" className="text-xs">
                {Math.floor(event.t / 60)}:{(event.t % 60).toString().padStart(2, "0")}
              </Badge>
              <span className="text-xs font-medium capitalize text-muted-foreground">
                {event.type.replace("_", " ")}
              </span>
            </div>
            <p className="text-sm text-foreground">{event.text}</p>
            {event.artifact_ref && (
              <div className="mt-2">
                <Badge variant="secondary" className="text-xs">
                  <span className="flex items-center gap-1">
                    <Paperclip className="h-3.5 w-3.5" aria-hidden />
                    {event.artifact_ref}
                  </span>
                </Badge>
              </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
