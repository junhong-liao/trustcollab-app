import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"

interface ScoreCategory {
  name: string
  score: number
  maxScore: number
  description: string
}

interface ReportScoreCardProps {
  overallScore: number
  categories: ScoreCategory[]
}

export function ReportScoreCard({ overallScore, categories }: ReportScoreCardProps) {
  const getScoreColor = (percentage: number) => {
    if (percentage >= 80) return "text-green-600"
    if (percentage >= 60) return "text-primary"
    return "text-muted-foreground"
  }

  return (
    <Card>
      <CardHeader>
        <div className="text-center">
          <p className="text-sm text-muted-foreground">Overall Score</p>
          <p className={`text-6xl font-semibold ${getScoreColor(overallScore)}`}>{overallScore}</p>
          <p className="text-sm text-muted-foreground">out of 100</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4 border-t pt-6">
        <h3 className="font-semibold text-foreground">Score Breakdown</h3>
        {categories.map((category) => {
          const percentage = (category.score / category.maxScore) * 100
          return (
            <div key={category.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{category.name}</p>
                  <p className="text-xs text-muted-foreground">{category.description}</p>
                </div>
                <p className={`text-lg font-semibold ${getScoreColor(percentage)}`}>
                  {category.score}/{category.maxScore}
                </p>
              </div>
              <Progress value={percentage} className="h-2" />
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
