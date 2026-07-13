import { ArrowUpRight, BarChart3, FileText, Network } from 'lucide-react'
import Tag from './Tag'
import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

const icons = { chart: BarChart3, file: FileText, flow: Network, image: ArrowUpRight }

const visualStyles = [
  'from-[#bdd9e8] via-[#dcebf2] to-[#b8cfca]',
  'from-[#d9cee8] via-[#eef0f7] to-[#bdcfdf]',
  'from-[#edcfc3] via-[#f2e4d9] to-[#ccd9c8]',
]

export default function ProjectShowcase({ projects, onOpen, onExplore }) {
  const { language, t } = useLanguage()

  return (
    <div className="project-deck mt-14">
      {projects.map((project, index) => {
        const title = portfolioText(`projects.${project.id}.title`, language, project.title)
        const summary = portfolioText(`projects.${project.id}.summary`, language, project.shortSummary)
        const PreviewIcon = icons[project.outputs[0].type] || ArrowUpRight

        return (
          <article
            key={project.id}
            className="project-deck-step"
            style={{ '--deck-index': index }}
          >
            <div className="project-showcase-card glass-panel group">
              <button
                type="button"
                onClick={() => onOpen(project)}
                className="grid h-full w-full text-left lg:grid-cols-[0.92fr_1.08fr]"
                aria-label={`${t('common.quickDetails')}: ${title}`}
              >
                <div className="flex flex-col justify-between p-7 md:p-10 lg:p-12">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/42">
                      {t('common.featuredProject')} · {project.index}
                    </span>
                    <span className="rounded-full border border-ink/10 px-3 py-1 text-[10px] text-ink/45">{t('common.archive')}</span>
                  </div>
                  <div className="py-14 lg:py-8">
                    <h3 className="max-w-xl font-display text-[clamp(2.25rem,4.4vw,4.8rem)] font-medium leading-[0.98] tracking-[-0.05em] text-ink">{title}</h3>
                    <p className="mt-6 max-w-lg text-sm leading-7 text-ink/58 md:text-base">{summary}</p>
                  </div>
                  <div>
                    <div className="flex flex-wrap gap-2">{project.tags.slice(0, 4).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                    <span className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      {t('common.quickDetails')} <ArrowUpRight size={17} className="transition duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                <div className={`showcase-visual relative m-3 min-h-[380px] overflow-hidden rounded-[25px] bg-gradient-to-br ${visualStyles[index % visualStyles.length]} md:m-5 lg:min-h-0`}>
                  <div className="showcase-grid absolute inset-0 opacity-50" />
                  <div className="absolute inset-x-[12%] top-[14%] h-[62%] rounded-[28px] border border-white/70 bg-white/38 shadow-[0_30px_80px_rgba(43,69,88,.16)] backdrop-blur-xl transition duration-700 group-hover:-translate-y-2 group-hover:rotate-[-1deg]">
                    <div className="flex items-center gap-1.5 border-b border-white/60 px-5 py-4">
                      <i className="h-2 w-2 rounded-full bg-white/90" /><i className="h-2 w-2 rounded-full bg-white/60" /><i className="h-2 w-2 rounded-full bg-white/40" />
                    </div>
                    <div className="grid h-[calc(100%-49px)] place-items-center">
                      <PreviewIcon size={74} strokeWidth={1} className="text-ink/58" />
                    </div>
                  </div>
                  <div className="absolute bottom-[10%] left-[8%] rounded-2xl border border-white/70 bg-white/55 px-5 py-4 shadow-soft backdrop-blur-xl">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-ink/40">{t('common.output')}</p>
                    <p className="mt-1 text-sm font-semibold text-ink">{project.outputs[0].label}</p>
                  </div>
                  <span className="absolute bottom-[9%] right-[8%] font-display text-[6rem] leading-none tracking-[-0.08em] text-white/55 md:text-[8rem]">{project.index}</span>
                </div>
              </button>
              <button type="button" onClick={() => onExplore(project.chapterId)} className="absolute bottom-8 right-8 z-10 hidden rounded-full border border-white/70 bg-white/60 px-4 py-2 text-xs font-semibold text-ink shadow-soft backdrop-blur-xl transition hover:bg-white lg:block">
                {t('common.enterStory')} ↗
              </button>
            </div>
          </article>
        )
      })}
    </div>
  )
}
