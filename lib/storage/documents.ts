import "server-only"
import "dotenv/config"
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, ListObjectsV2Command, PutObjectCommand, S3Client } from "@aws-sdk/client-s3"
import { getSignedUrl } from "@aws-sdk/s3-request-presigner"
import { documentMimeType } from "@/lib/documents/files"

let client: S3Client | undefined

function storage() {
  const endpoint = process.env.AWS_ENDPOINT_URL_S3
  const region = process.env.AWS_REGION
  const accessKeyId = process.env.AWS_ACCESS_KEY_ID
  const secretAccessKey = process.env.AWS_SECRET_ACCESS_KEY
  const bucket = process.env.NEON_STORAGE_BUCKET
  if (!endpoint || !region || !accessKeyId || !secretAccessKey || !bucket) {
    throw new Error("Neon document storage is not configured.")
  }
  client ??= new S3Client({
    endpoint, region, forcePathStyle: true,
    credentials: { accessKeyId, secretAccessKey },
    requestChecksumCalculation: "WHEN_REQUIRED",
  })
  return { client, bucket }
}

export function documentPrefix(userId: string) {
  return `users/${encodeURIComponent(userId)}/documents/`
}

export async function uploadDocument(userId: string, uploadId: string, file: File) {
  const { client, bucket } = storage()
  const key = `${documentPrefix(userId)}${uploadId}/${encodeURIComponent(file.name)}`
  const mimeType = documentMimeType(file.name)
  await client.send(new PutObjectCommand({
    Bucket: bucket, Key: key, Body: Buffer.from(await file.arrayBuffer()),
    ContentLength: file.size, ContentType: mimeType,
    ContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(file.name).replace(/'/g, "%27")}`,
    CacheControl: "private, no-store",
  }))
  return { key, name: file.name, size: file.size, uploadedAt: new Date().toISOString() }
}

export async function listDocuments(userId: string, cursor?: string) {
  const { client, bucket } = storage()
  const result = await client.send(new ListObjectsV2Command({
    Bucket: bucket, Prefix: documentPrefix(userId), MaxKeys: 100, ContinuationToken: cursor,
  }))
  const documents = (result.Contents ?? []).flatMap((object) => {
    if (!object.Key || !object.LastModified) return []
    return [{
      key: object.Key,
      name: decodeURIComponent(object.Key.split("/").pop() ?? ""),
      size: object.Size ?? 0,
      uploadedAt: object.LastModified.toISOString(),
    }]
  })
  return { documents, nextCursor: result.NextContinuationToken ?? null }
}

export async function documentDownloadUrl(key: string) {
  const { client, bucket } = storage()
  await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }))
  return getSignedUrl(client, new GetObjectCommand({ Bucket: bucket, Key: key }), { expiresIn: 300 })
}

export async function deleteDocument(key: string) {
  const { client, bucket } = storage()
  await client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }))
}

export async function documentPreview(key: string) {
  const { client, bucket } = storage()
  const result = await client.send(new GetObjectCommand({ Bucket: bucket, Key: key }))
  if (!result.Body) throw new Error("Document body is unavailable.")
  const bytes = await result.Body.transformToByteArray()
  const name = decodeURIComponent(key.split("/").pop() ?? "")
  return { content: Buffer.from(bytes).toString("base64"), mimeType: documentMimeType(name) || "application/octet-stream" }
}
