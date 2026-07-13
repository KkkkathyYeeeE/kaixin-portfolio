import { ArrowDownToLine, ArrowUpRight } from 'lucide-react'

export default function Button({ children, href, variant = 'primary', download, className = '', onClick }) {
  const styles = {
    primary: 'bg-ink text-white hover:bg-moss',
    secondary: 'glass-button text-ink hover:bg-white/80',
    text: 'text-ink hover:text-moss',
    light: 'glass-button bg-white/70 text-ink hover:bg-white',
  }
  const Icon = download ? ArrowDownToLine : ArrowUpRight

  return (
    <a
      href={href}
      download={download}
      onClick={onClick}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition duration-300 ${styles[variant]} ${className}`}
    >
      {children}
      <Icon size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  )
}
