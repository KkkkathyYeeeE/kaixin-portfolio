import { MapPin } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'
import { growthTimelineCopy } from '../../data/growthTimeline'

const mapPositions = {
  shanghai: { x: '64%', y: '61%', label: 'Shanghai' },
  warwick: { x: '28%', y: '39%', label: 'Warwick' },
  china: { x: '66%', y: '56%', label: 'China' },
  'cross-cultural': { x: '48%', y: '48%', label: 'UK ↔ China' },
}

export default function JourneyMapPanel({ stage }) {
  const { localize, localizeList } = useLanguage()
  const point = mapPositions[stage.mapType] || mapPositions.shanghai
  return <section className="mt-10 grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
    <div className="glass-panel relative min-h-[360px] overflow-hidden p-6 md:p-8">
      <div className="liquid-orb liquid-orb-blue" />
      <div className="liquid-orb liquid-orb-pink" />
      <div className="timeline-map-grid absolute inset-0 opacity-35" />
      <svg viewBox="0 0 700 360" className="absolute inset-0 h-full w-full opacity-45" aria-hidden="true"><path d="M60 250 C170 150, 255 245, 350 140 S520 70, 660 180" fill="none" stroke="#7da9c5" strokeWidth="2" strokeDasharray="8 10" /><path d="M55 110 C165 170, 275 75, 390 155 S565 245, 665 115" fill="none" stroke="#d7b5c8" strokeWidth="18" strokeLinecap="round" opacity=".25" /></svg>
      <div className="absolute left-7 top-7"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/35">{localize(growthTimelineCopy.timelineLocation)}</p><p className="mt-2 text-lg font-semibold text-ink">{point.label}</p></div>
      <div style={{left:point.x,top:point.y}} className="absolute -translate-x-1/2 -translate-y-1/2"><span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/75 text-moss shadow-[0_12px_35px_rgba(53,111,159,.22)] backdrop-blur-xl"><MapPin size={21} /></span><span className="mt-3 block whitespace-nowrap rounded-full bg-white/70 px-3 py-1.5 text-center text-[10px] font-semibold text-ink/55 backdrop-blur">{point.label}</span></div>
      {stage.mapType === 'cross-cultural' && <div className="absolute left-[28%] top-[39%] h-3 w-3 rounded-full bg-moss/55 shadow-[0_0_0_8px_rgba(53,111,159,.1)]" />}
    </div>
    <div className="glass-card rounded-[30px] p-7 md:p-9"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">{localize(growthTimelineCopy.selectedStage)}</p><h2 className="mt-4 text-2xl font-semibold tracking-[-0.02em] text-ink">{localize(stage.title)}</h2><div className="mt-7 space-y-5"><Info label={localize(growthTimelineCopy.when)} value={stage.years} /><Info label={localize(growthTimelineCopy.where)} value={localize(stage.location)} /><Info label={localize(growthTimelineCopy.focus)} value={localize(stage.focus)} /></div><div className="mt-7 rounded-[20px] bg-white/55 p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/35">{localize(growthTimelineCopy.whatChanged)}</p><p className="mt-3 text-sm leading-6 text-ink/60">{localize(stage.change)}</p></div><div className="mt-5 flex flex-wrap gap-2">{localizeList(stage.skills).map((skill) => <span key={skill} className="glass-pill rounded-full px-3 py-1.5 text-[10px] font-medium text-ink/55">{skill}</span>)}</div></div>
  </section>
}

function Info({ label, value }) {
  return <div className="grid grid-cols-[70px_1fr] gap-3 border-b border-white/60 pb-4 last:border-b-0"><span className="text-xs font-medium text-ink/35">{label}</span><span className="text-sm font-medium text-ink/70">{value}</span></div>
}
