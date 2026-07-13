import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft } from 'lucide-react'
import { getStoryChapter, storyChapters } from '../../data/storyChapters'
import ArchiveSection from './ArchiveSection'
import GrowthReflectionSection from './GrowthReflectionSection'
import MemoryFeedSection from './MemoryFeedSection'
import StoryHero from './StoryHero'
import TimelineMapSection from './TimelineMapSection'
import { useLanguage } from '../../i18n/LanguageContext'

export default function StoryLayerPage({ chapterId, onBack, onChangeChapter }) {
  const { t, localize } = useLanguage()
  const chapter = getStoryChapter(chapterId) || storyChapters[0]
  const [selectedNodeId, setSelectedNodeId] = useState(chapter.timelineNodes[0].id)

  useEffect(() => {
    setSelectedNodeId(chapter.timelineNodes[0].id)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [chapter.id])

  const selectedNode = chapter.timelineNodes.find((node) => node.id === selectedNodeId) || chapter.timelineNodes[0]
  const visibleMoments = useMemo(() => {
    const related = new Set(selectedNode.relatedMomentIds || [])
    const filtered = chapter.moments.filter((moment) => related.has(moment.id))
    return filtered.length ? filtered : chapter.moments
  }, [chapter, selectedNode])
  const visibleArchives = useMemo(() => {
    const related = new Set(selectedNode.relatedArchiveIds || [])
    const filtered = chapter.archives.filter((item) => related.has(item.id))
    return filtered.length ? filtered : chapter.archives
  }, [chapter, selectedNode])

  const availableItems = [...chapter.moments.map((item) => item.id), ...chapter.archives.map((item) => item.id)]

  return (
    <div className="liquid-page-bg min-h-screen overflow-x-hidden text-ink">
      <StoryHero chapter={chapter} onBack={onBack} />
      <div className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-xl">
        <div className="site-container flex min-h-16 items-center gap-4 overflow-x-auto py-3">
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/35">{t('story.switchChapter')}</span>
          {storyChapters.map((item) => <button key={item.id} type="button" onClick={() => onChangeChapter(item.id)} className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition ${item.id === chapter.id ? 'bg-ink text-white' : 'border border-line bg-white/55 text-ink/60 hover:border-ink'}`}>{localize(item.shortTitle)}</button>)}
        </div>
      </div>
      <main>
        <div className="site-container"><TimelineMapSection chapter={chapter} selectedNode={selectedNode} onSelectNode={(node) => setSelectedNodeId(node.id)} /></div>
        <MemoryFeedSection moments={visibleMoments} selectedNode={selectedNode} unlockedItems={availableItems} />
        <div className="site-container"><ArchiveSection archives={visibleArchives} selectedNode={selectedNode} unlockedItems={availableItems} /></div>
        <div className="site-container"><GrowthReflectionSection chapter={chapter} onBack={onBack} /></div>
      </main>
      <footer className="bg-ink py-7 text-white/45"><div className="site-container flex items-center justify-between text-xs"><p>Kaixin Ye · {t('story.layer')}</p><button type="button" onClick={onBack} className="inline-flex items-center gap-2 transition hover:text-white"><ArrowLeft size={13} /> {t('story.backResume')}</button></div></footer>
    </div>
  )
}
