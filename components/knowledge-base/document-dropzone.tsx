"use client"

import { useDropzone } from "react-dropzone"
import { UploadCloud } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { documentAccept, maxDocumentSize } from "@/lib/documents/files"
import { useDocumentUpload } from "@/hooks/use-document-upload"
import { UploadFileList } from "./upload-file-list"

function fileKey(file: File) {
  return `${file.name}-${file.size}-${file.lastModified}`
}

export function DocumentDropzone({ onUploaded, onBusyChange }: {
  onUploaded: () => void
  onBusyChange: (busy: boolean) => void
}) {
  const { entries, busy, addFiles, removeFile, upload, pending } = useDocumentUpload(onUploaded, onBusyChange)
  const { getRootProps, getInputProps, open, isDragActive, isDragReject, fileRejections } = useDropzone({
    accept: documentAccept,
    maxSize: maxDocumentSize,
    minSize: 1,
    disabled: busy,
    noClick: true,
    noKeyboard: true,
    onDrop: addFiles,
  })

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <div
        {...getRootProps({
          role: "region",
          "aria-label": "Document drop zone",
          className: cn(
            "flex flex-col items-center gap-3 rounded-xl border-2 border-dashed px-6 py-10 text-center transition-colors",
            isDragActive && "border-primary bg-primary/5",
            isDragReject && "border-destructive bg-destructive/5",
          ),
        })}
      >
        <Input {...getInputProps()} />
        <UploadCloud aria-hidden="true" className="size-10 text-primary" />
        <p className="font-medium">
          {isDragReject ? "This file type is not supported" : isDragActive ? "Drop your documents here" : "Drag and drop your documents here"}
        </p>
        <p className="text-sm text-muted-foreground">PDF, DOCX, TXT, or Markdown · Up to 20 MB per file</p>
        <Button type="button" variant="outline" disabled={busy} onClick={open}>Browse files</Button>
      </div>
      {fileRejections.length > 0 && (
        <ul role="alert" className="flex max-h-28 flex-col gap-1 overflow-y-auto text-sm text-destructive">
          {fileRejections.map(({ file, errors }) => (
            <li key={fileKey(file)} className="break-words">
              {file.name}: {errors.map((error) => error.code === "file-too-large" ? "File exceeds 20 MB." : error.message).join(" ")}
            </li>
          ))}
        </ul>
      )}
      <UploadFileList entries={entries} busy={busy} onRemove={removeFile} />
      <p role="status" className="text-sm text-muted-foreground">
        {busy ? "Uploading documents. Keep this window open." : "Documents are stored privately. AI indexing is not connected yet."}
      </p>
      <Button type="button" disabled={busy || pending === 0} onClick={upload}>
        {busy ? "Uploading…" : `Upload ${pending} document${pending === 1 ? "" : "s"}`}
      </Button>
    </div>
  )
}
