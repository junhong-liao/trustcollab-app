"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { AlertTriangleIcon, CopyIcon, PlayIcon, ZapIcon } from "lucide-react"

interface ConflictModalProps {
  isOpen: boolean
  onClose: () => void
  onClone: () => void
  onApply: () => void
  onForce: () => void
  candidatesInProgress: number
}

export function ConflictModal({
  isOpen,
  onClose,
  onClone,
  onApply,
  onForce,
  candidatesInProgress,
}: ConflictModalProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100">
              <AlertTriangleIcon className="h-5 w-5 text-amber-600" />
            </div>
            <div>
              <DialogTitle>Trial is Active</DialogTitle>
              <DialogDescription>
                {candidatesInProgress} {candidatesInProgress === 1 ? "candidate has" : "candidates have"} already
                started
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-3 py-4">
          <button
            onClick={onClone}
            className="flex w-full items-start gap-3 rounded-lg border border-border p-4 text-left transition-colors hover:bg-muted"
          >
            <CopyIcon className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="font-medium text-foreground">Clone & Edit</p>
              <p className="text-sm text-muted-foreground">Create a new trial with these changes</p>
            </div>
          </button>

          <button
            onClick={onApply}
            className="flex w-full items-start gap-3 rounded-lg border border-border p-4 text-left transition-colors hover:bg-muted"
          >
            <PlayIcon className="mt-0.5 h-5 w-5 text-muted-foreground" />
            <div className="flex-1">
              <p className="font-medium text-foreground">Apply to Not-Started Only</p>
              <p className="text-sm text-muted-foreground">Changes won't affect candidates in progress</p>
            </div>
          </button>

          <button
            onClick={onForce}
            className="flex w-full items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-left transition-colors hover:bg-amber-100"
          >
            <ZapIcon className="mt-0.5 h-5 w-5 text-amber-600" />
            <div className="flex-1">
              <p className="font-medium text-amber-900">Force Apply to All</p>
              <p className="text-sm text-amber-700">May disrupt active candidates</p>
            </div>
          </button>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
