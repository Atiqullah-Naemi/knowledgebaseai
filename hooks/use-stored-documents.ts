"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { api } from "@/lib/api/client"
import type { KnowledgeDocument } from "@/components/knowledge-base/documents"

type StoredDocument = NonNullable<Awaited<ReturnType<typeof api.api.documents.get>>["data"]>["documents"][number]

function toDocument(document: StoredDocument): KnowledgeDocument {
  const uploaded = new Date(document.uploadedAt)
  const extension = document.name.split(".").pop()?.toLowerCase()
  return {
    id: document.key, name: document.name,
    type: extension === "pdf" ? "PDF" : extension === "docx" ? "DOCX" : extension === "md" ? "Markdown" : "TXT",
    size: `${(document.size / 1024 / 1024).toFixed(2)} MB`,
    uploaded: uploaded.toISOString(),
    date: uploaded.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" }),
    time: uploaded.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" }),
    status: "Uploaded", chunks: null,
  }
}

export function useStoredDocuments() {
  const [documents, setDocuments] = useState<KnowledgeDocument[]>([])
  const [cursor, setCursor] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const generation = useRef(0)
  const deletion = useRef<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)
  const load = useCallback(async (next?: string) => {
    const request = ++generation.current
    setLoading(true)
    setError(null)
    try {
      const { data, error } = await api.api.documents.get({ query: { cursor: next } })
      if (request !== generation.current) return
      if (error) throw new Error(error.status === 401 ? "Sign in to view documents." : "Unable to load documents. Please retry.")
      if (!data) throw new Error("Unable to load documents.")
      setDocuments((previous) => {
        const rows = data.documents.map(toDocument)
        return next ? Array.from(new Map([...previous, ...rows].map((row) => [row.id, row])).values()) : rows
      })
      setCursor(data.nextCursor)
    } catch (error) {
      if (request === generation.current) setError(error instanceof Error ? error.message : "Unable to load documents.")
    } finally {
      if (request === generation.current) setLoading(false)
    }
  }, [])

  useEffect(() => {
    void load()
    return () => { generation.current += 1 }
  }, [load])

  async function download(key: string) {
    setError(null)
    try {
      const { data, error } = await api.api.documents.download.get({ query: { key } })
      if (error || !data) throw new Error("Unable to download this document. Please retry.")
      window.location.assign(data.url)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Download failed.")
    }
  }

  async function remove(key: string) {
    if (deletion.current) return false
    deletion.current = key
    setDeleting(key)
    setError(null)
    try {
      const { data, error } = await api.api.documents.delete(undefined, { query: { key } })
      if (error || !data?.deleted) throw new Error(error?.status === 401 ? "Sign in to delete documents." : "Unable to delete this document. Please retry.")
      generation.current += 1
      setLoading(false)
      setDocuments((previous) => previous.filter((document) => document.id !== key))
      return true
    } catch (error) {
      setError(error instanceof Error ? error.message : "Delete failed.")
      return false
    } finally {
      deletion.current = null
      setDeleting(null)
    }
  }

  return { documents, loading, error, download, remove, deleting, hasMore: cursor !== null,
    refresh: () => { void load() }, loadMore: () => { if (cursor) void load(cursor) } }
}
