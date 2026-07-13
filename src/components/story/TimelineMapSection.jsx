import { Compass, Info, MapPin } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function TimelineMapSection({ chapter, selectedNode, onSelectNode }) {
  const { t, localize } = useLanguage()
  const selectedIndex = chapter.timelineNodes.findIndex((node) => node.id === selectedNode.id)
  const pinPositions = ['left-[22%] top-[64%]', 'left-[48%] top-[38%]', 'left-[72%] top-[24%]']

  return (
    <section className="story-section" id="timeline">
      <StoryHeading index="01" eyebrow={t('story.timelineEyebrow')} title={t('story.timelineTitle')} description={t('story.timelineDescription')} />
      <div className="grid gap-6 lg:grid-cols-[0.88fr_1.12fr]">
        <div className="rounded-[28px] border border-line bg-white/65 p-5 md:p-7">
          <div className="relative space-y-3 before:absolute before:bottom-7 before:left-[17px] before:top-7 before:w-px before:bg-line">
            {chapter.timelineNodes.map((node, index) => {
              const active = node.id === selectedNode.id
              return (
                <button key={node.id} type="button" onClick={() => onSelectNode(node)} aria-pressed={active} className={`relative z-[1] w-full rounded-2xl border p-5 text-left transition duration-300 ${active ? 'border-moss bg-moss text-white shadow-soft' : 'border-transparent bg-paper/70 text-ink hover:border-line hover:bg-white'}`}>
                  <div className="flex gap-4">
                    <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-xs font-semibold ${active ? 'border-white/25 bg-white/10' : 'border-line bg-white text-moss'}`}>{index + 1}</span>
                    <div><p className={`text-[10px] font-semibold uppercase tracking-[0.18em] ${active ? 'text-white/50' : 'text-clay'}`}>{node.date} · {localize(node.locationLabel)}</p><h3 className="mt-2 font-display text-xl">{localize(node.title)}</h3><p className={`mt-2 text-sm leading-6 ${active ? 'text-white/65' : 'text-ink/55'}`}>{localize(node.shortStory)}</p><p className={`mt-3 text-xs font-medium ${active ? 'text-[#d5e0d7]' : 'text-moss'}`}>{t('story.growthPoint')} — {localize(node.growthPoint)}</p></div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="sticky top-6 h-fit overflow-hidden rounded-[30px] border border-line bg-white p-5 text-ink shadow-soft md:p-8">
          <div className="relative h-[360px] overflow-hidden rounded-[22px] border border-line bg-gradient-to-br from-[#eef4f8] via-white to-[#e5edf3]">
            <div className="timeline-map-grid absolute inset-0 opacity-60" />
            <svg viewBox="0 0 700 420" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true"><path d="M35 335 C165 285, 195 360, 290 245 S430 145, 655 78" fill="none" stroke="#d5b39d" strokeWidth="2" strokeDasharray="7 10" /><path d="M60 90 C180 130, 235 80, 345 155 S545 245, 660 185" fill="none" stroke="#8fa69b" strokeWidth="1" /></svg>
            {chapter.timelineNodes.map((node, index) => <button key={node.id} type="button" onClick={() => onSelectNode(node)} aria-label={`${t('story.pseudoMap')}: ${localize(node.title)}`} className={`absolute ${pinPositions[index] || pinPositions[2]} flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition ${node.id === selectedNode.id ? 'scale-125 border-white bg-moss text-white shadow-[0_0_0_10px_rgba(53,111,159,.12)]' : 'border-white bg-white text-moss shadow-sm hover:scale-110'}`}><MapPin size={15} /></button>)}
            <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white bg-white/75 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-ink/40 backdrop-blur"><Compass size={13} /> {t('story.pseudoMap')} · {selectedIndex + 1}</div>
          </div>
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            <div><p className="text-[10px] uppercase tracking-[0.2em] text-ink/35">{t('story.currentLocation')}</p><h3 className="mt-2 font-display text-2xl font-semibold">{localize(selectedNode.locationLabel)}</h3><p className="mt-3 text-sm text-ink/45">{t('story.role')}: <span className="text-ink/75">{localize(selectedNode.roleAtThisPoint)}</span></p></div>
            <div className="rounded-2xl bg-paper p-4"><p className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-moss"><Info size={12} /> {t('story.hiddenMemory')}</p><p className="mt-3 text-sm leading-6 text-ink/50">{localize(selectedNode.hiddenMemory)}</p></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function StoryHeading({ index, eyebrow, title, description }) {
  return <div className="mb-10 grid gap-5 md:grid-cols-[0.6fr_1.4fr] md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-moss">{index} · {eyebrow}</p><h2 className="mt-4 font-display text-4xl leading-tight text-ink md:text-5xl">{title}</h2></div><p className="max-w-2xl text-sm leading-7 text-ink/55">{description}</p></div>
}
