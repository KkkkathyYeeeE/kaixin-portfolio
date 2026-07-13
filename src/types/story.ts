import type { LocalizedList, LocalizedText } from '../i18n/types'

export type Visibility = 'public' | 'soft-private' | 'private'

export type ResumeCategory =
  | 'education'
  | 'internship'
  | 'project'
  | 'leadership'
  | 'creative'
  | 'skills'

export type TimelineNode = {
  id: string
  date: string
  title: LocalizedText
  locationLabel: LocalizedText
  shortStory: LocalizedText
  growthPoint: LocalizedText
  roleAtThisPoint: LocalizedText
  hiddenMemory: LocalizedText
  relatedMomentIds?: string[]
  relatedArchiveIds?: string[]
  unlocks?: string[]
}

export type WechatMoment = {
  id: string
  date: string
  location?: LocalizedText
  originalText: LocalizedText
  translatedText?: LocalizedText
  images: string[]
  publicSummary: LocalizedText
  currentReflection: LocalizedText
  growthTags: LocalizedList
  visibility: Visibility
  blurPreview?: boolean
  requiresUnlock?: boolean
}

export type ArchiveItem = {
  id: string
  title: LocalizedText
  type: 'photo' | 'pdf' | 'presentation' | 'video' | 'code' | 'report' | 'certificate' | 'link'
  description: LocalizedText
  link?: string
  thumbnail?: string
  relatedSkillTags: LocalizedList
  visibility: Visibility
  requiresUnlock?: boolean
}

export type DialogueStep = {
  id: string
  speaker: 'system' | 'kaixin' | 'visitor'
  text: LocalizedText
  choices?: {
    label: LocalizedText
    response: LocalizedText
    unlocks?: string[]
    targetSection?: 'memories' | 'archive' | 'reflection'
    nextStepId?: string
  }[]
}

export type PrivacySetting = {
  defaultVisibility: Visibility
  allowRecruiterView: boolean
  notesForMe?: LocalizedText
}

export type StoryChapter = {
  id: string
  title: LocalizedText
  shortTitle: LocalizedText
  subtitle: LocalizedText
  resumeCategory: ResumeCategory
  dateRange: string
  location: {
    city: LocalizedText
    country: LocalizedText
    label: LocalizedText
    coordinates?: { lat: number; lng: number }
  }
  hero: {
    unlockText: LocalizedText
    oneSentenceStory: LocalizedText
    currentReflection: LocalizedText
    backgroundImage?: string
  }
  growthKeywords: LocalizedList
  timelineNodes: TimelineNode[]
  moments: WechatMoment[]
  archives: ArchiveItem[]
  dialogue: DialogueStep[]
  privacy: PrivacySetting
}
