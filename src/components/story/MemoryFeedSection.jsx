import MomentCard from './MomentCard'
import { StoryHeading } from './TimelineMapSection'
import { useLanguage } from '../../i18n/LanguageContext'

export default function MemoryFeedSection({ moments, selectedNode, unlockedItems }) {
  const { t, localize } = useLanguage()
  return (
    <section className="story-section bg-[#edf0f3]" id="memories">
      <div className="site-container"><StoryHeading index="02" eyebrow={t('story.memoryEyebrow')} title={t('story.memoryTitle')} description={t('story.memoryDescription', undefined, { title: localize(selectedNode.title) })} />
      <div className="grid gap-5 lg:grid-cols-2">{moments.map((moment) => <MomentCard key={moment.id} moment={moment} unlocked={unlockedItems.includes(moment.id)} />)}</div></div>
    </section>
  )
}
