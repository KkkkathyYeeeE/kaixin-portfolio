import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { getLocalizedList, getLocalizedText } from './index'
import { translations } from './translations'
import type { Language, LocalizedList, LocalizedText } from './types'

type LanguageContextValue = {
  language: Language
  setLanguage: (language: Language) => void
  t: (path: string, fallback?: string, variables?: Record<string, string>) => string
  localize: (value: LocalizedText | string | undefined) => string
  localizeList: (value: LocalizedList | string[] | undefined) => string[]
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('preferredLanguage')
    return saved === 'zh' || saved === 'fr' || saved === 'es' ? saved : 'en'
  })

  useEffect(() => {
    localStorage.setItem('preferredLanguage', language)
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : language
  }, [language])

  const value = useMemo<LanguageContextValue>(() => ({
    language,
    setLanguage,
    t: (path, fallback = path, variables = {}) => {
      const read = (source: unknown) => path.split('.').reduce<unknown>((current, key) => current && typeof current === 'object' ? (current as Record<string, unknown>)[key] : undefined, source)
      const translated = read(translations[language]) ?? read(translations.en) ?? fallback
      return Object.entries(variables).reduce((text, [key, replacement]) => String(text).replaceAll(`{${key}}`, replacement), String(translated))
    },
    localize: (text) => getLocalizedText(text, language),
    localizeList: (list) => getLocalizedList(list, language),
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used inside LanguageProvider')
  return context
}
