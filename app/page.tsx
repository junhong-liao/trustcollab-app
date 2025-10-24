import { Header } from "@/components/header"
import { StatCard } from "@/components/stat-card"
import { CandidateActivityCard } from "@/components/candidate-activity-card"
import { UsersIcon, MessageSquareIcon, ClockIcon, CheckCircle2Icon } from "lucide-react"

export default function DashboardPage() {
  // Mock data - will be replaced with real data later
  const stats = [
    {
      label: "Total Candidates",
      value: 24,
      icon: UsersIcon,
      trend: { value: "+6 this week", positive: true },
    },
    {
      label: "Active Workspaces",
      value: 12,
      icon: MessageSquareIcon,
      trend: { value: "+3 this week", positive: true },
    },
    {
      label: "Avg. Task Completion",
      value: "68%",
      icon: CheckCircle2Icon,
      trend: { value: "+4% vs last week", positive: true },
    },
    {
      label: "Median Response Time",
      value: "1h 12m",
      icon: ClockIcon,
    },
  ]

  const candidateActivity = [
    {
      id: "c1",
      name: "Taylor Chen",
      role: "Frontend Engineer Candidate",
      trialTitle: "Senior Frontend Developer Trial",
      stage: "in-progress" as const,
      tasksCompleted: 2,
      totalTasks: 4,
      lastActivity: "12m ago",
      currentTask: "Polish responsive navigation states and QA mobile breakpoints.",
      workspaceId: "1",
      timeRemaining: "3d",
      recentMessageSnippet: "Pushed an update covering the mobile nav animation. Let me know if timing feels off.",
    },
    {
      id: "c2",
      name: "Imani Roberts",
      role: "Product Designer Candidate",
      trialTitle: "Product Designer Work Trial",
      stage: "awaiting-review" as const,
      tasksCompleted: 3,
      totalTasks: 5,
      lastActivity: "45m ago",
      currentTask: "Upload usability test insights and outline next steps.",
      workspaceId: "2",
      timeRemaining: "1d",
      recentMessageSnippet: "Synthesized the research notes. Waiting on feedback before moving into flows.",
    },
    {
      id: "c3",
      name: "Diego Martínez",
      role: "Backend Engineer Candidate",
      trialTitle: "Backend Engineer Assessment",
      stage: "in-progress" as const,
      tasksCompleted: 1,
      totalTasks: 3,
      lastActivity: "2h ago",
      currentTask: "Harden the billing service retry strategy.",
      workspaceId: "3",
      timeRemaining: "4d",
    },
    {
      id: "c4",
      name: "Priya Nair",
      role: "Marketing Manager Candidate",
      trialTitle: "Marketing Manager Trial",
      stage: "completed" as const,
      tasksCompleted: 4,
      totalTasks: 4,
      lastActivity: "Yesterday",
      recentMessageSnippet: "Wrapped the launch brief and added open questions for the GTM sync.",
      workspaceId: "4",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-semibold text-foreground text-balance">Dashboard</h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              Overview of your candidate workspaces and collaboration progress
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>

          {/* Candidate Activity Section */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-foreground">Recent Candidate Activity</h2>
              <a href="/workspace/1" className="text-sm text-primary hover:underline">
                Jump into workspace
              </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {candidateActivity.map((candidate) => (
                <CandidateActivityCard key={candidate.id} {...candidate} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
