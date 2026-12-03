"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "@/lib/auth/client"
import { authErrorMessage } from "@/lib/auth/errors"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function SignOutButton() {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  return (
    <div className="flex flex-col gap-3">
      <Button
        variant="outline"
        disabled={pending}
        onClick={async () => {
          setPending(true)
          setError("")
          try {
            await authClient.signOut()
            router.replace("/auth/sign-in")
            router.refresh()
          } catch (error) {
            setError(authErrorMessage(error))
            setPending(false)
          }
        }}
      >
        {pending ? "Signing out…" : "Sign out"}
      </Button>
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  )
}
