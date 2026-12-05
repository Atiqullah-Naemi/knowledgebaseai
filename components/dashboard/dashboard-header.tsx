import { Bell, Search } from "lucide-react"
import { AccountMenu } from "@/components/dashboard/account-menu"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"

type DashboardHeaderProps = {
  name: string
  image?: string | null
}

export function DashboardHeader({ name, image }: DashboardHeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5 border-b bg-background px-6 py-4 lg:px-10">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Overview of your knowledge base and activity.
        </p>
      </div>
      <div className="flex w-full items-center gap-4 sm:w-auto sm:gap-6">
        <InputGroup className="h-11 flex-1 rounded-xl sm:w-80 sm:flex-none lg:w-86">
          <InputGroupInput
            type="search"
            aria-label="Search documents and chats (coming soon)"
            placeholder="Search documents, chats..."
            title="Search is coming soon"
            readOnly
          />
          <InputGroupAddon align="inline-start" className="pl-3">
            <Search aria-hidden="true" />
          </InputGroupAddon>
        </InputGroup>
        <Button
          type="button"
          variant="ghost"
          size="icon-lg"
          aria-label="Notifications (coming soon)"
          title="Notifications are coming soon"
          disabled
        >
          <Bell aria-hidden="true" />
        </Button>
        <Separator orientation="vertical" className="h-7" />
        <AccountMenu name={name} image={image} />
      </div>
    </header>
  )
}
