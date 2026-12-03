import { Elysia } from "elysia"

import { documentRoutes } from "@/app/api/elysia/documents"
import { knowledgeBaseRoutes } from "@/app/api/elysia/knowledge-base"

export const app = new Elysia({ prefix: "/api" })
  .use(knowledgeBaseRoutes)
  .use(documentRoutes)

export type App = typeof app
