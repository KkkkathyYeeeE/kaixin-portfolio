import { ArrowRight } from 'lucide-react'
import Tag from './Tag'
import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

export default function ExperienceCard({ experience, onOpen, onExplore, index }) {
  const { language, t } = useLanguage()
  const role = portfolioText(`experience.${experience.id}.role`, language, experience.role)
  const summary = portfolioText(`experience.${experience.id}.summary`, language, experience.summary)
  return (
    <article className="group relative grid gap-5 border-t border-line py-8 md:grid-cols-[80px_1fr_1.5fr_auto] md:items-start">
      <span className="font-display text-2xl text-ink/25">{String(index + 1).padStart(2, '0')}</span>
      <div>
        <h3 className="text-lg font-semibold text-ink">{experience.company}</h3>
        <p className="mt-1 text-sm text-moss">{role}</p>
        <p className="mt-2 text-xs uppercase tracking-wider text-ink/40">{experience.date} · {experience.location}</p>
      </div>
      <div>
        <p className="text-sm leading-6 text-ink/60">{summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">{experience.skills.slice(0, 3).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
      </div>
      <div className="flex items-center gap-3"><button type="button" onClick={() => onOpen(experience)} className="text-xs font-semibold text-ink/45 transition hover:text-ink">{t('common.quickView')}</button><button type="button" onClick={() => onExplore(experience.chapterId)} className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition group-hover:border-ink group-hover:bg-ink group-hover:text-white" aria-label={`${t('common.enterStory')}: ${experience.company}`}><ArrowRight size={17} /></button></div>
    </article>
  )
}
