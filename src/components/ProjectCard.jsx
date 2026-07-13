import { ArrowUpRight, BarChart3, FileText, Network } from 'lucide-react'
import Tag from './Tag'
import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

const icons = { chart: BarChart3, file: FileText, flow: Network, image: ArrowUpRight }

export default function ProjectCard({ project, onOpen, onExplore }) {
  const { language, t } = useLanguage()
  const title = portfolioText(`projects.${project.id}.title`, language, project.title)
  const summary = portfolioText(`projects.${project.id}.summary`, language, project.shortSummary)
  const PreviewIcon = icons[project.outputs[0].type]
  const accent = project.accent === 'clay' ? 'bg-[#7d9bb0]' : project.accent === 'ink' ? 'bg-ink' : 'bg-[#6f8fa8]'

  return (
    <article className="glass-card group flex h-full flex-col overflow-hidden rounded-[30px] transition duration-500 hover:-translate-y-1">
      <button type="button" onClick={() => onExplore(project.chapterId)} className="relative h-56 overflow-hidden text-left" aria-label={`${t('common.enterStory')}: ${title}`}>
        <div className={`absolute inset-0 ${accent} opacity-90`} />
        <div className="placeholder-grid absolute inset-0 opacity-30" />
        <span className="absolute left-6 top-5 font-display text-5xl text-white/35">{project.index}</span>
        <PreviewIcon className="absolute bottom-6 right-6 text-white/80 transition-transform duration-500 group-hover:scale-110" size={46} strokeWidth={1.2} />
        <span className="absolute bottom-6 left-6 rounded-full border border-white/25 bg-black/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-white/80">{t('common.replaceThumbnail')}</span>
      </button>
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-moss">{t('common.featuredProject')}</p>
        <h3 className="font-display text-2xl leading-tight text-ink">{title}</h3>
        <p className="mt-4 flex-1 text-sm leading-6 text-ink/60">{summary}</p>
        <div className="mt-5 flex flex-wrap gap-2">{project.tags.slice(0, 3).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-line pt-5"><button type="button" onClick={() => onOpen(project)} className="text-xs font-semibold text-ink/50 transition hover:text-ink">{t('common.quickDetails')}</button><button type="button" onClick={() => onExplore(project.chapterId)} className="flex items-center gap-2 text-sm font-semibold text-ink">{t('common.enterStory')} <ArrowUpRight size={17} className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" /></button></div>
      </div>
    </article>
  )
}
