"use client"

import { ExternalLink, FileText, Info, Link2, LoaderCircle, MoreVertical, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { TableCell, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { KnowledgeDocument } from "./documents"

function DocumentIcon({ type }: { type: KnowledgeDocument["type"] }) {
  return (
    <div className={cn(
      "flex size-14 shrink-0 items-center justify-center rounded-xl",
      type === "PDF" ? "bg-destructive/8 text-destructive" : "bg-primary/8 text-primary",
    )}>
      {type === "Web page" ? <Link2 aria-hidden="true" className="size-6" /> : type === "DOCX" ? (
        <span className="text-xs font-bold">DOCX</span>
      ) : (
        <div className="relative">
          <FileText aria-hidden="true" className="size-6" />
           <span className="absolute -left-1 top-2 bg-background text-[8px] font-bold">{type}</span>
        </div>
      )}
    </div>
  )
}

type DocumentRowProps = {
  document: KnowledgeDocument
  selected: boolean
  onSelect: (checked: boolean) => void
  onDetails: (document: KnowledgeDocument) => void
  onDelete: (document: KnowledgeDocument) => void
  deleting: string | null
}

export function DocumentRow({ document, selected, onSelect, onDetails, onDelete, deleting }: DocumentRowProps) {
  return (
    <TableRow data-state={selected ? "selected" : undefined} className="h-[83px]">
      <TableCell className="pl-7">
        <Checkbox aria-label={`Select ${document.name}`} checked={selected} onCheckedChange={onSelect} className="size-5 rounded-md" />
      </TableCell>
      <TableCell className="py-3 pr-6">
        <div className="flex items-center gap-6">
          <DocumentIcon type={document.type} />
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-semibold tracking-tight">{document.name}</span>
            <span className="text-muted-foreground">{document.url || document.type}</span>
          </div>
        </div>
      </TableCell>
      <TableCell>{document.size}</TableCell>
      <TableCell><time dateTime={document.uploaded}>{document.date}<br />{document.time}</time></TableCell>
      <TableCell>
        <Badge
          variant="secondary"
          className={cn(
            "h-8 gap-2 rounded-xl px-3 text-base font-normal",
            document.status === "Indexed"
              ? "[--secondary:color-mix(in_oklch,var(--color-green-500)_10%,var(--background))] [--secondary-foreground:var(--color-green-700)]"
              : "[--secondary:color-mix(in_oklch,var(--primary)_9%,var(--background))] [--secondary-foreground:var(--primary)]",
          )}
        >
          {document.status === "Indexing" ? <LoaderCircle aria-hidden="true" className="animate-spin" /> : <span className="size-2.5 rounded-full bg-current" />}
          {document.status === "Indexing" ? "Indexing..." : document.status}
        </Badge>
      </TableCell>
      <TableCell>{document.chunks ?? "—"}</TableCell>
      <TableCell className="pr-5">
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="ghost" size="icon" aria-label={`Actions for ${document.name}`} />}>
            <MoreVertical aria-hidden="true" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={() => onDetails(document)}><Info aria-hidden="true" /> View details</DropdownMenuItem>
              <DropdownMenuItem variant="destructive" disabled={deleting !== null} onClick={() => onDelete(document)}>
                <Trash2 aria-hidden="true" /> {deleting === document.id ? "Deleting…" : "Delete"}
              </DropdownMenuItem>
              {document.url && (
                <DropdownMenuItem render={<a href={document.url} target="_blank" rel="noreferrer" />}>
                  <ExternalLink aria-hidden="true" /> Open source
                </DropdownMenuItem>
              )}
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  )
}
