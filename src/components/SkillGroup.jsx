import Tag from './Tag'
import { useLanguage } from '../i18n/LanguageContext'
import { portfolioText } from '../i18n/portfolioTranslations'

export default function SkillGroup({ group }) {
  const { language } = useLanguage()
  const Icon = group.icon
  return (
    <article className="glass-card rounded-[26px] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/75">
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-moss/10 text-moss"><Icon size={19} /></span>
        <h3 className="font-semibold text-ink">{portfolioText(`skills.${group.id}.title`, language, group.title)}</h3>
      </div>
      <div className="flex flex-wrap gap-2">{group.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
    </article>
  )
}
