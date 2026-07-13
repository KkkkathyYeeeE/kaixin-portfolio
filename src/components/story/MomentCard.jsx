import { Image as ImageIcon, Lock, MapPin, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import Tag from '../Tag'
import { useLanguage } from '../../i18n/LanguageContext'

export default function MomentCard({ moment, unlocked }) {
  const { t, localize, localizeList } = useLanguage()
  if (moment.requiresUnlock && !unlocked) return <LockedCard label={t('story.memoryLocked')} text={t('story.unlockMemory')} />
  if (moment.visibility === 'private') return <LockedCard label={t('story.memoryLocked')} text={t('story.privateMemory')} />
  const softPrivate = moment.visibility === 'soft-private'

  return (
    <article className="overflow-hidden rounded-[26px] border border-line bg-white/75 shadow-sm">
      <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5">
        <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-clay">{moment.date}</p>{moment.location && <p className="mt-2 flex items-center gap-1.5 text-xs text-ink/45"><MapPin size={12} />{localize(moment.location)}</p>}</div>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider ${softPrivate ? 'bg-clay/10 text-clay' : 'bg-moss/10 text-moss'}`}>{softPrivate ? <Lock size={11} /> : <ShieldCheck size={11} />}{softPrivate ? t('story.softPrivate') : t('story.public')}</span>
      </div>
      <div className="p-6">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/35">{t('story.originalMoment')}</p>
        {softPrivate ? <div className="mt-3 rounded-xl bg-paper p-4"><p className="text-sm font-medium text-ink/65">{t('story.softPrivateMemory')}</p><p className="mt-1 text-xs leading-5 text-ink/45">{t('story.softPrivatePreview')}</p></div> : <p className="mt-3 font-display text-xl leading-8 text-ink">“{localize(moment.originalText)}”</p>}
        <div className="mt-5 grid gap-2 sm:grid-cols-2">{moment.images.map((image, index) => <MomentImage key={`${image}-${index}`} src={image} blur={softPrivate || moment.blurPreview} />)}</div>
        <div className="mt-6 border-t border-line pt-6"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-moss">{t('story.lookingBackNow')}</p><p className="mt-3 text-sm leading-7 text-ink/60">{localize(moment.currentReflection)}</p></div>
        <div className="mt-5 flex flex-wrap gap-2">{localizeList(moment.growthTags).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
      </div>
    </article>
  )
}

function MomentImage({ src, blur }) {
  const [failed, setFailed] = useState(false)
  const { t } = useLanguage()
  const isPlaceholder = src.includes('placeholder')
  return <div className={`relative flex min-h-36 overflow-hidden rounded-2xl border border-dashed border-line bg-gradient-to-br from-[#e5e1d7] to-[#d2ddd5] ${blur ? 'after:absolute after:inset-0 after:backdrop-blur-md after:content-[\"\"]' : ''}`}>{!failed && !isPlaceholder && <img src={src} alt="Memory" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover" />}{(isPlaceholder || failed) && <div className="relative z-[1] m-auto px-4 text-center"><ImageIcon className="mx-auto text-moss/55" size={24} /><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-ink/45">{t('story.imagePlaceholder')}</p><p className="mt-1 text-[10px] text-ink/30">{t('story.replaceWechat')}</p></div>}</div>
}

function LockedCard({ label, text }) {
  return <article className="flex min-h-64 items-center justify-center rounded-[26px] border border-dashed border-line bg-white/35 p-7 text-center"><div><span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-ink/5 text-ink/45"><Lock size={20} /></span><p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink/50">{label}</p><p className="mt-2 text-sm text-ink/40">{text}</p></div></article>
}
