import { Camera, Cuboid, FileText, Film, Mic2, MonitorPlay } from 'lucide-react'
import Tag from '../Tag'
import { useLanguage } from '../../i18n/LanguageContext'

export default function StageMomentsSection({ moments, title, intro, reflectionLabel, imagePlaceholder, activeId, onSelect }) {
  const { localize, localizeList } = useLanguage()
  const activeMoment = moments.find((moment) => moment.id === activeId) || moments[0]
  return (
    <section className="py-24 lg:py-32">
      <div className="mb-12 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">03 · {localize(title)}</p><h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-ink md:text-6xl">{localize(title)}</h2><p className="mt-5 text-base leading-7 text-ink/50">{localize(intro)}</p></div>
      <div className="mb-5 flex flex-wrap gap-2">{moments.map((moment, index) => <button key={moment.id} type="button" onClick={() => onSelect(moment.id)} className={`glass-pill rounded-full px-3 py-2 text-[10px] font-semibold transition ${moment.id === activeId ? 'bg-ink text-white' : 'text-ink/45 hover:text-ink'}`}>0{index + 1} · {localize(moment.title)}</button>)}</div>
      <article className="glass-panel grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
        <MomentVisual type={activeMoment.visual} image={activeMoment.image} placeholder={localize(imagePlaceholder)} />
        <div className="p-7 md:p-10"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">{localize(activeMoment.date)}</p><h3 className="mt-3 text-2xl font-semibold tracking-[-0.02em] text-ink">{localize(activeMoment.title)}</h3><p className="mt-5 text-sm leading-7 text-ink/60">{localize(activeMoment.event)}</p><div className="mt-7 rounded-[20px] bg-white/55 p-5"><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/35">{localize(reflectionLabel)}</p><p className="mt-3 text-sm leading-6 text-ink/52">{localize(activeMoment.reflection)}</p></div><div className="mt-6 flex flex-wrap gap-2">{localizeList(activeMoment.tags).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div></div>
      </article>
    </section>
  )
}

function MomentVisual({ type, image, placeholder }) {
  if (image && !image.includes('placeholder')) return <div className="relative min-h-72 overflow-hidden lg:min-h-full"><img src={image} alt="Selected stage" className="absolute inset-0 h-full w-full object-cover" /></div>
  if (type === 'paper') return <div className="relative h-64 overflow-hidden bg-[#e8e4dc]"><div className="absolute left-8 top-8 h-48 w-36 -rotate-3 rounded-sm bg-white p-4 shadow-lg"><div className="h-2 w-16 rounded bg-ink/15" /><div className="mt-5 space-y-3">{[1,2,3,4,5].map((item) => <div key={item} className="h-px bg-[#9fb4c4]" />)}</div><FileText className="absolute bottom-4 right-4 text-moss/40" size={22} /></div><div className="absolute bottom-7 right-7 w-40 rotate-2 rounded-lg border border-white/60 bg-white/75 p-4 backdrop-blur"><p className="text-[9px] uppercase tracking-wider text-ink/35">Mock exam / notes</p><p className="mt-2 text-xs font-medium text-ink/65">{placeholder}</p></div></div>
  if (type === 'maker') return <div className="relative h-64 overflow-hidden bg-[#dfe8ee]"><div className="timeline-map-grid absolute inset-0 opacity-50" /><div className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 rotate-6 items-center justify-center rounded-[24px] border border-white/70 bg-white/60 shadow-soft backdrop-blur"><Cuboid size={54} strokeWidth={1.1} className="text-moss" /></div><div className="absolute bottom-5 left-5 rounded-full bg-white/75 px-4 py-2 text-[10px] font-medium text-ink/55 backdrop-blur">3D model · presentation · Fablab</div></div>
  return <div className="relative h-64 overflow-hidden bg-[#111820]"><div className="absolute left-7 right-7 top-7 h-36 rounded-xl border border-white/10 bg-gradient-to-br from-[#304657] to-[#18222c] p-4 shadow-2xl"><div className="flex items-center justify-between text-white/40"><span className="text-[9px] uppercase tracking-widest">Graduation film</span><MonitorPlay size={15} /></div><div className="mt-6 grid grid-cols-3 gap-2"><div className="h-14 rounded bg-white/10" /><div className="h-14 rounded bg-[#6f8fa8]/35" /><div className="h-14 rounded bg-white/10" /></div></div><div className="absolute bottom-5 left-7 right-7"><div className="mb-3 flex gap-2 text-white/40"><Camera size={13} /><Mic2 size={13} /><Film size={13} /></div><div className="flex h-8 gap-1 rounded bg-white/5 p-1">{[20,14,28,11,24].map((width,index) => <span key={index} style={{width:`${width}%`}} className={`rounded-sm ${index % 2 ? 'bg-[#6f8fa8]' : 'bg-white/20'}`} />)}</div></div></div>
}
