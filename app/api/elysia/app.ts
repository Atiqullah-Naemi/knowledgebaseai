import { Elysia } from "elysia"

import { documentRoutes } from "@/app/api/elysia/documents"
import { chatRoutes } from "@/app/api/elysia/chat"
import { knowledgeBaseRoutes } from "@/app/api/elysia/knowledge-base"

export const app = new Elysia({ prefix: "/api" })
  .use(knowledgeBaseRoutes)
  .use(documentRoutes)
  .use(chatRoutes)

export type App = typeof app
