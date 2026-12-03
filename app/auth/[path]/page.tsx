import Link from "next/link"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import { AuthForm, type AuthView } from "@/components/auth/auth-form"

export const metadata = { title: "Account · KnowledgeAI" }

export default async function AuthPage({
  params,
}: {
  params: Promise<{ path: string }>
}) {
  const { path } = await params
  if (
    !["sign-in", "sign-up", "forgot-password", "reset-password"].includes(path)
  )
    notFound()
  return (
    <main className="flex min-h-svh flex-col items-center justify-center gap-8 bg-muted/30 px-4 py-12">
      <Link href="/" className="text-xl font-semibold tracking-tight">
        KnowledgeAI
      </Link>
      <Suspense fallback={<p role="status">Loading account…</p>}>
        <AuthForm key={path} view={path as AuthView} />
      </Suspense>
      <p className="text-center text-xs text-muted-foreground">
        Your personal space for knowledge.
      </p>
    </main>
  )
}
