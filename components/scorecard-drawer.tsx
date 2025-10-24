"use client"

import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Slider } from "@/components/ui/slider"
import { ExternalLinkIcon } from "lucide-react"
import { useState, useEffect } from "react"
import { motion } from "framer-motion"

interface Competency {
  id: string
  name: string
  weight: number
  score: number
  evidence_bookmark_ids: string[]
}

interface ScorecardDrawerProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  competencies: Competency[]
  onJumpToMoment?: (bookmarkId: string) => void
}

export function ScorecardDrawer({ open, onOpenChange, competencies, onJumpToMoment }: ScorecardDrawerProps) {
  const [weights, setWeights] = useState<Record<string, number>>(
    competencies.reduce((acc, c) => ({ ...acc, [c.id]: c.weight }), {}),
  )

  const calculateOverallScore = () => {
    const totalWeight = Object.values(weights).reduce((sum, w) => sum + w, 0)
    const weightedScore = competencies.reduce((sum, c) => {
      const normalizedWeight = weights[c.id] / totalWeight
      return sum + c.score * normalizedWeight
    }, 0)
    return Math.round(weightedScore)
  }

  const [overallScore, setOverallScore] = useState(calculateOverallScore())

  useEffect(() => {
    setOverallScore(calculateOverallScore())
  }, [weights])

  const handleWeightChange = (id: string, value: number[]) => {
    setWeights((prev) => ({ ...prev, [id]: value[0] }))
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Scorecard</SheetTitle>
            <motion.div
              key={overallScore}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
              className="text-2xl font-semibold text-primary"
            >
              {overallScore}
            </motion.div>
          </div>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {competencies.map((competency) => (
            <div key={competency.id} className="space-y-3 rounded-lg border p-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{competency.name}</h4>
                  <p className="text-sm text-muted-foreground">Score: {competency.score}/100</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">{Math.round(weights[competency.id] * 100)}%</p>
                  <p className="text-xs text-muted-foreground">weight</p>
                </div>
              </div>

              <Slider
                value={[weights[competency.id]]}
                onValueChange={(value) => handleWeightChange(competency.id, value)}
                max={1}
                step={0.05}
                className="w-full"
              />

              {competency.evidence_bookmark_ids.length > 0 && (
                <div className="space-y-1 border-t pt-2">
                  <p className="text-xs font-medium text-muted-foreground">Evidence</p>
                  {competency.evidence_bookmark_ids.map((bookmarkId) => (
                    <Button
                      key={bookmarkId}
                      variant="ghost"
                      size="sm"
                      className="h-auto w-full justify-start p-2 text-xs"
                      onClick={() => onJumpToMoment?.(bookmarkId)}
                    >
                      <ExternalLinkIcon className="mr-2 h-3 w-3" />
                      Jump to moment
                    </Button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </SheetContent>
    </Sheet>
  )
}
