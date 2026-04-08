export type SectionId = 'home' | 'about' | 'skills' | 'experience' | 'projects' | 'contact'

export interface NavItem {
  id: SectionId
  label: string
  icon: string
}

export interface SkillItem {
  name: string
  level: number
  color: string
  category: string
  icon: string
}

export interface ProjectItem {
  id: string
  title: string
  subtitle: string
  period: string
  tech: string[]
  description: string
  achievements: string[]
  color: string
  link?: string
  gradient: string
}

export interface ExperienceItem {
  company: string
  role: string
  period: string
  description: string
  tech: string[]
  color: string
}

export interface ContactItem {
  label: string
  value: string
  link?: string
  icon: string
  color: string
}
