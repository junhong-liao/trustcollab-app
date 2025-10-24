import type { AssistLevel } from "./types"

export const COLLABORATION_LEVEL_COPY: Record<AssistLevel, { label: string; description: string }> = {
  HIGH: {
    label: "Humans & AI",
    description: "High collaboration: humans and AI work together throughout the trial.",
  },
  MEDIUM: {
    label: "AI",
    description: "Medium collaboration: AI partners with the candidate for ongoing support.",
  },
  LOW: {
    label: "AI if needed, or None.",
    description: "Low collaboration: candidate works independently unless AI support is requested.",
  },
}

export const COLLABORATION_LEVEL_SEQUENCE: AssistLevel[] = ["LOW", "MEDIUM", "HIGH"]

export const getCollaborationLevelLabel = (level: AssistLevel) =>
  COLLABORATION_LEVEL_COPY[level]?.label ?? level

export const getCollaborationLevelDescription = (level: AssistLevel) =>
  COLLABORATION_LEVEL_COPY[level]?.description ?? ""
