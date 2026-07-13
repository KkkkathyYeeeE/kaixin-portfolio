import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

export default function CreativeCard({ work, index, onExplore }) {
  const { language, t } = useLanguage()
  const Icon = work.icon
  const title = portfolioText(`creative.${work.id}.title`, language, work.title)
  const description = portfolioText(`creative.${work.id}.description`, language, work.description)
  return (
    <button type="button" onClick={() => onExplore(work.chapterId)} className="group overflow-hidden rounded-[26px] border border-white/10 bg-white/5 text-left transition hover:-translate-y-1" aria-label={`${t('common.enterStory')}: ${title}`}>
      <div className={`relative h-52 bg-gradient-to-br ${work.color}`}>
        <div className="placeholder-grid absolute inset-0 opacity-20" />
        <span className="absolute left-5 top-5 text-xs tracking-[0.2em] text-white/55">0{index + 1}</span>
        <Icon className="absolute bottom-6 right-6 text-white/80 transition duration-500 group-hover:-rotate-3 group-hover:scale-110" size={48} strokeWidth={1.1} />
        <span className="absolute bottom-6 left-5 rounded-full bg-black/15 px-3 py-1.5 text-[10px] uppercase tracking-widest text-white/75">{work.media}</span>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl text-white">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-white/55">{description}</p>
      </div>
    </button>
  )
}
