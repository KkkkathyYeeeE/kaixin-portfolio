import { useCallback, useEffect, useState } from 'react'
import { ArrowDown, AtSign, MapPin, Menu, Phone, Sparkles, X } from 'lucide-react'
import Button from './components/Button'
import AcademicJourney from './components/AcademicJourney'
import CreativeCard from './components/CreativeCard'
import DetailModal from './components/DetailModal'
import ExperienceIndex from './components/ExperienceIndex'
import ProjectShowcase from './components/ProjectShowcase'
import SectionTitle from './components/SectionTitle'
import SkillGroup from './components/SkillGroup'
import StoryLayerPage from './components/story/StoryLayerPage'
import GrowthTimelinePage from './components/timeline/GrowthTimelinePage'
import LanguageSwitcher from './components/LanguageSwitcher'
import { aboutCards, creativeWorks, experiences, projects, skillGroups } from './data/portfolioData'
import { academicJourney } from './data/academicJourney'
import { useLanguage } from './i18n/LanguageContext'
import { portfolioText } from './i18n/portfolioTranslations'

const navItems = [
  ['about', '#about'],
  ['education', '#academic-journey'],
  ['projects', '#projects'],
  ['experience', '#experience'],
  ['creative', '#creative'],
  ['contact', '#contact'],
]

export default function App() {
  const [modal, setModal] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedChapterId, setSelectedChapterId] = useState(() => chapterFromPath())
  const [showTimeline, setShowTimeline] = useState(() => window.location.pathname === '/timeline')
  const { language, t } = useLanguage()
  const closeModal = useCallback(() => setModal(null), [])

  const openDetails = (item, type) => setModal({ item, type })
  const openChapter = (chapterId, event) => {
    event?.preventDefault()
    window.history.pushState({}, '', `/story/${chapterId}`)
    window.scrollTo({ top: 0, behavior: 'auto' })
    setShowTimeline(false)
    setSelectedChapterId(chapterId)
  }
  const openTimeline = (event) => {
    event?.preventDefault()
    window.history.pushState({}, '', '/timeline')
    window.scrollTo({ top: 0, behavior: 'auto' })
    setSelectedChapterId(null)
    setShowTimeline(true)
  }
  const returnToResume = () => {
    window.history.pushState({}, '', '/')
    setSelectedChapterId(null)
    setShowTimeline(false)
    window.setTimeout(() => window.scrollTo({ top: 0, behavior: 'auto' }), 0)
  }

  useEffect(() => {
    const handlePopState = () => {
      setSelectedChapterId(chapterFromPath())
      setShowTimeline(window.location.pathname === '/timeline')
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  if (showTimeline) return <GrowthTimelinePage onBack={returnToResume} onOpenChapter={openChapter} />
  if (selectedChapterId) return <StoryLayerPage chapterId={selectedChapterId} onBack={returnToResume} onChangeChapter={openChapter} />

  return (
    <div className="liquid-page-bg min-h-screen overflow-x-hidden text-ink">
      <header className="glass-nav fixed inset-x-0 top-0 z-40 border-b">
        <div className="site-container flex h-[72px] items-center justify-between">
          <a href="#top" className="font-display text-lg font-semibold tracking-[-0.04em]">Kaixin Ye<span className="text-clay">.</span></a>
          <nav className="glass-pill hidden items-center gap-1 rounded-full p-1 md:flex">
            {navItems.slice(0, 4).map(([label, href]) => <a key={href} href={href} className="rounded-full px-4 py-2 text-xs font-semibold text-ink/55 transition hover:bg-white/75 hover:text-ink">{t(`nav.${label}`)}</a>)}
          </nav>
          <div className="hidden items-center gap-3 md:flex"><LanguageSwitcher compact /><a href="mailto:yekaixin2003@gmail.com" className="rounded-full border border-ink/15 px-4 py-2 text-sm font-semibold transition hover:bg-ink hover:text-white">{t('nav.letsTalk')}</a></div>
          <button type="button" onClick={() => setMenuOpen((value) => !value)} className="md:hidden" aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-line bg-paper px-6 py-5 md:hidden"><div className="mb-3"><LanguageSwitcher /></div>{navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)} className="block border-b border-line py-3 text-sm">{t(`nav.${label}`)}</a>)}</nav>}
      </header>

      <main>
        <section id="top" className="relative min-h-screen overflow-hidden pt-[72px]">
          <div className="liquid-orb liquid-orb-blue" />
          <div className="liquid-orb liquid-orb-pink" />
          <div className="site-container flex min-h-[calc(100vh-72px)] flex-col items-center justify-center py-20 text-center lg:py-24">
            <div className="relative z-10 flex max-w-6xl flex-col items-center">
              <div className="glass-pill mb-7 inline-flex items-center gap-3 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/52">
                <span className="h-1.5 w-1.5 rounded-full bg-clay" /> {t('hero.badge')}
              </div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-moss">{t('hero.tagline')}</p>
              <h1 className="font-display text-[clamp(4.2rem,11vw,10.5rem)] font-semibold leading-[0.78] tracking-[-0.075em] text-ink">{language === 'zh' ? '叶凯心' : <>Kaixin <span className="text-moss">Ye</span></>}</h1>
              <p className="mt-10 max-w-3xl font-display text-[clamp(1.45rem,2.6vw,2.7rem)] font-medium leading-[1.15] tracking-[-0.035em] text-ink/82">{t('hero.subtitle')}</p>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-ink/52 md:text-base">{t('hero.intro')}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Button href="/Kaixin_Ye_CV.pdf" download>{t('hero.download')}</Button>
                <Button href="#projects" variant="secondary">{t('hero.projects')}</Button>
                <Button href="mailto:yekaixin2003@gmail.com" variant="secondary">{t('hero.contact')}</Button>
                <Button href="/timeline" variant="text" onClick={openTimeline}>{t('hero.story')}</Button>
              </div>
            </div>

            <div className="hero-showcase glass-panel relative mt-20 w-full max-w-6xl overflow-hidden px-6 py-7 text-left md:px-9 md:py-9">
              <div className="showcase-grid absolute inset-0 opacity-40" />
              <div className="relative grid gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
                <div>
                  <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40"><Sparkles size={13} /> {t('hero.profileLabel')}</div>
                  <h2 className="mt-7 max-w-xl font-display text-4xl font-medium leading-[1.02] tracking-[-0.05em] text-ink md:text-6xl">{t('hero.profileTitle')}</h2>
                  <p className="mt-5 max-w-lg text-sm leading-7 text-ink/55">{t('hero.profileSummary')}</p>
                </div>
                <div className="relative min-h-[310px] overflow-hidden rounded-[26px] border border-white/75 bg-gradient-to-br from-[#dcebf3] via-[#e8e4f1] to-[#dce9df] p-5 shadow-soft md:min-h-[380px]">
                  <div className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-white/60 blur-3xl" />
                  <div className="absolute bottom-[12%] left-[8%] right-[8%] grid grid-cols-2 gap-3 md:grid-cols-3">
                    {['Data & Modelling', 'Finance & Operations', 'Marketing & Media', 'AI-assisted Builds', 'Dance Leadership', 'Growth Journey'].map((label, index) => <div key={label} className="glass-pill rounded-2xl p-4 transition duration-500 hover:-translate-y-2"><span className="text-[10px] text-ink/35">0{index + 1}</span><p className="mt-5 text-sm font-semibold leading-5 text-ink/75">{label}</p></div>)}
                  </div>
                </div>
              </div>
            </div>
            <a href="#about" className="mt-10 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink/40 transition hover:text-ink">{t('hero.scroll')} <ArrowDown size={14} /></a>
          </div>
        </section>

        <section id="about" className="section-space">
          <div className="site-container">
            <SectionTitle centered eyebrow={t('sections.about.eyebrow')} title={t('sections.about.title')} description={t('sections.about.description')} />
            <div className="grid gap-5 md:grid-cols-3">
              {aboutCards.map((card) => <button type="button" onClick={() => openChapter(card.chapterId)} key={card.title} className="glass-card group rounded-[28px] p-7 text-left transition duration-300 hover:-translate-y-1 hover:bg-white/75"><span className="font-display text-4xl text-clay/45">{card.number}</span><h3 className="mt-10 font-display text-2xl text-ink">{portfolioText(`about.${card.id}.title`, language, card.title)}</h3><p className="mt-4 text-sm leading-7 text-ink/60">{portfolioText(`about.${card.id}.description`, language, card.description)}</p><p className="mt-6 text-xs font-semibold text-moss">{t('common.enterChapter')} →</p></button>)}
            </div>
          </div>
        </section>

        <section id="academic-journey" className="academic-journey-section section-space relative overflow-hidden scroll-mt-16">
          <div className="academic-orb academic-orb-one" />
          <div className="academic-orb academic-orb-two" />
          <div className="site-container relative">
            <SectionTitle
              centered
              eyebrow={t('sections.academic.eyebrow')}
              title={t('sections.academic.title')}
              description={t('sections.academic.description')}
            />
            <AcademicJourney stages={academicJourney} />
          </div>
        </section>

        <section id="projects" className="section-space relative">
          <div className="site-container">
            <SectionTitle centered eyebrow={t('sections.projects.eyebrow')} title={t('sections.projects.title')} description={t('sections.projects.description')} />
            <ProjectShowcase projects={projects} onOpen={(item) => openDetails(item, 'project')} onExplore={openChapter} />
          </div>
        </section>

        <section id="experience" className="section-space bg-white/18 backdrop-blur-sm">
          <div className="site-container">
            <SectionTitle centered eyebrow={t('sections.experience.eyebrow')} title={t('sections.experience.title')} description={t('sections.experience.description')} />
            <ExperienceIndex experiences={experiences} onOpen={(item) => openDetails(item, 'experience')} />
          </div>
        </section>

        <section id="creative" className="section-space bg-ink/[0.96]">
          <div className="site-container">
            <SectionTitle centered light eyebrow={t('sections.creative.eyebrow')} title={t('sections.creative.title')} description={t('sections.creative.description')} />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {creativeWorks.map((work, index) => <CreativeCard key={work.title} work={work} index={index} onExplore={openChapter} />)}
            </div>
          </div>
        </section>

        <section id="skills" className="section-space">
          <div className="site-container">
            <SectionTitle centered eyebrow={t('sections.skills.eyebrow')} title={t('sections.skills.title')} description={t('sections.skills.description')} />
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{skillGroups.map((group) => <SkillGroup key={group.title} group={group} />)}</div>
          </div>
        </section>

        <section className="pb-24 pt-4 lg:pb-32">
          <div className="site-container">
            <div className="relative overflow-hidden rounded-[34px] bg-clay px-7 py-12 text-white md:px-12 lg:px-16 lg:py-16">
              <div className="placeholder-grid absolute inset-0 opacity-10" />
              <div className="relative grid gap-9 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
                <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/55">{t('sections.beyond.eyebrow')}</p><h2 className="mt-5 max-w-3xl font-display text-4xl leading-tight md:text-5xl">{t('sections.beyond.title')}</h2><p className="mt-5 max-w-2xl leading-7 text-white/70">{t('sections.beyond.description')}</p></div>
                <div className="lg:text-right"><Button href="/timeline" variant="light" onClick={openTimeline}>{t('hero.story')}</Button></div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="section-space border-t border-white/60 bg-white/20 backdrop-blur-sm">
          <div className="site-container grid gap-12 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-moss">{t('sections.contact.eyebrow')}</p><h2 className="mt-5 max-w-3xl font-display text-5xl leading-[1.05] md:text-7xl">{t('sections.contact.title')}</h2><p className="mt-6 max-w-xl text-base leading-7 text-ink/60">{t('sections.contact.description')}</p><div className="mt-9 flex flex-wrap gap-3"><Button href="mailto:yekaixin2003@gmail.com">{t('sections.contact.email')}</Button><Button href="/Kaixin_Ye_CV.pdf" variant="secondary" download>{t('hero.download')}</Button></div></div>
            <div className="rounded-[28px] border border-line bg-white/65 p-7 md:p-9">
              <ContactRow icon={AtSign} label="Email" value="yekaixin2003@gmail.com" href="mailto:yekaixin2003@gmail.com" />
              <ContactRow icon={Phone} label="Phone" value="+44 (0) 7536 927 205" href="tel:+447536927205" />
              <ContactRow icon={MapPin} label={t('sections.contact.based')} value="Warwick, United Kingdom" />
              <div className="mt-6 grid grid-cols-2 gap-3">
                <span className="rounded-xl border border-dashed border-line px-4 py-3 text-center text-sm font-semibold text-ink/45" aria-disabled="true">LinkedIn soon</span>
                <a href="#top" className="rounded-xl border border-line px-4 py-3 text-center text-sm font-semibold transition hover:bg-ink hover:text-white">Portfolio ↑</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink py-7 text-white/45"><div className="site-container flex flex-col gap-2 text-xs sm:flex-row sm:items-center sm:justify-between"><p>© 2026 Kaixin Ye. Built as a living archive.</p><a href="#top" className="transition hover:text-white">Back to top ↑</a></div></footer>
      <DetailModal item={modal?.item} type={modal?.type} onClose={closeModal} />
    </div>
  )
}

function chapterFromPath() {
  const match = window.location.pathname.match(/^\/story(?:\/([^/]+))?\/?$/)
  return match ? decodeURIComponent(match[1] || 'warwick') : null
}

function ContactRow({ icon: Icon, label, value, href }) {
  const content = <><span className="flex h-10 w-10 items-center justify-center rounded-full bg-moss/10 text-moss"><Icon size={18} /></span><span><span className="block text-[10px] uppercase tracking-[0.18em] text-ink/40">{label}</span><span className="mt-1 block text-sm font-medium text-ink">{value}</span></span></>
  return href ? <a href={href} className="flex items-center gap-4 border-b border-line py-4 transition hover:translate-x-1">{content}</a> : <div className="flex items-center gap-4 border-b border-line py-4">{content}</div>
}
