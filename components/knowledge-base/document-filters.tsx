"use client"

import { CalendarDays, FileText, Layers, Search, type LucideIcon } from "lucide-react"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type FilterSelectProps = {
  label: string
  icon: LucideIcon
  value: string
  options: string[]
  onChange: (value: string) => void
}

function FilterSelect({ label, icon: Icon, value, options, onChange }: FilterSelectProps) {
  return (
    <Select value={value} onValueChange={(next) => next && onChange(next)}>
      <SelectTrigger aria-label={label} className="w-full gap-3 rounded-xl px-4 text-base data-[size=default]:h-13">
        <Icon aria-hidden="true" className="text-muted-foreground" />
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {options.map((option) => <SelectItem key={option} value={option}>{option}</SelectItem>)}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

type DocumentFiltersProps = {
  search: string
  type: string
  status: string
  sort: string
  onSearch: (value: string) => void
  onType: (value: string) => void
  onStatus: (value: string) => void
  onSort: (value: string) => void
}

export function DocumentFilters(props: DocumentFiltersProps) {
  return (
    <div className="flex flex-col gap-5 xl:flex-row xl:gap-8">
      <InputGroup className="h-13 min-w-0 flex-1 rounded-xl">
        <InputGroupInput
          aria-label="Search documents"
          placeholder="Search documents..."
          value={props.search}
          onChange={(event) => props.onSearch(event.target.value)}
          className="text-base"
        />
        <InputGroupAddon className="pl-4"><Search aria-hidden="true" /></InputGroupAddon>
      </InputGroup>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:w-[52%]">
        <FilterSelect label="Document type" icon={FileText} value={props.type} onChange={props.onType} options={["All types", "PDF", "DOCX", "TXT", "Markdown", "Web page"]} />
        <FilterSelect label="Document status" icon={Layers} value={props.status} onChange={props.onStatus} options={["All status", "Uploaded", "Indexed", "Indexing"]} />
        <FilterSelect label="Sort documents" icon={CalendarDays} value={props.sort} onChange={props.onSort} options={["Newest first", "Oldest first", "Name A–Z"]} />
      </div>
    </div>
  )
}
