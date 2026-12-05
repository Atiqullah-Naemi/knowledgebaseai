"use client"

import { Download, Maximize } from "lucide-react"
import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { useDocumentPreview } from "@/hooks/use-document-preview"
import type { KnowledgeDocument } from "./documents"
import { PdfPreview } from "./pdf-preview"

export function DocumentPreview({ document, onDownload, initialPage = 1 }: {
  document: KnowledgeDocument
  onDownload: () => void
  initialPage?: number
}) {
  const supported = ["PDF", "TXT", "Markdown"].includes(document.type)
  const preview = useDocumentPreview(document.id, supported)
  const container = useRef<HTMLDivElement>(null)

  return (
    <Card className="min-w-0 gap-0 overflow-hidden py-0">
      <CardHeader className="flex flex-row items-center justify-between border-b py-3">
        <CardTitle>Document preview</CardTitle>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" aria-label="Download document" onClick={onDownload}>
            <Download aria-hidden="true" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Expand preview" onClick={() => { void container.current?.requestFullscreen?.().catch(() => undefined) }}>
            <Maximize aria-hidden="true" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div ref={container} className="h-[75vh] min-h-[480px] overflow-auto bg-muted/40">
          {!supported ? (
            <Empty className="h-full">
              <EmptyHeader>
                <EmptyTitle>{document.type} document</EmptyTitle>
                <EmptyDescription>Download this file to open it in a compatible application.</EmptyDescription>
              </EmptyHeader>
              <Button variant="outline" onClick={onDownload}>Download document</Button>
            </Empty>
          ) : preview.error ? (
            <Empty className="h-full">
              <EmptyHeader>
                <EmptyTitle>Preview unavailable</EmptyTitle>
                <EmptyDescription><span role="alert">{preview.error}</span></EmptyDescription>
              </EmptyHeader>
              <Button variant="outline" onClick={preview.retry}>Retry preview</Button>
            </Empty>
          ) : preview.pdf ? (
            <PdfPreview data={preview.pdf} name={document.name} initialPage={initialPage} />
          ) : preview.text !== null ? (
            <pre className="m-4 min-h-full rounded-lg border bg-background p-6 font-mono text-sm leading-7 whitespace-pre-wrap break-words sm:p-10">{preview.text}</pre>
          ) : <p role="status" className="p-8 text-muted-foreground">Loading document…</p>}
        </div>
      </CardContent>
    </Card>
  )
}
