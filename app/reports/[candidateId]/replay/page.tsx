"use client"

import { use, useState, useEffect } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ConfidenceRing } from "@/components/confidence-ring"
import { ScorecardDrawer } from "@/components/scorecard-drawer"
import { AIColleagueSummary } from "@/components/ai-colleague-summary"
import { ReplayTimeline } from "@/components/replay-timeline"
import { ReplayTranscript } from "@/components/replay-transcript"
import { MomentsStrip } from "@/components/moments-strip"
import { RiskFlags } from "@/components/risk-flags"
import { PaymentConsentBadge } from "@/components/payment-consent-badge"
import { ShareDialog } from "@/components/share-dialog"
import { ArrowLeftIcon, SlidersHorizontalIcon } from "lucide-react"
import Link from "next/link"

export default function ReplayPage({ params }: { params: Promise<{ candidateId: string }> }) {
  const { candidateId } = use(params)
  const [sessionEvents, setSessionEvents] = useState<any[]>([])
  const [rubric, setRubric] = useState<any>(null)
  const [aiConfig, setAIConfig] = useState<any>(null)
  const [currentEventId, setCurrentEventId] = useState<string>()
  const [scorecardOpen, setScorecardOpen] = useState(false)

  useEffect(() => {
    // Load fixture data
    Promise.all([
      fetch("/fixtures/session_events.json").then((r) => r.json()),
      fetch("/fixtures/rubric.json").then((r) => r.json()),
      fetch("/fixtures/ai_config.json").then((r) => r.json()),
    ]).then(([events, rubricData, configData]) => {
      setSessionEvents(events)
      setRubric(rubricData)
      setAIConfig(configData)
    })
  }, [])

  const handleEventClick = (eventId: string) => {
    setCurrentEventId(eventId)
    // Scroll to event in transcript
    document.getElementById(eventId)?.scrollIntoView({ behavior: "smooth", block: "center" })
  }

  const handleMomentClick = (bookmarkId: string) => {
    const event = sessionEvents.find((e) => e.bookmark_id === bookmarkId)
    if (event) {
      handleEventClick(event.id)
    }
  }

  const moments = [
    { id: "moment_rejected_hint", label: "Rejected bad AI hint", type: "positive" as const },
    { id: "moment_clarifying_q", label: "Asked clarifying Q", type: "positive" as const },
    { id: "moment_test_first", label: "Wrote test first", type: "positive" as const },
  ]

  const riskFlags = [
    { id: "risk_1", label: "Over-trusting AI", severity: "medium" as const, bookmarkId: "evt_2" },
    { id: "risk_2", label: "No tests initially", severity: "low" as const, bookmarkId: "evt_8" },
  ]

  const shareSummary = [
    "Strong technical skills with excellent React knowledge",
    "Proactive problem-solving and good judgment",
    "Rejected suboptimal AI suggestions appropriately",
    "Asked clarifying questions when needed",
    "Wrote comprehensive tests",
    "Overall score: 87/100 - Recommend to hire",
  ]

  if (!sessionEvents.length || !rubric || !aiConfig) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <main className="mx-auto max-w-7xl px-6 py-8">
          <div className="animate-pulse space-y-4">
            <div className="h-8 w-64 rounded bg-muted" />
            <div className="h-64 rounded bg-muted" />
          </div>
        </main>
      </div>
    )
  }

  const overallScore = Math.round(rubric.competencies.reduce((sum: number, c: any) => sum + c.score * c.weight, 0))

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-6">
          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-4">
              <Button asChild variant="ghost" size="sm">
                <Link href={`/reports/${candidateId}`}>
                  <ArrowLeftIcon className="h-4 w-4" />
                </Link>
              </Button>
              <div>
                <h1 className="text-3xl font-semibold text-foreground text-balance">Session Replay</h1>
                <p className="mt-1 text-muted-foreground">Senior Frontend Developer Trial</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ConfidenceRing score={overallScore} size={80} strokeWidth={6} />
              <Badge className="bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                Assistiveness: {aiConfig.assistiveness}
              </Badge>
              <Button variant="outline" onClick={() => setScorecardOpen(true)}>
                <SlidersHorizontalIcon className="mr-2 h-4 w-4" />
                Scorecard
              </Button>
              <ShareDialog
                candidateName="Sarah Chen"
                reportUrl={`https://app.example.com/reports/${candidateId}`}
                summary={shareSummary}
              />
            </div>
          </div>

          <PaymentConsentBadge amount={500} paidDate="2d ago" consentGiven={true} />

          {/* AI Colleague Summary */}
          <AIColleagueSummary config={aiConfig} />

          <RiskFlags flags={riskFlags} onFlagClick={handleMomentClick} />

          {/* Moments Strip */}
          <MomentsStrip moments={moments} onMomentClick={handleMomentClick} />

          {/* Main Content - Timeline + Transcript */}
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Left: Timeline */}
            <div className="lg:col-span-1">
              <div className="sticky top-6">
                <h2 className="mb-4 text-lg font-semibold text-foreground">Timeline</h2>
                <ReplayTimeline
                  events={sessionEvents}
                  currentEventId={currentEventId}
                  onEventClick={handleEventClick}
                />
              </div>
            </div>

            {/* Right: Transcript & Artifacts */}
            <div className="lg:col-span-2">
              <ReplayTranscript events={sessionEvents} currentEventId={currentEventId} />
            </div>
          </div>
        </div>
      </main>

      {/* Scorecard Drawer */}
      {rubric && (
        <ScorecardDrawer
          open={scorecardOpen}
          onOpenChange={setScorecardOpen}
          competencies={rubric.competencies}
          onJumpToMoment={handleMomentClick}
        />
      )}
    </div>
  )
}
