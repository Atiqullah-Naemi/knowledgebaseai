export function formatStorage(bytes: number) {
  if (!bytes) return "0 B"
  const units = ["B", "KB", "MB", "GB", "TB"]
  const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1)
  return `${new Intl.NumberFormat(undefined, { maximumFractionDigits: 1 }).format(bytes / 1024 ** index)} ${units[index]}`
}

export function relativeUploadTime(uploadedAt: string) {
  const seconds = Math.min(0, Math.round((Date.parse(uploadedAt) - Date.now()) / 1000))
  const formatter = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" })
  if (seconds > -60) return "Just now"
  if (seconds > -3600) return formatter.format(Math.round(seconds / 60), "minute")
  if (seconds > -86400) return formatter.format(Math.round(seconds / 3600), "hour")
  return formatter.format(Math.round(seconds / 86400), "day")
}
