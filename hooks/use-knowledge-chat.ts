"use client"

import { useEffect, useRef, useState } from "react"
import { api } from "@/lib/api/client"
import { useChatHistory } from "@/hooks/use-chat-history"

export type ChatRequest = Parameters<typeof api.api.chat.post>[0]
export type ChatAnswer = NonNullable<Awaited<ReturnType<typeof api.api.chat.post>>["data"]>
export type ChatSource = ChatAnswer["sources"][number]
export type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
  createdAt: string
  answer?: ChatAnswer
}

export function useKnowledgeChat(userId: string, initialDraft = "") {
  const { messages, setMessages, ready, storageError } = useChatHistory(userId)
  const [draft, setDraft] = useState(initialDraft)
  const [model, setModel] = useState<ChatRequest["model"]>("gpt-4o-mini")
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const controller = useRef<AbortController | null>(null)

  useEffect(() => () => controller.current?.abort(), [])

  async function send(value = draft) {
    const question = value.trim()
    if (!ready || !question || question.length > 4000 || controller.current) return
    const request = new AbortController()
    controller.current = request
    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", content: question, createdAt: new Date().toISOString() }
    setMessages((previous) => [...previous, userMessage])
    setDraft("")
    setPending(true)
    setError(null)
    try {
      const { data, error } = await api.api.chat.post({
        question, model,
        history: messages.slice(-12).map(({ role, content }) => ({ role, content: content.slice(0, 12000) })),
      }, { fetch: { signal: request.signal } })
      if (request.signal.aborted) return
      if (error) throw new Error(error.status === 422 ? "Please shorten your question and try again." : error.value.message)
      if (!data) throw new Error("No answer was returned. Please try again.")
      setMessages((previous) => [...previous, {
        id: crypto.randomUUID(), role: "assistant", content: data.answer,
        createdAt: new Date().toISOString(), answer: data,
      }])
    } catch (error) {
      if (!request.signal.aborted) {
        setMessages((previous) => previous.filter((message) => message.id !== userMessage.id))
        setDraft((current) => current || question)
        setError(error instanceof Error ? error.message : "Unable to send your question.")
      }
    } finally {
      if (controller.current === request) {
        controller.current = null
        if (!request.signal.aborted) setPending(false)
      }
    }
  }

  function reset() {
    if (!ready || controller.current) return
    setMessages([])
    setDraft("")
    setError(null)
  }

  const latest = [...messages].reverse().find((message) => message.answer)?.answer
  return { messages, draft, setDraft, model, setModel, pending, error, send, reset, latest, ready, storageError }
}
