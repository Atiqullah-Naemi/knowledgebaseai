"use client"

import { useRef, useState } from "react"
import { api } from "@/lib/api/client"

export type UploadEntry = {
  id: string
  file: File
  state: "Ready" | "Uploading" | "Uploaded" | "Failed"
  error?: string
}

export function useDocumentUpload(onUploaded: () => void, onBusyChange: (busy: boolean) => void) {
  const [entries, setEntries] = useState<UploadEntry[]>([])
  const [busy, setBusy] = useState(false)
  const uploading = useRef(false)

  function addFiles(files: File[]) {
    setEntries((previous) => {
      const next = [...previous]
      for (const file of files) {
        if (next.some((entry) => entry.file.name === file.name && entry.file.size === file.size
          && entry.file.lastModified === file.lastModified)) continue
        next.push({ id: crypto.randomUUID(), file, state: "Ready" })
      }
      return next
    })
  }

  async function upload() {
    if (uploading.current) return
    uploading.current = true
    setBusy(true)
    onBusyChange(true)
    let uploaded = false
    try {
      for (const entry of entries.filter((item) => item.state !== "Uploaded")) {
        setEntries((previous) => previous.map((item) => item.id === entry.id
          ? { ...item, state: "Uploading", error: undefined } : item))
        try {
          const { data, error } = await api.api.documents.post({ file: entry.file, uploadId: entry.id })
          if (error) {
            const message = error.status === 401 ? "Sign in again to upload documents."
              : error.status === 422 ? "The file is empty, too large, or has an unsupported filename or type."
                : error.status === 403 || error.status === 503 ? error.value.message
                  : "Upload failed. Please try again."
            throw new Error(message)
          }
          if (!data) throw new Error("No upload confirmation received. Please retry.")
          uploaded = true
          setEntries((previous) => previous.map((item) => item.id === entry.id
            ? { ...item, state: "Uploaded" } : item))
        } catch (error) {
          setEntries((previous) => previous.map((item) => item.id === entry.id
            ? { ...item, state: "Failed", error: error instanceof Error ? error.message : "Upload failed." } : item))
        }
      }
    } finally {
      uploading.current = false
      setBusy(false)
      onBusyChange(false)
      if (uploaded) onUploaded()
    }
  }

  return {
    entries, busy, addFiles, upload,
    removeFile: (id: string) => setEntries((previous) => previous.filter((entry) => entry.id !== id)),
    pending: entries.filter((entry) => entry.state !== "Uploaded").length,
  }
}
