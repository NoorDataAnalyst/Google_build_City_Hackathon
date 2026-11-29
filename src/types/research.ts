export enum UserRole {
  STUDENT = 'student',
  RESEARCHER = 'researcher',
}

export enum ApplicationStatus {
  PENDING = 'Pending',
  UNDER_REVIEW = 'Under Review',
  ACCEPTED = 'Accepted',
  REJECTED = 'Rejected',
}

export enum ExperienceLevel {
  BEGINNER = 'Beginner Friendly',
  INTERMEDIATE = 'Intermediate',
}

export enum WorkMode {
  REMOTE = 'Remote',
  ONSITE = 'On-site',
  HYBRID = 'Hybrid',
}

export enum CompensationType {
  PAID = 'Paid',
  VOLUNTARY = 'Voluntary',
}

export const RESEARCH_DOMAINS = [
  'Marketing Analytics',
  'Natural Language Processing',
  'Artificial Intelligence and Machine Learning',
  'Business Analytics',
  'Consumer Behaviour',
  'Social Sciences',
  'Economics and Econometrics',
  'Data Science',
  'Healthcare Research',
  'Environmental Research',
] as const;

export type ResearchDomain = (typeof RESEARCH_DOMAINS)[number];

export type PageView =
  | 'home'
  | 'explore'
  | 'surveys'
  | 'applications'
  | 'dashboard'
  | 'profile'
  | 'post-opportunity'
  | 'manage-projects'
  | 'applications-received';

export interface Opportunity {
  id: string;
  title: string;
  description: string;
  domain: ResearchDomain;
  objectives: string[];
  requiredSkills: string[];
  eligibilityRequirements: string;
  assistantsNeeded: number;
  experienceLevel: ExperienceLevel;
  beginnerLabels: string[];
  workMode: WorkMode;
  compensation: CompensationType;
  stipendDetails?: string;
  duration: string;
  deadline: string;
  publishedAt: string;
  researcherId: string;
  researcherName: string;
  researcherTitle: string;
  researcherAffiliation: string;
  status: 'Open' | 'Closed';
}

export interface Application {
  id: string;
  opportunityId: string;
  opportunityTitle: string;
  researcherName: string;
  researcherAffiliation: string;
  domain: ResearchDomain;
  studentName: string;
  university: string;
  academicBackground: string;
  relevantSkills: string[];
  whyInterested: string;
  contribution: string;
  relevantExperience?: string;
  submittedAt: string;
  status: ApplicationStatus;
}

export interface Survey {
  id: string;
  title: string;
  category: ResearchDomain;
  purpose: string;
  targetRespondents: string;
  eligibilityCriteria: string;
  estimatedMinutes: number;
  researcherName: string;
  affiliation: string;
  externalUrl: string;
  publishedAt: string;
  ethicsConfirmed: boolean;
}

export interface StudentProfile {
  fullName: string;
  university: string;
  degreeProgram: string;
  currentSemester: string;
  researchInterests: ResearchDomain[];
  skills: string[];
  previousExperience: string;
  bio: string;
  portfolioUrl: string;
}

export interface ResearcherProfile {
  id: string;
  fullName: string;
  title: string;
  department: string;
  affiliation: string;
  researchFocus: ResearchDomain[];
  labWebsite: string;
  bio: string;
}

export interface AppState {
  role: UserRole;
  hasSelectedRole: boolean;
  studentProfile: StudentProfile;
  researcherProfile: ResearcherProfile;
  opportunities: Opportunity[];
  applications: Application[];
  surveys: Survey[];
  completedSurveyIds: string[];
}
