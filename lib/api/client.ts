import { treaty } from "@elysiajs/eden"

import type { App } from "@/app/api/elysia/app"

const apiOrigin = typeof window === "undefined"
  ? process.env.NEXT_PUBLIC_API_ORIGIN ?? "http://localhost:3000"
  : window.location.origin

export const api = treaty<App>(apiOrigin)
