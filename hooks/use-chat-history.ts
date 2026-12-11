"use client"

import { useEffect, useState } from "react"
import { z } from "zod"
import { chatResponseSchema } from "@/lib/chat/schemas"
import type { ChatMessage } from "@/hooks/use-knowledge-chat"

const historySchema = z.object({
  version: z.literal(1),
  messages: z.array(z.object({
    id: z.string(),
    role: z.enum(["user", "assistant"]),
    content: z.string(),
    createdAt: z.string(),
    answer: chatResponseSchema.optional(),
  })),
})

export function useChatHistory(userId: string) {
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [ready, setReady] = useState(false)
  const [storageError, setStorageError] = useState<string | null>(null)
  const key = `knowledgeai:chat:v1:${userId}`

  useEffect(() => {
    try {
      const stored = localStorage.getItem(key)
      if (stored) {
        const parsed = historySchema.safeParse(JSON.parse(stored))
        if (parsed.success) setMessages(parsed.data.messages)
        else setStorageError("Saved chat could not be restored.")
      }
    } catch {
      setStorageError("Browser storage is unavailable or the saved chat could not be read.")
    }
    setReady(true)
  }, [key])

  useEffect(() => {
    if (!ready) return
    try {
      localStorage.setItem(key, JSON.stringify({ version: 1, messages }))
    } catch {
      setStorageError("Your chat could not be saved in this browser. It may be lost on refresh.")
    }
  }, [key, messages, ready])

  return { messages, setMessages, ready, storageError }
}
