"use client"

import Link from "next/link"
import { useState } from "react"
import { Search } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"

export function ChatHeader({ name, image, pending, onSearch }: {
  name: string
  image?: string | null
  pending: boolean
  onSearch: (question: string) => void
}) {
  const [search, setSearch] = useState("")
  return (
    <header className="flex h-20 items-center justify-between gap-4 border-b bg-background/80 px-5 sm:px-8">
      <form className="w-full max-w-xl" onSubmit={(event) => {
        event.preventDefault()
        if (search.trim() && !pending) { onSearch(search); setSearch("") }
      }}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="chat-search" className="sr-only">Search your knowledge base with AI</FieldLabel>
            <InputGroup className="h-11">
              <InputGroupAddon><Search aria-hidden="true" /></InputGroupAddon>
              <InputGroupInput id="chat-search" placeholder="Search your knowledge base…" value={search} maxLength={4000} disabled={pending} onChange={(event) => setSearch(event.target.value)} />
            </InputGroup>
          </Field>
        </FieldGroup>
      </form>
      <Button variant="ghost" size="icon-lg" aria-label="Your account" render={<Link href="/account" />}>
        <Avatar>
          {image && <AvatarImage src={image} alt={name} />}
          <AvatarFallback>{name.charAt(0).toUpperCase() || "A"}</AvatarFallback>
        </Avatar>
      </Button>
    </header>
  )
}
