import { Globe2 } from 'lucide-react'
import { languageLabels, languages } from '../i18n'
import { useLanguage } from '../i18n/LanguageContext'

export default function LanguageSwitcher({ dark = false, compact = false }) {
  const { language, setLanguage } = useLanguage()
  return (
    <div className={`glass-pill inline-flex items-center gap-1 rounded-full p-1 ${dark ? 'border-white/15 bg-white/[0.08]' : ''}`} aria-label="Language selector">
      {!compact && <Globe2 size={14} className={`ml-2 mr-1 ${dark ? 'text-white/45' : 'text-ink/40'}`} />}
      {languages.map((item) => <button key={item} type="button" onClick={() => setLanguage(item)} aria-pressed={language === item} className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition ${language === item ? dark ? 'bg-white text-ink' : 'bg-ink text-white' : dark ? 'text-white/45 hover:text-white' : 'text-ink/45 hover:text-ink'}`}>{languageLabels[item]}</button>)}
    </div>
  )
}
