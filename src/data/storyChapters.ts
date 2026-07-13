import type { StoryChapter } from '../types/story'
import type { LocalizedList, LocalizedText } from '../i18n/types'
import { storyTranslations } from '../i18n/storyTranslations'

// 第二层页面的唯一内容入口。后续可直接替换 moment 图片、原文、reflection 和 archive 链接。
const baseStoryChapters = [
  {
    id: 'warwick',
    shortTitle: 'Warwick',
    title: 'Warwick Chapter: Learning to Think Across Disciplines',
    subtitle: 'From adapting to a new academic system to connecting mathematics, statistics, operations research and economics.',
    resumeCategory: 'education',
    dateRange: '2022 — 2026',
    location: { city: 'Warwick', country: 'United Kingdom', label: 'University of Warwick', coordinates: { lat: 52.38, lng: -1.56 } },
    hero: {
      unlockText: 'Academic route discovered',
      oneSentenceStory: 'This chapter records how I gradually built academic confidence through modelling, optimisation and better problem-framing.',
      currentReflection: 'The most useful change was moving from asking “what formula applies?” to asking “what decision does this model need to support?”',
    },
    growthKeywords: ['analytical thinking', 'statistical modelling', 'optimisation', 'resilience', 'academic growth', 'independent learning'],
    timelineNodes: [
      { id: 'warwick-arrival', date: 'Sep 2022', title: 'Arriving and adapting', locationLabel: 'Warwick, UK', shortStory: 'I entered the international foundation programme and learned to work in a new language, classroom culture and assessment system.', growthPoint: 'Adaptation became a process: ask earlier, practise deliberately, review honestly.', roleAtThisPoint: 'International Foundation Student', hiddenMemory: 'The first small confidence boost came from seeing strong results in pure mathematics and statistics.', relatedMomentIds: ['warwick-first-term'], relatedArchiveIds: ['warwick-foundation'] },
      { id: 'warwick-morse', date: '2023 — 2025', title: 'Thinking across MORSE', locationLabel: 'University of Warwick', shortStory: 'Modules began to connect: uncertainty in statistics, choices in economics and constraints in operational research.', growthPoint: 'Independent learning became more important than simply following a worked example.', roleAtThisPoint: 'BSc MORSE Student', hiddenMemory: 'Statistics started to feel less like a subject and more like a way to describe uncertainty.', relatedMomentIds: ['warwick-study-rhythm'], relatedArchiveIds: ['warwick-cvar'] },
      { id: 'warwick-projects', date: '2025 — 2026', title: 'From exams to practical models', locationLabel: 'Warwick Business School', shortStory: 'Simulation and financial optimisation projects made abstract methods feel operational and decision-focused.', growthPoint: 'I became more comfortable explaining assumptions, limitations and why a model is useful.', roleAtThisPoint: 'Final-year Project Builder', hiddenMemory: 'The breakthrough was identifying a bottleneck and seeing how one modelling choice changed a practical recommendation.', relatedMomentIds: ['warwick-model-breakthrough'], relatedArchiveIds: ['warwick-simulation', 'warwick-cvar'] },
    ],
    moments: [
      { id: 'warwick-first-term', date: 'Oct 2022', location: 'Warwick', originalText: 'Finally beginning to understand the rhythm of studying here.', images: ['/archive/warwick-first-term-placeholder.png'], publicSummary: 'An early note about adapting to a new academic environment.', currentReflection: 'Looking back, this was less about “settling in” and more about learning to ask clearer questions and manage uncertainty independently.', growthTags: ['adaptation', 'independence', 'academic confidence'], visibility: 'soft-private', blurPreview: true },
      { id: 'warwick-study-rhythm', date: 'Mar 2024', location: 'University Library', originalText: 'A long afternoon with probability, coffee and several versions of the same derivation.', images: ['/archive/warwick-library-placeholder.png'], publicSummary: 'A quiet study-day memory from the middle of the MORSE degree.', currentReflection: 'Progress often looked unremarkable: reworking a problem, checking an assumption and returning the next day with a better question.', growthTags: ['resilience', 'problem solving', 'study methods'], visibility: 'public' },
      { id: 'warwick-model-breakthrough', date: 'Feb 2026', location: 'Warwick', originalText: 'The model finally tells a coherent story — and the bottleneck is not where I first expected.', images: ['/archive/warwick-simulation-placeholder.png'], publicSummary: 'A project milestone from the discrete-event simulation work.', currentReflection: 'This moment captures a shift from trying to make a model look impressive to making it useful and explainable.', growthTags: ['simulation', 'decision making', 'model validation'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'warwick-foundation', title: 'Foundation Academic Record', type: 'certificate', description: 'Placeholder for selected foundation results and a short note about transitioning into MORSE.', thumbnail: '/archive/warwick-foundation-placeholder.png', relatedSkillTags: ['Mathematics', 'Statistics'], visibility: 'soft-private' },
      { id: 'warwick-simulation', title: 'Simulation Project Report', type: 'report', description: 'A discrete-event simulation project evaluating demand growth, waiting time, utilisation and process bottlenecks.', link: '/files/simulation-report.pdf', thumbnail: '/archive/warwick-simulation-placeholder.png', relatedSkillTags: ['SIMUL8', 'Bottleneck analysis', 'Scenario testing'], visibility: 'public' },
      { id: 'warwick-cvar', title: 'CVaR Portfolio Optimisation', type: 'pdf', description: 'A two-period scenario-tree model connecting asset allocation, liabilities and downside-risk control.', link: '/files/financial-optimisation-report.pdf', thumbnail: '/archive/warwick-cvar-placeholder.png', relatedSkillTags: ['CVaR', 'Linear programming', 'Risk control'], visibility: 'public' },
    ],
    dialogue: [{ id: 'warwick-dialogue', speaker: 'system', text: 'You found a project-room note from this chapter.', choices: [
      { label: 'Open the hidden model memory', response: 'Unlocked: the point where an unexpected bottleneck changed the project narrative.', unlocks: ['warwick-model-breakthrough'], targetSection: 'memories' },
      { label: 'View project evidence', response: 'The archive connects coursework claims to reports, models and decision outputs.', targetSection: 'archive' },
      { label: "Hear Kaixin's reflection", response: 'The real growth was not one difficult module; it was learning how to continue when understanding arrived slowly.', targetSection: 'reflection' },
    ] }],
    privacy: { defaultVisibility: 'public', allowRecruiterView: true, notesForMe: 'Replace soft-private study memories only after reviewing identifying details.' },
  },
  {
    id: 'media', shortTitle: 'Media & Promotion', title: 'Media Chapter: Turning Stories into Public Communication', subtitle: 'Planning content, supporting livestreams and translating interviews into clear public-facing material.', resumeCategory: 'internship', dateRange: 'Jul — Oct 2025', location: { city: 'Shanghai', country: 'China', label: 'JingTang Cultural Media' },
    hero: { unlockText: 'Production desk unlocked', oneSentenceStory: 'This chapter follows the path from an initial content idea to publication, live delivery and performance review.', currentReflection: 'It strengthened my understanding that good content depends on coordination: the message, visuals, timing, audience and follow-up data all matter.' },
    growthKeywords: ['content planning', 'copywriting', 'livestream support', 'audience interaction', 'visual editing', 'campaign execution'],
    timelineNodes: [
      { id: 'media-planning', date: 'Jul 2025', title: 'Learning the content workflow', locationLabel: 'JingTang office', shortStory: 'I worked from topic selection and copy structure through visual layout and publishing checks.', growthPoint: 'Clear briefs reduced late-stage revisions and made creative work easier to coordinate.', roleAtThisPoint: 'Event & Promotion Planning Intern', hiddenMemory: 'The smallest headline change sometimes made the whole article feel more coherent.', relatedMomentIds: ['media-first-post'], relatedArchiveIds: ['media-wechat'] },
      { id: 'media-live', date: 'Aug — Sep 2025', title: 'Supporting live delivery', locationLabel: 'Livestream studio', shortStory: 'Across 10+ livestreams I supported product explanation, interaction, flow and performance tracking.', growthPoint: 'Live work taught me to stay useful when plans changed in real time.', roleAtThisPoint: 'Livestream Support', hiddenMemory: 'A calm hand signal between team members could solve a problem faster than a long explanation.', relatedMomentIds: ['media-live-note'], relatedArchiveIds: ['media-live-sheet'] },
      { id: 'media-edit', date: 'Oct 2025', title: 'Editing for the platform', locationLabel: 'Post-production desk', shortStory: 'Interview and campaign footage moved through selection, subtitles, pacing and publishing adaptation.', growthPoint: 'Editing is a sequence of audience decisions, not only a technical process.', roleAtThisPoint: 'Content Editor', hiddenMemory: 'Cutting one unnecessary pause changed the energy of an entire short video.', relatedMomentIds: ['media-edit-memory'], relatedArchiveIds: ['media-edit-timeline'] },
    ],
    moments: [
      { id: 'media-first-post', date: 'Jul 2025', location: 'Shanghai', originalText: 'From a blank page to a published WeChat article — more revisions than the final screen reveals.', images: ['/archive/jingtang-wechat-placeholder.png'], publicSummary: 'A first publication workflow memory.', currentReflection: 'The invisible work was alignment: deciding what mattered, what could be removed and what the audience needed first.', growthTags: ['copywriting', 'editing', 'publishing'], visibility: 'public' },
      { id: 'media-live-note', date: 'Aug 2025', location: 'Livestream studio', originalText: 'Ten minutes before going live: check the run sheet, links, framing and backup plan once more.', images: ['/archive/jingtang-live-placeholder.png'], publicSummary: 'A behind-the-scenes livestream preparation note.', currentReflection: 'I learned that reliable live delivery is built before the camera turns on.', growthTags: ['live operations', 'teamwork', 'attention to detail'], visibility: 'soft-private', blurPreview: true },
      { id: 'media-edit-memory', date: 'Oct 2025', location: 'Editing desk', originalText: 'The final thirty seconds came from a much longer interview.', images: ['/archive/jingtang-edit-placeholder.png'], publicSummary: 'An editing-room reflection.', currentReflection: 'Selecting what not to use was part of telling the story responsibly and clearly.', growthTags: ['visual rhythm', 'interview editing', 'judgement'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'media-wechat', title: 'WeChat Article Layout', type: 'photo', description: 'Placeholder for article structure, cover treatment and final mobile layout.', thumbnail: '/archive/jingtang-wechat-placeholder.png', relatedSkillTags: ['Content planning', 'Copywriting', 'Layout'], visibility: 'public' },
      { id: 'media-live-sheet', title: 'Livestream Review Sheet', type: 'report', description: 'Placeholder for a privacy-safe extract of viewing, interaction and content-performance tracking.', thumbnail: '/archive/jingtang-live-data-placeholder.png', relatedSkillTags: ['Excel', 'Performance review'], visibility: 'soft-private' },
      { id: 'media-edit-timeline', title: 'Video Editing Timeline', type: 'video', description: 'Placeholder for a Premiere Pro / Jianying timeline and a short final edit.', thumbnail: '/archive/jingtang-edit-placeholder.png', relatedSkillTags: ['Premiere Pro', 'Jianying', 'Subtitles'], visibility: 'public', requiresUnlock: true },
    ],
    dialogue: [{ id: 'media-dialogue', speaker: 'system', text: 'A draft folder was left on the production desk.', choices: [
      { label: 'Open the edit-room note', response: 'Unlocked: a reflection on reducing a long interview into a clear short-form narrative.', unlocks: ['media-edit-memory', 'media-edit-timeline'], targetSection: 'memories' },
      { label: 'Inspect campaign evidence', response: 'The archive shows how planning, live operations and post-production connect.', targetSection: 'archive' },
      { label: 'Ask what changed', response: 'I became more deliberate about audience context: where content appears changes how it should be shaped.', targetSection: 'reflection' },
    ] }], privacy: { defaultVisibility: 'public', allowRecruiterView: true },
  },
  {
    id: 'finance', shortTitle: 'Finance Operations', title: 'Finance Chapter: Learning How Markets Are Organised', subtitle: 'Turning market discussions, risk information and operational notes into structured material a team can use.', resumeCategory: 'internship', dateRange: 'Jun — Sep 2024', location: { city: 'Shanghai', country: 'China', label: 'Orient Futures' },
    hero: { unlockText: 'Market notebook unlocked', oneSentenceStory: 'This chapter explores how financial information moves from discussion to structured business action.', currentReflection: 'The internship made financial markets feel less abstract: information quality, risk awareness and clear follow-up shape everyday operations.' },
    growthKeywords: ['financial markets', 'futures', 'meeting notes', 'risk information', 'structured summarising', 'business operations'],
    timelineNodes: [
      { id: 'finance-onboarding', date: 'Jun 2024', title: 'Building a market vocabulary', locationLabel: 'Orient Futures', shortStory: 'I organised material on trading mechanisms, commodity-price drivers and basic strategy language.', growthPoint: 'I learned to separate facts, interpretations, risks and next actions.', roleAtThisPoint: 'Business Operations Intern', hiddenMemory: 'A well-structured one-page summary was often more useful than a much longer set of notes.', relatedMomentIds: ['finance-notebook'], relatedArchiveIds: ['finance-market-notes'] },
      { id: 'finance-meetings', date: 'Jul — Aug 2024', title: 'Listening for decisions', locationLabel: 'Meeting room', shortStory: 'Meeting documentation focused on market views, risk information, action items and follow-up points.', growthPoint: 'Summarising well required understanding why the information mattered to the team.', roleAtThisPoint: 'Meeting & Material Support', hiddenMemory: 'The useful sentence was usually the one that connected a market view to a follow-up action.', relatedMomentIds: ['finance-meeting'], relatedArchiveIds: ['finance-meeting-structure'] },
      { id: 'finance-reflection', date: 'Sep 2024', title: 'Connecting macro and operations', locationLabel: 'Shanghai', shortStory: 'Lectures and business discussions helped connect macro conditions, commodity prices and risk management.', growthPoint: 'I left with better questions about how uncertainty becomes an operational decision.', roleAtThisPoint: 'Reflective Learner', hiddenMemory: 'The internship later made financial optimisation coursework feel more grounded.', relatedMomentIds: ['finance-bridge'], relatedArchiveIds: ['finance-risk-map'] },
    ],
    moments: [
      { id: 'finance-notebook', date: 'Jun 2024', location: 'Shanghai', originalText: 'A new notebook: trading mechanisms on one page, questions I still need to answer on the next.', images: ['/archive/orient-notebook-placeholder.png'], publicSummary: 'A learning note from the start of the internship.', currentReflection: 'Writing down what I did not understand helped me build a more accurate mental map of the business.', growthTags: ['financial literacy', 'curiosity', 'structured learning'], visibility: 'public' },
      { id: 'finance-meeting', date: 'Aug 2024', location: 'Orient Futures', originalText: 'Today’s challenge: summarise the discussion without flattening the uncertainty.', images: ['/archive/orient-meeting-placeholder.png'], publicSummary: 'A privacy-safe meeting-documentation reflection.', currentReflection: 'Good notes preserve decisions, caveats and ownership without reproducing confidential detail.', growthTags: ['meeting notes', 'risk awareness', 'business communication'], visibility: 'soft-private', blurPreview: true },
      { id: 'finance-bridge', date: 'Sep 2024', location: 'Shanghai', originalText: 'A summer of market notes that will make later finance models easier to question.', images: ['/archive/orient-summary-placeholder.png'], publicSummary: 'A closing reflection on connecting work experience with later study.', currentReflection: 'The experience gave context to later optimisation work: constraints and risk preferences come from real organisational needs.', growthTags: ['reflection', 'financial optimisation', 'context'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'finance-market-notes', title: 'Market Information Notes', type: 'report', description: 'A placeholder structure for categorising trading mechanisms, price drivers and risk themes.', thumbnail: '/archive/orient-market-placeholder.png', relatedSkillTags: ['Futures', 'Market information', 'Excel'], visibility: 'public' },
      { id: 'finance-meeting-structure', title: 'Meeting Notes Framework', type: 'pdf', description: 'A sanitised template separating key views, risks, action items and follow-up owners.', thumbnail: '/archive/orient-meeting-placeholder.png', relatedSkillTags: ['Structured summarising', 'Business support'], visibility: 'soft-private' },
      { id: 'finance-risk-map', title: 'Risk Information Map', type: 'presentation', description: 'Placeholder visual connecting macro information, commodity prices and operational relevance.', thumbnail: '/archive/orient-risk-placeholder.png', relatedSkillTags: ['Risk awareness', 'Visual synthesis'], visibility: 'public', requiresUnlock: true },
    ],
    dialogue: [{ id: 'finance-dialogue', speaker: 'system', text: 'A margin note connects this internship to a later optimisation project.', choices: [
      { label: 'Reveal the connection', response: 'Unlocked: real market context later helped Kaixin question model constraints and risk assumptions.', unlocks: ['finance-bridge', 'finance-risk-map'], targetSection: 'memories' },
      { label: 'Open the notebook archive', response: 'The archive focuses on structure rather than confidential business content.', targetSection: 'archive' },
      { label: 'Read the current view', response: 'I now see concise summarising as an analytical skill: deciding what matters is part of understanding.', targetSection: 'reflection' },
    ] }], privacy: { defaultVisibility: 'soft-private', allowRecruiterView: true, notesForMe: 'Never upload confidential company content; use recreated structures only.' },
  },
  {
    id: 'campus-marketing', shortTitle: 'Campus Marketing', title: 'Marketing Chapter: Connecting Users, Communities and Local Businesses', subtitle: 'Learning how local promotion works through campus conversations, community operations and feedback loops.', resumeCategory: 'internship', dateRange: 'Sep 2023 — Present', location: { city: 'Warwick', country: 'United Kingdom', label: 'Warwick campus & local community' },
    hero: { unlockText: 'Local network unlocked', oneSentenceStory: 'This chapter follows small, repeated interactions that connect a service with students, societies, venues and local merchants.', currentReflection: 'It taught me that local marketing is not only reach; trust, timing and useful feedback determine whether a campaign travels.' },
    growthKeywords: ['user communication', 'community operations', 'local marketing', 'feedback collection', 'student market', 'offline promotion'],
    timelineNodes: [
      { id: 'campus-first', date: 'Sep 2023', title: 'Starting with real conversations', locationLabel: 'Warwick campus', shortStory: 'Offline promotion created immediate questions about value, relevance and friction in the sign-up journey.', growthPoint: 'Direct feedback made vague marketing assumptions much easier to challenge.', roleAtThisPoint: 'Sales & Marketing Promoter', hiddenMemory: 'The most useful objection was often more informative than an easy sign-up.', relatedMomentIds: ['campus-first-day'], relatedArchiveIds: ['campus-poster'] },
      { id: 'campus-community', date: '2024', title: 'Maintaining local communities', locationLabel: 'Three local user groups', shortStory: 'Daily community work covered notices, questions, offers and user feedback.', growthPoint: 'Consistency mattered more than occasional bursts of promotion.', roleAtThisPoint: 'Community Operator', hiddenMemory: 'Answering one practical question clearly often helped many silent group members too.', relatedMomentIds: ['campus-community-note'], relatedArchiveIds: ['campus-community-flow'] },
      { id: 'campus-partners', date: '2025 — Present', title: 'Coordinating local channels', locationLabel: 'Warwick & Coventry', shortStory: 'I communicated with merchants, student societies and venues while adapting content to different channels.', growthPoint: 'Partnership work strengthened my ability to align different expectations around one campaign.', roleAtThisPoint: 'Local Promotion Coordinator', hiddenMemory: 'A venue change could reshape the campaign more than another social post.', relatedMomentIds: ['campus-feedback-loop'], relatedArchiveIds: ['campus-feedback'] },
    ],
    moments: [
      { id: 'campus-first-day', date: 'Sep 2023', location: 'Warwick campus', originalText: 'A day of QR codes, questions and learning which explanation actually makes sense to a student in a hurry.', images: ['/archive/hungrypanda-campus-placeholder.png'], publicSummary: 'An early offline-promotion memory.', currentReflection: 'I learned to make the value proposition concrete and to listen for where the user journey felt unclear.', growthTags: ['user communication', 'offline promotion', 'adaptation'], visibility: 'public' },
      { id: 'campus-community-note', date: 'Feb 2024', location: 'Online community', originalText: 'Community operation is mostly small promises kept consistently.', images: ['/archive/hungrypanda-community-placeholder.png'], publicSummary: 'A note on maintaining three local user groups.', currentReflection: 'Useful communication meant timely answers, accurate offers and bringing recurring feedback back into campaign planning.', growthTags: ['community operations', 'reliability', 'feedback'], visibility: 'soft-private', blurPreview: true },
      { id: 'campus-feedback-loop', date: 'Nov 2025', location: 'Warwick', originalText: 'Campaign debrief: the numbers matter, but the comments explain why they moved.', images: ['/archive/hungrypanda-feedback-placeholder.png'], publicSummary: 'A campaign-review memory.', currentReflection: 'The strongest improvement came from combining basic performance tracking with qualitative user feedback.', growthTags: ['campaign review', 'local insight', 'iteration'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'campus-poster', title: 'Campus Promotion Poster', type: 'photo', description: 'Placeholder for a privacy-safe promotional visual and its channel adaptation.', thumbnail: '/archive/hungrypanda-poster-placeholder.png', relatedSkillTags: ['Promotion', 'Content adaptation'], visibility: 'public' },
      { id: 'campus-community-flow', title: 'Community Operation Flow', type: 'presentation', description: 'A simple map of notices, questions, offers and feedback routing.', thumbnail: '/archive/hungrypanda-community-placeholder.png', relatedSkillTags: ['Community operations', 'User support'], visibility: 'public' },
      { id: 'campus-feedback', title: 'Campaign Feedback Snapshot', type: 'report', description: 'Placeholder for anonymised campaign feedback and a download-growth comparison.', thumbnail: '/archive/hungrypanda-feedback-placeholder.png', relatedSkillTags: ['Feedback analysis', 'Local marketing'], visibility: 'soft-private', requiresUnlock: true },
    ],
    dialogue: [{ id: 'campus-dialogue', speaker: 'system', text: 'A campaign pin is still active on the local map.', choices: [
      { label: 'Follow the feedback loop', response: 'Unlocked: a campaign review connecting performance numbers with the reasons users gave.', unlocks: ['campus-feedback-loop', 'campus-feedback'], targetSection: 'memories' },
      { label: 'View local campaign archive', response: 'The evidence shelf contains replaceable poster, workflow and feedback placeholders.', targetSection: 'archive' },
      { label: 'Ask what mattered most', response: 'Repeated, useful communication created more trust than one-off promotion.', targetSection: 'reflection' },
    ] }], privacy: { defaultVisibility: 'public', allowRecruiterView: true, notesForMe: 'Anonymise group screenshots and user comments.' },
  },
  {
    id: 'dance', shortTitle: 'Dance Leadership', title: 'Dance Chapter: Leading Through Rhythm, People and Stage', subtitle: 'A creative leadership story built through rehearsals, showcases, performance pressure and shared ownership.', resumeCategory: 'leadership', dateRange: 'Oct 2022 — Present', location: { city: 'Warwick', country: 'United Kingdom', label: 'CSSA Warwick Dance Team' },
    hero: { unlockText: 'Backstage route unlocked', oneSentenceStory: 'This chapter records how leading a 30+ member dance team turned creative ideas into rehearsals, performances and shared confidence.', currentReflection: 'Dance leadership taught me that a clear plan and a supportive room are not opposites; people perform better when both are present.' },
    growthKeywords: ['leadership', 'event coordination', 'choreography', 'team management', 'performance planning', 'creative confidence'],
    timelineNodes: [
      { id: 'dance-join', date: 'Oct 2022', title: 'Finding a creative community', locationLabel: 'University of Warwick', shortStory: 'Dance became a way to connect across language, culture and the uncertainty of a new university environment.', growthPoint: 'Creative participation made confidence more social and less individual.', roleAtThisPoint: 'Dance Team Member', hiddenMemory: 'The rehearsal room was one of the first places that felt familiar.', relatedMomentIds: ['dance-first-stage'], relatedArchiveIds: ['dance-first-photo'] },
      { id: 'dance-lead', date: '2023 — 2024', title: 'Leading rehearsals and people', locationLabel: 'Warwick rehearsal rooms', shortStory: 'I planned rehearsals, coordinated 30+ members and balanced stage quality with different learning speeds.', growthPoint: 'Leadership became more about creating clarity than having every answer.', roleAtThisPoint: 'Dance Team Leader', hiddenMemory: 'A five-minute individual check-in sometimes solved what a group reminder could not.', relatedMomentIds: ['dance-rehearsal'], relatedArchiveIds: ['dance-schedule'] },
      { id: 'dance-showcase', date: '2024 — 2026', title: 'Building the showcase', locationLabel: 'Warwick & London stages', shortStory: 'Annual showcases involved venue communication, promotion, sponsorship, stage arrangements and on-site delivery.', growthPoint: 'Complex events became manageable when ownership and contingency plans were visible.', roleAtThisPoint: 'Showcase Project Lead', hiddenMemory: 'Backstage calm was often the result of many tiny decisions made weeks earlier.', relatedMomentIds: ['dance-backstage'], relatedArchiveIds: ['dance-showcase'] },
    ],
    moments: [
      { id: 'dance-first-stage', date: 'Jan 2023', location: 'Warwick', originalText: 'A new stage, a new team, and the useful kind of nervousness.', images: ['/archive/cssa-first-stage-placeholder.png'], publicSummary: 'An early university performance memory.', currentReflection: 'Performance gave me a way to participate before I felt fully confident speaking in every setting.', growthTags: ['belonging', 'performance', 'creative confidence'], visibility: 'public' },
      { id: 'dance-rehearsal', date: 'Nov 2024', location: 'Rehearsal room', originalText: 'Thirty people, one formation change, and a rehearsal plan that needs to stay flexible.', images: ['/archive/cssa-rehearsal-placeholder.png'], publicSummary: 'A rehearsal leadership note.', currentReflection: 'I gradually learned to give precise feedback without draining the energy that makes creative work possible.', growthTags: ['team management', 'communication', 'choreography'], visibility: 'soft-private', blurPreview: true },
      { id: 'dance-backstage', date: 'Feb 2026', location: 'Showcase backstage', originalText: 'Five minutes to stage. The room is loud, the plan is quiet, and everyone knows their next cue.', images: ['/archive/cssa-showcase-placeholder.png'], publicSummary: 'A backstage showcase memory.', currentReflection: 'This is what preparation looked like at the final moment: not perfection, but shared readiness.', growthTags: ['event execution', 'calm under pressure', 'team trust'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'dance-first-photo', title: 'First Warwick Performance', type: 'photo', description: 'Placeholder for a university or cultural-event performance photograph.', thumbnail: '/archive/cssa-first-stage-placeholder.png', relatedSkillTags: ['Performance', 'Cultural events'], visibility: 'public' },
      { id: 'dance-schedule', title: 'Rehearsal Schedule', type: 'pdf', description: 'A sample structure for cast groups, formations, rehearsal goals and attendance.', thumbnail: '/archive/cssa-schedule-placeholder.png', relatedSkillTags: ['Planning', 'Team coordination'], visibility: 'soft-private' },
      { id: 'dance-showcase', title: 'CSSA Annual Showcase', type: 'video', description: 'Placeholder for showcase highlights, poster work and project-delivery evidence.', thumbnail: '/archive/cssa-showcase-placeholder.png', relatedSkillTags: ['Event execution', 'Stage planning', 'Leadership'], visibility: 'public', requiresUnlock: true },
    ],
    dialogue: [{ id: 'dance-dialogue', speaker: 'system', text: 'A backstage cue card contains one last memory.', choices: [
      { label: 'Turn over the cue card', response: 'Unlocked: the five minutes before a showcase, when preparation became shared trust.', unlocks: ['dance-backstage', 'dance-showcase'], targetSection: 'memories' },
      { label: 'Enter the showcase archive', response: 'The archive links creative leadership to schedules, event evidence and performance outputs.', targetSection: 'archive' },
      { label: 'Ask about leadership', response: 'I learned to make expectations clear while leaving people enough safety to improve.', targetSection: 'reflection' },
    ] }], privacy: { defaultVisibility: 'public', allowRecruiterView: true, notesForMe: 'Get team consent before adding identifiable close-up photos.' },
  },
  {
    id: 'creator', shortTitle: 'Creator', title: 'Creator Chapter: Building a Voice Through Visual Storytelling', subtitle: 'An evolving practice in topic selection, shooting, editing, captions, covers and platform-aware publishing.', resumeCategory: 'creative', dateRange: 'Ongoing', location: { city: 'Warwick', country: 'United Kingdom', label: 'Personal creative workspace' },
    hero: { unlockText: 'Creator mode unlocked', oneSentenceStory: 'This chapter is a working shelf of experiments in visual rhythm, concise writing and independent production.', currentReflection: 'Making content independently has taught me to move between creative instinct and practical constraints without waiting for a perfect brief.' },
    growthKeywords: ['video editing', 'social media', 'storytelling', 'visual rhythm', 'content production', 'personal branding'],
    timelineNodes: [
      { id: 'creator-observe', date: 'Early experiments', title: 'Learning to notice', locationLabel: 'Everyday life', shortStory: 'The first step was collecting small visual ideas: an edit rhythm, a cover treatment or a short narrative hook.', growthPoint: 'A personal creative practice started with attention rather than equipment.', roleAtThisPoint: 'Visual Observer', hiddenMemory: 'Many useful ideas began as a screenshot or one sentence in a notes app.', relatedMomentIds: ['creator-notes'], relatedArchiveIds: ['creator-moodboard'] },
      { id: 'creator-produce', date: '2023 — 2025', title: 'Producing end to end', locationLabel: 'Warwick', shortStory: 'I practised moving independently through topic choice, shooting, editing, subtitles, covers and publishing.', growthPoint: 'Finishing work created better feedback than endlessly refining an idea in private.', roleAtThisPoint: 'Independent Content Creator', hiddenMemory: 'The first cut usually revealed the story I should have planned.', relatedMomentIds: ['creator-edit'], relatedArchiveIds: ['creator-video'] },
      { id: 'creator-system', date: '2025 — Present', title: 'Building a repeatable workflow', locationLabel: 'Digital workspace', shortStory: 'Templates, visual references and AI-assisted tools began supporting faster prototyping and clearer content systems.', growthPoint: 'Tools became useful when they protected time for judgement rather than replacing it.', roleAtThisPoint: 'AI-assisted Creator', hiddenMemory: 'The best prompt often began after I had already made one imperfect draft.', relatedMomentIds: ['creator-ai'], relatedArchiveIds: ['creator-workflow'] },
    ],
    moments: [
      { id: 'creator-notes', date: 'Idea archive', location: 'Warwick', originalText: 'A small collection of frames, colours and sentences that might become something later.', images: ['/archive/creator-notes-placeholder.png'], publicSummary: 'A visual-reference and idea-capture memory.', currentReflection: 'Not every saved idea becomes a project, but the archive makes my preferences visible over time.', growthTags: ['observation', 'visual taste', 'ideation'], visibility: 'public' },
      { id: 'creator-edit', date: 'Late-night edit', location: 'Personal workspace', originalText: 'Moving the subtitle two beats earlier changed the whole pace.', images: ['/archive/creator-edit-placeholder.png'], publicSummary: 'A small editing decision from an independent video.', currentReflection: 'Editing helped me see rhythm as information: timing changes what an audience notices and feels.', growthTags: ['video editing', 'visual rhythm', 'subtitles'], visibility: 'soft-private', blurPreview: true },
      { id: 'creator-ai', date: '2026', location: 'Digital workspace', originalText: 'Prototype first, then make the prompt more specific.', images: ['/archive/creator-ai-placeholder.png'], publicSummary: 'A note from experimenting with AI-assisted creative work.', currentReflection: 'AI is most useful when I bring a clear point of view, inspect the output and iterate deliberately.', growthTags: ['AI-assisted creation', 'prototyping', 'creative judgement'], visibility: 'public', requiresUnlock: true },
    ],
    archives: [
      { id: 'creator-moodboard', title: 'Visual Moodboard', type: 'photo', description: 'A replaceable collection of colour, composition and typography references.', thumbnail: '/archive/creator-moodboard-placeholder.png', relatedSkillTags: ['Visual direction', 'Moodboarding'], visibility: 'public' },
      { id: 'creator-video', title: 'Short-form Editing Reel', type: 'video', description: 'Placeholder for selected vertical-video edits across rhythm, subtitles and platform adaptation.', thumbnail: '/archive/creator-reel-placeholder.png', relatedSkillTags: ['Premiere Pro', 'CapCut', 'Storytelling'], visibility: 'public' },
      { id: 'creator-workflow', title: 'AI-assisted Content Workflow', type: 'presentation', description: 'A simple workflow from rough idea to prototype, review, refinement and final publishing.', thumbnail: '/archive/creator-workflow-placeholder.png', relatedSkillTags: ['Codex', 'Prototyping', 'Content systems'], visibility: 'public', requiresUnlock: true },
    ],
    dialogue: [{ id: 'creator-dialogue', speaker: 'system', text: 'A draft is waiting behind the final frame.', choices: [
      { label: 'Open the prototype note', response: 'Unlocked: a practical note on using AI after establishing a first creative direction.', unlocks: ['creator-ai', 'creator-workflow'], targetSection: 'memories' },
      { label: 'Browse creative evidence', response: 'The archive is designed to accept reels, screenshots, moodboards and external links later.', targetSection: 'archive' },
      { label: 'Ask about creative identity', response: 'I am still building it. The value of this chapter is showing the process, not claiming a finished style.', targetSection: 'reflection' },
    ] }], privacy: { defaultVisibility: 'public', allowRecruiterView: true, notesForMe: 'Review platform usernames and personal comments before publishing screenshots.' },
  },
]

const text = (english: string, translated?: Partial<LocalizedText>): LocalizedText => ({ en: english, ...translated })
const list = (english: string[], translated?: Partial<LocalizedList>): LocalizedList => ({ en: english, ...translated })

export const storyChapters: StoryChapter[] = baseStoryChapters.map((chapter) => {
  const translated = storyTranslations[chapter.id] || {}
  return {
    ...chapter,
    shortTitle: text(chapter.shortTitle, translated.shortTitle),
    title: text(chapter.title, translated.title),
    subtitle: text(chapter.subtitle, translated.subtitle),
    location: {
      ...chapter.location,
      city: text(chapter.location.city, translated.location?.city),
      country: text(chapter.location.country, translated.location?.country),
      label: text(chapter.location.label, translated.location?.label),
    },
    hero: {
      ...chapter.hero,
      unlockText: text(chapter.hero.unlockText, translated.hero?.unlockText),
      oneSentenceStory: text(chapter.hero.oneSentenceStory, translated.hero?.oneSentenceStory),
      currentReflection: text(chapter.hero.currentReflection, translated.hero?.currentReflection),
    },
    growthKeywords: list(chapter.growthKeywords, translated.growthKeywords),
    timelineNodes: chapter.timelineNodes.map((node) => {
      const nodeTranslation = translated.timeline?.[node.id] || {}
      return { ...node, title: text(node.title, nodeTranslation.title), locationLabel: text(node.locationLabel, nodeTranslation.locationLabel), shortStory: text(node.shortStory, nodeTranslation.shortStory), growthPoint: text(node.growthPoint, nodeTranslation.growthPoint), roleAtThisPoint: text(node.roleAtThisPoint, nodeTranslation.roleAtThisPoint), hiddenMemory: text(node.hiddenMemory, nodeTranslation.hiddenMemory) }
    }),
    moments: chapter.moments.map((moment) => {
      const momentTranslation = translated.moments?.[moment.id] || {}
      return { ...moment, location: moment.location ? text(moment.location, momentTranslation.location) : undefined, originalText: text(moment.originalText, momentTranslation.originalText), translatedText: moment.translatedText ? text(moment.translatedText, momentTranslation.translatedText) : undefined, publicSummary: text(moment.publicSummary, momentTranslation.publicSummary), currentReflection: text(moment.currentReflection, momentTranslation.currentReflection), growthTags: list(moment.growthTags, momentTranslation.growthTags) }
    }),
    archives: chapter.archives.map((archive) => {
      const archiveTranslation = translated.archives?.[archive.id] || {}
      return { ...archive, title: text(archive.title, archiveTranslation.title), description: text(archive.description, archiveTranslation.description), relatedSkillTags: list(archive.relatedSkillTags, archiveTranslation.relatedSkillTags) }
    }),
    dialogue: chapter.dialogue.map((step) => {
      const stepTranslation = translated.dialogue?.[step.id] || {}
      return { ...step, text: text(step.text, stepTranslation.text), choices: step.choices?.map((choice, index) => ({ ...choice, label: text(choice.label, stepTranslation.choices?.[index]?.label), response: text(choice.response, stepTranslation.choices?.[index]?.response) })) }
    }),
    privacy: { ...chapter.privacy, notesForMe: chapter.privacy.notesForMe ? text(chapter.privacy.notesForMe, translated.privacy?.notesForMe) : undefined },
  } as StoryChapter
})

export const getStoryChapter = (chapterId: string) => storyChapters.find((chapter) => chapter.id === chapterId)
