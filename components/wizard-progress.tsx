import { CheckIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface Step {
  id: string
  name: string
  description: string
}

interface WizardProgressProps {
  steps: Step[]
  currentStep: number
}

export function WizardProgress({ steps, currentStep }: WizardProgressProps) {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isComplete = stepNumber < currentStep
          const isCurrent = stepNumber === currentStep
          const isUpcoming = stepNumber > currentStep

          return (
            <li key={step.id} className="relative flex-1">
              {/* Connector Line */}
              {index !== 0 && (
                <div
                  className={cn(
                    "absolute left-0 top-5 -ml-px h-0.5 w-full -translate-x-1/2",
                    isComplete ? "bg-primary" : "bg-border",
                  )}
                  aria-hidden="true"
                />
              )}

              <div className="group relative flex flex-col items-center">
                <span className="flex items-center">
                  <span
                    className={cn(
                      "relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 transition-colors",
                      isComplete && "border-primary bg-primary text-primary-foreground",
                      isCurrent && "border-primary bg-background text-primary",
                      isUpcoming && "border-border bg-background text-muted-foreground",
                    )}
                  >
                    {isComplete ? (
                      <CheckIcon className="h-5 w-5" aria-hidden="true" />
                    ) : (
                      <span className="text-sm font-medium">{stepNumber}</span>
                    )}
                  </span>
                </span>
                <span className="mt-2 text-center">
                  <span
                    className={cn("block text-sm font-medium", isCurrent ? "text-foreground" : "text-muted-foreground")}
                  >
                    {step.name}
                  </span>
                  <span className="hidden text-xs text-muted-foreground sm:block">{step.description}</span>
                </span>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
