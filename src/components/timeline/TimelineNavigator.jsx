import { Check, Clock3 } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function TimelineNavigator({ stages, selectedId, onSelect, label, comingLabel }) {
  const { localize } = useLanguage()
  return (
    <section className="mt-12">
      <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">{localize(label)}</p>
      <div className="relative overflow-x-auto pb-4">
        <div className="absolute left-5 right-5 top-[21px] h-px bg-line" />
        <div className="relative flex min-w-max gap-3">
          {stages.map((stage, index) => {
            const active = stage.id === selectedId
            const complete = stage.status === 'complete'
            return <button key={stage.id} type="button" onClick={() => onSelect(stage.id)} aria-pressed={active} className={`glass-card w-48 rounded-[24px] p-4 text-left transition duration-300 ${active ? 'ring-1 ring-moss/60' : 'hover:-translate-y-0.5 hover:bg-white/72'}`}>
              <span className={`relative z-[1] flex h-11 w-11 items-center justify-center rounded-full border text-xs font-semibold ${active ? 'border-moss bg-moss text-white' : complete ? 'border-[#9fb9cf] bg-[#edf4f9] text-moss' : 'border-line bg-paper text-ink/35'}`}>{complete ? <Check size={15} /> : String(index + 1).padStart(2, '0')}</span>
              <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/35">{stage.years}</p>
              <h3 className="mt-2 text-sm font-semibold leading-5 text-ink">{localize(stage.title)}</h3>
              <p className="mt-2 text-xs text-ink/40">{localize(stage.location)}</p>
              {!complete && <p className="mt-4 flex items-center gap-1.5 text-[10px] font-medium text-ink/35"><Clock3 size={11} /> {localize(comingLabel)}</p>}
            </button>
          })}
        </div>
      </div>
    </section>
  )
}
