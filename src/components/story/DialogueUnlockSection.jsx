import { ArrowDownRight, Check, MessageCircle, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext'

export default function DialogueUnlockSection({ dialogue, onUnlock }) {
  const { t, localize } = useLanguage()
  const [response, setResponse] = useState(null)
  const [selected, setSelected] = useState(null)
  const step = dialogue[0]

  const choose = (choice, index) => {
    setSelected(index)
    setResponse(choice.response)
    onUnlock(choice.unlocks || [], choice.targetSection)
  }

  return (
    <section className="story-section bg-ink text-white" id="dialogue">
      <div className="site-container"><div className="mb-10 grid gap-5 md:grid-cols-[0.6fr_1.4fr] md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#efb59d]">04 · {t('story.dialogueEyebrow')}</p><h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">{t('story.dialogueTitle')}</h2></div><p className="max-w-2xl text-sm leading-7 text-white/50">{t('story.dialogueDescription')}</p></div>
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-7"><p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#efb59d]"><Sparkles size={13} /> {t('story.system')}</p><p className="mt-5 font-display text-3xl leading-tight">{localize(step.text)}</p><div className="mt-8 space-y-3">{step.choices?.map((choice, index) => <button key={`${index}-${localize(choice.label)}`} type="button" onClick={() => choose(choice, index)} className={`flex w-full items-center justify-between rounded-2xl border px-5 py-4 text-left text-sm font-semibold transition ${selected === index ? 'border-clay bg-clay text-white' : 'border-white/10 bg-white/[0.04] text-white/70 hover:border-white/30 hover:bg-white/[0.08]'}`}><span>{localize(choice.label)}</span>{selected === index ? <Check size={16} /> : <ArrowDownRight size={16} />}</button>)}</div></div>
        <div className="relative flex min-h-80 items-center justify-center overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#243731] to-[#17201f] p-8"><div className="story-map-grid absolute inset-0 opacity-20" /><div className="relative max-w-xl text-center"><span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-[#efb59d]"><MessageCircle size={23} /></span><p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-white/35">{t('story.unlockedResponse')}</p><p className="mt-4 font-display text-2xl leading-9 text-white/85">{response ? localize(response) : t('story.chooseRoute')}</p></div></div>
      </div></div>
    </section>
  )
}
