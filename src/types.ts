export type ProjectCategory = 'AI & ML' | 'Full-Stack' | 'Systems' | 'Hackathon' | 'Research';

export type SkillDomainId = 'ai' | 'frontend' | 'backend' | 'core';

export type SceneQuality = 'high' | 'eco';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  summary: string;
  problem: string;
  architecture: string[];
  highlights: string[];
  tech: string[];
  categories: ProjectCategory[];
  accent: string;
  year: string;
  role: string;
  status: string;
  visibility: 'public' | 'private';
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  metrics?: { label: string; value: string }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  type: 'Full-Time' | 'Internship' | 'Founder' | 'Hackathon' | 'Community' | 'Leadership' | 'Education';
  accent: string;
  summary: string;
  highlights: string[];
  tech: string[];
}

export interface SkillDomain {
  id: SkillDomainId;
  label: string;
  shortLabel: string;
  accent: string;
  description: string;
  skills: { name: string; focus?: string }[];
  clusterCenter: [number, number, number];
}

export interface HighlightItem {
  id: string;
  eyebrow: string;
  title: string;
  detail: string;
  accent: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  location?: string;
  accent: string;
}

export interface PublicationItem {
  title: string;
  journal: string;
  issn: string;
  year: string;
  summary: string;
  metrics: { label: string; value: string; note?: string }[];
}

export interface CredentialGroup {
  id: string;
  label: string;
  accent: string;
  items: { title: string; subtitle: string; meta?: string }[];
}
