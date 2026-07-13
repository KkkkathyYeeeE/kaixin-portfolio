import { Clock3 } from 'lucide-react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function DayInChapter({ schedule }) {
  const { language, localize } = useLanguage()
  const title = language === 'zh' ? '这一阶段的一天' : 'A Day in This Chapter'
  const note = language === 'zh' ? '示例时间表，后续可替换为真实通勤和校园素材。' : 'Placeholder schedule to be replaced with real commute and school-day material.'
  return <section className="site-container pb-8 pt-20"><div className="glass-panel overflow-hidden p-7 md:p-10"><div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr]"><div><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/65 text-moss shadow-sm"><Clock3 size={19} /></span><h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] text-ink">{title}</h2><p className="mt-3 text-xs leading-5 text-ink/40">{note}</p></div><div className="grid gap-2 sm:grid-cols-5">{schedule.map((item, index) => <div key={item.time} className="glass-card relative rounded-[20px] p-4"><span className="absolute right-3 top-3 text-[9px] text-ink/25">0{index + 1}</span><p className="text-lg font-semibold text-moss">{item.time}</p><p className="mt-5 text-xs font-medium leading-5 text-ink/60">{localize(item.label)}</p></div>)}</div></div></div></section>
}
