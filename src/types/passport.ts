export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  score: string;
  details: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export type PortraitSource = 'studio' | 'github' | 'custom';

export interface ResumeProfile {
  fullName: string;
  surname: string;
  givenNames: string;
  handle: string;
  passportNo: string;
  nationality: string;
  originTag: string;
  roleTitle: string;
  placeOfBase: string;
  issuingAuthority: string;
  dateOfIssue: string;
  statusLabel: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  summary: string;
  portraitSource: PortraitSource;
  customPortraitDataUrl: string | null;
  education: EducationEntry[];
  experience: ExperienceEntry[];
  skills: SkillGroup[];
  interests: string[];
  certifications: string[];
}

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  hireable: boolean | null;
  blog: string;
  location: string | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  size: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
}

export interface ProjectMeta {
  title: string;
  category: string;
  summary: string;
  architecture: string[];
  stack: string[];
  stampCode: string;
  year: string;
}

export type StampShape = 'round' | 'rect' | 'oval' | 'hex';
export type StampTone = 'navy' | 'crimson' | 'emerald' | 'saffron' | 'indigo';

export interface VisaStamp {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  date: string;
  authority: string;
  shape: StampShape;
  tone: StampTone;
  rotation: number;
  isCustom?: boolean;
}

export type RepoLanguageMap = Record<string, Record<string, number>>;

export type SpreadIndex = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
// 0: Closed Front Cover
// 1: Spread 1 (01 Preamble + 02 Bio-Data & MRZ)
// 2: Spread 2 (03 Academics/Skills + 04 Experience)
// 3: Spread 3 (05–06 Featured GitHub Projects & Directory)
// 4: Spread 4 (07 Language Experience Stamps + 08 Dev Experience & Apps Built Stamps)
// 5: Spread 5 (09 Official Ink Stamps + 10 Endorsement Stamp Pad)
// 6: Spread 6 (11 Full GitHub Ledger + 12 Contact & Declarations)
// 7: Closed Back Cover
