import "server-only"
import "dotenv/config"
import OpenAI from "openai"

let client: OpenAI | undefined

export function openaiClient() {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_NOT_CONFIGURED")
  client ??= new OpenAI({ apiKey: process.env.OPENAI_API_KEY, timeout: 60000, maxRetries: 1 })
  return client
}
