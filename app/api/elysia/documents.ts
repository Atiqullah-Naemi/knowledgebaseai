import { Elysia } from "elysia"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { documentMimeType, maxDocumentSize } from "@/lib/documents/files"
import {
  documentDownloadUrl,
  deleteDocument,
  documentPreview,
  documentPrefix,
  listDocuments,
  uploadDocument,
} from "@/lib/storage/documents"

const errorSchema = z.object({ message: z.string() })
const keySchema = z.object({ key: z.string().min(1).max(1024) })

function ownsDocument(userId: string, key: string) {
  const prefix = documentPrefix(userId)
  const parts = key.slice(prefix.length).split("/")
  return key.startsWith(prefix) && parts.length === 2 &&
    z.uuid().safeParse(parts[0]).success && !!parts[1] && ![".", ".."].includes(parts[1])
}
const documentSchema = z.object({
  key: z.string(),
  name: z.string(),
  size: z.number().int(),
  uploadedAt: z.string(),
})

export const documentRoutes = new Elysia({
  name: "documents",
  prefix: "/documents",
})
  .onBeforeHandle(({ request, status, set }) => {
    set.headers["Cache-Control"] = "private, no-store"
    const origin = request.headers.get("origin")
    if (
      ["POST", "DELETE"].includes(request.method) &&
      origin &&
      origin !== new URL(request.url).origin &&
      origin !== process.env.NEXT_PUBLIC_API_ORIGIN
    ) {
      return status(403, { message: "Cross-origin document changes are not allowed." })
    }
  })
  .resolve(async ({ status }) => {
    const { data: session, error } = await auth.getSession()
    if (error || !session?.user)
      return status(401, { message: "Sign in to access documents." })
    return { userId: session.user.id }
  })
  .get(
    "/",
    async ({ userId, query, status }) => {
      try {
        return await listDocuments(userId, query.cursor)
      } catch {
        return status(503, {
          message: "Document storage is unavailable. Please try again.",
        })
      }
    },
    {
      query: z.object({ cursor: z.string().max(4096).optional() }),
      response: {
        200: z.object({
          documents: z.array(documentSchema),
          nextCursor: z.string().nullable(),
        }),
        401: errorSchema,
        503: errorSchema,
      },
      detail: { summary: "List the signed-in user's stored documents" },
    }
  )
  .post(
    "/",
    async ({ userId, body, status }) => {
      try {
        return status(
          201,
          await uploadDocument(userId, body.uploadId, body.file)
        )
      } catch {
        return status(503, {
          message: "Upload failed. Please retry this file.",
        })
      }
    },
    {
      parse: "formdata",
      body: z.object({
        uploadId: z.uuid(),
        file: z
          .file()
          .min(1)
          .max(maxDocumentSize)
          .refine(
            (file) =>
              file.name.length <= 240 &&
              encodeURIComponent(file.name).length <= 700 &&
              !/[\x00-\x1f/\\]/.test(file.name) &&
              !!documentMimeType(file.name),
            "Choose a PDF, DOCX, TXT, or Markdown file with a filename of at most 240 characters."
          ),
      }),
      response: {
        201: documentSchema,
        401: errorSchema,
        403: errorSchema,
        503: errorSchema,
      },
      detail: { summary: "Upload a document to private Neon Object Storage" },
    }
  )
  .get(
    "/download",
    async ({ userId, query, status }) => {
      const prefix = documentPrefix(userId)
      const parts = query.key.slice(prefix.length).split("/")
      if (
        !query.key.startsWith(prefix) ||
        parts.length !== 2 ||
        !z.uuid().safeParse(parts[0]).success ||
        !parts[1] ||
        [".", ".."].includes(parts[1])
      ) {
        return status(404, { message: "Document not found." })
      }
      try {
        return { url: await documentDownloadUrl(query.key), expiresIn: 300 }
      } catch (error) {
        if (
          error instanceof Error &&
          ["NotFound", "NoSuchKey"].includes(error.name)
        ) {
          return status(404, { message: "Document not found." })
        }
        return status(503, {
          message: "Unable to download this document. Please try again.",
        })
      }
    },
    {
      query: z.object({ key: z.string().min(1).max(1024) }),
      response: {
        200: z.object({ url: z.url(), expiresIn: z.number().int() }),
        401: errorSchema,
        404: errorSchema,
        503: errorSchema,
      },
      detail: {
        summary: "Create a short-lived download link for an owned document",
      },
    }
  )
  .get(
    "/preview",
    async ({ userId, query, status }) => {
      if (!ownsDocument(userId, query.key)) return status(404, { message: "Document not found." })
      try {
        return await documentPreview(query.key)
      } catch (error) {
        if (error instanceof Error && ["NotFound", "NoSuchKey"].includes(error.name)) {
          return status(404, { message: "Document not found." })
        }
        return status(503, { message: "Unable to preview this document. Please try again." })
      }
    },
    {
      query: keySchema,
      response: {
        200: z.object({ content: z.string(), mimeType: z.string() }),
        401: errorSchema,
        404: errorSchema,
        503: errorSchema,
      },
    }
  )
  .delete(
    "/",
    async ({ userId, query, status }) => {
      if (!ownsDocument(userId, query.key)) return status(404, { message: "Document not found." })
      try {
        await deleteDocument(query.key)
        return { deleted: true }
      } catch {
        return status(503, { message: "Unable to delete this document. Please try again." })
      }
    },
    {
      query: keySchema,
      response: {
        200: z.object({ deleted: z.boolean() }),
        401: errorSchema,
        403: errorSchema,
        404: errorSchema,
        503: errorSchema,
      },
    }
  )
