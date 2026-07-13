import { ExternalLink, FileCode2, FileText, Image, Lock, Play, Presentation } from 'lucide-react'
import Tag from '../Tag'
import { StoryHeading } from './TimelineMapSection'
import { useLanguage } from '../../i18n/LanguageContext'

const archiveIcons = { photo: Image, pdf: FileText, presentation: Presentation, video: Play, code: FileCode2, report: FileText, certificate: FileText, link: ExternalLink }

export default function ArchiveSection({ archives, selectedNode, unlockedItems }) {
  const { t, localize } = useLanguage()
  return (
    <section className="story-section" id="archive">
      <StoryHeading index="03" eyebrow={t('story.archiveEyebrow')} title={t('story.archiveTitle')} description={t('story.archiveDescription', undefined, { title: localize(selectedNode.title) })} />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {archives.map((item) => <ArchiveCard key={item.id} item={item} unlocked={unlockedItems.includes(item.id)} />)}
      </div>
    </section>
  )
}

function ArchiveCard({ item, unlocked }) {
  const { t, localize, localizeList } = useLanguage()
  const Icon = archiveIcons[item.type] || FileText
  const locked = (item.requiresUnlock && !unlocked) || item.visibility === 'private'
  if (locked) return <article className="flex min-h-[350px] items-center justify-center rounded-[26px] border border-dashed border-line bg-white/35 p-7 text-center"><div><Lock className="mx-auto text-ink/35" /><p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">{t('story.archiveLocked')}</p><p className="mt-2 text-sm text-ink/35">{t('story.unlockArchive')}</p></div></article>

  return (
    <article className="group flex min-h-[350px] flex-col overflow-hidden rounded-[26px] border border-line bg-white/75 transition duration-300 hover:-translate-y-1 hover:shadow-soft">
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-moss/15 via-sage/25 to-clay/20">
        <div className="placeholder-grid absolute inset-0 opacity-25" />
        <Icon size={38} strokeWidth={1.2} className="relative text-moss" />
        <span className="absolute bottom-4 left-4 rounded-full border border-white/60 bg-white/60 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.16em] text-ink/50">{t('common.filePlaceholder')}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3"><span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-clay">{item.type}</span><span className="text-[9px] uppercase tracking-wider text-ink/35">{item.visibility}</span></div>
        <h3 className="mt-3 font-display text-2xl leading-tight text-ink">{localize(item.title)}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-ink/55">{item.visibility === 'soft-private' ? t('story.limitedPreview') : localize(item.description)}</p>
        <div className="mt-5 flex flex-wrap gap-2">{localizeList(item.relatedSkillTags).slice(0, 3).map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
        {item.link ? <a href={item.link} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold text-ink transition hover:text-moss">{t('common.viewPlaceholder')} <ExternalLink size={14} /></a> : <p className="mt-5 border-t border-line pt-4 text-xs text-ink/35">{t('common.replaceFile')}</p>}
      </div>
    </article>
  )
}
