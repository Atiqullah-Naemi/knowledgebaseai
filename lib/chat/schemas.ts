import { z } from "zod"

export const chatRequestSchema = z.object({
  question: z.string().trim().min(1).max(4000),
  model: z.enum(["gpt-4o-mini", "gpt-4o"]),
  history: z.array(z.object({
    role: z.enum(["user", "assistant"]),
    content: z.string().max(12000),
  })).max(12),
})

export const chatSourceSchema = z.object({
  id: z.number().int(),
  key: z.string(),
  name: z.string(),
  page: z.number().int().nullable(),
  excerpt: z.string(),
})

export const chatResponseSchema = z.object({
  answer: z.string(),
  sources: z.array(chatSourceSchema),
  suggestions: z.array(z.string()),
  notices: z.array(z.string()),
})

export const generatedAnswerSchema = z.object({
  answer: z.string(),
  sourceIds: z.array(z.number().int()),
  suggestions: z.array(z.string()),
})
