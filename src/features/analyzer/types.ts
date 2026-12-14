export type AnalyzerPhase =
  | 'idle'
  | 'search-ieee'
  | 'search-springer'
  | 'search-acm'
  | 'analyzing'
  | 'gaps'
  | 'novelty'
  | 'done';

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  year: number;
  venue: string;
  summary: string;
  similarity: number;
  citations: number;
  url: string;
  solvedAspects: string[];
}

export interface ResearchGap {
  solved: string[];
  unsolved: string[];
  missingTech: string[];
  opportunities: string[];
}

export interface NovelFeature {
  id: string;
  name: string;
  icon: string;
  innovation: number;
  rationale: string;
}

export interface ScoreCategory {
  label: string;
  value: number;
  description: string;
}

export interface InnovationScore {
  overall: number;
  categories: ScoreCategory[];
}

export interface TechRecommendation {
  category: string;
  icon: string;
  picks: { name: string; reason: string }[];
}

export interface TimelinePhase {
  week: string;
  title: string;
  tasks: string[];
  duration: string;
}

export interface DifficultyAssessment {
  level: string;
  budget: string;
  teamSize: string;
  devTime: string;
  riskLevel: string;
  riskScore: number;
}

export interface PaperComparison {
  paper: string;
  approach: string;
  dataset: string;
  accuracy: string;
  limitation: string;
}

export interface PatentOpportunity {
  probability: number;
  commercialPotential: string;
  startupPotential: string;
  globalImpact: string;
  filingAreas: string[];
}

export interface AIRecommendation {
  id: string;
  title: string;
  detail: string;
  impact: 'high' | 'medium' | 'low';
  icon: string;
}

export interface AnalyzerResult {
  idea: string;
  papers: ResearchPaper[];
  gap: ResearchGap;
  features: NovelFeature[];
  score: InnovationScore;
  tech: TechRecommendation[];
  timeline: TimelinePhase[];
  difficulty: DifficultyAssessment;
  comparison: PaperComparison[];
  patent: PatentOpportunity;
  recommendations: AIRecommendation[];
}

export interface LoadingStep {
  id: AnalyzerPhase;
  label: string;
  detail: string;
}
