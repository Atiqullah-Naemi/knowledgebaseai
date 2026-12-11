import { ArrowUp, Database, FileText, Layers, MessageSquare } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import type { DashboardDocument } from "@/hooks/use-dashboard-documents"
import { formatStorage } from "./dashboard-format"

export function DashboardStats({ documents, loading, unavailable }: {
  documents: DashboardDocument[]
  loading: boolean
  unavailable: boolean
}) {
  const recentCount = documents.filter((document) => Date.parse(document.uploadedAt) >= Date.now() - 7 * 86400000).length
  const stats = [
    { label: "Total Documents", icon: FileText, value: documents.length.toLocaleString(), detail: `${recentCount} added in the last 7 days`, live: true },
    { label: "Indexed Chunks", icon: Layers, value: "—", detail: "Retrieved on demand in chat", live: false },
    { label: "Questions Asked", icon: MessageSquare, value: "—", detail: "Chat history is not saved", live: false },
    { label: "Storage Used", icon: Database, value: formatStorage(documents.reduce((sum, document) => sum + document.size, 0)), detail: "Total uploaded document size", live: true },
  ]

  return (
    <section aria-label="Knowledge base overview" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map(({ label, icon: Icon, value, detail, live }) => (
        <Card key={label} className="grid min-h-37 grid-cols-[3rem_minmax(0,1fr)] content-start gap-x-5 gap-y-1 px-5 py-5 shadow-sm">
          <div className="row-span-2 flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-primary/5 to-primary/10 text-primary">
            <Icon aria-hidden="true" className="size-6" />
          </div>
          <CardHeader className="px-0">
            <CardTitle><h2 className="text-sm font-normal leading-6">{label}</h2></CardTitle>
          </CardHeader>
          <CardContent className="col-start-2 flex flex-col gap-2 px-0">
            <div className="text-3xl font-semibold tracking-tight tabular-nums">
              {loading && live ? <Skeleton className="h-9 w-24" /> : unavailable && live ? "—" : value}
            </div>
            <p className="flex items-center gap-1 text-xs leading-5 text-muted-foreground">
              {label === "Total Documents" && !loading && !unavailable && <ArrowUp aria-hidden="true" className="size-3.5 text-primary" />}
              {loading && live ? "Loading your documents…" : unavailable && live ? "Data unavailable" : detail}
            </p>
          </CardContent>
        </Card>
      ))}
    </section>
  )
}
