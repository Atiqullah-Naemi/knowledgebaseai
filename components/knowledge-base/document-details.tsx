"use client"

import { ArrowLeft, Download, FileText, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { DocumentPreview } from "./document-preview"
import type { KnowledgeDocument } from "./documents"

type DocumentDetailsProps = {
  document: KnowledgeDocument
  onBack: () => void
  onDownload: () => void
  onDelete: () => void
  deleting: boolean
  error: string | null
}

function DocumentInformation({ document, onDelete, deleting }: Pick<DocumentDetailsProps, "document" | "onDelete" | "deleting">) {
  return (
    <Card className="h-fit">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <CardTitle>Indexing Status</CardTitle>
          <Badge variant="secondary">{document.status}</Badge>
        </div>
        <CardDescription>Stored privately. AI indexing is not connected yet.</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        <Separator />
        <section className="flex flex-col gap-3" aria-label="Document statistics">
          <h2 className="font-semibold">Document Statistics</h2>
          <dl className="grid grid-cols-[1fr_auto] gap-3 text-sm">
            <dt className="text-muted-foreground">Extracted text</dt><dd>Not processed</dd>
            <dt className="text-muted-foreground">Chunks</dt><dd>{document.chunks ?? "—"}</dd>
            <dt className="text-muted-foreground">Embeddings</dt><dd>Not generated</dd>
          </dl>
        </section>
        <Separator />
        <section className="flex flex-col gap-3" aria-label="File information">
          <h2 className="font-semibold">File Information</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm [&>dd]:text-right">
            <dt className="text-muted-foreground">File name</dt><dd className="break-words">{document.name}</dd>
            <dt className="text-muted-foreground">File type</dt><dd>{document.type}</dd>
            <dt className="text-muted-foreground">File size</dt><dd>{document.size}</dd>
          </dl>
        </section>
        <Separator />
        <section className="flex flex-col gap-3" aria-label="Upload information">
          <h2 className="font-semibold">Upload Information</h2>
          <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm [&>dd]:text-right">
            <dt className="text-muted-foreground">Uploaded by</dt><dd>You</dd>
            <dt className="text-muted-foreground">Uploaded at</dt><dd><time dateTime={document.uploaded}>{document.date}, {document.time}</time></dd>
            <dt className="text-muted-foreground">Last indexed</dt><dd>Not indexed</dd>
          </dl>
        </section>
      </CardContent>
      <CardFooter>
        <Button variant="destructive" className="w-full" disabled={deleting} onClick={onDelete}>
          <Trash2 aria-hidden="true" data-icon="inline-start" /> {deleting ? "Deleting…" : "Delete Document"}
        </Button>
      </CardFooter>
    </Card>
  )
}

export function DocumentDetails({ document, onBack, onDownload, onDelete, deleting, error }: DocumentDetailsProps) {
  return (
    <main className="mx-auto flex max-w-[1600px] flex-col gap-6 px-5 py-6 sm:px-8">
      <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
        <Button variant="ghost" size="sm" onClick={onBack}><ArrowLeft aria-hidden="true" data-icon="inline-start" /> Knowledge Base</Button>
        <span aria-hidden="true" className="text-muted-foreground">/</span>
        <span className="truncate" aria-current="page">{document.name}</span>
      </nav>
      <header className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border bg-muted/40"><FileText aria-hidden="true" className="size-8 text-primary" /></div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight break-words sm:text-3xl">{document.name}</h1>
            <p className="mt-2 text-sm text-muted-foreground">{document.type} · {document.size} · Added {document.date}</p>
          </div>
        </div>
        <Button variant="outline" onClick={onDownload}><Download aria-hidden="true" data-icon="inline-start" /> Download</Button>
      </header>
      <div className="flex flex-wrap items-center gap-3">
        <Badge variant="secondary">{document.status}</Badge>
        <p className="text-sm text-muted-foreground">Your document is stored securely and available to view or download.</p>
      </div>
      {error && <p role="alert" className="text-destructive">{error}</p>}
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(320px,1fr)]">
        <DocumentPreview key={document.id} document={document} onDownload={onDownload} />
        <DocumentInformation document={document} onDelete={onDelete} deleting={deleting} />
      </div>
    </main>
  )
}
