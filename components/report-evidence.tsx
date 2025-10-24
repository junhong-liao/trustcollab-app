import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2Icon, AlertCircleIcon, InfoIcon } from "lucide-react"

interface EvidenceItem {
  id: string
  type: "strength" | "concern" | "observation"
  category: string
  description: string
  details?: string
}

interface ReportEvidenceProps {
  evidence: EvidenceItem[]
}

export function ReportEvidence({ evidence }: ReportEvidenceProps) {
  const getIcon = (type: EvidenceItem["type"]) => {
    switch (type) {
      case "strength":
        return <CheckCircle2Icon className="h-5 w-5 text-green-600" />
      case "concern":
        return <AlertCircleIcon className="h-5 w-5 text-destructive" />
      case "observation":
        return <InfoIcon className="h-5 w-5 text-primary" />
    }
  }

  const getBadgeStyle = (type: EvidenceItem["type"]) => {
    switch (type) {
      case "strength":
        return "bg-green-100 text-green-700"
      case "concern":
        return "bg-red-100 text-red-700"
      case "observation":
        return "bg-primary/10 text-primary"
    }
  }

  const groupedEvidence = evidence.reduce(
    (acc, item) => {
      if (!acc[item.type]) acc[item.type] = []
      acc[item.type].push(item)
      return acc
    },
    {} as Record<string, EvidenceItem[]>,
  )

  return (
    <div className="space-y-6">
      {Object.entries(groupedEvidence).map(([type, items]) => (
        <Card key={type}>
          <CardHeader>
            <div className="flex items-center gap-2">
              {getIcon(type as EvidenceItem["type"])}
              <h3 className="font-semibold text-foreground capitalize">{type}s</h3>
              <Badge variant="secondary" className="ml-auto">
                {items.length}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {items.map((item) => (
              <div key={item.id} className="rounded-lg border border-border p-4">
                <div className="flex items-start gap-3">
                  <Badge variant="secondary" className={getBadgeStyle(item.type)}>
                    {item.category}
                  </Badge>
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium text-foreground">{item.description}</p>
                    {item.details && <p className="text-sm text-muted-foreground leading-relaxed">{item.details}</p>}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
