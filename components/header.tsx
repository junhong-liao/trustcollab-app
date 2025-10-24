import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-foreground">
              <Image
                src="/trustcollab.svg"
                alt="TrustCollab logo"
                width={36}
                height={36}
                className="h-9 w-9"
              />
              TrustCollab
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </Link>
              <Link href="/trials" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Trials
              </Link>
              <Link href="/reports" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Reports
              </Link>
            </nav>
          </div>
          <Button asChild>
            <Link href="/trials/new">
              <PlusIcon className="mr-2 h-4 w-4" />
              New Trial
            </Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
