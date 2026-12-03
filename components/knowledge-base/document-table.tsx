"use client"

import { Checkbox } from "@/components/ui/checkbox"
import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DocumentRow } from "./document-row"
import type { KnowledgeDocument } from "./documents"

type DocumentTableProps = {
  documents: KnowledgeDocument[]
  selected: Set<string>
  onSelect: (id: string, checked: boolean) => void
  onSelectAll: (checked: boolean) => void
  onDetails: (document: KnowledgeDocument) => void
  onDelete: (document: KnowledgeDocument) => void
  deleting: string | null
}

export function DocumentTable({ documents, selected, onSelect, onSelectAll, onDetails, onDelete, deleting }: DocumentTableProps) {
  const selectedCount = documents.filter((document) => selected.has(document.id)).length

  return (
    <div className="overflow-hidden rounded-2xl border bg-background/60 shadow-xs">
      <Table className="min-w-[1060px] text-base">
        <TableHeader className="bg-muted/40">
          <TableRow className="h-16 [&>th]:text-muted-foreground">
            <TableHead className="w-20 pl-7">
              <Checkbox
                aria-label="Select all visible documents"
                checked={documents.length > 0 && selectedCount === documents.length}
                indeterminate={selectedCount > 0 && selectedCount < documents.length}
                disabled={documents.length === 0}
                onCheckedChange={onSelectAll}
                className="size-5 rounded-md"
              />
            </TableHead>
            <TableHead className="w-[41%]">Document</TableHead>
            <TableHead className="w-[11%]">Size</TableHead>
            <TableHead className="w-[15%]">Uploaded</TableHead>
            <TableHead className="w-[14%]">Status</TableHead>
            <TableHead className="w-[10%]">Chunks</TableHead>
            <TableHead><span className="sr-only">Actions</span></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((document) => (
            <DocumentRow key={document.id} document={document} selected={selected.has(document.id)} onSelect={(checked) => onSelect(document.id, checked)} onDetails={onDetails} onDelete={onDelete} deleting={deleting} />
          ))}
          {documents.length === 0 && (
            <TableRow>
              <TableCell colSpan={7}>
                <Empty className="py-16">
                  <EmptyHeader>
                    <EmptyTitle>No documents found</EmptyTitle>
                    <EmptyDescription>Upload a document, try a different search, or change your filters.</EmptyDescription>
                  </EmptyHeader>
                </Empty>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}
