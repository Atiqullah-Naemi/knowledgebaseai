"use client"

import { Upload } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { DocumentDropzone } from "./document-dropzone"

export function UploadDocuments({ onUploaded }: { onUploaded: () => void }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState(false)
  return (
    <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)}>
      <DialogTrigger
        render={<Button size="lg" className="h-14 gap-3 rounded-xl px-6 text-lg" />}
      >
        <Upload aria-hidden="true" data-icon="inline-start" />
        Upload documents
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Upload documents</DialogTitle>
          <DialogDescription>
            Drag and drop your documents below, or browse files on your device.
          </DialogDescription>
        </DialogHeader>
        <DocumentDropzone onUploaded={onUploaded} onBusyChange={setBusy} />
        <DialogFooter>
          <DialogClose render={<Button variant="outline" disabled={busy} />}>Close</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
