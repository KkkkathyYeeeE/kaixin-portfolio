import type { Language } from './types'

const values: Record<string, Partial<Record<Language, string>>> = {
  'skills.data.title': { zh: '数据与建模', fr: 'Données et modélisation', es: 'Datos y modelización' },
  'skills.business-analysis.title': { zh: '商业与分析', fr: 'Commerce et analyse', es: 'Negocio y análisis' },
  'skills.creative-tools.title': { zh: '创意工具', fr: 'Outils créatifs', es: 'Herramientas creativas' },
  'skills.ai-tools.title': { zh: 'AI 辅助工具', fr: 'Outils assistés par IA', es: 'Herramientas con IA' },
  'about.analytical.title': { zh: '分析思维', fr: 'Pensée analytique', es: 'Pensamiento analítico' },
  'about.analytical.description': { zh: '通过 MORSE、金融优化、仿真建模和数据问题解决训练形成。', fr: 'Formée par MORSE, l’optimisation financière, la simulation et la résolution de problèmes par les données.', es: 'Formación en MORSE, optimización financiera, simulación y resolución de problemas con datos.' },
  'about.business.title': { zh: '商业与运营', fr: 'Commerce et opérations', es: 'Negocio y operaciones' },
  'about.business.description': { zh: '拥有金融服务、本地营销、用户推广和业务支持经验。', fr: 'Expérience en services financiers, marketing local, acquisition et soutien opérationnel.', es: 'Experiencia en servicios financieros, marketing local, promoción y apoyo operativo.' },
  'about.creative.title': { zh: '创意表达', fr: 'Expression créative', es: 'Expresión creativa' },
  'about.creative.description': { zh: '拥有内容策划、视频剪辑、舞蹈表演、视觉叙事与 AI 辅助数字项目经验。', fr: 'Expérience en contenu, montage vidéo, danse, narration visuelle et projets numériques assistés par IA.', es: 'Experiencia en contenido, edición de vídeo, danza, narrativa visual y proyectos digitales con IA.' },
  'projects.simulation.title': { zh: '离散事件仿真与瓶颈分析', fr: 'Simulation à événements discrets et analyse des goulots', es: 'Simulación de eventos discretos y análisis de cuellos de botella' },
  'projects.simulation.summary': { zh: '使用 SIMUL8 分析需求增长下的运营服务系统，并识别流程瓶颈。', fr: 'Modèle SIMUL8 pour analyser la croissance de la demande et identifier les goulots opérationnels.', es: 'Modelo SIMUL8 para analizar el crecimiento de demanda e identificar cuellos de botella.' },
  'projects.finance.title': { zh: '金融优化与 CVaR 风险控制', fr: 'Optimisation financière et contrôle du risque CVaR', es: 'Optimización financiera y control de riesgo CVaR' },
  'projects.finance.summary': { zh: '基于情景树、负债约束与 CVaR 构建两期投资组合优化模型。', fr: 'Modèle de portefeuille à deux périodes avec scénarios, contraintes de passif et CVaR.', es: 'Modelo de cartera en dos periodos con escenarios, pasivos y CVaR.' },
  'projects.food-brand.title': { zh: '跨境食品品牌网站项目', fr: 'Site de marque alimentaire transfrontalière', es: 'Web para una marca alimentaria transfronteriza' },
  'projects.food-brand.summary': { zh: '使用 Codex 辅助原型设计，为面向英国及欧洲市场的食品产品规划品牌网站。', fr: 'Planification d’un site de marque pour les marchés britannique et européen avec prototypage assisté par Codex.', es: 'Planificación de una web de marca para Reino Unido y Europa con prototipado asistido por Codex.' },
  'experience.orient-futures.role': { zh: '业务运营实习生', fr: 'Stagiaire en opérations', es: 'Prácticas en operaciones' },
  'experience.orient-futures.summary': { zh: '在金融服务环境中支持会议记录、内部材料整理和市场信息摘要。', fr: 'Soutien à la documentation, à l’organisation interne et aux synthèses de marché.', es: 'Apoyo en documentación, organización interna y resúmenes de mercado.' },
  'experience.hungrypanda.role': { zh: '销售与市场推广专员', fr: 'Promotion commerciale et marketing', es: 'Promoción de ventas y marketing' },
  'experience.hungrypanda.summary': { zh: '通过校园和本地渠道开展用户推广、社群运营与宣传内容工作。', fr: 'Promotion locale, gestion de communautés et contenu sur le campus.', es: 'Promoción local, gestión de comunidades y contenido en el campus.' },
  'experience.jingtang.role': { zh: '活动与宣传策划实习生', fr: 'Stagiaire événementiel et promotion', es: 'Prácticas de eventos y promoción' },
  'experience.jingtang.summary': { zh: '参与社交媒体内容策划、直播支持、采访协调和视频剪辑。', fr: 'Planification sociale, soutien aux directs, coordination d’entretiens et montage vidéo.', es: 'Planificación social, apoyo en directos, entrevistas y edición de vídeo.' },
  'experience.cssa-dance.role': { zh: '舞队队长', fr: 'Responsable de l’équipe de danse', es: 'Líder del equipo de danza' },
  'experience.cssa-dance.summary': { zh: '带领 30+ 人舞队，统筹排练、演出和年度 Showcase 项目。', fr: 'Direction d’une équipe de plus de 30 personnes, répétitions et showcases.', es: 'Liderazgo de un equipo de más de 30 personas, ensayos y showcases.' },
  'creative.video.title': { zh: '视频剪辑', fr: 'Montage vidéo', es: 'Edición de vídeo' },
  'creative.video.description': { zh: '关注节奏、字幕、视觉流动和平台适配的短视频剪辑。', fr: 'Montage court axé sur le rythme, les sous-titres et l’adaptation aux plateformes.', es: 'Edición breve centrada en ritmo, subtítulos y adaptación a plataformas.' },
  'creative.dance.title': { zh: '舞蹈与表演', fr: 'Danse et performance', es: 'Danza y actuación' },
  'creative.dance.description': { zh: '通过大学与文化活动进行舞蹈表演、编排和舞台呈现。', fr: 'Performance, chorégraphie et scène dans des événements universitaires et culturels.', es: 'Actuación, coreografía y escena en eventos universitarios y culturales.' },
  'creative.social.title': { zh: '社交媒体内容', fr: 'Contenu social', es: 'Contenido social' },
  'creative.social.description': { zh: '社交平台上的内容策划、文案、封面设计与发布。', fr: 'Planification, rédaction, couvertures et publication sur les réseaux sociaux.', es: 'Planificación, textos, portadas y publicación en redes sociales.' },
  'creative.moodboard.title': { zh: '视觉情绪板', fr: 'Moodboard visuel', es: 'Moodboard visual' },
  'creative.moodboard.description': { zh: '体现个人创意方向的视觉参考、配色与设计想法合集。', fr: 'Références, palettes et idées reflétant ma direction créative.', es: 'Referencias, paletas e ideas que reflejan mi dirección creativa.' },
}

export function portfolioText(path: string, language: Language, english: string) {
  return values[path]?.[language] || english
}
