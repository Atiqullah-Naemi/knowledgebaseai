import { Info, Sparkles } from "lucide-react"
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { SettingsSection } from "@/components/settings/settings-section"
import type { SettingsFieldsProps } from "@/components/settings/use-settings"

function NumberSetting({ id, label, description, value, min, max, onChange }: {
  id: string; label: string; description: string; value: number
  min: number; max: number; onChange: (value: number) => void
}) {
  return (
    <Field>
      <FieldLabel htmlFor={id}>{label}<Info aria-hidden="true" className="size-3.5 text-muted-foreground" /></FieldLabel>
      <Input id={id} type="number" className="h-10" required min={min} max={max}
        value={Number.isNaN(value) ? "" : value} onChange={(event) => onChange(event.target.valueAsNumber)}
        aria-describedby={`${id}-description`} />
      <FieldDescription id={`${id}-description`}>{description}</FieldDescription>
    </Field>
  )
}

export function AISettings({ values, update }: SettingsFieldsProps) {
  return (
    <FieldGroup className="gap-5">
      <SettingsSection title="AI Model" description="Choose the default model for answering questions in your knowledge base.">
        <Field>
          <FieldLabel htmlFor="model">Default Model</FieldLabel>
          <Select value={values.model} onValueChange={(value) => { if (value) update("model", value) }}>
            <SelectTrigger id="model" className="w-full data-[size=default]:h-11" aria-describedby="model-description">
              <Sparkles aria-hidden="true" /><SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="GPT-4o">GPT-4o</SelectItem>
                <SelectItem value="GPT-4o mini">GPT-4o mini</SelectItem>
                <SelectItem value="GPT-4.1">GPT-4.1</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
          <FieldDescription id="model-description">Default preference for chat responses unless overridden.</FieldDescription>
        </Field>
      </SettingsSection>
      <SettingsSection title="Retrieval Settings" description="Configure how relevant information is retrieved from your documents.">
        <FieldGroup className="gap-6">
          <FieldGroup className="grid gap-6 sm:grid-cols-2 lg:gap-12">
            <NumberSetting id="top-k" label="Top-k Results" value={values.topK} min={1} max={50}
              onChange={(value) => update("topK", value)} description="Number of relevant chunks to retrieve for each question." />
            <Field>
              <FieldLabel id="similarity-label">Similarity Threshold<Info aria-hidden="true" className="size-3.5 text-muted-foreground" /></FieldLabel>
              <div className="flex h-10 items-center gap-5">
                <Slider aria-labelledby="similarity-label" aria-describedby="similarity-description"
                  value={[values.similarity]} min={0} max={1} step={0.01}
                  onValueChange={(value) => update("similarity", Array.isArray(value) ? value[0] : value)} />
                <output className="rounded-lg border px-3 py-2 text-sm tabular-nums">{values.similarity.toFixed(2)}</output>
              </div>
              <FieldDescription id="similarity-description">Minimum similarity score (0–1) for retrieved chunks. Higher values are more strict.</FieldDescription>
            </Field>
          </FieldGroup>
          <Separator />
          <Field orientation="horizontal">
            <FieldContent>
              <FieldLabel htmlFor="citations">Show Citations</FieldLabel>
              <FieldDescription>Include source citations and document references in answers.</FieldDescription>
            </FieldContent>
            <Switch id="citations" checked={values.citations} onCheckedChange={(value) => update("citations", value)} />
          </Field>
        </FieldGroup>
      </SettingsSection>
      <SettingsSection title="Chunking Preferences" description="Control how your documents are split into smaller chunks for better retrieval.">
        <FieldGroup className="grid gap-6 sm:grid-cols-2 lg:gap-12">
          <NumberSetting id="chunk-size" label="Chunk Size (tokens)" value={values.chunkSize} min={100} max={8000}
            onChange={(value) => update("chunkSize", value)} description="Target size for each chunk." />
          <NumberSetting id="chunk-overlap" label="Chunk Overlap (tokens)" value={values.chunkOverlap} min={0} max={values.chunkSize - 1}
            onChange={(value) => update("chunkOverlap", value)} description="Overlap between consecutive chunks to maintain context." />
        </FieldGroup>
      </SettingsSection>
    </FieldGroup>
  )
}
