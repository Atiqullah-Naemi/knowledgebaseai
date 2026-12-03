import { Suspense } from "react"
import { redirect } from "next/navigation"
import { connection } from "next/server"
import { auth } from "@/lib/auth/server"
import { SignOutButton } from "@/components/auth/sign-out-button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata = { title: "Your account · KnowledgeAI" }

async function Account() {
  await connection()
  const { data: session, error } = await auth.getSession()
  if (error) throw new Error("Unable to load your session. Please try again.")
  if (!session?.user) redirect("/auth/sign-in?redirectTo=%2Faccount")
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>
          <h1>Welcome, {session.user.name || "friend"}</h1>
        </CardTitle>
        <CardDescription>You’re signed in to KnowledgeAI.</CardDescription>
      </CardHeader>
      <CardContent>
        <dl className="flex flex-col gap-2 text-sm">
          <dt className="text-muted-foreground">Email address</dt>
          <dd className="break-all">{session.user.email}</dd>
        </dl>
      </CardContent>
      <CardFooter>
        <SignOutButton />
      </CardFooter>
    </Card>
  )
}

export default function AccountPage() {
  return (
    <main className="flex min-h-svh items-center justify-center bg-muted/30 p-6">
      <Suspense fallback={<p role="status">Loading your account…</p>}>
        <Account />
      </Suspense>
    </main>
  )
}
