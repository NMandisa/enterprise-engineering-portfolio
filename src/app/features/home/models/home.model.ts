export type CredentialStatus = 'Verified' | 'Completed Training' | 'In Progress';
export type TechRoleBadge = 'Established' | 'Modern' | 'SSR' | 'Legacy';

export interface SkillTile {
  name: string;
  icon: string;
  role?: TechRoleBadge;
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
}

export interface CredentialItem {
  id: string;
  title: string;
  category: 'SAP Certification' | 'SAP Technical Training' | 'Enterprise Architecture';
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
  status: 'Implemented' | 'In Progress' | 'Planned';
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

/**
 * Aggregated domain contract for future Spring Boot REST API: GET /api/v1/overview
 */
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