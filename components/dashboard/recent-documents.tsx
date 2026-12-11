import Link from "next/link"
import { ArrowRight, Download, FileText, FolderOpen, MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import type { DashboardDocument } from "@/hooks/use-dashboard-documents"
import { cn } from "@/lib/utils"
import { formatStorage, relativeUploadTime } from "./dashboard-format"
import { DashboardListState } from "./dashboard-list-state"

function RecentDocumentRow({ document, onDownload }: { document: DashboardDocument; onDownload: (key: string) => void }) {
  const extension = document.name.split(".").pop()?.toUpperCase() ?? "FILE"
  return (
    <li className="flex min-h-16 items-center gap-4 py-2.5">
      <div className={cn("flex size-11 shrink-0 flex-col items-center justify-center gap-0.5 rounded-xl", extension === "PDF" ? "bg-destructive/8 text-destructive" : "bg-primary/8 text-primary")}>
        <FileText aria-hidden="true" className="size-4" />
        <span className="text-[9px] font-medium">{extension}</span>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <p className="truncate font-medium" title={document.name}>{document.name}</p>
        <p className="text-xs text-muted-foreground">{extension} · Uploaded {relativeUploadTime(document.uploadedAt).toLowerCase()}</p>
      </div>
      <div className="hidden shrink-0 flex-col gap-1 text-xs text-muted-foreground sm:flex">
        <span>{formatStorage(document.size)}</span>
        <time dateTime={document.uploadedAt}>{relativeUploadTime(document.uploadedAt)}</time>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger render={<Button variant="ghost" size="icon-sm" aria-label={`Actions for ${document.name}`} />}>
          <MoreHorizontal aria-hidden="true" />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuGroup>
            <DropdownMenuItem onClick={() => onDownload(document.key)}>
              <Download aria-hidden="true" />Download
            </DropdownMenuItem>
            <DropdownMenuItem render={<Link href="/knowledge-base" />}>
              <FolderOpen aria-hidden="true" />Manage documents
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </li>
  )
}

export function RecentDocuments({ documents, loading, unavailable, onDownload }: {
  documents: DashboardDocument[]
  loading: boolean
  unavailable: boolean
  onDownload: (key: string) => void
}) {
  return (
    <Card className="min-h-94 min-w-0 gap-0 py-0 shadow-sm">
      <CardHeader className="min-h-13 items-center border-b px-5 py-3">
        <CardTitle><h2 className="text-lg font-semibold tracking-tight">Recent Documents</h2></CardTitle>
        <CardAction>
          <Button variant="link" size="sm" render={<Link href="/knowledge-base" />}>
            View all<ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent className="px-5 pb-2">
        {loading || unavailable || !documents.length ? (
          <DashboardListState loading={loading} unavailable={unavailable} title="No documents yet" description="Upload your first document in Knowledge Base to start asking questions." />
        ) : (
          <ul className="divide-y divide-border/60">
            {documents.map((document) => <RecentDocumentRow key={document.key} document={document} onDownload={onDownload} />)}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
