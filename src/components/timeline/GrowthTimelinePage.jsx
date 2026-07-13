import { ArrowLeft, ArrowRight, Image as ImageIcon, MapPin } from 'lucide-react'
import { useEffect, useState } from 'react'
import LanguageSwitcher from '../LanguageSwitcher'
import { growthStages, growthTimelineCopy, shanghaiDaySchedule, shanghaiMapPins, shanghaiStage } from '../../data/growthTimeline'
import { useLanguage } from '../../i18n/LanguageContext'
import CapabilitySummary from './CapabilitySummary'
import ShanghaiMapPanel from './ShanghaiMapPanel'
import StageMomentsSection from './StageMomentsSection'
import TimelineNavigator from './TimelineNavigator'
import JourneyMapPanel from './JourneyMapPanel'
import DayInChapter from './DayInChapter'

export default function GrowthTimelinePage({ onBack, onOpenChapter }) {
  const { localize } = useLanguage()
  const [selectedStageId, setSelectedStageId] = useState('shanghai-high-school')
  const [activeNodeId, setActiveNodeId] = useState(shanghaiStage.nodes[0].id)
  const selectedStage = growthStages.find((stage) => stage.id === selectedStageId) || growthStages[0]

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const selectStage = (id) => {
    setSelectedStageId(id)
    window.setTimeout(() => document.getElementById('journey-map')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60)
  }

  return (
    <div className="liquid-page-bg min-h-screen overflow-x-hidden text-ink">
      <header className="glass-nav sticky top-0 z-40 border-b">
        <div className="site-container flex h-16 items-center justify-between"><button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm font-medium text-ink/60 transition hover:text-ink"><ArrowLeft size={16} /> {localize(growthTimelineCopy.back)}</button><LanguageSwitcher compact /></div>
      </header>

      <main>
        <section className="relative overflow-hidden pb-20 pt-20 lg:pb-28 lg:pt-28">
          <div className="absolute -right-40 top-[-14rem] h-[34rem] w-[34rem] rounded-full bg-[#dce9f2] blur-3xl" />
          <div className="site-container relative">
            <div className="max-w-4xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-moss">Kaixin Ye · Resume Journey</p><h1 className="mt-6 font-display text-6xl font-semibold tracking-[-0.055em] text-ink md:text-8xl">{localize(growthTimelineCopy.title)}</h1><p className="mt-7 max-w-2xl text-lg leading-8 text-ink/52">{localize(growthTimelineCopy.intro)}</p></div>
            <TimelineNavigator stages={growthStages} selectedId={selectedStageId} onSelect={selectStage} label={growthTimelineCopy.stages} comingLabel={growthTimelineCopy.comingNext} />
            <div id="journey-map" className="scroll-mt-20"><JourneyMapPanel stage={selectedStage} /></div>
          </div>
        </section>

        <div id="stage-content" className="scroll-mt-16">
          {selectedStage.status === 'complete' ? <ShanghaiStage activeNodeId={activeNodeId} onSelectNode={setActiveNodeId} /> : <ComingStage stage={selectedStage} onReturn={() => selectStage('shanghai-high-school')} onOpenChapter={onOpenChapter} />}
        </div>
      </main>
      <footer className="border-t border-line bg-white/60 py-7"><div className="site-container flex items-center justify-between text-xs text-ink/40"><p>Kaixin Ye · {localize(growthTimelineCopy.title)}</p><button type="button" onClick={onBack} className="transition hover:text-ink">{localize(growthTimelineCopy.back)} ↑</button></div></footer>
    </div>
  )
}

function ShanghaiStage({ activeNodeId, onSelectNode }) {
  const { localize } = useLanguage()
  const activeMoment = shanghaiStage.moments.find((moment) => moment.id === activeNodeId) || shanghaiStage.moments[0]
  return <>
    <section className="site-container py-20 lg:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div><p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">01 · {localize(growthTimelineCopy.currentStage)}</p><h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold tracking-[-0.045em] text-ink md:text-7xl">{localize(shanghaiStage.title)}</h2><p className="mt-5 flex items-center gap-2 text-sm font-medium text-ink/45"><MapPin size={15} /> {localize(shanghaiStage.location)} · {shanghaiStage.dateRange}</p><p className="mt-8 max-w-xl text-xl font-medium leading-8 text-ink/75">{localize(shanghaiStage.summary)}</p><p className="mt-4 max-w-xl text-base leading-7 text-ink/50">{localize(shanghaiStage.description)}</p><div className="glass-pill mt-6 inline-block rounded-2xl px-4 py-3"><p className="text-xs font-medium text-ink/60">{shanghaiStage.school}</p><p className="mt-1 text-[10px] text-ink/35">{shanghaiStage.schoolEnglish}</p><p className="mt-2 text-[10px] text-ink/35">{localize(shanghaiStage.address)}</p></div></div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-[34px] border border-white bg-gradient-to-br from-[#dfe8ef] via-white to-[#e8edf2] shadow-soft"><div className="timeline-map-grid absolute inset-0 opacity-40" /><div className="absolute inset-8 rounded-[26px] border border-white/80 bg-white/55 p-7 backdrop-blur-xl"><div className="flex h-full flex-col justify-between"><div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-ink/35"><span>Shanghai · 2018—2021</span><ImageIcon size={17} /></div><div><p className="font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Study.<br />Make.<br />Communicate.</p><p className="mt-5 text-xs text-ink/40">{localize(shanghaiStage.imageLabel)}</p></div></div></div></div>
      </div>
    </section>

    <section className="bg-white/22 py-24 backdrop-blur-sm lg:py-32"><div className="site-container"><div className="mb-12 max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">02 · {localize(growthTimelineCopy.chapterTimeline)}</p><h2 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] text-ink md:text-6xl">{localize(growthTimelineCopy.chapterTimeline)}</h2></div><div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div className="space-y-3">{shanghaiStage.nodes.map((node, index) => <button key={node.id} type="button" onClick={() => onSelectNode(node.id)} aria-pressed={node.id === activeNodeId} className={`glass-card w-full rounded-[24px] p-5 text-left transition duration-300 ${node.id === activeNodeId ? 'ring-1 ring-moss/55' : 'hover:-translate-y-0.5 hover:bg-white/72'}`}><div className="flex gap-4"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${node.id === activeNodeId ? 'bg-moss text-white' : 'bg-white/55 text-ink/40'}`}>0{index + 1}</span><div><p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-moss">{localize(node.period)}</p><h3 className="mt-2 text-base font-semibold text-ink">{localize(node.title)}</h3><p className="mt-2 text-xs leading-5 text-ink/50">{localize(node.short)}</p></div></div></button>)}</div><ShanghaiMapPanel nodes={shanghaiStage.nodes} pins={shanghaiMapPins} activeId={activeNodeId} onSelect={onSelectNode} title={growthTimelineCopy.localMap} stage={shanghaiStage} /></div></div></section>

    <DayInChapter schedule={shanghaiDaySchedule} />

    <div className="site-container"><StageMomentsSection moments={shanghaiStage.moments} title={growthTimelineCopy.selectedMoments} intro={growthTimelineCopy.momentsIntro} reflectionLabel={growthTimelineCopy.reflection} imagePlaceholder={growthTimelineCopy.imagePlaceholder} activeId={activeNodeId} onSelect={onSelectNode} /><CapabilitySummary title={growthTimelineCopy.capabilities} intro={growthTimelineCopy.capabilityIntro} capabilities={activeMoment.skills} /></div>
  </>
}

function ComingStage({ stage, onReturn, onOpenChapter }) {
  const { localize } = useLanguage()
  return <section className="site-container py-20 lg:py-28"><div className="glass-card mx-auto max-w-3xl rounded-[34px] p-9 text-center md:p-14"><p className="text-xs font-semibold uppercase tracking-[0.18em] text-moss">{localize(growthTimelineCopy.comingNext)} · {stage.years}</p><h2 className="mt-5 font-display text-4xl font-semibold tracking-[-0.03em] text-ink md:text-5xl">{localize(stage.title)}</h2><p className="mt-3 text-sm text-ink/40">{localize(stage.location)}</p><p className="mx-auto mt-6 max-w-xl text-base leading-7 text-ink/50">{localize(growthTimelineCopy.placeholder)}</p><div className="mt-9 flex flex-wrap justify-center gap-3"><button type="button" onClick={onReturn} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-moss">{localize(growthTimelineCopy.returnShanghai)}</button>{stage.chapterId && <button type="button" onClick={() => onOpenChapter(stage.chapterId)} className="glass-button inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-ink transition hover:border-moss">{localize(growthTimelineCopy.viewDetail)} <ArrowRight size={15} /></button>}</div></div></section>
}
