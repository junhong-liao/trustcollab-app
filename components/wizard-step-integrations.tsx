"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { BotIcon, MessageSquareIcon } from "lucide-react"

interface IntegrationsData {
  aiEnabled: boolean
  aiModel: string
  aiPersonality: string
}

interface WizardStepIntegrationsProps {
  data: IntegrationsData
  onChange: (data: IntegrationsData) => void
}

export function WizardStepIntegrations({ data, onChange }: WizardStepIntegrationsProps) {
  const updateField = (field: keyof IntegrationsData, value: string | boolean) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-foreground text-balance">AI Coworker Setup</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Configure the AI assistant that will work alongside candidates
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <BotIcon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h3 className="font-medium text-foreground">Enable AI Coworker</h3>
                <p className="text-sm text-muted-foreground">Provide candidates with an AI assistant</p>
              </div>
            </div>
            <Switch checked={data.aiEnabled} onCheckedChange={(checked) => updateField("aiEnabled", checked)} />
          </div>
        </CardHeader>

        {data.aiEnabled && (
          <CardContent className="space-y-4 border-t pt-6">
            <div className="space-y-2">
              <Label htmlFor="aiModel">AI Model</Label>
              <Select value={data.aiModel} onValueChange={(value) => updateField("aiModel", value)}>
                <SelectTrigger id="aiModel">
                  <SelectValue placeholder="Select AI model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="claude-4.5-sonnet">Claude Sonnet 4.5 (Most Capable)</SelectItem>
                  <SelectItem value="claude-4.5-sonnet-fast">Claude Sonnet 4.5 (Faster)</SelectItem>
                  <SelectItem value="claude-4.5-sonnet-balanced">Claude Sonnet 4.5 (Balanced)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="aiPersonality">AI Personality</Label>
              <Select value={data.aiPersonality} onValueChange={(value) => updateField("aiPersonality", value)}>
                <SelectTrigger id="aiPersonality">
                  <SelectValue placeholder="Select personality" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="helpful">Helpful Mentor</SelectItem>
                  <SelectItem value="technical">Technical Expert</SelectItem>
                  <SelectItem value="collaborative">Collaborative Partner</SelectItem>
                  <SelectItem value="minimal">Minimal Guidance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-lg bg-muted p-4">
              <div className="flex gap-3">
                <MessageSquareIcon className="h-5 w-5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">AI Capabilities</p>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    <li>• Answer technical questions</li>
                    <li>• Provide code suggestions</li>
                    <li>• Review work and give feedback</li>
                    <li>• Help debug issues</li>
                  </ul>
                </div>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  )
}
