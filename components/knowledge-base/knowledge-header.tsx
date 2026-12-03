"use client"

import Link from "next/link"
import { ChevronDown, Moon, Sun, UserRound } from "lucide-react"
import { useTheme } from "next-themes"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup,
  DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function KnowledgeHeader({ name, image }: { name: string; image?: string | null }) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="flex h-20 items-center justify-between border-b bg-background/80 px-5 sm:px-8">
      <div className="ml-auto flex items-center gap-6">
        <Button
          variant="outline"
          size="icon-lg"
          className="size-12 rounded-2xl"
          aria-label="Toggle color theme"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        >
          <Sun aria-hidden="true" className="in-[.dark]:hidden" />
          <Moon aria-hidden="true" className="hidden in-[.dark]:block" />
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" className="h-12 gap-3 px-0" />}>
            <Avatar className="size-11">
              {image && <AvatarImage src={image} alt={name} />}
              <AvatarFallback>{name.trim().charAt(0).toUpperCase() || "A"}</AvatarFallback>
            </Avatar>
            <span className="max-w-36 truncate text-lg">{name || "Account"}</span>
            <ChevronDown aria-hidden="true" data-icon="inline-end" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuItem render={<Link href="/account" />}>
                <UserRound aria-hidden="true" /> My account
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/dashboard" />}>Dashboard</DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
