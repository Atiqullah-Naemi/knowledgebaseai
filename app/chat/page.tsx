import { Suspense } from "react"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth/server"
import { DashboardSidebarLayout } from "@/components/dashboard/dashboard-sidebar"
import { KnowledgeChat } from "@/components/chat/knowledge-chat"

export const metadata = { title: "Chat · KnowledgeAI" }

type ChatPageProps = { searchParams: Promise<{ question?: string | string[] }> }

async function ChatPageContent({ searchParams }: ChatPageProps) {
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Fchat")
  const { question } = await searchParams
  const initialQuestion = typeof question === "string" ? question.trim().slice(0, 4000) : ""

  return (
    <DashboardSidebarLayout>
      <div className="min-h-svh bg-muted/25 [--primary:var(--color-blue-600)] [--primary-foreground:var(--color-white)] [--ring:var(--primary)]">
        <KnowledgeChat key={`${session.user.id}:${initialQuestion}`} userId={session.user.id} name={session.user.name} image={session.user.image} initialQuestion={initialQuestion} />
      </div>
    </DashboardSidebarLayout>
  )
}

export default function ChatPage(props: ChatPageProps) {
  return <Suspense fallback={<p role="status" className="p-8">Loading your chat…</p>}><ChatPageContent {...props} /></Suspense>
}
