import { Elysia } from "elysia"

import { documentRoutes } from "@/app/api/elysia/documents"
import { chatRoutes } from "@/app/api/elysia/chat"

export const app = new Elysia({ prefix: "/api" })
  .use(documentRoutes)
  .use(chatRoutes)

export type App = typeof app
