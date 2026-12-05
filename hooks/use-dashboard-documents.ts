"use client"

import { useEffect, useState } from "react"
import { api } from "@/lib/api/client"

export type DashboardDocument = NonNullable<Awaited<ReturnType<typeof api.api.documents.get>>["data"]>["documents"][number]

export function useDashboardDocuments() {
  const [documents, setDocuments] = useState<DashboardDocument[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [revision, setRevision] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    async function load() {
      setLoading(true)
      setError(null)
      try {
        const rows = new Map<string, DashboardDocument>()
        let cursor: string | undefined
        do {
          const { data, error } = await api.api.documents.get({
            query: { cursor }, fetch: { signal: controller.signal },
          })
          if (controller.signal.aborted) return
          if (error || !data) throw new Error("Unable to load your documents. Please try again.")
          for (const document of data.documents) rows.set(document.key, document)
          cursor = data.nextCursor ?? undefined
        } while (cursor)
        setDocuments([...rows.values()].sort((a, b) => Date.parse(b.uploadedAt) - Date.parse(a.uploadedAt)))
      } catch (error) {
        if (!controller.signal.aborted) {
          setError(error instanceof Error ? error.message : "Unable to load your dashboard.")
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    void load()
    return () => controller.abort()
  }, [revision])

  async function download(key: string) {
    try {
      const { data, error } = await api.api.documents.download.get({ query: { key } })
      if (error || !data) throw new Error("Unable to download this document. Please try again.")
      window.location.assign(data.url)
    } catch (error) {
      setError(error instanceof Error ? error.message : "Download failed.")
    }
  }

  return { documents, loading, error, download, refresh: () => setRevision((value) => value + 1) }
}
