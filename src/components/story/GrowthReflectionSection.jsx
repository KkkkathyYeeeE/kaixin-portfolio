import { ArrowLeft, Eye, ShieldCheck } from 'lucide-react'
import Tag from '../Tag'
import { StoryHeading } from './TimelineMapSection'
import { useLanguage } from '../../i18n/LanguageContext'

export default function GrowthReflectionSection({ chapter, onBack }) {
  const { t, localize, localizeList } = useLanguage()
  return (
    <section className="story-section" id="reflection">
      <StoryHeading index="05" eyebrow={t('story.reflectionEyebrow')} title={t('story.reflectionTitle')} description={t('story.reflectionDescription')} />
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
        <blockquote className="rounded-[30px] bg-clay p-8 text-white md:p-12"><p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">{t('story.lookingBack')}</p><p className="mt-6 font-display text-3xl leading-[1.35] md:text-4xl">“{localize(chapter.hero.currentReflection)}”</p><div className="mt-8 flex flex-wrap gap-2">{localizeList(chapter.growthKeywords).map((keyword) => <Tag key={keyword} light>{keyword}</Tag>)}</div></blockquote>
        <div className="flex flex-col justify-between rounded-[30px] border border-line bg-white/65 p-8"><div><div className="flex h-11 w-11 items-center justify-center rounded-full bg-moss/10 text-moss"><ShieldCheck size={20} /></div><p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-moss">{t('story.privacyNote')}</p><p className="mt-3 text-sm leading-7 text-ink/55">{chapter.privacy.allowRecruiterView ? t('story.recruiterAllowed') : t('story.recruiterDisabled')}</p>{chapter.privacy.notesForMe && <p className="mt-4 rounded-xl bg-paper p-4 text-xs leading-5 text-ink/45">{t('story.editorNote')}: {localize(chapter.privacy.notesForMe)}</p>}</div><button type="button" onClick={onBack} className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-moss"><ArrowLeft size={15} /> {t('story.returnPortfolio')}</button></div>
      </div>
    </section>
  )
}
