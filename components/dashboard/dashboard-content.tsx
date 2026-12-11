"use client"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useDashboardDocuments } from "@/hooks/use-dashboard-documents"
import { DashboardAsk } from "./dashboard-ask"
import { DashboardStats } from "./dashboard-stats"
import { RecentActivity } from "./recent-activity"
import { RecentDocuments } from "./recent-documents"

export function DashboardContent() {
  const { documents, loading, error, refresh, download } = useDashboardDocuments()
  const recent = documents.slice(0, 5)
  const unavailable = !!error && !documents.length

  return (
    <main className="mx-auto flex max-w-[1700px] flex-col gap-7 px-4 py-7 [--primary:var(--color-blue-600)] [--primary-foreground:var(--color-white)] [--ring:var(--primary)] sm:px-6 lg:px-7">
      {error && (
        <Alert variant="destructive">
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>
            {error}
            <Button variant="outline" size="sm" disabled={loading} onClick={refresh}>Retry</Button>
          </AlertDescription>
        </Alert>
      )}
      <DashboardStats documents={documents} loading={loading} unavailable={unavailable} />
      <DashboardAsk />
      <div className="grid items-stretch gap-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <RecentDocuments documents={recent} loading={loading} unavailable={unavailable} onDownload={(key) => { void download(key) }} />
        <RecentActivity documents={recent} loading={loading} unavailable={unavailable} />
      </div>
    </main>
  )
}
