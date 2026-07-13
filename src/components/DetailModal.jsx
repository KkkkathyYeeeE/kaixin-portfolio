import { useEffect } from 'react'
import { BarChart3, FileText, Image, Link2, Network, X } from 'lucide-react'
import Tag from './Tag'

const outputIcons = { chart: BarChart3, file: FileText, flow: Network, image: Image }

export default function DetailModal({ item, type, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const closeOnEscape = (event) => event.key === 'Escape' && onClose()
    document.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  if (!item) return null
  const isProject = type === 'project'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/32 p-0 backdrop-blur-xl md:p-6" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <section role="dialog" aria-modal="true" aria-labelledby="detail-title" className="modal-enter glass-panel h-full w-full overflow-y-auto shadow-[0_50px_140px_rgba(22,34,47,.28)] md:h-[calc(100vh-48px)] md:max-w-6xl md:rounded-[32px]">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/65 bg-white/60 px-6 py-4 backdrop-blur-2xl md:px-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">{isProject ? 'Project archive' : 'Experience record'}</p>
          <button type="button" onClick={onClose} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/80 bg-white/65 shadow-soft transition hover:rotate-90 hover:bg-ink hover:text-white" aria-label="Close details"><X size={18} /></button>
        </div>

        <div className="px-6 py-10 md:px-12 md:py-14 lg:px-16">
          <p className="mb-3 text-sm text-moss">{isProject ? `Project ${item.index}` : `${item.date} · ${item.location}`}</p>
          <h2 id="detail-title" className="max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">{isProject ? item.title : item.company}</h2>
          {!isProject && <p className="mt-3 text-lg text-ink/55">{item.role}</p>}
          <p className="mt-7 max-w-2xl text-base leading-7 text-ink/65">{isProject ? item.shortSummary : item.summary}</p>

          <div className="mt-10 grid gap-8 border-t border-line pt-10 md:grid-cols-2">
            <DetailBlock title={isProject ? 'Overview' : 'Main responsibilities'} text={isProject ? item.overview : item.details} />
            <DetailBlock title={isProject ? 'What I did' : 'Reflection'} text={isProject ? item.whatIDid : item.reflection} />
          </div>

          <div className="mt-10">
            <h3 className="detail-heading">{isProject ? 'Tools used' : 'Related skills'}</h3>
            <div className="mt-4 flex flex-wrap gap-2">{(isProject ? item.tools : item.skills).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
          </div>

          <div className="mt-10">
            <h3 className="detail-heading">{isProject ? 'Outputs & source files' : 'Evidence & media'}</h3>
            <p className="mt-2 text-xs text-ink/45">Placeholder paths are ready to be replaced with your real files.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {isProject
                ? item.outputs.map((output) => {
                    const Icon = outputIcons[output.type] || Link2
                    return <a key={output.label} href={output.href} target="_blank" rel="noopener noreferrer" className="group flex min-h-32 flex-col justify-between rounded-2xl border border-line bg-white/70 p-5 transition hover:-translate-y-0.5 hover:border-moss"><Icon size={24} className="text-moss" /><span className="mt-6 flex items-center justify-between text-sm font-semibold text-ink">{output.label}<Link2 size={14} className="opacity-40 transition group-hover:opacity-100" /></span></a>
                  })
                : item.evidence.map((evidence) => <div key={evidence} className="flex min-h-28 flex-col justify-between rounded-2xl border border-dashed border-line bg-white/45 p-5"><Image size={23} className="text-moss" /><span className="mt-5 text-sm font-semibold text-ink">{evidence} placeholder</span></div>)}
            </div>
          </div>

          {isProject && <div className="mt-10 rounded-2xl bg-moss p-6 text-white"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/50">What I learned</p><p className="mt-3 leading-7 text-white/85">{item.learned}</p></div>}
        </div>
      </section>
    </div>
  )
}

function DetailBlock({ title, text }) {
  return <div><h3 className="detail-heading">{title}</h3><p className="mt-3 text-sm leading-7 text-ink/60">{text}</p></div>
}
