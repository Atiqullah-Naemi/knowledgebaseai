"use client"

import { Send, LoaderCircle } from "lucide-react"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupTextarea } from "@/components/ui/input-group"
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"
import { UploadDocuments } from "@/components/knowledge-base/upload-documents"
import type { useKnowledgeChat } from "@/hooks/use-knowledge-chat"

export function ChatComposer({ chat, onUploaded }: {
  chat: ReturnType<typeof useKnowledgeChat>
  onUploaded: () => void
}) {
  return (
    <form onSubmit={(event) => { event.preventDefault(); void chat.send() }} className="rounded-2xl border bg-background p-3 shadow-xs sm:p-4">
      <FieldGroup className="flex-row items-end gap-3">
        <UploadDocuments compact onUploaded={onUploaded} />
        <Field className="min-w-0 flex-1">
          <FieldLabel htmlFor="chat-question" className="sr-only">Ask a question about your knowledge base</FieldLabel>
          <InputGroup>
            <InputGroupTextarea
              id="chat-question"
              placeholder="Ask a question about your knowledge base…"
              value={chat.draft}
              maxLength={4000}
              rows={2}
              onChange={(event) => chat.setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
                  event.preventDefault()
                  void chat.send()
                }
              }}
              className="max-h-40 min-h-14"
            />
            <InputGroupAddon align="block-end" className="justify-end gap-3">
              <NativeSelect aria-label="AI model" value={chat.model} disabled={chat.pending} onChange={(event) => {
                if (event.target.value === "gpt-4o" || event.target.value === "gpt-4o-mini") chat.setModel(event.target.value)
              }}>
                <NativeSelectOption value="gpt-4o-mini">GPT-4o mini</NativeSelectOption>
                <NativeSelectOption value="gpt-4o">GPT-4o</NativeSelectOption>
              </NativeSelect>
              <InputGroupButton type="submit" variant="default" size="icon-sm" aria-label="Send message" disabled={chat.pending || !chat.draft.trim()}>
                {chat.pending ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <Send aria-hidden="true" />}
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Field>
      </FieldGroup>
      <p className="mt-3 text-center text-xs text-muted-foreground">Enter to send · Shift + Enter for a new line · AI can make mistakes. Check the sources.</p>
    </form>
  )
}
