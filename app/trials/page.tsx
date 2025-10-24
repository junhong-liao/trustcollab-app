import { Header } from "@/components/header"
import { TrialCard } from "@/components/trial-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { SearchIcon, FilterIcon } from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function TrialsPage() {
  // Mock data - will be replaced with real data later
  const trials = [
    {
      id: "1",
      title: "Senior Frontend Developer Trial",
      role: "Frontend Engineer",
      status: "active" as const,
      candidates: 3,
      daysRemaining: 5,
      completedTasks: 2,
      totalTasks: 4,
    },
    {
      id: "2",
      title: "Product Designer Work Trial",
      role: "Product Designer",
      status: "active" as const,
      candidates: 2,
      daysRemaining: 3,
      completedTasks: 3,
      totalTasks: 5,
    },
    {
      id: "3",
      title: "Backend Engineer Assessment",
      role: "Backend Engineer",
      status: "draft" as const,
      candidates: 0,
      completedTasks: 0,
      totalTasks: 3,
    },
    {
      id: "4",
      title: "Marketing Manager Trial",
      role: "Marketing Manager",
      status: "completed" as const,
      candidates: 4,
      completedTasks: 4,
      totalTasks: 4,
    },
    {
      id: "5",
      title: "Data Analyst Work Trial",
      role: "Data Analyst",
      status: "active" as const,
      candidates: 2,
      daysRemaining: 7,
      completedTasks: 1,
      totalTasks: 3,
    },
    {
      id: "6",
      title: "UX Researcher Trial",
      role: "UX Researcher",
      status: "completed" as const,
      candidates: 3,
      completedTasks: 5,
      totalTasks: 5,
    },
    {
      id: "7",
      title: "DevOps Engineer Assessment",
      role: "DevOps Engineer",
      status: "draft" as const,
      candidates: 0,
      completedTasks: 0,
      totalTasks: 2,
    },
    {
      id: "8",
      title: "Content Writer Trial",
      role: "Content Writer",
      status: "active" as const,
      candidates: 4,
      daysRemaining: 2,
      completedTasks: 2,
      totalTasks: 3,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <div className="space-y-8">
          {/* Page Header */}
          <div>
            <h1 className="text-3xl font-semibold text-foreground text-balance">All Trials</h1>
            <p className="mt-2 text-muted-foreground leading-relaxed">Manage and monitor all your work trials</p>
          </div>

          {/* Filters and Search */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 max-w-md">
              <SearchIcon className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input type="search" placeholder="Search trials..." className="pl-9 bg-card" />
            </div>
            <div className="flex items-center gap-3">
              <Select defaultValue="all">
                <SelectTrigger className="w-[140px] bg-card">
                  <FilterIcon className="mr-2 h-4 w-4" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="recent">
                <SelectTrigger className="w-[140px] bg-card">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="recent">Most Recent</SelectItem>
                  <SelectItem value="oldest">Oldest First</SelectItem>
                  <SelectItem value="name">Name A-Z</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Trials Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {trials.map((trial) => (
              <TrialCard key={trial.id} {...trial} />
            ))}
          </div>

          {/* Empty State (hidden when trials exist) */}
          {trials.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="rounded-full bg-muted p-4 mb-4">
                <FilterIcon className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">No trials found</h3>
              <p className="text-sm text-muted-foreground mb-6">Try adjusting your filters or create a new trial</p>
              <Button asChild>
                <Link href="/trials/new">Create New Trial</Link>
              </Button>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
