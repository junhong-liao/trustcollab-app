import Link from "next/link"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { TrendingUpIcon, TrendingDownIcon, MinusIcon } from "lucide-react"

interface ReportCardProps {
  candidateId: string
  candidateName: string
  trialTitle: string
  overallScore: number
  recommendation: "strong-hire" | "hire" | "maybe" | "pass"
  completedDate: string
  keyStrengths: string[]
}

export function ReportCard({
  candidateId,
  candidateName,
  trialTitle,
  overallScore,
  recommendation,
  completedDate,
  keyStrengths,
}: ReportCardProps) {
  const recommendationConfig = {
    "strong-hire": {
      label: "Strong Hire",
      color: "bg-green-100 text-green-700 border-green-200",
      icon: TrendingUpIcon,
    },
    hire: {
      label: "Hire",
      color: "bg-blue-100 text-blue-700 border-blue-200",
      icon: TrendingUpIcon,
    },
    maybe: {
      label: "Maybe",
      color: "bg-yellow-100 text-yellow-700 border-yellow-200",
      icon: MinusIcon,
    },
    pass: {
      label: "Pass",
      color: "bg-red-100 text-red-700 border-red-200",
      icon: TrendingDownIcon,
    },
  }

  const config = recommendationConfig[recommendation]
  const Icon = config.icon

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1 flex-1">
            <h3 className="font-semibold text-foreground text-balance">{candidateName}</h3>
            <p className="text-sm text-muted-foreground">{trialTitle}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <div className="text-2xl font-semibold text-foreground">{overallScore}</div>
            <Badge variant="outline" className={config.color}>
              <Icon className="mr-1 h-3 w-3" />
              {config.label}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Key Strengths</p>
          <div className="flex flex-wrap gap-2">
            {keyStrengths.slice(0, 3).map((strength, index) => (
              <Badge key={index} variant="secondary" className="bg-muted text-muted-foreground">
                {strength}
              </Badge>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Completed {completedDate}</span>
          <Button asChild variant="outline" size="sm" className="bg-transparent">
            <Link href={`/reports/${candidateId}`}>View Report</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
