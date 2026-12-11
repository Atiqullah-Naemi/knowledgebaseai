import { Bell, Search } from "lucide-react"
import { AccountMenu } from "@/components/shared/account-menu"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"

export function SettingsHeader({
  name,
  image,
}: {
  name: string
  image?: string | null
}) {
  return (
    <header className="flex h-20 items-center gap-4 border-b px-5 sm:px-8">
      <InputGroup className="h-10 max-w-lg flex-1">
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput
          placeholder="Search your knowledge base..."
          aria-label="Search your knowledge base (coming soon)"
          title="Search is coming soon"
          readOnly
        />
      </InputGroup>
      <div className="ml-auto flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          disabled
          aria-label="Notifications (coming soon)"
        >
          <Bell aria-hidden="true" />
        </Button>
        <Separator orientation="vertical" className="h-7" />
        <AccountMenu name={name} image={image} />
      </div>
    </header>
  )
}
