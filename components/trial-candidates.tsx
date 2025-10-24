"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { MailIcon, ExternalLinkIcon, MoreVerticalIcon, UserPlusIcon, DollarSignIcon, UserMinusIcon } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import Link from "next/link"
import { InviteCandidatesModal } from "./invite-candidates-modal"

interface Candidate {
  id: string
  name: string
  email: string
  status: "invited" | "in-progress" | "completed"
  progress: number
  tasksCompleted: number
  totalTasks: number
  lastActive?: string
  isPaid?: boolean
}

interface TrialCandidatesProps {
  candidates: Candidate[]
  onInvite: (candidates: { name: string; email: string }[], message: string) => void
  onRemove: (candidateId: string) => void
  onMarkPaid: (candidateId: string) => void
}

export function TrialCandidates({ candidates, onInvite, onRemove, onMarkPaid }: TrialCandidatesProps) {
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)

  const statusColors = {
    invited: "bg-muted text-muted-foreground",
    "in-progress": "bg-primary/10 text-primary",
    completed: "bg-green-100 text-green-700",
  }

  const statusLabels = {
    invited: "Invited",
    "in-progress": "In Progress",
    completed: "Completed",
  }

  return (
    <>
      <div className="space-y-4">
        <div className="flex justify-end">
          <Button onClick={() => setIsInviteModalOpen(true)}>
            <UserPlusIcon className="mr-2 h-4 w-4" />
            Invite Candidates
          </Button>
        </div>

        {candidates.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MailIcon className="h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-center text-muted-foreground">No candidates invited yet</p>
              <Button className="mt-4" onClick={() => setIsInviteModalOpen(true)}>
                Invite Candidates
              </Button>
            </CardContent>
          </Card>
        ) : (
          candidates.map((candidate) => (
            <Card key={candidate.id}>
              <CardContent className="p-6">
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-sm font-medium text-muted-foreground">
                        {candidate.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">{candidate.name}</p>
                          {candidate.isPaid && (
                            <Badge variant="secondary" className="bg-green-100 text-green-700">
                              <DollarSignIcon className="mr-1 h-3 w-3" />
                              Paid
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{candidate.email}</p>
                        {candidate.lastActive && (
                          <p className="text-xs text-muted-foreground">Last active: {candidate.lastActive}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className={statusColors[candidate.status]}>
                        {statusLabels[candidate.status]}
                      </Badge>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVerticalIcon className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {candidate.status === "completed" && !candidate.isPaid && (
                            <>
                              <DropdownMenuItem onClick={() => onMarkPaid(candidate.id)}>
                                <DollarSignIcon className="mr-2 h-4 w-4" />
                                Mark as Paid
                              </DropdownMenuItem>
                              <DropdownMenuSeparator />
                            </>
                          )}
                          {candidate.status === "invited" && (
                            <DropdownMenuItem onClick={() => onRemove(candidate.id)} className="text-destructive">
                              <UserMinusIcon className="mr-2 h-4 w-4" />
                              Remove Candidate
                            </DropdownMenuItem>
                          )}
                          {candidate.status !== "invited" && (
                            <DropdownMenuItem onClick={() => onRemove(candidate.id)} className="text-destructive">
                              <UserMinusIcon className="mr-2 h-4 w-4" />
                              Withdraw Candidate
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {candidate.status !== "invited" && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">
                          {candidate.tasksCompleted}/{candidate.totalTasks} tasks
                        </span>
                      </div>
                      <Progress value={candidate.progress} className="h-2" />
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button asChild variant="outline" size="sm" className="flex-1 bg-transparent">
                      <Link href={`/workspace/${candidate.id}`}>
                        View Workspace
                        <ExternalLinkIcon className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    {candidate.status === "completed" && (
                      <Button asChild size="sm" className="flex-1">
                        <Link href={`/reports/${candidate.id}`}>View Report</Link>
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <InviteCandidatesModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onInvite={onInvite}
      />
    </>
  )
}
