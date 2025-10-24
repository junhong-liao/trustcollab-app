"use client"

import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface BasicsData {
  trialName: string
  role: string
  duration: string
  compensation: string
  description: string
}

interface WizardStepBasicsProps {
  data: BasicsData
  onChange: (data: BasicsData) => void
}

export function WizardStepBasics({ data, onChange }: WizardStepBasicsProps) {
  const updateField = (field: keyof BasicsData, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground text-balance">Trial Basics</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">Set up the fundamental details of your work trial</p>
      </div>

      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="trialName">Trial Name</Label>
          <Input
            id="trialName"
            placeholder="e.g., Senior Frontend Developer Trial"
            value={data.trialName}
            onChange={(e) => updateField("trialName", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="role">Role</Label>
          <Input
            id="role"
            placeholder="e.g., Frontend Engineer"
            value={data.role}
            onChange={(e) => updateField("role", e.target.value)}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="duration">Duration</Label>
            <Select value={data.duration} onValueChange={(value) => updateField("duration", value)}>
              <SelectTrigger id="duration">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 days</SelectItem>
                <SelectItem value="5">5 days</SelectItem>
                <SelectItem value="7">7 days</SelectItem>
                <SelectItem value="10">10 days</SelectItem>
                <SelectItem value="14">14 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="compensation">Compensation (USD)</Label>
            <Input
              id="compensation"
              type="number"
              placeholder="e.g., 500"
              value={data.compensation}
              onChange={(e) => updateField("compensation", e.target.value)}
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            placeholder="Describe the trial objectives and what candidates will work on..."
            rows={4}
            value={data.description}
            onChange={(e) => updateField("description", e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
