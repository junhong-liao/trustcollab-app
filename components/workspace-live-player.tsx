"use client"

import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Activity, Play } from "lucide-react"

interface WorkspaceLivePlayerProps {
  onPlay?: () => void
}

/**
 * Animated placeholder for the live session stream.
 * Relies on layered gradients and subtle motion to create a "wow" effect without a real video feed.
 */
export function WorkspaceLivePlayer({ onPlay }: WorkspaceLivePlayerProps) {
  const [spectators, setSpectators] = useState(2)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const handlePlay = () => {
    setIsVideoPlaying(true)
    if (onPlay) {
      onPlay()
    }
  }

  const formattedElapsed = useMemo(() => {
    const hours = Math.floor(elapsedSeconds / 3600)
    const minutes = Math.floor((elapsedSeconds % 3600) / 60)
    const seconds = elapsedSeconds % 60
    const pad = (value: number) => value.toString().padStart(2, "0")
    return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`
  }, [elapsedSeconds])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setSpectators((prev) => {
        const delta = Math.random() > 0.5 ? 1 : -1
        return Math.min(1, Math.max(4, prev + delta))
      })
    }, 2600)

    return () => window.clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1)
    }, 1000)

    return () => window.clearInterval(interval)
  }, [])

  return (
    <div className="relative overflow-hidden rounded-3xl border border-border/50 bg-slate-950 text-white shadow-xl">
      {isVideoPlaying ? (
        <div className="relative h-[360px] w-full md:h-[420px]">
          <iframe
            title="Candidate Livestream"
            src="https://www.youtube.com/embed/-ikhJX2A_Ss?autoplay=1&rel=0&modestbranding=1"
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <>
          <motion.div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.35), transparent 45%), radial-gradient(circle at 80% 30%, rgba(168,85,247,0.5), transparent 55%), radial-gradient(circle at 50% 80%, rgba(14,165,233,0.3), transparent 50%)",
              backgroundSize: "120% 120%",
            }}
            animate={{
              backgroundPosition: ["0% 0%", "30% 40%", "70% 60%", "30% 90%", "0% 0%"],
              filter: ["blur(0px)", "blur(4px)", "blur(0px)"],
            }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />

          <motion.div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 10% 90%, rgba(59,130,246,0.5), transparent 60%), radial-gradient(circle at 90% 10%, rgba(6,182,212,0.6), transparent 70%)",
              backgroundSize: "140% 140%",
            }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          />

          <div className="relative flex h-[360px] flex-col justify-between p-6 md:h-[420px] md:p-8">
            <div className="flex items-center gap-3">
              <motion.span
                className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur"
                animate={{ opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 2.4, repeat: Infinity }}
              >
                <span className="relative flex h-2.5 w-2.5">
                  <motion.span
                    className="absolute inline-flex h-full w-full rounded-full bg-red-300"
                    initial={{ scale: 0.8, opacity: 0.8 }}
                    animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.8, 0.2, 0.8] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-red-500" />
                </span>
                Live Session
              </motion.span>

              <motion.div
                className="hidden items-center gap-3 rounded-full bg-white/10 px-3 py-1 text-xs font-medium backdrop-blur md:flex"
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <Activity className="h-3.5 w-3.5 text-cyan-200" />
                <span>Spectators {spectators}</span>
                <span className="text-white/60">•</span>
                <span>Time Elapsed {formattedElapsed}</span>
              </motion.div>
            </div>

            <div className="space-y-4 text-center md:text-left">
              <motion.div
                className="mx-auto h-32 w-32 rounded-full bg-white/10 blur-3xl md:mx-0"
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              <div className="relative mx-auto flex max-w-md flex-col items-center gap-3 text-center md:mx-0 md:items-start md:text-left">
                <motion.button
                  onClick={handlePlay}
                  className="group relative flex h-20 w-20 items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-2xl transition hover:scale-105 hover:bg-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.span
                    className="absolute inset-0 rounded-full border border-white/60"
                    animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeOut" }}
                  />
                  <Play className="relative h-8 w-8 transition group-hover:translate-x-1" />
                </motion.button>

                <div className="space-y-1">
                  <h2 className="text-lg font-semibold text-white/90 md:text-2xl">Livestream Placeholder</h2>
                  <p className="text-sm text-white/70 md:text-base">Video embed will appear here</p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
