"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { CheckIcon, CopyIcon, ShareIcon } from "lucide-react"
import { toast } from "sonner"
import confetti from "canvas-confetti"

interface ShareDialogProps {
  candidateName: string
  reportUrl: string
  summary: string[]
}

export function ShareDialog({ candidateName, reportUrl, summary }: ShareDialogProps) {
  const [isPublic, setIsPublic] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopySummary = () => {
    const summaryText = `${candidateName} - Work Trial Report\n\n${summary.map((s) => `• ${s}`).join("\n")}\n\nView full report: ${reportUrl}`
    navigator.clipboard.writeText(summaryText)
    setCopied(true)
    toast.success("Summary copied to clipboard")
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSendToSlack = () => {
    // Trigger confetti
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ["#3b82f6", "#10b981", "#8b5cf6"],
    })
    toast.success("Report sent to Slack!")
  }

  const handlePublicToggle = (checked: boolean) => {
    setIsPublic(checked)
    if (checked) {
      toast.success("Public link enabled")
    } else {
      toast.info("Public link disabled")
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="outline">
          <ShareIcon className="mr-2 h-4 w-4" />
          Share
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Share Report</DialogTitle>
          <DialogDescription>Share this candidate report with your team or stakeholders.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          {/* Public View Toggle */}
          <div className="flex items-center justify-between rounded-lg border p-4">
            <div className="space-y-0.5">
              <Label htmlFor="public-view" className="text-sm font-medium">
                Public View
              </Label>
              <p className="text-xs text-muted-foreground">Allow anyone with the link to view this report</p>
            </div>
            <Switch id="public-view" checked={isPublic} onCheckedChange={handlePublicToggle} />
          </div>

          {/* Copy Summary */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Quick Summary</Label>
            <div className="rounded-lg border bg-muted/50 p-3">
              <ul className="space-y-1 text-xs text-muted-foreground">
                {summary.map((item, i) => (
                  <li key={i}>• {item}</li>
                ))}
              </ul>
            </div>
            <Button variant="outline" size="sm" className="w-full bg-transparent" onClick={handleCopySummary}>
              {copied ? (
                <>
                  <CheckIcon className="mr-2 h-4 w-4" />
                  Copied!
                </>
              ) : (
                <>
                  <CopyIcon className="mr-2 h-4 w-4" />
                  Copy Summary
                </>
              )}
            </Button>
          </div>

          {/* Send to Slack */}
          <Button className="w-full" onClick={handleSendToSlack}>
            <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
            </svg>
            Send to Slack
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
