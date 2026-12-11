"use client"

import { useEffect, useState } from "react"

export const defaultSettings = {
  model: "GPT-4o",
  topK: 5,
  similarity: 0.7,
  citations: true,
  chunkSize: 1000,
  chunkOverlap: 200,
}

export type SettingsValues = typeof defaultSettings
export type SettingsFieldsProps = {
  values: SettingsValues
  update: <K extends keyof SettingsValues>(key: K, value: SettingsValues[K]) => void
}

function isSettings(value: unknown): value is SettingsValues {
  if (typeof value !== "object" || value === null) return false
  return "model" in value && typeof value.model === "string"
    && ["GPT-4o", "GPT-4o mini", "GPT-4.1"].includes(value.model)
    && "citations" in value && typeof value.citations === "boolean"
    && "topK" in value && typeof value.topK === "number"
    && Number.isInteger(value.topK) && value.topK >= 1 && value.topK <= 50
    && "similarity" in value && typeof value.similarity === "number"
    && value.similarity >= 0 && value.similarity <= 1
    && "chunkSize" in value && typeof value.chunkSize === "number"
    && Number.isInteger(value.chunkSize) && value.chunkSize >= 100 && value.chunkSize <= 8000
    && "chunkOverlap" in value && typeof value.chunkOverlap === "number"
    && Number.isInteger(value.chunkOverlap) && value.chunkOverlap >= 0
    && value.chunkOverlap < value.chunkSize
}

export function useSettings(userId: string) {
  const [values, setValues] = useState(defaultSettings)
  const [saved, setSaved] = useState(defaultSettings)
  const [ready, setReady] = useState(false)
  const [message, setMessage] = useState("")
  const key = `knowledgeai:settings:${userId}`

  useEffect(() => {
    try {
      const raw = localStorage.getItem(key)
      const parsed: unknown = raw ? JSON.parse(raw) : null
      if (isSettings(parsed)) {
        setValues(parsed)
        setSaved(parsed)
      }
    } catch {
      setMessage("Saved preferences could not be loaded from this browser.")
    }
    setReady(true)
  }, [key])

  function update<K extends keyof SettingsValues>(field: K, value: SettingsValues[K]) {
    setValues((current) => ({ ...current, [field]: value }))
    setMessage("")
  }

  function save() {
    if (!isSettings(values)) {
      setMessage("Check the numeric ranges. Chunk overlap must be smaller than chunk size.")
      return
    }
    try {
      localStorage.setItem(key, JSON.stringify(values))
      setSaved({ ...values })
      setMessage("Preferences saved in this browser. AI processing is not connected to these settings yet.")
    } catch {
      setMessage("Unable to save preferences. Please allow browser storage and try again.")
    }
  }

  function discard() {
    setValues({ ...saved })
    setMessage("Unsaved changes discarded.")
  }

  return { values, update, save, discard, ready, message }
}
