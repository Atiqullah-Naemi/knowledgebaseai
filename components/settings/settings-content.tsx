"use client"

import Link from "next/link"
import { Settings, ShieldCheck, Sparkles, TriangleAlert } from "lucide-react"
import { useTheme } from "next-themes"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AISettings } from "@/components/settings/ai-settings"
import { SettingsSection } from "@/components/settings/settings-section"
import { useSettings } from "@/components/settings/use-settings"

function GeneralSettings() {
  const { theme, setTheme } = useTheme()
  return (
    <div className="flex flex-col gap-5">
      <SettingsSection title="Your Account" description="Manage your profile and account preferences.">
        <Button variant="outline" render={<Link href="/account" />}>Manage account</Button>
      </SettingsSection>
      <SettingsSection title="Appearance" description="Choose how your workspace looks on this device.">
        <Field>
          <FieldLabel htmlFor="theme">Color theme</FieldLabel>
          <Select value={theme ?? "system"} onValueChange={(value) => { if (value) setTheme(value) }}>
            <SelectTrigger id="theme" className="w-full data-[size=default]:h-11"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="system">System</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription>Appearance changes are applied immediately.</FieldDescription>
        </Field>
      </SettingsSection>
    </div>
  )
}

function DangerZone() {
  return (
    <Alert variant="destructive" className="border-destructive/40 bg-destructive/5 p-5">
      <TriangleAlert aria-hidden="true" />
      <AlertTitle>Danger Zone</AlertTitle>
      <AlertDescription className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p>These actions are irreversible. Workspace deletion is not available yet.</p>
        <Button variant="outline" disabled>Delete Workspace</Button>
      </AlertDescription>
    </Alert>
  )
}

export function SettingsContent({ userId }: { userId: string }) {
  const { values, update, save, discard, ready, message } = useSettings(userId)
  return (
    <main className="mx-auto flex max-w-7xl flex-col gap-7 px-5 py-7 sm:px-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your workspace, AI configuration, and data preferences.</p>
      </div>
      <Tabs defaultValue="ai" className="gap-8">
        <TabsList className="max-w-full flex-wrap justify-start gap-2 bg-transparent p-0 group-data-horizontal/tabs:h-auto">
          <TabsTrigger value="general" className="h-11 flex-none gap-2 border px-5 data-active:bg-primary/10 data-active:text-primary">
            <Settings aria-hidden="true" />General
          </TabsTrigger>
          <TabsTrigger value="ai" className="h-11 flex-none gap-2 border px-5 data-active:bg-primary/10 data-active:text-primary">
            <Sparkles aria-hidden="true" />AI Configuration
          </TabsTrigger>
          <TabsTrigger value="privacy" className="h-11 flex-none gap-2 border px-5 data-active:bg-primary/10 data-active:text-primary">
            <ShieldCheck aria-hidden="true" />Data &amp; Privacy
          </TabsTrigger>
        </TabsList>
        <TabsContent value="general"><GeneralSettings /></TabsContent>
        <TabsContent value="ai">
          <form className="flex flex-col gap-7" onSubmit={(event) => { event.preventDefault(); save() }}>
            <fieldset disabled={!ready} className="min-w-0"><AISettings values={values} update={update} /></fieldset>
            <div className="flex flex-wrap items-center gap-4">
              <Button type="submit" size="lg" disabled={!ready} className="h-11 px-7">Save Changes</Button>
              <Button type="button" variant="outline" size="lg" disabled={!ready} className="h-11 px-6" onClick={discard}>Discard</Button>
              <p role="status" className="text-sm text-muted-foreground">{message}</p>
            </div>
          </form>
        </TabsContent>
        <TabsContent value="privacy">
          <SettingsSection title="Data & Privacy" description="Understand how your settings are stored.">
            <p className="leading-relaxed text-muted-foreground">AI preferences are saved only in this browser for your account. They do not yet change server-side AI processing. Clearing browser data removes these preferences. Manage uploaded documents from your knowledge base.</p>
            <Button variant="outline" className="mt-5" render={<Link href="/knowledge-base" />}>Manage documents</Button>
          </SettingsSection>
        </TabsContent>
      </Tabs>
      <DangerZone />
    </main>
  )
}
