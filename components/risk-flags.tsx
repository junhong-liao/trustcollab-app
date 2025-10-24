"use client"
import { AlertTriangleIcon } from "lucide-react"
import { motion } from "framer-motion"

interface RiskFlag {
  id: string
  label: string
  severity: "low" | "medium" | "high"
  bookmarkId?: string
}

interface RiskFlagsProps {
  flags: RiskFlag[]
  onFlagClick?: (bookmarkId: string) => void
}

export function RiskFlags({ flags, onFlagClick }: RiskFlagsProps) {
  if (flags.length === 0) return null

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-100 text-red-800 border-red-200 hover:bg-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800"
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800"
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800"
    }
  }

  return (
    <div className="rounded-lg border border-orange-200 bg-orange-50/50 p-4 dark:border-orange-800 dark:bg-orange-900/10">
      <div className="mb-3 flex items-center gap-2">
        <AlertTriangleIcon className="h-4 w-4 text-orange-600 dark:text-orange-400" />
        <h3 className="text-sm font-medium text-foreground">Risk Flags</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {flags.map((flag, index) => (
          <motion.button
            key={flag.id}
            onClick={() => flag.bookmarkId && onFlagClick?.(flag.bookmarkId)}
            className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${getSeverityColor(flag.severity)}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
          >
            {flag.label}
          </motion.button>
        ))}
      </div>
    </div>
  )
}
