"use client"

import { FileText, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { UploadEntry } from "@/hooks/use-document-upload"

export function UploadFileList({ entries, busy, onRemove }: {
  entries: UploadEntry[]
  busy: boolean
  onRemove: (id: string) => void
}) {
  return (
    <ul aria-label="Selected documents" aria-live="polite" className="flex max-h-52 flex-col gap-2 overflow-y-auto">
      {entries.map((entry) => (
        <li key={entry.id} className="flex items-center gap-3 rounded-lg border p-3">
          <FileText aria-hidden="true" className="size-5 shrink-0 text-primary" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{entry.file.name}</p>
            <p className="text-xs text-muted-foreground">
              {(entry.file.size / 1024 / 1024).toFixed(2)} MB · {entry.state}
            </p>
            {entry.error && <p className="text-sm text-destructive">{entry.error}</p>}
          </div>
          <Button type="button" variant="ghost" size="icon-sm" disabled={busy}
            aria-label={`Remove ${entry.file.name}`} onClick={() => onRemove(entry.id)}>
            <X aria-hidden="true" />
          </Button>
        </li>
      ))}
    </ul>
  )
}
