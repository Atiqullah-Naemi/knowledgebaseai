import { Suspense } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"
import { DashboardSidebarLayout } from "@/components/dashboard/dashboard-sidebar"
import { KnowledgeChat } from "@/components/chat/knowledge-chat"

export const metadata = { title: "Chat · KnowledgeAI" }

async function ChatPageContent() {
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fchat")

  return (
    <DashboardSidebarLayout>
      <div className="min-h-svh bg-muted/25 [--primary:var(--color-blue-600)] [--primary-foreground:var(--color-white)] [--ring:var(--primary)]">
        <KnowledgeChat name={session.user.name} image={session.user.image} />
      </div>
    </DashboardSidebarLayout>
  )
}

export default function ChatPage() {
  return <Suspense fallback={<p role="status" className="p-8">Loading your chat…</p>}><ChatPageContent /></Suspense>
}
