"use client"

import { motion } from "framer-motion"
import { useEffect, useState } from "react"

interface ConfidenceRingProps {
  score: number
  size?: number
  strokeWidth?: number
}

export function ConfidenceRing({ score, size = 120, strokeWidth = 8 }: ConfidenceRingProps) {
  const [mounted, setMounted] = useState(false)
  const radius = (size - strokeWidth) / 2
  const circumference = radius * 2 * Math.PI
  const offset = circumference - (score / 100) * circumference

  useEffect(() => {
    setMounted(true)
  }, [])

  const getScoreColor = (score: number) => {
    if (score >= 80) return "oklch(0.65 0.2 145)"
    if (score >= 60) return "oklch(0.55 0.12 240)"
    return "oklch(0.55 0 0)"
  }

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="rotate-[-90deg]">
        {/* Background circle */}
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="oklch(0.9 0 0)" strokeWidth={strokeWidth} />
        {/* Animated progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={getScoreColor(score)}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={mounted ? offset : circumference}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          className="text-3xl font-semibold"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {score}
        </motion.span>
        <span className="text-xs text-muted-foreground">Score</span>
      </div>
    </div>
  )
}
