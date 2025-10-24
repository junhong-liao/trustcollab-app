"use client"

import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

interface Moment {
  id: string
  label: string
  type: "positive" | "neutral" | "negative"
}

interface MomentsStripProps {
  moments: Moment[]
  onMomentClick: (momentId: string) => void
}

export function MomentsStrip({ moments, onMomentClick }: MomentsStripProps) {
  const getMomentColor = (type: string) => {
    switch (type) {
      case "positive":
        return "bg-green-100 text-green-800 border-green-200 hover:bg-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800"
      case "negative":
        return "bg-red-100 text-red-800 border-red-200 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
      default:
        return "bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800"
    }
  }

  return (
    <div className="rounded-lg border bg-card p-4">
      <h3 className="mb-3 text-sm font-medium text-foreground">Key Moments</h3>
      <div className="flex flex-wrap gap-2">
        {moments.map((moment, index) => (
          <motion.div
            key={moment.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            <Button
              variant="outline"
              size="sm"
              onClick={() => onMomentClick(moment.id)}
              className={getMomentColor(moment.type)}
            >
              {moment.label}
            </Button>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
