export type KnowledgeDocument = {
  id: string
  name: string
  type: "PDF" | "DOCX" | "Web page" | "TXT" | "Markdown"
  url?: string
  size: string
  uploaded: string
  date: string
  time: string
  status: "Indexed" | "Indexing" | "Uploaded"
  chunks: number | null
}

// Preview content matching the supplied design, until document APIs are connected.
export const documentPreviewTotal = 12
export const previewDocuments: KnowledgeDocument[] = [
  {
    id: "rag-guide", name: "RAG — A Practical Guide.pdf", type: "PDF",
    size: "4.2 MB", uploaded: "2026-11-29T10:24:00", date: "Nov 29, 2026",
    time: "10:24 AM", status: "Indexed", chunks: 128,
  },
  {
    id: "llm-applications", name: "Building LLM Applications.docx", type: "DOCX",
    size: "1.8 MB", uploaded: "2026-11-28T16:37:00", date: "Nov 28, 2026",
    time: "4:37 PM", status: "Indexed", chunks: 96,
  },
  {
    id: "langchain-rag", name: "What is RAG? | LangChain", type: "Web page",
    url: "https://docs.langchain.com/docs/rag", size: "—",
    uploaded: "2026-11-28T14:11:00", date: "Nov 28, 2026", time: "2:11 PM",
    status: "Indexed", chunks: 72,
  },
  {
    id: "vector-databases", name: "Vector Databases Explained.pdf", type: "PDF",
    size: "6.5 MB", uploaded: "2026-11-27T09:20:00", date: "Nov 27, 2026",
    time: "9:20 AM", status: "Indexed", chunks: 184,
  },
  {
    id: "production-rag", name: "RAG in Production — Best Practices", type: "Web page",
    url: "https://www.pinecone.io/learn/rag", size: "—",
    uploaded: "2026-11-26T18:14:00", date: "Nov 26, 2026", time: "6:14 PM",
    status: "Indexing", chunks: null,
  },
]
