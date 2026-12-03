"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api/client"

export function useDocumentPreview(key: string, enabled: boolean) {
  const [pdf, setPdf] = useState<Uint8Array | null>(null)
  const [text, setText] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setPdf(null)
    setText(null)
    setError(null)
    if (!enabled) return
    async function load() {
      try {
        const { data, error } = await api.api.documents.preview.get({ query: { key } })
        if (!active) return
        if (error || !data) throw new Error(error?.status === 401 ? "Sign in to preview this document." : "Unable to load the preview. Please retry.")
        const bytes = Uint8Array.from(atob(data.content), (character) => character.charCodeAt(0))
        if (data.mimeType === "application/pdf") {
          setPdf(bytes)
        } else {
          setText(new TextDecoder().decode(bytes))
        }
      } catch (error) {
        if (active) setError(error instanceof Error ? error.message : "Preview failed.")
      }
    }
    void load()
    return () => {
      active = false
    }
  }, [key, enabled, attempt])

  return { pdf, text, error, retry: () => setAttempt((value) => value + 1) }
}
