import type { AccountLabel } from '../types/account'

const LABEL_SEPARATOR = '; '

export function labelsToStr(labels: AccountLabel[]): string {
  if (!labels?.length) return ''
  return labels.map((l) => l.text).join(LABEL_SEPARATOR)
}

export function strToLabels(raw: string): AccountLabel[] {
  return raw
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((text) => ({ text }))
}
