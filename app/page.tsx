import Link from "next/link"
import { ArrowRight, BookOpen, FileText, MessageSquare, Sparkles } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"

export const metadata = {
  title: "KnowledgeAI · Turn your documents into answers",
  description: "Ask questions about your documents and explore answers with source references.",
}

const steps = [
  { icon: FileText, title: "Bring your knowledge", description: "Upload readable PDFs, text files, and Markdown to your knowledge base." },
  { icon: MessageSquare, title: "Ask in your own words", description: "Find a detail, unpack an idea, or get a summary without digging through files." },
  { icon: BookOpen, title: "Go back to the source", description: "Explore the references behind an answer and keep the conversation going." },
]

export default function Page() {
  return (
    <div className="flex min-h-svh flex-col bg-background text-foreground">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-6 py-6 sm:px-10">
        <Link href="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Sparkles aria-hidden="true" className="size-5" />
          </span>
          KnowledgeAI
        </Link>
        <nav aria-label="Main navigation" className="flex items-center gap-2">
          <Link href="/auth/sign-in" className={buttonVariants({ variant: "ghost" })}>
            Log in
          </Link>
          <Link href="/chat" className={buttonVariants({ variant: "outline" })}>
            Open chat <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Link>
        </nav>
      </header>
      <main className="flex-1">
        <section className="mx-auto flex max-w-4xl flex-col items-center gap-7 px-6 py-20 text-center sm:py-28">
          <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <Sparkles aria-hidden="true" className="size-4" />
            Your knowledge, a conversation away
          </p>
          <h1 className="max-w-3xl text-5xl leading-tight font-semibold tracking-tight text-balance sm:text-7xl">
            Less searching.<br />
            More understanding.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Turn your documents into a knowledge base you can talk to. Ask a
            question, get a useful answer, and follow it back to the source.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/auth/sign-up" className={buttonVariants({ size: "lg" })}>
              Get started <ArrowRight aria-hidden="true" data-icon="inline-end" />
            </Link>
            <Link href="#how-it-works" className={buttonVariants({ variant: "outline", size: "lg" })}>
              How it works
            </Link>
          </div>
          <p className="text-xs text-muted-foreground">PDF, TXT, and Markdown · Answers with source references</p>
        </section>
        <HowItWorks />
        <section className="mx-auto flex max-w-3xl flex-col items-center gap-5 px-6 py-20 text-center">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Make room for your next idea.</h2>
          <p className="text-muted-foreground">Your documents hold the context. Start a conversation with them.</p>
          <Link href="/chat" className={buttonVariants({ size: "lg" })}>
            Ask your knowledge base <ArrowRight aria-hidden="true" data-icon="inline-end" />
          </Link>
        </section>
      </main>
      <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-6 text-xs text-muted-foreground sm:px-10">
        <span>KnowledgeAI</span>
        <span>A little less searching. A little more clarity.</span>
      </footer>
    </div>
  )
}

function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-title" className="scroll-mt-8 bg-muted/40 px-6 py-14 sm:px-10 sm:py-16">
      <div className="mx-auto flex max-w-5xl flex-col gap-10">
        <h2 id="how-it-works-title" className="text-center text-2xl font-semibold tracking-tight">
          From documents to understanding. In three steps.
        </h2>
        <ol className="grid gap-10 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, description }, index) => (
            <li key={title} className="flex flex-col items-start gap-4">
              <div className="flex w-full items-center justify-between">
                <Icon aria-hidden="true" className="size-6 text-primary" />
                <span className="text-xs font-medium text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="text-base font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
