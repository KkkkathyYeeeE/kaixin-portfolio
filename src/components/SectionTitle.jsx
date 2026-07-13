export default function SectionTitle({ eyebrow, title, description, light = false, centered = false }) {
  if (centered) {
    return (
      <div className="mx-auto mb-14 max-w-4xl text-center lg:mb-20">
        <p className={`mb-5 text-[10px] font-semibold uppercase tracking-[0.25em] ${light ? 'text-white/55' : 'text-moss'}`}>{eyebrow}</p>
        <h2 className={`font-display text-[clamp(2.8rem,6vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.055em] ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
        {description && <p className={`mx-auto mt-7 max-w-2xl text-sm leading-7 md:text-base ${light ? 'text-white/65' : 'text-ink/55'}`}>{description}</p>}
      </div>
    )
  }
  return (
    <div className="mb-10 grid gap-5 md:grid-cols-[0.7fr_1.3fr] md:items-end lg:mb-14">
      <div>
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.25em] ${light ? 'text-white/55' : 'text-moss'}`}>{eyebrow}</p>
        <h2 className={`font-display text-4xl leading-tight md:text-5xl ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
      </div>
      {description && <p className={`max-w-2xl text-base leading-7 ${light ? 'text-white/65' : 'text-ink/60'}`}>{description}</p>}
    </div>
  )
}
