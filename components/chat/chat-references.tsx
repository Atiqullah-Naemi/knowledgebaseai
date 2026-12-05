"use client"

import { ArrowRight, ChevronDown, ExternalLink, FileText, Layers, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import type { ChatSource } from "@/hooks/use-knowledge-chat"

export const starterQuestions = [
  "Summarize the key ideas in my documents.",
  "What are the main concepts I should understand?",
  "Which recommendations appear across my documents?",
  "What practical next steps do my documents suggest?",
]

export function ChatReferences({ sources, suggestions, pending, onSource, onQuestion }: {
  sources: ChatSource[]
  suggestions: string[]
  pending: boolean
  onSource: (source: ChatSource) => void
  onQuestion: (question: string) => void
}) {
  return (
    <aside className="flex min-w-0 flex-col gap-5" aria-label="Answer references and suggestions">
      <Collapsible defaultOpen>
        <Card>
          <CardHeader>
            <CollapsibleTrigger render={<Button variant="ghost" className="w-full justify-between" />}>
              <span className="flex items-center gap-2"><Layers aria-hidden="true" /> Source References</span>
              <ChevronDown aria-hidden="true" />
            </CollapsibleTrigger>
            <CardDescription>{sources.length ? "The latest answer is based on these document passages." : "Sources will appear here when an answer cites your documents."}</CardDescription>
          </CardHeader>
          <CollapsibleContent>
            <CardContent className="flex flex-col gap-3">
              {sources.map((source) => (
                <Button key={source.id} variant="outline" className="h-auto w-full justify-start gap-3 py-3" onClick={() => onSource(source)}>
                  <FileText aria-hidden="true" />
                  <span className="flex min-w-0 flex-1 flex-col gap-1 text-left">
                    <span className="truncate">[{source.id}] {source.name}</span>
                    <span className="text-xs font-normal text-muted-foreground">{source.page ? `Page ${source.page}` : "Text document"} · View source</span>
                  </span>
                  <ExternalLink aria-hidden="true" />
                </Button>
              ))}
              {!sources.length && <p className="py-2 text-sm text-muted-foreground">No sources cited yet.</p>}
            </CardContent>
          </CollapsibleContent>
        </Card>
      </Collapsible>
      <Card>
        <CardHeader><CardTitle className="flex items-center gap-2"><Sparkles aria-hidden="true" className="size-5 text-primary" /> Suggested Questions</CardTitle></CardHeader>
        <CardContent className="flex flex-col gap-3">
          {(suggestions.length ? suggestions : starterQuestions).map((question) => (
            <Button key={question} variant="outline" disabled={pending} className="h-auto justify-between gap-3 py-3 text-left whitespace-normal" onClick={() => onQuestion(question)}>
              {question}<ArrowRight aria-hidden="true" className="shrink-0" />
            </Button>
          ))}
        </CardContent>
      </Card>
    </aside>
  )
}
