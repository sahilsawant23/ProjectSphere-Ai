export type OnboardingStepId =
  | 'details'
  | 'team'
  | 'mentors'
  | 'analysis'
  | 'documents'
  | 'github'
  | 'roadmap'
  | 'research'
  | 'preview'
  | 'submit';

export interface StepMeta {
  id: OnboardingStepId;
  label: string;
  short: string;
  icon: string;
  tip: string;
}

export type ProjectVisibility = 'private' | 'college' | 'public';

export interface ProjectDetails {
  title: string;
  domain: string;
  category: string;
  projectType: string;
  academicYear: string;
  semester: string;
  department: string;
  abstract: string;
  problemStatement: string;
  objectives: string;
  expectedOutcome: string;
  targetUsers: string;
  visibility: ProjectVisibility;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  department: string;
  skills: string[];
  cgpa: number;
  availability: 'available' | 'busy' | 'unavailable';
  contribution: number;
}

export interface TeamMember {
  id: string;
  name: string;
  avatar: string;
  role: string;
  contribution: number;
  isLeader: boolean;
}

export interface TeamFormation {
  mode: 'create' | 'join' | 'ai' | 'invite';
  members: TeamMember[];
  compatibilityScore: number;
  skillCoverage: number;
}

export interface FacultyMember {
  id: string;
  name: string;
  avatar: string;
  designation: string;
  experience: number;
  specialization: string;
  projectsGuided: number;
  rating: number;
  availability: 'available' | 'limited' | 'unavailable';
  researchAreas: string[];
}

export interface MentorSelection {
  guide: FacultyMember | null;
  coGuide: FacultyMember | null;
  industryMentor: FacultyMember | null;
}

export type AnalysisPhase =
  | 'idle' | 'similar' | 'papers' | 'innovation'
  | 'patent' | 'timeline' | 'suggestions' | 'done';

export interface ProjectAnalysis {
  innovationScore: number;
  complexityScore: number;
  difficulty: string;
  researchGap: string;
  commercialPotential: number;
  patentPotential: number;
  estimatedCost: string;
  expectedTimeline: string;
  riskLevel: string;
  riskScore: number;
  successProbability: number;
}

export interface DocItem {
  id: string;
  name: string;
  type: string;
  size: string;
  version: number;
  status: 'uploaded' | 'analyzing' | 'analyzed';
  summary?: string;
  keywords?: string[];
  techStack?: string[];
  requirements?: string[];
}

export interface GitHubRepo {
  connected: boolean;
  url: string;
  branch: string;
  liveDemoUrl: string;
  figmaLink: string;
  docsLink: string;
  stars: number;
  forks: number;
  commits: number;
  contributors: number;
  languages: { name: string; pct: number }[];
  health: number;
  recentActivity: { id: string; type: string; text: string; time: string }[];
}

export interface RoadmapPhase {
  id: string;
  week: string;
  title: string;
  tasks: string[];
  dependencies: string[];
  progress: number;
  status: 'todo' | 'active' | 'done';
}

export interface RoadmapView {
  milestones: RoadmapPhase[];
  view: 'calendar' | 'kanban' | 'gantt';
}

export interface ResearchResource {
  id: string;
  title: string;
  type: 'IEEE' | 'Springer' | 'ACM' | 'GitHub' | 'Dataset' | 'API' | 'Article' | 'Library' | 'Framework';
  source: string;
  relevance: number;
  summary: string;
  url: string;
}

export interface ResearchCenter {
  resources: ResearchResource[];
  gap: string[];
  futureScope: string[];
}

export interface SubmissionChecklist {
  documents: boolean;
  guide: boolean;
  team: boolean;
  repository: boolean;
  timeline: boolean;
  research: boolean;
}

export interface OnboardingState {
  currentStep: number;
  details: ProjectDetails;
  team: TeamFormation;
  mentors: MentorSelection;
  analysis: ProjectAnalysis | null;
  analysisPhase: AnalysisPhase;
  documents: DocItem[];
  github: GitHubRepo;
  roadmap: RoadmapView;
  research: ResearchCenter | null;
  checklist: SubmissionChecklist;
  submitted: boolean;
}
