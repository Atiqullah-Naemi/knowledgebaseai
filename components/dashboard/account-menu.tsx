"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { LogOut, Settings, UserRound } from "lucide-react"
import { authClient } from "@/lib/auth/client"
import { authErrorMessage } from "@/lib/auth/errors"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function AccountMenu({ name, image }: { name: string; image?: string | null }) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const initials = name.trim().split(/\s+/).slice(0, 2)
    .map((part) => part[0]).join("").toUpperCase() || "U"

  async function signOut() {
    if (pending) return
    setPending(true)
    setError("")
    try {
      const result = await authClient.signOut()
      if (result.error) throw new Error(result.error.message || "Unable to sign out. Please try again.")
      router.replace("/auth/sign-in")
      router.refresh()
    } catch (error) {
      setError(authErrorMessage(error))
      setPending(false)
    }
  }

  return (
    <div className="flex shrink-0 flex-col items-end gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger render={
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="size-10 rounded-full"
            aria-label={`Open account menu for ${name || "your profile"}`}
            disabled={pending}
          />
        }>
          <Avatar size="lg">
            {image && <AvatarImage src={image} alt={name} />}
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuItem render={<Link href="/account" />}>
              <UserRound aria-hidden="true" /> Account
            </DropdownMenuItem>
            <DropdownMenuItem disabled title="Settings are coming soon">
              <Settings aria-hidden="true" /> Settings
              <span className="ml-auto text-xs text-muted-foreground">Soon</span>
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuItem variant="destructive" disabled={pending} onClick={() => { void signOut() }}>
              <LogOut aria-hidden="true" /> {pending ? "Signing out…" : "Sign out"}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      {pending && <span role="status" className="sr-only">Signing out…</span>}
      {error && (
        <Alert variant="destructive" className="max-w-xs">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
