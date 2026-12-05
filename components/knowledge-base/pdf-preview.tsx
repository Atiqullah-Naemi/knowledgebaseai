"use client"

import Image from "next/image"
import { ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { usePdfPreview } from "@/hooks/use-pdf-preview"

export function PdfPreview({ data, name, initialPage = 1 }: { data: Uint8Array; name: string; initialPage?: number }) {
  const preview = usePdfPreview(data, initialPage)

  return (
    <div className="flex h-full flex-col bg-muted/40">
      <div role="toolbar" aria-label="PDF controls" className="flex flex-wrap items-center justify-between gap-3 border-b bg-background px-4 py-2">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Previous page" disabled={preview.loading || preview.page <= 1} onClick={preview.previous}>
            <ChevronLeft aria-hidden="true" />
          </Button>
          <span role="status" className="text-sm tabular-nums">Page {preview.page} of {preview.total || "…"}</span>
          <Button variant="ghost" size="icon" aria-label="Next page" disabled={preview.loading || preview.page >= preview.total} onClick={preview.next}>
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" aria-label="Zoom out" disabled={preview.loading || preview.zoom <= 50} onClick={preview.zoomOut}>
            <ZoomOut aria-hidden="true" />
          </Button>
          <span className="min-w-12 text-center text-sm tabular-nums">{preview.zoom}%</span>
          <Button variant="ghost" size="icon" aria-label="Zoom in" disabled={preview.loading || preview.zoom >= 200} onClick={preview.zoomIn}>
            <ZoomIn aria-hidden="true" />
          </Button>
        </div>
      </div>
      <div className="min-h-0 flex-1 overflow-auto" aria-busy={preview.loading}>
        {preview.error ? (
          <Empty className="h-full">
            <EmptyHeader>
              <EmptyTitle>PDF preview unavailable</EmptyTitle>
              <EmptyDescription><span role="alert">{preview.error}</span></EmptyDescription>
            </EmptyHeader>
            <Button variant="outline" onClick={preview.retry}>Retry preview</Button>
          </Empty>
        ) : preview.image ? (
          <div className="flex min-w-full w-max justify-center p-4">
            <Image
              src={preview.image.dataUrl}
              alt={`${name}, page ${preview.page}`}
              width={Math.round(preview.image.width)}
              height={Math.round(preview.image.height)}
              unoptimized
              className="max-w-none shrink-0 border bg-background shadow-sm"
            />
            {preview.text && <pre className="sr-only">{preview.text}</pre>}
          </div>
        ) : <p role="status" className="p-8 text-muted-foreground">Rendering PDF page…</p>}
      </div>
    </div>
  )
}
