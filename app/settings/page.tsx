import { Suspense } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"
import { DashboardSidebarLayout } from "@/components/dashboard/dashboard-sidebar"
import { SettingsHeader } from "@/components/settings/settings-header"
import { SettingsContent } from "@/components/settings/settings-content"

export const metadata = { title: "Settings · KnowledgeAI" }

async function Settings() {
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fsettings")

  return (
    <div className="min-h-svh bg-background [--primary:var(--color-blue-600)] [--primary-foreground:var(--color-white)] [--ring:var(--primary)]">
      <SettingsHeader name={session.user.name} image={session.user.image} />
      <SettingsContent userId={session.user.id} />
    </div>
  )
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<p role="status" className="p-6">Loading settings…</p>}>
      <DashboardSidebarLayout>
        <Settings />
      </DashboardSidebarLayout>
    </Suspense>
  )
}
