import { Empty, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"

export function DashboardListState({ loading, unavailable, title, description }: {
  loading: boolean
  unavailable: boolean
  title: string
  description: string
}) {
  if (loading) return (
    <div role="status" className="flex flex-col gap-5 py-3">
      <span className="sr-only">Loading dashboard data…</span>
      {[0, 1, 2, 3, 4].map((row) => (
        <div key={row} className="flex items-center gap-4">
          <Skeleton className="size-11 shrink-0 rounded-xl" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
      ))}
    </div>
  )
  return (
    <Empty className="min-h-72">
      <EmptyHeader>
        <EmptyTitle>{unavailable ? "Data unavailable" : title}</EmptyTitle>
        <EmptyDescription>{unavailable ? "Retry loading your documents using the button above." : description}</EmptyDescription>
      </EmptyHeader>
    </Empty>
  )
}
