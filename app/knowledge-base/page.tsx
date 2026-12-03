import { Suspense } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"
import { DashboardSidebarLayout } from "@/components/dashboard/dashboard-sidebar"
import { KnowledgeHeader } from "@/components/knowledge-base/knowledge-header"
import { KnowledgeBase } from "@/components/knowledge-base/knowledge-base"

export const metadata = { title: "Knowledge Base · KnowledgeAI" }

async function KnowledgePageContent() {
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fknowledge-base")

  return (
    <DashboardSidebarLayout>
      <div className="min-h-svh bg-muted/25 [--primary:var(--color-blue-600)] [--primary-foreground:var(--color-white)] [--ring:var(--primary)]">
        <KnowledgeHeader name={session.user.name} image={session.user.image} />
        <KnowledgeBase />
      </div>
    </DashboardSidebarLayout>
  )
}

export default function KnowledgeBasePage() {
  return (
    <Suspense fallback={<p role="status" className="p-8">Loading your knowledge base…</p>}>
      <KnowledgePageContent />
    </Suspense>
  )
}
