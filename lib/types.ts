export type TrialStatus = "DRAFT" | "ACTIVE" | "COMPLETED" | "ARCHIVED"
export type AssistLevel = "LOW" | "MEDIUM" | "HIGH"
export type CandidateStatus = "INVITED" | "IN_PROGRESS" | "SUBMITTED" | "COMPLETED"

export interface Task {
  id: string
  title: string
  brief?: string
  estHours?: number
  checkpoints?: string[]
  order: number
  tags?: string[]
}

export interface Trial {
  id: string
  name: string
  role: string
  description?: string
  durationDays: number
  compensationUSD: number
  startDate?: string
  endDate?: string
  assistLevel: AssistLevel
  aiConfigId: string
  tasks: Task[]
  status: TrialStatus
  version: number
  createdAt: string
  updatedAt: string
}

export interface Candidate {
  id: string
  name?: string
  email: string
  status: CandidateStatus
  progress: { tasksCompleted: number; tasksTotal: number }
  lastActive?: string
  payoutUSD?: number
  paidAt?: string | null
}

export type TemplateIcon = "monitor" | "server" | "bar-chart-3" | "palette"

export interface Template {
  id: string
  role: string
  title: string
  description: string
  defaultDuration: number
  defaultCompensation: number
  defaultAssistLevel: AssistLevel
  suggestedTasks: string[]
  icon: TemplateIcon
}

export interface ActivityEvent {
  id: string
  type: "TRIAL_CREATED" | "TRIAL_LAUNCHED" | "CANDIDATE_INVITED" | "TASK_COMPLETED" | "TRIAL_COMPLETED" | "PAYMENT_MADE"
  candidateId?: string
  candidateName?: string
  description: string
  timestamp: string
  metadata?: Record<string, any>
}
