"use client"

import { LoaderCircle, Sparkles } from "lucide-react"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { MessageScrollerProvider, MessageScroller, MessageScrollerViewport, MessageScrollerContent, MessageScrollerItem, MessageScrollerButton } from "@/components/ui/message-scroller"
import type { ChatMessage as ChatMessageData, ChatSource } from "@/hooks/use-knowledge-chat"
import { ChatMessage } from "./chat-message"

export function ChatConversation({ messages, pending, name, image, onSource }: {
  messages: ChatMessageData[]
  pending: boolean
  name: string
  image?: string | null
  onSource: (source: ChatSource) => void
}) {
  return (
    <section aria-label="Conversation" className="h-[60svh] min-h-[420px] overflow-hidden rounded-2xl border bg-background shadow-xs xl:h-[calc(100svh-360px)]">
      <MessageScrollerProvider>
        <MessageScroller>
          <MessageScrollerViewport>
            <MessageScrollerContent className="gap-9 p-5 sm:p-7">
              {messages.length === 0 && (
                <Empty className="flex-1 py-20">
                  <Sparkles aria-hidden="true" className="size-10 text-primary" />
                  <EmptyHeader>
                    <EmptyTitle>Your documents, in conversation</EmptyTitle>
                    <EmptyDescription>Ask a question, compare ideas, or get a clear summary. Answers use your uploaded documents and include references you can open.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              )}
              {messages.map((message) => (
                <MessageScrollerItem key={message.id} messageId={message.id} scrollAnchor={message.role === "user"}>
                  <ChatMessage message={message} name={name} image={image} onSource={onSource} />
                </MessageScrollerItem>
              ))}
              {pending && (
                <MessageScrollerItem messageId="thinking">
                  <p role="status" className="flex items-center gap-3 text-sm text-muted-foreground"><LoaderCircle aria-hidden="true" className="size-4 animate-spin" /> Reading your documents and preparing an answer…</p>
                </MessageScrollerItem>
              )}
            </MessageScrollerContent>
          </MessageScrollerViewport>
          <MessageScrollerButton />
        </MessageScroller>
      </MessageScrollerProvider>
    </section>
  )
}
