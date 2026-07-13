import { BookOpen, ChartNoAxesCombined, GitBranch, Target } from 'lucide-react'
import Tag from './Tag'

const icons = {
  foundation: BookOpen,
  statistics: ChartNoAxesCombined,
  challenge: GitBranch,
  decision: Target,
}

export default function AcademicJourney({ stages }) {
  return (
    <div className="academic-path relative mx-auto mt-16 max-w-6xl">
      <div className="academic-path-line" aria-hidden="true" />

      {stages.map((stage, index) => {
        const Icon = icons[stage.icon] || BookOpen
        return (
          <article key={stage.id} className={`academic-path-step ${index % 2 ? 'academic-right lg:[&>div]:col-start-2' : 'academic-left'} relative grid lg:grid-cols-2`}>
            <span className="academic-path-node" aria-hidden="true"><span /></span>
            <div className="academic-journey-card glass-panel group relative overflow-hidden p-7 md:p-9 lg:p-10">
              <div className="academic-card-glow absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-start justify-between gap-5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/58 text-moss shadow-soft backdrop-blur-xl">
                    <Icon size={22} strokeWidth={1.5} />
                  </div>
                  <span className="font-display text-5xl font-medium tracking-[-0.06em] text-ink/12">{stage.number}</span>
                </div>

                <p className="mt-9 text-[10px] font-semibold uppercase leading-5 tracking-[0.17em] text-moss">{stage.theme}</p>
                <h3 className="mt-4 font-display text-3xl font-medium leading-tight tracking-[-0.04em] text-ink md:text-4xl">{stage.stage}</h3>
                <p className="mt-5 text-sm leading-7 text-ink/58 md:text-[15px]">{stage.description}</p>

                <div className="mt-7 border-t border-white/70 pt-6">
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/35">Selected modules</p>
                  <div className="flex flex-wrap gap-2">
                    {stage.courses.map((course) => <Tag key={course}>{course}</Tag>)}
                  </div>
                </div>
              </div>
            </div>
          </article>
        )
      })}

      <div className="academic-direction glass-pill mx-auto mt-8 max-w-3xl rounded-[24px] px-6 py-5 text-center md:px-9">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-moss">Direction formed</p>
        <p className="mt-2 font-display text-xl font-medium tracking-[-0.025em] text-ink md:text-2xl">Statistical modelling × Financial optimisation × Game theory × Problem structuring</p>
      </div>
    </div>
  )
}
