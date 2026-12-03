export const maxDocumentSize = 20 * 1024 * 1024

export const documentAccept = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "text/plain": [".txt"],
  "text/markdown": [".md"],
}

export function documentMimeType(name: string) {
  const extension = `.${name.split(".").pop()?.toLowerCase()}`
  return Object.entries(documentAccept).find(([, extensions]) => extensions.includes(extension))?.[0]
}
