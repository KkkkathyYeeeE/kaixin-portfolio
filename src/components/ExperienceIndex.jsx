import { ArrowUpRight, BriefcaseBusiness, Clapperboard, Megaphone, Sparkles } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

const icons = [BriefcaseBusiness, Megaphone, Clapperboard, Sparkles]
const tiles = ['from-[#b9d3df] to-[#7fa1b6]', 'from-[#d9c9e3] to-[#a18eaf]', 'from-[#e7c9bb] to-[#bf907b]', 'from-[#c5d8cb] to-[#7fa08a]']

export default function ExperienceIndex({ experiences, onOpen }) {
  const { language, t } = useLanguage()

  return (
    <div className="experience-index mx-auto mt-16 max-w-6xl">
      {experiences.map((experience, index) => {
        const Icon = icons[index % icons.length]
        const role = portfolioText(`experience.${experience.id}.role`, language, experience.role)
        return (
          <button
            key={experience.id}
            type="button"
            onClick={() => onOpen(experience)}
            className="experience-index-row group relative flex w-full items-center justify-center border-t border-ink/10 py-8 text-center last:border-b md:py-11"
          >
            <span className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/35 md:left-4">{experience.date}</span>
            <span className="absolute right-0 top-1/2 -translate-y-1/2 font-display text-xl text-ink/25 md:right-4">({String(index + 1).padStart(2, '0')})</span>
            <span className={`experience-tile relative mx-3 inline-flex h-16 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-gradient-to-br ${tiles[index % tiles.length]} shadow-soft transition duration-500 group-hover:-translate-y-2 group-hover:rotate-3 group-hover:scale-110 md:mx-6 md:h-24 md:w-20`}>
              <Icon size={28} strokeWidth={1.25} className="text-white/90" />
            </span>
            <span className="max-w-[74%] font-display text-[clamp(1.8rem,4.5vw,4.9rem)] font-medium leading-none tracking-[-0.055em] text-ink transition duration-500 group-hover:text-moss">
              {experience.company}
              <span className="mt-2 block font-sans text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/42 md:text-xs">{role}</span>
            </span>
            <ArrowUpRight className="absolute bottom-5 right-1 opacity-0 transition duration-300 group-hover:opacity-100 md:right-5" size={18} />
          </button>
        )
      })}
      <p className="mt-6 text-center text-xs text-ink/38">{t('common.quickView')} · {t('common.openRecord')}</p>
    </div>
  )
}
