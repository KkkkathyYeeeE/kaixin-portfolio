import type { Language, LocalizedList, LocalizedText } from './types'

export const languageLabels: Record<Language, string> = { en: 'EN', zh: '中文', fr: 'FR', es: 'ES' }
export const languages: Language[] = ['en', 'zh', 'fr', 'es']

export function getLocalizedText(value: LocalizedText | string | undefined, language: Language): string {
  if (!value) return ''
  if (typeof value === 'string') return value
  return value[language] || value.en
}

export function getLocalizedList(value: LocalizedList | string[] | undefined, language: Language): string[] {
  if (!value) return []
  if (Array.isArray(value)) return value
  return value[language] || value.en
}
