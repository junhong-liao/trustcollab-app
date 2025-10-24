"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import { PlusIcon, TrashIcon, MailIcon } from "lucide-react"

interface Participant {
  id: string
  name: string
  email: string
}

interface WizardStepParticipantsProps {
  data: Participant[]
  onChange: (data: Participant[]) => void
}

export function WizardStepParticipants({ data, onChange }: WizardStepParticipantsProps) {
  const addParticipant = () => {
    const newParticipant: Participant = {
      id: `participant-${Date.now()}`,
      name: "",
      email: "",
    }
    onChange([...data, newParticipant])
  }

  const removeParticipant = (id: string) => {
    onChange(data.filter((p) => p.id !== id))
  }

  const updateParticipant = (id: string, field: keyof Participant, value: string) => {
    onChange(data.map((p) => (p.id === id ? { ...p, [field]: value } : p)))
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground text-balance">Add Participants</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Invite candidates to participate in this work trial
        </p>
      </div>

      <div className="space-y-4">
        {data.map((participant, index) => (
          <Card key={participant.id}>
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
                  <MailIcon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-3">
                  <div className="space-y-2">
                    <Label htmlFor={`participant-name-${participant.id}`}>Candidate Name</Label>
                    <Input
                      id={`participant-name-${participant.id}`}
                      placeholder="e.g., Jane Smith"
                      value={participant.name}
                      onChange={(e) => updateParticipant(participant.id, "name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`participant-email-${participant.id}`}>Email Address</Label>
                    <Input
                      id={`participant-email-${participant.id}`}
                      type="email"
                      placeholder="e.g., jane@example.com"
                      value={participant.email}
                      onChange={(e) => updateParticipant(participant.id, "email", e.target.value)}
                    />
                  </div>
                </div>
                <Button variant="ghost" size="sm" onClick={() => removeParticipant(participant.id)}>
                  <TrashIcon className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}

        <Button onClick={addParticipant} variant="outline" className="w-full bg-transparent">
          <PlusIcon className="mr-2 h-4 w-4" />
          Add Candidate
        </Button>
      </div>
    </div>
  )
}
