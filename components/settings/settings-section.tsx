import type { ReactNode } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function SettingsSection({ title, description, children }: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <Card className="gap-6 p-6 shadow-none lg:grid lg:grid-cols-[minmax(200px,0.8fr)_2fr] lg:gap-10 lg:p-7">
      <CardHeader className="content-start gap-2 p-0">
        <CardTitle><h2>{title}</h2></CardTitle>
        <CardDescription className="max-w-72 leading-relaxed">{description}</CardDescription>
      </CardHeader>
      <CardContent className="min-w-0 p-0">{children}</CardContent>
    </Card>
  )
}
