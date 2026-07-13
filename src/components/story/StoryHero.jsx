import { ArrowLeft, MapPin } from 'lucide-react'
import Tag from '../Tag'
import LanguageSwitcher from '../LanguageSwitcher'
import { useLanguage } from '../../i18n/LanguageContext'

export default function StoryHero({ chapter, onBack }) {
  const { t, localize, localizeList } = useLanguage()
  return (
    <section className="story-hero relative overflow-hidden bg-[#eef3f7] text-ink">
      <div className="timeline-map-grid absolute inset-0 opacity-35" />
      <div className="absolute -right-32 -top-32 h-[460px] w-[460px] rounded-full bg-white/80 blur-3xl" />
      <div className="absolute bottom-[-15rem] left-[16%] h-[32rem] w-[32rem] rounded-full bg-[#d9e7f1]/70 blur-3xl" />
      <div className="site-container relative min-h-[86vh] py-7 md:py-10">
        <div className="flex items-center justify-between">
          <button type="button" onClick={onBack} className="group inline-flex items-center gap-2 rounded-full border border-line bg-white/65 px-4 py-2.5 text-xs font-semibold text-ink/60 transition hover:bg-white hover:text-ink"><ArrowLeft size={15} className="transition group-hover:-translate-x-1" /> {t('story.backResume')}</button>
          <div className="flex items-center gap-3"><span className="hidden text-sm font-medium text-ink/40 lg:block">{t('story.layer')}</span><LanguageSwitcher compact /></div>
        </div>

        <div className="story-fade grid min-h-[calc(86vh-5rem)] items-center gap-12 py-16 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white bg-white/65 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-moss shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-moss" /> {t('story.unlocked')}
            </div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-ink/35">{chapter.resumeCategory} {t('story.archiveLabel')} · {chapter.dateRange}</p>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-0.05em] md:text-7xl">{localize(chapter.title)}</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/55">{localize(chapter.hero.oneSentenceStory)}</p>
            <div className="mt-8 flex flex-wrap gap-2">{localizeList(chapter.growthKeywords).map((keyword) => <Tag key={keyword}>{keyword}</Tag>)}</div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="relative aspect-square overflow-hidden rounded-full border border-white bg-white/55 p-9 shadow-soft backdrop-blur-xl">
              <div className="absolute inset-8 rounded-full border border-line" />
              <div className="absolute left-1/2 top-1/2 h-[55%] w-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-sage to-[#a9c0d1]" />
              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <MapPin size={34} strokeWidth={1.2} className="text-moss" />
                <p className="mt-5 text-[10px] uppercase tracking-[0.2em] text-ink/35">{t('story.coordinates')}</p>
                <p className="mt-3 font-display text-3xl">{localize(chapter.location.city)}</p>
                <p className="mt-1 text-sm text-ink/45">{localize(chapter.location.country)}</p>
                {chapter.location.coordinates && <p className="mt-5 font-mono text-[10px] tracking-wider text-ink/30">{chapter.location.coordinates.lat.toFixed(2)}° N · {Math.abs(chapter.location.coordinates.lng).toFixed(2)}° W</p>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
