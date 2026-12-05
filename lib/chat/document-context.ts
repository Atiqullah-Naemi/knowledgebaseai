import "server-only"
import { documentPreview, listDocuments } from "@/lib/storage/documents"

export type DocumentPassage = { key: string; name: string; page: number | null; text: string }

async function extractPages(key: string, name: string) {
  const file = await documentPreview(key)
  const data = Buffer.from(file.content, "base64")
  if (!name.toLowerCase().endsWith(".pdf")) {
    return { pages: [{ num: null, text: data.toString("utf8") }], partial: false }
  }
  // Use the installed Node worker rather than a browser CDN worker on the server.
  const { getData } = await import("pdf-parse/worker")
  const { PDFParse } = await import("pdf-parse")
  PDFParse.setWorker(getData())
  const parser = new PDFParse({ data: new Uint8Array(data), isEvalSupported: false })
  try {
    const result = await parser.getText({ first: 30 })
    return { pages: result.pages, partial: result.total > 30 }
  } finally {
    await parser.destroy()
  }
}

export function keywordScore(text: string, question: string) {
  const terms = new Set(question.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [])
  const lower = text.toLowerCase()
  return [...terms].reduce((score, term) => score + (lower.includes(term) ? 1 : 0), 0)
}

export async function collectPassages(userId: string, question: string, signal: AbortSignal) {
  const listing = await listDocuments(userId)
  const supported = listing.documents.filter((file) => /\.(pdf|txt|md)$/i.test(file.name))
  const candidates = supported.sort((a, b) =>
    keywordScore(b.name, question) - keywordScore(a.name, question) || b.uploadedAt.localeCompare(a.uploadedAt))
  const notices: string[] = []
  const passages: DocumentPassage[] = []
  if (listing.documents.some((file) => /\.docx$/i.test(file.name))) notices.push("DOCX files are not included in chat yet. Upload a PDF or text version to use their content.")
  if (candidates.length > 8 || listing.nextCursor) notices.push("This answer searches up to 8 relevant or recent files from the first 100 stored documents.")
  let remainingBytes = 40 * 1024 * 1024
  for (const file of candidates.slice(0, 8)) {
    signal.throwIfAborted()
    if (file.size > remainingBytes) {
      notices.push(`Skipped ${file.name}: this request's document size limit was reached.`)
      continue
    }
    remainingBytes -= file.size
    try {
      const result = await extractPages(file.key, file.name)
      let remainingCharacters = 40000
      if (result.partial) notices.push(`Only the first 30 pages of ${file.name} were searched.`)
      const before = passages.length
      for (const page of result.pages) {
        const text = page.text.replace(/\u0000/g, "").trim().slice(0, remainingCharacters)
        remainingCharacters -= text.length
        for (let offset = 0; offset < text.length; offset += 1100) {
          passages.push({ key: file.key, name: file.name, page: page.num, text: text.slice(offset, offset + 1400) })
        }
        if (remainingCharacters <= 0) {
          notices.push(`Text from ${file.name} was limited to 40,000 characters.`)
          break
        }
      }
      if (passages.length === before) notices.push(`No readable text was found in ${file.name}. Scanned PDFs need OCR first.`)
    } catch {
      notices.push(`Could not read ${file.name}. It may be encrypted, unavailable, or damaged.`)
    }
  }
  return { passages, notices }
}
