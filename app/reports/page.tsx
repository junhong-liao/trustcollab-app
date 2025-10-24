import { Header } from "@/components/header"
import { ReportCard } from "@/components/report-card"
import { Input } from "@/components/ui/input"
import { SearchIcon, FilterIcon } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function ReportsPage() {
  // Mock data - will be replaced with real data later
  const reports = [
    {
      candidateId: "c1",
      candidateName: "Sarah Chen",
      trialTitle: "Senior Frontend Developer Trial",
      overallScore: 92,
      recommendation: "strong-hire" as const,
      completedDate: "2 days ago",
      keyStrengths: ["React expertise", "Clean code", "Communication"],
    },
    {
      candidateId: "c2",
      candidateName: "Marcus Johnson",
      trialTitle: "Senior Frontend Developer Trial",
      overallScore: 85,
      recommendation: "hire" as const,
      completedDate: "3 days ago",
      keyStrengths: ["Problem solving", "TypeScript", "Testing"],
    },
    {
      candidateId: "c3",
      candidateName: "Emily Rodriguez",
      trialTitle: "Product Designer Work Trial",
      overallScore: 88,
      recommendation: "hire" as const,
      completedDate: "5 days ago",
      keyStrengths: ["User research", "Visual design", "Prototyping"],
    },
    {
      candidateId: "c4",
      candidateName: "David Kim",
      trialTitle: "Senior Frontend Developer Trial",
      overallScore: 78,
      recommendation: "maybe" as const,
      completedDate: "1 week ago",
      keyStrengths: ["JavaScript", "Responsive design", "Git"],
    },
    {
      candidateId: "c5",
      candidateName: "Lisa Wang",
      trialTitle: "Marketing Manager Trial",
      overallScore: 94,
      recommendation: "strong-hire" as const,
      completedDate: "1 week ago",
      keyStrengths: ["Strategy", "Analytics", "Leadership"],
    },
    {
      candidateId: "c6",
      candidateName: "James Taylor",
      trialTitle: "Product Designer Work Trial",
      overallScore: 82,
      recommendation: "hire" as const,
      completedDate: "2 weeks ago",
      keyStrengths: ["UI design", "Figma", "Collaboration"],
    },
    {
      candidateId: "c7",
      candidateName: "Priya Patel",
      trialTitle: "Marketing Manager Trial",
      overallScore: 90,
      recommendation: "strong-hire" as const,
      completedDate: "2 weeks ago",
      keyStrengths: ["Content strategy", "SEO", "Team management"],
    },
    {
      candidateId: "c8",
      candidateName: "Alex Martinez",
      trialTitle: "Marketing Manager Trial",
      overallScore: 65,
      recommendation: "pass" as const,
      completedDate: "3 weeks ago",
      keyStrengths: ["Social media", "Writing", "Research"],
    },
    {
      candidateId: "c9",
      candidateName: "Rachel Green",
      trialTitle: "UX Researcher Trial",
      overallScore: 87,
      recommendation: "hire" as const,
      completedDate: "3 weeks ago",
      keyStrengths: ["User interviews", "Data analysis", "Reporting"],
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-semibold text-foreground text-balance">All Reports</h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Review candidate evaluations and hiring recommendations
            </p>
          </div>

          {/* Filters and Search */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" placeholder="Search candidates..." className="pl-9 bg-card" />
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-[160px] bg-card">
                  <FilterIcon className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Recommendations</SelectItem>
                  <SelectItem value="strong-hire">Strong Hire</SelectItem>
                  <SelectItem value="hire">Hire</SelectItem>
                  <SelectItem value="maybe">Maybe</SelectItem>
                  <SelectItem value="pass">Pass</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="recent">
                <SelectTrigger className="w-[140px] bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="score-high">Highest Score</SelectItem>
                  <SelectItem value="score-low">Lowest Score</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Reports Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reports.map((report) => (
              <ReportCard key={report.candidateId} {...report} />
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
