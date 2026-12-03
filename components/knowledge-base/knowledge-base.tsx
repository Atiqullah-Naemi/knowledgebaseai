"use client"

import { useState } from "react"
import { FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useStoredDocuments } from "@/hooks/use-stored-documents"
import { DocumentDetails } from "./document-details"
import { DocumentFilters } from "./document-filters"
import { DocumentTable } from "./document-table"
import type { KnowledgeDocument } from "./documents"
import { UploadDocuments } from "./upload-documents"

export function KnowledgeBase() {
  const stored = useStoredDocuments()
  const [search, setSearch] = useState("")
  const [type, setType] = useState("All types")
  const [status, setStatus] = useState("All status")
  const [sort, setSort] = useState("Newest first")
  const [selected, setSelected] = useState<Set<string>>(new Set())
  const [details, setDetails] = useState<KnowledgeDocument | null>(null)
  const documents = stored.documents.filter((document) => (
    `${document.name} ${document.url ?? ""}`.toLowerCase().includes(search.trim().toLowerCase())
    && (type === "All types" || document.type === type)
    && (status === "All status" || document.status === status)
  )).sort((a, b) => sort === "Name A–Z"
    ? a.name.localeCompare(b.name)
    : sort === "Oldest first" ? a.uploaded.localeCompare(b.uploaded) : b.uploaded.localeCompare(a.uploaded))

  function selectDocuments(ids: string[], checked: boolean) {
    setSelected((previous) => {
      const next = new Set(previous)
      ids.forEach((id) => checked ? next.add(id) : next.delete(id))
      return next
    })
  }

  async function deleteDocument(document: KnowledgeDocument) {
    if (await stored.remove(document.id)) {
      selectDocuments([document.id], false)
      setDetails((current) => current?.id === document.id ? null : current)
    }
  }

  if (details) {
    return <DocumentDetails document={details} onBack={() => setDetails(null)} onDownload={() => { void stored.download(details.id) }} onDelete={() => { void deleteDocument(details) }} deleting={stored.deleting !== null} error={stored.error} />
  }

  return (
    <main className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 pt-8 pb-16 sm:px-8">
      <section className="mb-3 flex flex-wrap items-center justify-between gap-6" aria-labelledby="knowledge-title">
        <div className="flex flex-col gap-4">
          <div>
            <h1 id="knowledge-title" className="text-3xl font-bold tracking-tight sm:text-[40px] sm:leading-[1.2]">Knowledge Base</h1>
            <p className="mt-1 text-base text-muted-foreground lg:text-lg">
              Upload documents, web pages, and other content to ask questions and get AI-powered answers.
            </p>
          </div>
          <div className="flex w-fit items-center gap-3 rounded-2xl border bg-background/60 px-4 py-3 text-lg shadow-xs">
            <FileText aria-hidden="true" className="size-5 text-muted-foreground" />
            {stored.documents.length}{stored.hasMore ? "+" : ""} documents
          </div>
        </div>
        <UploadDocuments onUploaded={stored.refresh} />
      </section>
      <DocumentFilters search={search} type={type} status={status} sort={sort} onSearch={setSearch} onType={setType} onStatus={setStatus} onSort={setSort} />
      {stored.loading && <p role="status">Loading documents…</p>}
      {stored.error && <p role="alert" className="text-destructive">{stored.error}</p>}
      {stored.error && <Button variant="outline" onClick={stored.refresh}>Retry</Button>}
      <DocumentTable documents={documents} selected={selected} onSelect={(id, checked) => selectDocuments([id], checked)} onSelectAll={(checked) => selectDocuments(documents.map((document) => document.id), checked)} onDetails={setDetails} onDelete={(document) => { void deleteDocument(document) }} deleting={stored.deleting} />
      {stored.hasMore && <Button variant="outline" disabled={stored.loading} onClick={stored.loadMore}>Load more documents</Button>}
      <span role="status" className="sr-only">{documents.length} visible documents. {selected.size} selected.</span>
    </main>
  )
}
