import { isAuthError } from "@neon/auth/next"

export function authErrorMessage(error: unknown): string {
  if (isAuthError(error)) {
    if (error.code === "invalid_credentials")
      return "Incorrect email or password. Please try again."
    return error.message || "Unable to complete your request. Please try again."
  }
  return "Unable to connect. Please check your connection and try again."
}
