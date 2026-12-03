import Link from "next/link"
import { Bell, Search } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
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
  const initials = name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0]).join("").toUpperCase() || "U"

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
        <Link
          href="/account"
          aria-label={`View account for ${name || "your profile"}`}
          className="shrink-0 rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <Avatar size="lg">
            {image && <AvatarImage src={image} alt={name} />}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  )
}
