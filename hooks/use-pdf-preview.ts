"use client"

import { useEffect, useState } from "react"
import type { PDFParse, Screenshot } from "pdf-parse"

export function usePdfPreview(data: Uint8Array, initialPage = 1) {
  const [page, setPage] = useState(initialPage)
  const [zoom, setZoom] = useState(100)
  const [total, setTotal] = useState(0)
  const [image, setImage] = useState<Screenshot | null>(null)
  const [text, setText] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setLoading(true)
    setError(null)
    setImage(null)
    setText("")
    async function render() {
      let parser: PDFParse | undefined
      try {
        const { PDFParse } = await import("pdf-parse")
        if (!active) return
        // Keep the worker version aligned with the pinned pdf-parse dependency.
        PDFParse.setWorker("https://cdn.jsdelivr.net/npm/pdf-parse@2.4.5/dist/pdf-parse/web/pdf.worker.mjs")
        // PDF.js may transfer its input buffer to the worker; retain the original for navigation.
        parser = new PDFParse({ data: data.slice(), isEvalSupported: false })
        const result = await parser.getScreenshot({
          partial: [page], desiredWidth: 900 * zoom / 100,
          imageDataUrl: true, imageBuffer: false,
        })
        if (!active) return
        const rendered = result.pages[0]
        if (!rendered) throw new Error("This PDF page could not be rendered.")
        setImage(rendered)
        setTotal(result.total)
        const extracted = await parser.getText({ partial: [page] }).catch(() => null)
        if (active) setText(extracted?.text ?? "")
      } catch (error) {
        if (active) setError(error instanceof Error && error.name === "PasswordException"
          ? "This PDF is password protected. Download it to open it with your password."
          : "Unable to render this PDF. Retry or download the original file.")
      } finally {
        await parser?.destroy().catch(() => undefined)
        if (active) setLoading(false)
      }
    }
    void render()
    return () => { active = false }
  }, [data, page, zoom, attempt])

  return {
    page, zoom, total, image, text, loading, error,
    previous: () => setPage((value) => Math.max(1, value - 1)),
    next: () => setPage((value) => Math.min(total, value + 1)),
    zoomOut: () => setZoom((value) => Math.max(50, value - 25)),
    zoomIn: () => setZoom((value) => Math.min(200, value + 25)),
    retry: () => setAttempt((value) => value + 1),
  }
}
