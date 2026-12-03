import { auth } from "@/lib/auth/server"

export default auth.middleware({
  loginUrl: "/auth/sign-in",
  publicRoutes: ["/"],
})

export const config = {
  // Document routes authenticate in Elysia and return JSON errors to Eden.
  matcher: ["/((?!api/documents(?:/|$)|_next/static|_next/image|favicon.ico).*)"],
}
