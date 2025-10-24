"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MailIcon, PlusIcon, XIcon } from "lucide-react"

interface InviteCandidatesModalProps {
  isOpen: boolean
  onClose: () => void
  onInvite: (candidates: { name: string; email: string }[], message: string) => void
}

export function InviteCandidatesModal({ isOpen, onClose, onInvite }: InviteCandidatesModalProps) {
  const [candidates, setCandidates] = useState([{ name: "", email: "" }])
  const [message, setMessage] = useState("")

  const addCandidate = () => {
    setCandidates([...candidates, { name: "", email: "" }])
  }

  const removeCandidate = (index: number) => {
    setCandidates(candidates.filter((_, i) => i !== index))
  }

  const updateCandidate = (index: number, field: "name" | "email", value: string) => {
    const updated = [...candidates]
    updated[index][field] = value
    setCandidates(updated)
  }

  const handleInvite = () => {
    const validCandidates = candidates.filter((c) => c.name && c.email)
    if (validCandidates.length > 0) {
      onInvite(validCandidates, message)
      setCandidates([{ name: "", email: "" }])
      setMessage("")
      onClose()
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Invite Candidates</DialogTitle>
          <DialogDescription>Add candidates to this trial. They'll receive an email invitation.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Candidates List */}
          <div className="space-y-3">
            {candidates.map((candidate, index) => (
              <div key={index} className="flex items-end gap-2">
                <div className="flex-1 space-y-2">
                  <Label htmlFor={`name-${index}`}>Name</Label>
                  <Input
                    id={`name-${index}`}
                    placeholder="Jane Doe"
                    value={candidate.name}
                    onChange={(e) => updateCandidate(index, "name", e.target.value)}
                  />
                </div>
                <div className="flex-1 space-y-2">
                  <Label htmlFor={`email-${index}`}>Email</Label>
                  <Input
                    id={`email-${index}`}
                    type="email"
                    placeholder="jane@example.com"
                    value={candidate.email}
                    onChange={(e) => updateCandidate(index, "email", e.target.value)}
                  />
                </div>
                {candidates.length > 1 && (
                  <Button variant="ghost" size="sm" onClick={() => removeCandidate(index)}>
                    <XIcon className="h-4 w-4" />
                  </Button>
                )}
              </div>
            ))}
          </div>

          <Button variant="outline" size="sm" onClick={addCandidate} className="w-full bg-transparent">
            <PlusIcon className="mr-2 h-4 w-4" />
            Add Another Candidate
          </Button>

          {/* Custom Message */}
          <div className="space-y-2">
            <Label htmlFor="message">Custom Message (Optional)</Label>
            <Textarea
              id="message"
              placeholder="Add a personal message to the invitation email..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={3}
            />
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleInvite}>
            <MailIcon className="mr-2 h-4 w-4" />
            Send Invitations
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
