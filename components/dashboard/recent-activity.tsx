import { Upload } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { DashboardDocument } from "@/hooks/use-dashboard-documents"
import { relativeUploadTime } from "./dashboard-format"
import { DashboardListState } from "./dashboard-list-state"

export function RecentActivity({ documents, loading, unavailable }: {
  documents: DashboardDocument[]
  loading: boolean
  unavailable: boolean
}) {
  return (
    <Card className="min-h-94 min-w-0 gap-0 py-0 shadow-sm">
      <CardHeader className="min-h-13 items-center border-b px-5 py-3">
        <CardTitle><h2 className="text-lg font-semibold tracking-tight">Recent Activity</h2></CardTitle>
      </CardHeader>
      <CardContent className="px-5 pb-2">
        {loading || unavailable || !documents.length ? (
          <DashboardListState loading={loading} unavailable={unavailable} title="Your activity starts here" description="Recent document uploads will appear here as you build your knowledge base." />
        ) : (
          <ul className="divide-y divide-border/60">
            {documents.map((document) => (
               <li key={document.key} className="flex min-h-16 items-center gap-4 py-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/6 text-primary">
                  <Upload aria-hidden="true" className="size-5" />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                    <p className="font-medium">Document uploaded</p>
                    <time dateTime={document.uploadedAt} className="text-xs text-muted-foreground">{relativeUploadTime(document.uploadedAt)}</time>
                  </div>
                  <p className="truncate text-xs text-muted-foreground" title={document.name}>{document.name}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}
