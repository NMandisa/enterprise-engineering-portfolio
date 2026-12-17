export type CredentialStatus = 'Verified' | 'Completed Training' | 'Study Pathway';
export type QualificationStatus = 'Completed' | 'In Progress';
export type LifecycleMaturity =
  | 'Conceptual'
  | 'Designed'
  | 'In Progress'
  | 'Implemented'
  | 'Tested'
  | 'Deployed'
  | 'Planned';

export type TechClassification =
  | 'Language Ecosystem'
  | 'Enterprise Platform'
  | 'Established'
  | 'Modern'
  | 'Configuration'
  | 'SPA Framework'
  | 'SSR'
  | 'Templating'
  | 'Server-Centric UI'
  | 'Java Web'
  | 'Data Platform';

export interface SkillTile {
  name: string;
  icon: string;
  classification: TechClassification;
}

export interface SkillCategoryGroup {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  skills: SkillTile[];
}

export interface EngineeringCapability {
  id: string;
  title: string;
  domainTag: string;
  description: string;
  icon: string;
}

export interface AcademicQualification {
  id: string;
  qualification: string;
  fieldOfStudy?: string;
  institution: string;
  period: string;
  status?: QualificationStatus;
  qualificationCode?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  category:
    | 'SAP Certification'
    | 'SAP Technical Training'
    | 'SAP Developer Training'
    | 'Enterprise Architecture';
  issuer: string;
  issueDate?: string;
  targetYear?: number;
  status: CredentialStatus;
  credentialCode?: string;
  skillsCovered: string[];
  verificationUrl?: string;
}

export interface TechStackEra {
  era: string;
  period: string;
  title: string;
  description: string;
  technologies: string[];
}

export interface FeaturedArchitectureTeaser {
  id: string;
  domain: string;
  title: string;
  summary: string;
  implementationNote: string;
  engineeringDecisions?: string[];
  status: LifecycleMaturity;
  tags: string[];
  repoUrl?: string;
}

export interface FeaturedJournalTeaser {
  slug: string;
  title: string;
  summary: string;
  articleType: 'Technical Investigation' | 'Architectural Analysis' | 'Case Study';
  category: string;
  publishedDate: string;
  readTime: string;
}

export interface OverviewContent {
  engineerName: string;
  headline: string;
  leadStatement: string;
  supportingStatement: string;
  philosophy: string;
  careerStartYear: number;
  corePillars: string[];
  industrySectors: string[];
  githubUrl: string;
  linkedinUrl: string;
  engineeringCapabilities: EngineeringCapability[];
  education: AcademicQualification[];
  technologyEvolution: TechStackEra[];
  skillGroups: SkillCategoryGroup[];
  credentials: CredentialItem[];
  featuredPocs: FeaturedArchitectureTeaser[];
  featuredArticles: FeaturedJournalTeaser[];
}