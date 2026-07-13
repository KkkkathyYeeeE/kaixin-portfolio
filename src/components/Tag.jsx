export default function Tag({ children, light = false }) {
  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-[11px] font-medium tracking-wide ${light ? 'border-white/20 bg-white/10 text-white/80' : 'border-line bg-white/60 text-ink/70'}`}>
      {children}
    </span>
  )
}
