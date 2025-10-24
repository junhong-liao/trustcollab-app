import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { ThumbsUpIcon, ThumbsDownIcon, MinusIcon } from "lucide-react"

interface ReportRecommendationProps {
  recommendation: "hire" | "no-hire" | "maybe"
  summary: string
  reasoning: string[]
  nextSteps?: string[]
}

export function ReportRecommendation({ recommendation, summary, reasoning, nextSteps }: ReportRecommendationProps) {
  const getRecommendationConfig = () => {
    switch (recommendation) {
      case "hire":
        return {
          icon: <ThumbsUpIcon className="h-6 w-6" />,
          label: "Recommend to Hire",
          color: "text-green-600",
          bgColor: "bg-green-100",
          borderColor: "border-green-200",
        }
      case "no-hire":
        return {
          icon: <ThumbsDownIcon className="h-6 w-6" />,
          label: "Do Not Recommend",
          color: "text-red-600",
          bgColor: "bg-red-100",
          borderColor: "border-red-200",
        }
      case "maybe":
        return {
          icon: <MinusIcon className="h-6 w-6" />,
          label: "Needs Further Review",
          color: "text-primary",
          bgColor: "bg-primary/10",
          borderColor: "border-primary/20",
        }
    }
  }

  const config = getRecommendationConfig()

  return (
    <Card className={`border-2 ${config.borderColor}`}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className={`rounded-lg ${config.bgColor} p-3 ${config.color}`}>{config.icon}</div>
          <div>
            <h3 className={`text-lg font-semibold ${config.color}`}>{config.label}</h3>
            <p className="text-sm text-muted-foreground">AI-Generated Recommendation</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h4 className="mb-2 text-sm font-semibold text-foreground">Summary</h4>
          <p className="text-foreground leading-relaxed">{summary}</p>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold text-foreground">Key Reasoning</h4>
          <ul className="space-y-2">
            {reasoning.map((reason, index) => (
              <li key={index} className="flex gap-2">
                <span className="text-muted-foreground">•</span>
                <span className="text-foreground leading-relaxed">{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {nextSteps && nextSteps.length > 0 && (
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Suggested Next Steps</h4>
            <ul className="space-y-2">
              {nextSteps.map((step, index) => (
                <li key={index} className="flex gap-2">
                  <span className="text-muted-foreground">{index + 1}.</span>
                  <span className="text-foreground leading-relaxed">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
