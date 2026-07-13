import { Check } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function CapabilitySummary({ title, intro, capabilities }) {
  const { localize, localizeList } = useLanguage()
  return <section className="pb-28"><div className="rounded-[34px] bg-[#e9f0f5] p-8 md:p-12 lg:p-16"><div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">04 · {localize(title)}</p><h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-ink md:text-5xl">{localize(title)}</h2><p className="mt-5 max-w-lg text-sm leading-7 text-ink/50">{localize(intro)}</p></div><div className="grid gap-3 sm:grid-cols-2">{localizeList(capabilities).map((capability) => <div key={capability} className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-4 text-sm font-medium text-ink shadow-sm"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-moss/10 text-moss"><Check size={14} /></span>{capability}</div>)}</div></div></div></section>
}
