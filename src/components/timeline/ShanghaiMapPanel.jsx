import { MapPin } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function ShanghaiMapPanel({ nodes, pins, activeId, onSelect, title, stage }) {
  const { localize } = useLanguage()
  const active = nodes.find((node) => node.id === activeId) || nodes[0]
  const activePins = new Set(active.mapFocus)

  const selectPin = (pinId) => {
    const related = nodes.find((node) => node.mapFocus.includes(pinId))
    if (related) onSelect(related.id)
  }

  return (
    <div className="glass-panel overflow-hidden">
      <div className="relative h-[500px] overflow-hidden bg-gradient-to-br from-[#dff1fb]/80 via-[#f9f4fc]/70 to-[#fbe9e1]/55">
        <div className="timeline-map-grid absolute inset-0 opacity-45" />
        <div className="liquid-orb liquid-orb-blue" /><div className="liquid-orb liquid-orb-pink" />
        <svg viewBox="0 0 700 500" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M575 -20 C500 70, 650 125, 560 220 S470 350, 610 530" fill="none" stroke="rgba(92,166,203,.28)" strokeWidth="54" strokeLinecap="round" />
          <path d="M575 -20 C500 70, 650 125, 560 220 S470 350, 610 530" fill="none" stroke="rgba(255,255,255,.62)" strokeWidth="2" strokeDasharray="7 10" />
          <text x="585" y="235" fill="rgba(42,86,116,.42)" fontSize="11" transform="rotate(72 585 235)">HUANGPU RIVER · 黄浦江</text>
          <path d="M120 390 C180 335, 235 270, 294 240" fill="none" stroke={active.routeType === 'commute' ? '#5a91b7' : 'rgba(90,145,183,.22)'} strokeWidth={active.routeType === 'commute' ? '5' : '2'} strokeDasharray="7 8" strokeLinecap="round" />
          <path d="M294 240 C360 205, 410 160, 469 150" fill="none" stroke={activePins.has('tongji-design-link') ? '#8f7ca8' : 'rgba(143,124,168,.2)'} strokeWidth={activePins.has('tongji-design-link') ? '4' : '2'} strokeDasharray="6 8" />
          <path d="M294 240 C330 260, 355 295, 385 350" fill="none" stroke={activePins.has('graduation-film') ? '#bf8290' : 'rgba(191,130,144,.18)'} strokeWidth={activePins.has('graduation-film') ? '4' : '2'} />
          <circle cx="120" cy="390" r="5" fill={active.routeType === 'commute' ? '#5a91b7' : '#c4d5df'} />
          <text x="72" y="417" fill="rgba(29,29,31,.4)" fontSize="10">COMMUTE START</text>
          <text x="520" y="110" fill="rgba(29,29,31,.35)" fontSize="10">THE BUND · 外滩</text>
        </svg>

        <div className="absolute left-6 top-6 max-w-sm rounded-[20px] bg-white/58 p-5 backdrop-blur-xl"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">{localize(title)}</p><h3 className="mt-2 text-xl font-semibold text-ink">Shanghai · Huangpu District</h3><p className="mt-2 text-xs leading-5 text-ink/50">{localize(stage.description)}</p></div>

        {pins.map((pin) => {
          const highlighted = activePins.has(pin.id)
          return <button key={pin.id} type="button" onClick={() => selectPin(pin.id)} style={{ left: `${pin.x}%`, top: `${pin.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2 text-left" aria-label={localize(pin.label)}><span className={`flex h-11 w-11 items-center justify-center rounded-full border transition duration-300 ${highlighted ? 'scale-110 border-white bg-moss text-white shadow-[0_12px_30px_rgba(53,111,159,.28)] ring-8 ring-white/35' : 'border-white/80 bg-white/65 text-moss shadow-sm backdrop-blur hover:scale-105'}`}><MapPin size={17} /></span><span className={`mt-2 block w-max max-w-36 rounded-full px-3 py-1.5 text-[9px] font-semibold backdrop-blur ${highlighted ? 'bg-ink/75 text-white' : 'bg-white/60 text-ink/45'}`}>{localize(pin.label)}</span></button>
        })}

        <div className="absolute bottom-5 left-5 right-5 rounded-[22px] border border-white/70 bg-white/66 p-5 shadow-sm backdrop-blur-2xl"><div className="flex flex-col justify-between gap-3 sm:flex-row"><div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">{localize(active.mapRole)}</p><h3 className="mt-2 text-lg font-semibold text-ink">{localize(active.title)}</h3></div><p className="max-w-md text-xs leading-5 text-ink/50">{localize(active.short)}</p></div></div>
      </div>
      <div className="grid gap-px bg-white/55 sm:grid-cols-3">{pins.map((pin) => <div key={pin.id} className={`p-4 ${activePins.has(pin.id) ? 'bg-white/68' : 'bg-white/38'}`}><p className="text-[10px] font-semibold text-ink/60">{localize(pin.label)}</p><p className="mt-1 text-[9px] leading-4 text-ink/35">{localize(pin.address)}</p></div>)}</div>
    </div>
  )
}
