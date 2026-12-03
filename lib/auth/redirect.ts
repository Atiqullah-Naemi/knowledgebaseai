// Normalize before checking the origin to reject protocol-relative and backslash URLs.
export function safeRedirect(value: string | null): string {
  if (!value?.startsWith("/") || value.startsWith("//")) return "/dashboard"
  try {
    const origin = "https://knowledgeai.invalid"
    const url = new URL(value, origin)
    if (
      url.origin !== origin ||
      url.pathname.startsWith("//") ||
      url.pathname.startsWith("/auth") ||
      url.pathname.startsWith("/api")
    )
      return "/dashboard"
    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return "/dashboard"
  }
}
