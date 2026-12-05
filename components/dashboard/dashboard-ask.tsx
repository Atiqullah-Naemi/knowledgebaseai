"use client"

import { useState } from "react"
import Form from "next/form"
import Link from "next/link"
import { ArrowUpRight, Send, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"

const suggestions = ["What is our refund policy?", "Summarize the product roadmap", "How to set up the API?"]

export function DashboardAsk() {
  const [question, setQuestion] = useState("")

  return (
    <section aria-labelledby="dashboard-ask-title" className="relative isolate overflow-hidden rounded-2xl border border-primary/10 bg-linear-to-br from-primary/3 via-background to-primary/8 px-5 py-9 sm:px-10">
      <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-28 -z-10 size-56 rounded-full bg-primary/4" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-36 -z-10 size-64 rounded-full bg-background/70" />
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6">
        <div className="flex flex-col gap-2 text-center">
          <h2 id="dashboard-ask-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Ask your knowledge base</h2>
          <p className="text-sm text-muted-foreground sm:text-base">Get accurate, cited answers from your documents using AI.</p>
        </div>
        <Form action="/chat" className="w-full">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="dashboard-question" className="sr-only">Ask a question about your documents</FieldLabel>
              <div className="rounded-2xl bg-background shadow-lg shadow-primary/5">
                <InputGroup className="h-14 rounded-2xl px-2 sm:h-16">
                  <InputGroupAddon><Sparkles aria-hidden="true" /></InputGroupAddon>
                  <InputGroupInput
                    id="dashboard-question"
                    name="question"
                    placeholder="Ask a question about your documents…"
                    maxLength={4000}
                    required
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                  />
                  <InputGroupAddon align="inline-end">
                    <InputGroupButton type="submit" variant="default" size="icon-sm" className="size-10 rounded-xl" disabled={!question.trim()} aria-label="Continue question in AI Chat">
                      <Send aria-hidden="true" />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
              </div>
            </Field>
          </FieldGroup>
        </Form>
        <div className="flex flex-wrap justify-center gap-3" aria-label="Suggested questions">
          {suggestions.map((suggestion) => (
            <Button key={suggestion} variant="outline" className="h-auto rounded-full px-4 py-2" render={<Link href={{ pathname: "/chat", query: { question: suggestion } }} />}>
              <span className="whitespace-normal text-left">{suggestion}</span>
              <ArrowUpRight aria-hidden="true" data-icon="inline-end" />
            </Button>
          ))}
        </div>
      </div>
    </section>
  )
}
