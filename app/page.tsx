import Link from "next/link"
import { buttonVariants } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="flex min-h-svh items-center justify-center px-6 py-16">
      <section className="flex max-w-lg flex-col items-center gap-6 text-center">
        <p className="text-sm font-medium text-muted-foreground">KnowledgeAI</p>
        <h1 className="text-4xl font-semibold tracking-tight">
          A home for your knowledge.
        </h1>
        <p className="text-muted-foreground">
          Create your account or sign in to access your personal workspace.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/auth/sign-up" className={buttonVariants({ size: "lg" })}>
            Get started
          </Link>
          <Link
            href="/auth/sign-in"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            Sign in
          </Link>
          <Link
            href="/dashboard"
            className={buttonVariants({ variant: "ghost", size: "lg" })}
          >
            Dashboard
          </Link>
        </div>
      </section>
    </main>
  )
}
