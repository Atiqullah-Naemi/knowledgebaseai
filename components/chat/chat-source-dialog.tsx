"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { DocumentPreview } from "@/components/knowledge-base/document-preview"
import type { ChatSource } from "@/hooks/use-knowledge-chat"

export function ChatSourceDialog({ source, onClose, onDownload, error }: {
  source: ChatSource | null
  onClose: () => void
  onDownload: (key: string) => void
  error: string | null
}) {
  const extension = source?.name.split(".").pop()?.toLowerCase()
  return (
    <Dialog open={source !== null} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="max-h-[95svh] overflow-y-auto sm:max-w-5xl">
        <DialogHeader>
          <DialogTitle>{source?.name ?? "Source document"}</DialogTitle>
          <DialogDescription>{source?.page ? `Cited page ${source.page}. ` : "Cited passage. "}{source?.excerpt}</DialogDescription>
        </DialogHeader>
        {error && <p role="alert" className="text-destructive">{error}</p>}
        {source && <DocumentPreview key={`${source.key}-${source.page}`} initialPage={source.page ?? 1} document={{
          id: source.key, name: source.name, type: extension === "pdf" ? "PDF" : extension === "md" ? "Markdown" : "TXT",
          size: "—", uploaded: "", date: "", time: "", status: "Uploaded", chunks: null,
        }} onDownload={() => onDownload(source.key)} />}
      </DialogContent>
    </Dialog>
  )
}
