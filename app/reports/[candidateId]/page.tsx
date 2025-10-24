import { use } from "react"
import { Header } from "@/components/header"
import { Button } from "@/components/ui/button"
import { ReportScoreCard } from "@/components/report-score-card"
import { ReportRecommendation } from "@/components/report-recommendation"
import { ReportTaskSummary } from "@/components/report-task-summary"
import { ReportEvidence } from "@/components/report-evidence"
import { ArrowLeftIcon, DownloadIcon, ShareIcon, PlayIcon } from "lucide-react"
import Link from "next/link"

export default function ReportPage({ params }: { params: Promise<{ candidateId: string }> }) {
  const { candidateId } = use(params)
  // Mock data - will be replaced with real data later
  const report = {
    candidate: {
      name: "Sarah Chen",
      email: "sarah@example.com",
      trial: "Senior Frontend Developer Trial",
    },
    overallScore: 87,
    scoreCategories: [
      {
        name: "Technical Skills",
        score: 45,
        maxScore: 50,
        description: "Code quality, problem-solving, best practices",
      },
      {
        name: "Communication",
        score: 18,
        maxScore: 20,
        description: "Clarity, responsiveness, collaboration",
      },
      {
        name: "Time Management",
        score: 14,
        maxScore: 15,
        description: "Meeting deadlines, task prioritization",
      },
      {
        name: "Initiative",
        score: 10,
        maxScore: 15,
        description: "Proactivity, problem identification, suggestions",
      },
    ],
    tasks: [
      {
        id: "1",
        title: "Build responsive navigation component",
        status: "completed" as const,
        timeSpent: 3.5,
        quality: "excellent" as const,
        feedback:
          "Exceptional work. Clean code structure, proper accessibility implementation, and smooth animations. Exceeded expectations.",
      },
      {
        id: "2",
        title: "Implement user authentication flow",
        status: "completed" as const,
        timeSpent: 5.5,
        quality: "good" as const,
        feedback:
          "Solid implementation with proper validation. Could improve error handling and add more comprehensive test coverage.",
      },
      {
        id: "3",
        title: "Create data visualization dashboard",
        status: "completed" as const,
        timeSpent: 7,
        quality: "excellent" as const,
        feedback:
          "Outstanding work. Interactive charts are well-designed and performant. Great attention to user experience.",
      },
      {
        id: "4",
        title: "Optimize application performance",
        status: "completed" as const,
        timeSpent: 4,
        quality: "good" as const,
        feedback: "Good optimization strategies applied. Achieved measurable performance improvements.",
      },
    ],
    evidence: [
      {
        id: "1",
        type: "strength" as const,
        category: "Technical",
        description: "Excellent React component architecture",
        details: "Demonstrated strong understanding of component composition and state management patterns.",
      },
      {
        id: "2",
        type: "strength" as const,
        category: "Code Quality",
        description: "Clean, maintainable code with proper documentation",
        details: "Code is well-structured with clear comments and follows established best practices.",
      },
      {
        id: "3",
        type: "strength" as const,
        category: "Problem Solving",
        description: "Proactive in identifying and solving edge cases",
        details: "Went beyond requirements to handle error scenarios and improve user experience.",
      },
      {
        id: "4",
        type: "observation" as const,
        category: "Communication",
        description: "Asked clarifying questions when needed",
        details: "Demonstrated good judgment in seeking clarification rather than making assumptions.",
      },
      {
        id: "5",
        type: "concern" as const,
        category: "Testing",
        description: "Limited test coverage in some areas",
        details: "While core functionality is tested, some edge cases lack comprehensive test coverage.",
      },
    ],
    recommendation: {
      type: "hire" as const,
      summary:
        "Sarah demonstrated strong technical skills, excellent problem-solving abilities, and a professional approach to the work trial. Her code quality is consistently high, and she shows initiative in improving user experience beyond basic requirements.",
      reasoning: [
        "Consistently delivered high-quality work across all tasks",
        "Strong technical foundation with modern React patterns and best practices",
        "Excellent communication and proactive problem-solving",
        "Completed all tasks within estimated timeframes",
        "Demonstrated ability to work independently while knowing when to ask questions",
      ],
      nextSteps: [
        "Schedule technical interview to discuss architectural decisions",
        "Conduct team fit interview with potential colleagues",
        "Prepare offer package based on senior-level compensation",
      ],
    },
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center gap-3">
                <Button asChild variant="ghost" size="sm">
                  <Link href="/">
                    <ArrowLeftIcon className="h-4 w-4" />
                  </Link>
                </Button>
                <div>
                  <h1 className="text-3xl font-semibold text-foreground text-balance">Candidate Report</h1>
                  <p className="mt-1 text-muted-foreground">
                    {report.candidate.name} • {report.candidate.trial}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button asChild variant="default">
                <Link href={`/reports/${candidateId}/replay`}>
                  <PlayIcon className="mr-2 h-4 w-4" />
                  View Replay
                </Link>
              </Button>
              <Button variant="outline">
                <ShareIcon className="mr-2 h-4 w-4" />
                Share
              </Button>
              <Button variant="outline">
                <DownloadIcon className="mr-2 h-4 w-4" />
                Export PDF
              </Button>
            </div>
          </div>

          {/* Report Content */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Left Column - Score */}
            <div className="lg:col-span-1">
              <ReportScoreCard overallScore={report.overallScore} categories={report.scoreCategories} />
            </div>

            {/* Right Column - Details */}
            <div className="space-y-8 lg:col-span-2">
              <ReportRecommendation
                recommendation={report.recommendation.type}
                summary={report.recommendation.summary}
                reasoning={report.recommendation.reasoning}
                nextSteps={report.recommendation.nextSteps}
              />

              <ReportTaskSummary tasks={report.tasks} />

              <ReportEvidence evidence={report.evidence} />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
