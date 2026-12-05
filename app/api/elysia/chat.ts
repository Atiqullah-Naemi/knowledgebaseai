import { Elysia } from "elysia"
import OpenAI from "openai"
import { z } from "zod"
import { auth } from "@/lib/auth/server"
import { answerQuestion } from "@/lib/chat/answer"
import { chatRequestSchema, chatResponseSchema } from "@/lib/chat/schemas"

const errorSchema = z.object({ message: z.string() })
const activeUsers = new Set<string>()

export const chatRoutes = new Elysia({ name: "chat", prefix: "/chat" })
  .onBeforeHandle(({ request, status, set }) => {
    set.headers["Cache-Control"] = "private, no-store"
    const origin = request.headers.get("origin")
    if (
      origin &&
      origin !== new URL(request.url).origin &&
      origin !== process.env.NEXT_PUBLIC_API_ORIGIN
    ) {
      return status(403, {
        message: "Cross-origin chat requests are not allowed.",
      })
    }
  })
  .resolve(async ({ status }) => {
    const { data: session, error } = await auth.getSession()
    if (error || !session?.user)
      return status(401, { message: "Sign in to chat with your documents." })
    return { userId: session.user.id }
  })
  .post(
    "/",
    async ({ userId, body, request, status }) => {
      if (activeUsers.has(userId))
        return status(429, {
          message: "An answer is already being prepared. Please wait a moment.",
        })
      activeUsers.add(userId)
      try {
        return await answerQuestion(userId, body, request.signal)
      } catch (error) {
        if (error instanceof OpenAI.APIError && error.status === 429) {
          return status(429, {
            message:
              "OpenAI's rate or usage limit was reached. Please try again later.",
          })
        }
        if (
          error instanceof Error &&
          error.message === "OPENAI_NOT_CONFIGURED"
        ) {
          return status(503, {
            message:
              "Chat is not configured. Set OPENAI_API_KEY on the server.",
          })
        }
        return status(503, {
          message: "Unable to prepare an answer right now. Please try again.",
        })
      } finally {
        activeUsers.delete(userId)
      }
    },
    {
      body: chatRequestSchema,
      response: {
        200: chatResponseSchema,
        401: errorSchema,
        403: errorSchema,
        429: errorSchema,
        503: errorSchema,
      },
    }
  )
