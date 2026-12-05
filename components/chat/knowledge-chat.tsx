"use client"

import { useState } from "react"
import Link from "next/link"
import { Database, Plus, Sparkles } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { useKnowledgeChat, type ChatSource } from "@/hooks/use-knowledge-chat"
import { useStoredDocuments } from "@/hooks/use-stored-documents"
import { ChatHeader } from "./chat-header"
import { ChatComposer } from "./chat-composer"
import { ChatConversation } from "./chat-conversation"
import { ChatReferences } from "./chat-references"
import { ChatSourceDialog } from "./chat-source-dialog"

export function KnowledgeChat({ name, image, initialQuestion = "" }: { name: string; image?: string | null; initialQuestion?: string }) {
  const chat = useKnowledgeChat(initialQuestion)
  const stored = useStoredDocuments()
  const [source, setSource] = useState<ChatSource | null>(null)
  const [uploaded, setUploaded] = useState(false)
  const ask = (question: string) => { void chat.send(question) }

  return (
    <>
      <ChatHeader name={name} image={image} pending={chat.pending} onSearch={ask} />
      <main className="mx-auto flex max-w-[1700px] flex-col gap-6 px-5 py-7 sm:px-8">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-primary/10"><Sparkles aria-hidden="true" className="size-8 text-primary" /></div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Ask your knowledge base</h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">Get accurate answers from your documents using AI.</p>
            </div>
          </div>
          <Button variant="outline" disabled={chat.pending || !chat.messages.length} onClick={() => { chat.reset(); setSource(null) }}><Plus aria-hidden="true" data-icon="inline-start" /> New chat</Button>
        </header>
        <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_350px] 2xl:grid-cols-[minmax(0,1fr)_390px]">
          <div className="flex min-w-0 flex-col gap-5">
            <ChatConversation messages={chat.messages} pending={chat.pending} name={name} image={image} onSource={setSource} />
            {chat.error && <Alert variant="destructive"><AlertTitle>Couldn't send your question</AlertTitle><AlertDescription>{chat.error} Your question is in the composer so you can retry.</AlertDescription></Alert>}
            {stored.error && <Alert variant="destructive"><AlertDescription>{stored.error}<Button variant="outline" size="sm" onClick={stored.refresh}>Retry</Button></AlertDescription></Alert>}
            {uploaded && <p role="status" className="text-sm text-muted-foreground">Upload complete. Your next question will include the new supported documents.</p>}
            {!!chat.latest?.notices.length && <Alert><AlertTitle>Document coverage</AlertTitle><AlertDescription><ul className="flex list-disc flex-col gap-1 pl-4">{chat.latest.notices.map((notice) => <li key={notice}>{notice}</li>)}</ul></AlertDescription></Alert>}
            <ChatComposer chat={chat} onUploaded={() => { stored.refresh(); setUploaded(true) }} />
          </div>
          <div className="flex min-w-0 flex-col gap-5">
            <ChatReferences sources={chat.latest?.sources ?? []} suggestions={chat.latest?.suggestions ?? []} pending={chat.pending} onSource={setSource} onQuestion={ask} />
            <Button variant="outline" className="h-auto justify-start gap-3 py-4" render={<Link href="/knowledge-base" />}>
              <Database aria-hidden="true" />
              <span className="flex flex-col items-start gap-1"><span>Knowledge Base</span><span className="text-xs font-normal text-muted-foreground">{stored.loading ? "Loading documents…" : `${stored.documents.length}${stored.hasMore ? "+" : ""} uploaded documents`} · Manage documents</span></span>
            </Button>
            <p className="text-xs leading-relaxed text-muted-foreground">Chat searches readable PDF, TXT, and Markdown content. Relevant excerpts are sent to OpenAI to generate answers. Conversations stay in this page session.</p>
          </div>
        </div>
      </main>
      <ChatSourceDialog source={source} onClose={() => setSource(null)} onDownload={(key) => { void stored.download(key) }} error={stored.error} />
    </>
  )
}
