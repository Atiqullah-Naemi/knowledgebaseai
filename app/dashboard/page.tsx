import { Suspense } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"
import { DashboardSidebarLayout } from "@/components/dashboard/dashboard-sidebar"
import { DashboardHeader } from "@/components/dashboard/dashboard-header"
import { DashboardContent } from "@/components/dashboard/dashboard-content"

export const metadata = { title: "Dashboard · KnowledgeAI" }

async function Dashboard() {
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fdashboard")

  return (
    <div className="min-h-svh bg-muted/30">
      <DashboardHeader name={session.user.name} image={session.user.image} />
      <DashboardContent />
    </div>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <p role="status" className="p-6">
          Loading your dashboard…
        </p>
      }
    >
      <DashboardSidebarLayout>
        <Dashboard />
      </DashboardSidebarLayout>
    </Suspense>
  )
}
