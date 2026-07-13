import {
  BarChart3,
  BriefcaseBusiness,
  Clapperboard,
  Code2,
  Film,
  Palette,
  Presentation,
  Sparkles,
} from 'lucide-react'

export const aboutCards = [
  {
    id: 'analytical',
    number: '01',
    chapterId: 'warwick',
    title: 'Analytical Thinking',
    description:
      'Trained through MORSE, financial optimisation, simulation modelling and data-based problem solving.',
  },
  {
    id: 'business',
    number: '02',
    chapterId: 'finance',
    title: 'Business & Operations',
    description:
      'Experience in financial services, local marketing, user promotion and business support.',
  },
  {
    id: 'creative',
    number: '03',
    chapterId: 'creator',
    title: 'Creative Expression',
    description:
      'Experience in content planning, video editing, dance performance, visual storytelling and AI-assisted digital projects.',
  },
]

export const projects = [
  {
    id: 'simulation',
    chapterId: 'warwick',
    index: '01',
    title: 'Discrete-Event Simulation and Bottleneck Analysis',
    shortSummary:
      'Built a SIMUL8 model to analyse an operational service system under demand growth and identify process bottlenecks.',
    overview:
      'This project used discrete-event simulation to evaluate how an operational service system responds to 20%–30% demand growth.',
    whatIDid:
      'I built a SIMUL8 model, considered arrival and service processes, analysed waiting time and resource utilisation, and identified the packaging stage as a bottleneck.',
    tools: ['SIMUL8', 'Excel', 'Simulation modelling', 'Operations analysis'],
    outputs: [
      { label: 'Model screenshot', type: 'image', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Results chart', type: 'chart', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Report PDF', type: 'file', href: '/files/simulation-report.pdf' },
      { label: 'Process flow', type: 'flow', href: '/images/projects/project-output-placeholder.svg' },
    ],
    learned:
      'I learned how simulation can support operational decision-making when real systems are uncertain and difficult to test directly.',
    tags: ['SIMUL8', 'Simulation', 'Bottleneck Analysis', 'Operations'],
    accent: 'sage',
  },
  {
    id: 'finance',
    chapterId: 'warwick',
    index: '02',
    title: 'Financial Optimisation and CVaR Risk Control',
    shortSummary:
      'Developed a two-period portfolio optimisation model using scenario trees, liability constraints and CVaR.',
    overview:
      'This project analysed asset allocation under oil-price and inflation uncertainty using a two-period financial optimisation model.',
    whatIDid:
      'I modelled four asset classes, intermediate states and six terminal scenarios. I translated liability payments, rebalancing rules and asset allocation limits into linear constraints, and used CVaR to balance expected surplus and downside risk.',
    tools: ['Financial optimisation', 'CVaR', 'Linear programming', 'Scenario tree modelling'],
    outputs: [
      { label: 'Scenario tree', type: 'flow', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Optimisation model', type: 'image', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Report PDF', type: 'file', href: '/files/financial-optimisation-report.pdf' },
      { label: 'Result summary', type: 'chart', href: '/images/projects/project-output-placeholder.svg' },
    ],
    learned:
      'I learned how optimisation models can connect financial uncertainty, risk control and decision-making under constraints.',
    tags: ['Financial Optimisation', 'CVaR', 'Risk Control', 'Linear Programming'],
    accent: 'clay',
  },
  {
    id: 'food-brand',
    chapterId: 'creator',
    index: '03',
    title: 'Cross-Border Food Brand Website Project',
    shortSummary:
      'Planning a brand website for a food product targeting the UK and European markets using Codex-assisted prototyping.',
    overview:
      'This is a personal project exploring how to build a brand website and sales-conversion path for a cross-border food product.',
    whatIDid:
      'I planned product positioning, target users, website structure, page copywriting, visual presentation and basic user flow. I also used Codex to support website prototyping, page-structure design and basic code debugging.',
    tools: ['Codex', 'AI-assisted coding', 'Website planning', 'Branding', 'Content design'],
    outputs: [
      { label: 'Wireframe', type: 'flow', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Website screenshot', type: 'image', href: '/images/projects/project-output-placeholder.svg' },
      { label: 'Prompt notes', type: 'file', href: '/files/brand-prompt-notes.pdf' },
      { label: 'Brand moodboard', type: 'image', href: '/images/projects/project-output-placeholder.svg' },
    ],
    learned:
      'I learned how AI-assisted tools can support early-stage digital product building and how brand communication needs to adapt for overseas consumers.',
    tags: ['Codex', 'AI-assisted Coding', 'Branding', 'Cross-border E-commerce'],
    accent: 'ink',
  },
]

export const experiences = [
  {
    id: 'orient-futures',
    chapterId: 'finance',
    company: 'Orient Futures',
    role: 'Business Operations Intern',
    date: 'Jun — Sep 2024',
    location: 'China',
    summary:
      'Supported meeting documentation, internal material organisation and market information summarisation in a financial services environment.',
    details:
      'Organised meeting notes and internal materials around market views, risk information, action items and follow-up points. Summarised information related to trading mechanisms, commodity prices and risk management.',
    evidence: ['Meeting notes structure', 'Excel summary', 'Market information notes'],
    skills: ['Finance', 'Market Information', 'Excel', 'Business Support'],
    reflection:
      'This experience sharpened my ability to turn complex market discussions into structured, usable information for a team.',
  },
  {
    id: 'hungrypanda',
    chapterId: 'campus-marketing',
    company: 'HungryPanda',
    role: 'Sales and Marketing Promoter',
    date: 'Sep 2023 — Present',
    location: 'United Kingdom',
    summary:
      'Worked on local user promotion, community operation and promotional content across campus and local channels.',
    details:
      'Supported offline and social media promotion, user acquisition, feedback collection, community management and communication with local merchants, student societies and promotional venues. Contributed to an approximately 12% increase in local customer downloads compared with earlier activity.',
    evidence: ['Promotion photo', 'Social media content', 'Community operation screenshot', 'Campaign feedback'],
    skills: ['User Promotion', 'Community Operation', 'Local Marketing'],
    reflection:
      'I learned to adapt communication quickly across students, merchants and community partners while staying focused on measurable outcomes.',
  },
  {
    id: 'jingtang',
    chapterId: 'media',
    company: 'JingTang Cultural Media',
    role: 'Event & Promotion Planning Intern',
    date: 'Jul — Oct 2025',
    location: 'China',
    summary:
      'Worked on social media content planning, livestream support, interview coordination and video editing.',
    details:
      'Created WeChat content, supported 10+ livestream sessions, tracked livestream metrics, participated in customer interviews and used Adobe Premiere Pro / Jianying for basic editing and publishing adaptation.',
    evidence: ['WeChat article screenshot', 'Livestream screenshot', 'Video editing timeline', 'Interview material'],
    skills: ['Content Planning', 'Livestream', 'Video Editing', 'Excel'],
    reflection:
      'The role showed me how planning, live delivery, performance data and post-production work together as one content system.',
  },
  {
    id: 'cssa-dance',
    chapterId: 'dance',
    company: 'CSSA Warwick Dance Team',
    role: 'Dance Team Leader',
    date: 'Oct 2022 — Present',
    location: 'United Kingdom',
    summary:
      'Led a 30+ member dance team and coordinated rehearsals, performances and showcase projects.',
    details:
      'Managed rehearsal planning, stage arrangement, promotion, sponsorship coordination, venue communication and on-site event delivery for two annual showcases and university performances.',
    evidence: ['Performance photo', 'Showcase poster', 'Rehearsal schedule', 'Team photo'],
    skills: ['Leadership', 'Team Coordination', 'Event Execution'],
    reflection:
      'Leading a creative team taught me to combine clear structure with empathy, energy and calm execution under pressure.',
  },
]

export const creativeWorks = [
  {
    id: 'video',
    title: 'Video Editing',
    chapterId: 'creator',
    description: 'Editing short-form videos with attention to rhythm, subtitles, visual flow and platform adaptation.',
    media: 'Video thumbnail',
    icon: Film,
    color: 'from-[#a9bdcb] to-[#607f95]',
  },
  {
    id: 'dance',
    title: 'Dance & Performance',
    chapterId: 'dance',
    description: 'Dance performance, choreography and stage presentation through university and cultural events.',
    media: 'Performance photo',
    icon: Sparkles,
    color: 'from-[#bac8d2] to-[#6f8899]',
  },
  {
    id: 'social',
    title: 'Social Media Content',
    chapterId: 'creator',
    description: 'Content planning, copywriting, cover design and publishing across social media platforms.',
    media: 'Content screenshot',
    icon: Clapperboard,
    color: 'from-[#9eb4c4] to-[#526d81]',
  },
  {
    id: 'moodboard',
    title: 'Visual Moodboard',
    chapterId: 'creator',
    description: 'A collection of visual references, colour palettes and design ideas that reflect my creative direction.',
    media: 'Moodboard image',
    icon: Palette,
    color: 'from-[#d2dbe2] to-[#879eae]',
  },
]

export const skillGroups = [
  {
    id: 'data',
    title: 'Data & Modelling',
    icon: BarChart3,
    skills: ['Python', 'RStudio', 'Excel', 'SIMUL8', 'Basic C'],
  },
  {
    id: 'business-analysis',
    title: 'Business & Analysis',
    icon: BriefcaseBusiness,
    skills: ['Data analysis', 'Financial optimisation', 'Simulation modelling', 'Business operations', 'Risk awareness'],
  },
  {
    id: 'creative-tools',
    title: 'Creative Tools',
    icon: Presentation,
    skills: ['Adobe Premiere Pro', 'Jianying / CapCut', 'Social media content planning', 'Visual storytelling'],
  },
  {
    id: 'ai-tools',
    title: 'AI-assisted Tools',
    icon: Code2,
    skills: ['Codex', 'AI-assisted coding', 'Website prototyping', 'Simple automation'],
  },
]
