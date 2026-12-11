"use client"

import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { useState, type FormEvent } from "react"
import { authClient } from "@/lib/auth/client"
import { authErrorMessage } from "@/lib/auth/errors"
import { safeRedirect } from "@/lib/auth/redirect"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import Image from "next/image"

const views = {
  "sign-in": {
    title: "Welcome back",
    description: "Sign in to your KnowledgeAI account.",
    action: "Sign in",
  },
  "sign-up": {
    title: "Create your account",
    description: "Your knowledge, all in one place.",
    action: "Create account",
  },
  "forgot-password": {
    title: "Forgot your password?",
    description: "Enter your email and we’ll send you a reset link.",
    action: "Send reset link",
  },
  "reset-password": {
    title: "Set a new password",
    description: "Choose a new password for your account.",
    action: "Reset password",
  },
}

export type AuthView = keyof typeof views

export function AuthForm({ view }: { view: AuthView }) {
  const params = useSearchParams()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [message, setMessage] = useState("")
  const [passwordMismatch, setPasswordMismatch] = useState(false)
  const redirectTo = safeRedirect(params.get("redirectTo"))
  const token = params.get("token")
  const isReset = view === "reset-password"
  const isSignUp = view === "sign-up"
  const isLogin = view === "sign-in"
  const hasPassword = view !== "forgot-password"
  const invalidReset = isReset && (!token || !!params.get("error"))
  const copy = views[view]
  const authLink = (path: string) =>
    `/auth/${path}?redirectTo=${encodeURIComponent(redirectTo)}`

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    const data = new FormData(event.currentTarget)
    const email = String(data.get("email") ?? "").trim()
    const password = String(data.get("password") ?? "")
    setError("")
    setMessage("")
    setPasswordMismatch(false)
    if ((isSignUp || isReset) && password !== data.get("confirmPassword")) {
      setPasswordMismatch(true)
      setError("Passwords do not match.")
      return
    }
    setPending(true)
    try {
      if (isLogin) {
        await authClient.signIn.email({ email, password })
        window.location.assign(redirectTo)
      } else if (isSignUp) {
        await authClient.signUp.email({
          email,
          password,
          name: String(data.get("name") ?? "").trim(),
          callbackURL: redirectTo,
        })
        window.location.assign(redirectTo)
      } else if (isReset) {
        if (!token) return
        await authClient.resetPassword({ token, newPassword: password })
        setMessage("Your password has been updated. You can now sign in.")
      } else {
        await authClient.requestPasswordReset({
          email,
          redirectTo: `${window.location.origin}/auth/reset-password`,
        })
        setMessage(
          "If an account exists for that email, a password reset link is on its way. Check your inbox."
        )
      }
    } catch (error) {
      setError(authErrorMessage(error))
    } finally {
      setPending(false)
    }
  }

  async function googleSignIn() {
    setError("")
    setPending(true)
    try {
      await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${redirectTo}`,
      })
    } catch (error) {
      setError(authErrorMessage(error))
    } finally {
      setPending(false)
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle>
          <h1>{copy.title}</h1>
        </CardTitle>
        <CardDescription>{copy.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} aria-busy={pending}>
          <FieldGroup>
            {(isLogin || isSignUp) && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  disabled={pending}
                  onClick={googleSignIn}
                >
                  <Image
                    src="/google-icon.svg"
                    width={20}
                    height={20}
                    alt="google icon"
                    unoptimized
                  />{" "}
                  Continue with Google
                </Button>
                <FieldSeparator>Or continue with email</FieldSeparator>
              </>
            )}
            {isSignUp && (
              <Field data-disabled={pending}>
                <FieldLabel htmlFor="name">Name</FieldLabel>
                <Input
                  id="name"
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                  disabled={pending}
                />
              </Field>
            )}
            {!isReset && (
              <Field data-disabled={pending}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  disabled={pending}
                />
              </Field>
            )}
            {hasPassword && (
              <Field data-disabled={pending || invalidReset}>
                <FieldLabel htmlFor="password">
                  {isReset ? "New password" : "Password"}
                </FieldLabel>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete={isLogin ? "current-password" : "new-password"}
                  required
                  minLength={isLogin ? 1 : 8}
                  maxLength={128}
                  disabled={pending || invalidReset}
                />
                {!isLogin && (
                  <FieldDescription>
                    Use at least 8 characters.
                  </FieldDescription>
                )}
              </Field>
            )}
            {(isSignUp || isReset) && (
              <Field
                data-invalid={passwordMismatch}
                data-disabled={pending || invalidReset}
              >
                <FieldLabel htmlFor="confirmPassword">
                  Confirm password
                </FieldLabel>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  aria-invalid={passwordMismatch}
                  aria-describedby={passwordMismatch ? "auth-error" : undefined}
                  disabled={pending || invalidReset}
                  onChange={() => setPasswordMismatch(false)}
                />
              </Field>
            )}
            {(error || invalidReset) && (
              <Alert variant="destructive" id="auth-error">
                <AlertDescription>
                  {invalidReset
                    ? "This reset link is missing or invalid. Request a new link below."
                    : error}
                </AlertDescription>
              </Alert>
            )}
            {message && (
              <Alert role="status">
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}
            <Button
              type="submit"
              disabled={pending || invalidReset || (isReset && !!message)}
            >
              {pending && <Spinner data-icon="inline-start" />}
              {pending ? "Please wait…" : copy.action}
            </Button>
            {isLogin && (
              <Link
                href={authLink("forgot-password")}
                className="text-center text-sm underline underline-offset-4"
              >
                Forgot your password?
              </Link>
            )}
            {invalidReset && (
              <Link
                href="/auth/forgot-password"
                className="text-sm underline underline-offset-4"
              >
                Request a new reset link
              </Link>
            )}
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter className="justify-center">
        <p className="text-sm text-muted-foreground">
          {isLogin
            ? "New to KnowledgeAI? "
            : isSignUp
              ? "Already have an account? "
              : "Ready to continue? "}
          <Link
            href={authLink(isLogin ? "sign-up" : "sign-in")}
            className="text-foreground underline underline-offset-4"
          >
            {isLogin ? "Create an account" : "Sign in"}
          </Link>
        </p>
      </CardFooter>
    </Card>
  )
}
