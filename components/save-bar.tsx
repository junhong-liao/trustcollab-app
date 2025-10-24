"use client"

import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import { CheckIcon, XIcon } from "lucide-react"

interface SaveBarProps {
  isVisible: boolean
  onSave: () => void
  onDiscard: () => void
  isSaving?: boolean
}

export function SaveBar({ isVisible, onSave, onDiscard, isSaving = false }: SaveBarProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2"
        >
          <div className="flex items-center gap-3 rounded-lg border border-border bg-background px-6 py-4 shadow-lg">
            <p className="text-sm font-medium text-foreground">You have unsaved changes</p>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={onDiscard} disabled={isSaving}>
                <XIcon className="mr-2 h-4 w-4" />
                Discard
              </Button>
              <Button size="sm" onClick={onSave} disabled={isSaving}>
                <CheckIcon className="mr-2 h-4 w-4" />
                {isSaving ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
