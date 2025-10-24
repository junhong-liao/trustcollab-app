import { Badge } from "@/components/ui/badge"
import { CheckCircle2Icon, DollarSignIcon } from "lucide-react"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

interface PaymentConsentBadgeProps {
  amount: number
  paidDate: string
  consentGiven: boolean
}

export function PaymentConsentBadge({ amount, paidDate, consentGiven }: PaymentConsentBadgeProps) {
  return (
    <div className="flex items-center gap-2">
      <HoverCard>
        <HoverCardTrigger asChild>
          <Badge variant="outline" className="gap-1.5 cursor-help">
            <DollarSignIcon className="h-3 w-3" />
            Paid ${amount} • {paidDate}
          </Badge>
        </HoverCardTrigger>
        <HoverCardContent className="w-80">
          <div className="space-y-2">
            <h4 className="text-sm font-semibold">Payment Details</h4>
            <p className="text-xs text-muted-foreground">
              Candidate was compensated ${amount} for completing this work trial on {paidDate}.
            </p>
          </div>
        </HoverCardContent>
      </HoverCard>

      {consentGiven && (
        <HoverCard>
          <HoverCardTrigger asChild>
            <Badge
              variant="outline"
              className="gap-1.5 cursor-help bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800"
            >
              <CheckCircle2Icon className="h-3 w-3" />
              Consent Given
            </Badge>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Consent & Privacy</h4>
              <p className="text-xs text-muted-foreground">
                Candidate has provided informed consent for this work trial evaluation and data usage in accordance with
                privacy regulations.
              </p>
            </div>
          </HoverCardContent>
        </HoverCard>
      )}
    </div>
  )
}
