"use client"

import { useState } from "react"
import { Check, Copy, FileText, Sparkles, ThumbsDown, ThumbsUp } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bubble, BubbleContent } from "@/components/ui/bubble"
import { Button } from "@/components/ui/button"
import { Message, MessageAvatar, MessageContent, MessageFooter } from "@/components/ui/message"
import type { ChatMessage as ChatMessageData, ChatSource } from "@/hooks/use-knowledge-chat"

function AnswerActions({ content }: { content: string }) {
  const [copied, setCopied] = useState(false)
  const [copyError, setCopyError] = useState(false)
  const [rating, setRating] = useState<"helpful" | "unhelpful" | null>(null)
  async function copy() {
    try {
      await navigator.clipboard.writeText(content)
      setCopied(true)
      setCopyError(false)
    } catch { setCopyError(true) }
  }
  return (
    <div className="flex flex-wrap items-center gap-1">
      <Button variant="ghost" size="icon-sm" aria-label={copied ? "Answer copied" : "Copy answer"} onClick={() => { void copy() }}>
        {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
      </Button>
      <Button variant="ghost" size="icon-sm" aria-label="Mark helpful for this session" aria-pressed={rating === "helpful"} onClick={() => setRating(rating === "helpful" ? null : "helpful")}><ThumbsUp aria-hidden="true" /></Button>
      <Button variant="ghost" size="icon-sm" aria-label="Mark unhelpful for this session" aria-pressed={rating === "unhelpful"} onClick={() => setRating(rating === "unhelpful" ? null : "unhelpful")}><ThumbsDown aria-hidden="true" /></Button>
      <span role="status" className="text-xs">{copyError ? "Couldn't copy. Select the text to copy it." : copied ? "Copied" : rating ? "Noted for this session" : ""}</span>
    </div>
  )
}

export function ChatMessage({ message, name, image, onSource }: {
  message: ChatMessageData
  name: string
  image?: string | null
  onSource: (source: ChatSource) => void
}) {
  const assistant = message.role === "assistant"
  return (
    <Message align={assistant ? "start" : "end"} className="gap-3 sm:gap-4">
      <MessageAvatar className="self-start">
        <Avatar className="size-10">
          {!assistant && image && <AvatarImage src={image} alt={name} />}
          <AvatarFallback>{assistant ? <Sparkles aria-hidden="true" className="size-5 text-primary" /> : name.charAt(0).toUpperCase() || "A"}</AvatarFallback>
        </Avatar>
      </MessageAvatar>
      <MessageContent>
        <span className="sr-only">{assistant ? "KnowledgeAI" : name}</span>
        <Bubble variant={assistant ? "ghost" : "tinted"}>
          <BubbleContent><p className="whitespace-pre-wrap">{message.content}</p></BubbleContent>
        </Bubble>
        {!!message.answer?.sources.length && (
          <div className="flex flex-wrap gap-2">
            {message.answer.sources.map((source) => (
              <Button key={source.id} variant="outline" size="sm" className="h-auto max-w-full py-2" onClick={() => onSource(source)}>
                <FileText aria-hidden="true" data-icon="inline-start" />
                <span className="truncate">[{source.id}] {source.name}{source.page ? ` · p. ${source.page}` : ""}</span>
              </Button>
            ))}
          </div>
        )}
        <MessageFooter className="justify-between gap-3">
          {assistant && <AnswerActions content={message.content} />}
          <time dateTime={message.createdAt}>{new Date(message.createdAt).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })}</time>
        </MessageFooter>
      </MessageContent>
    </Message>
  )
}
