import "server-only"
import { createNeonAuth } from "@neon/auth/next/server"

const baseUrl = process.env.NEON_AUTH_BASE_URL
const secret = process.env.NEON_AUTH_COOKIE_SECRET

if (!baseUrl || !secret || secret.length < 32) {
  throw new Error(
    "Set NEON_AUTH_BASE_URL and a NEON_AUTH_COOKIE_SECRET of at least 32 characters in .env."
  )
}

export const auth = createNeonAuth({
  baseUrl,
  cookies: { secret },
})
