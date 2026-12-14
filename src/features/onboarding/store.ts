import { create } from 'zustand';
import type {
  OnboardingStepId, ProjectDetails, TeamFormation, MentorSelection,
  ProjectAnalysis, AnalysisPhase, DocItem, GitHubRepo, RoadmapView,
  ResearchCenter, SubmissionChecklist, TeamMember,
} from './types';
import {
  ANALYSIS_RESULT, DEFAULT_GITHUB, ROADMAP_MILESTONES, RESEARCH_RESOURCES,
  RESEARCH_GAP, RESEARCH_FUTURE_SCOPE, CONNECTED_REPO,
} from './data';

const EMPTY_DETAILS: ProjectDetails = {
  title: '', domain: '', category: '', projectType: '',
  academicYear: '', semester: '', department: '', abstract: '',
  problemStatement: '', objectives: '', expectedOutcome: '', targetUsers: '',
  visibility: 'college',
};

const EMPTY_TEAM: TeamFormation = {
  mode: 'create', members: [], compatibilityScore: 0, skillCoverage: 0,
};

const EMPTY_MENTORS: MentorSelection = {
  guide: null, coGuide: null, industryMentor: null,
};

const EMPTY_CHECKLIST: SubmissionChecklist = {
  documents: false, guide: false, team: false, repository: false,
  timeline: false, research: false,
};

const EMPTY_ROADMAP: RoadmapView = {
  milestones: [], view: 'gantt',
};

interface OnboardingStore {
  currentStep: number;
  inviteCode: string;
  groupName: string;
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

  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateDetails: (patch: Partial<ProjectDetails>) => void;
  setTeamMode: (mode: TeamFormation['mode']) => void;
  setGroupName: (name: string) => void;
  regenerateInviteCode: () => void;
  addMember: (m: TeamMember) => void;
  removeMember: (id: string) => void;
  setLeader: (id: string) => void;
  setMemberContribution: (id: string, pct: number) => void;
  setMentor: (slot: keyof MentorSelection, f: MentorSelection[keyof MentorSelection]) => void;
  runAnalysis: (onPhase: (p: AnalysisPhase) => void) => Promise<void>;
  addDocument: (doc: DocItem) => void;
  removeDocument: (id: string) => void;
  analyzeDocument: (id: string) => void;
  connectGithub: () => void;
  setGithubField: (field: keyof GitHubRepo, value: string) => void;
  generateRoadmap: () => void;
  setRoadmapView: (view: RoadmapView['view']) => void;
  reorderMilestone: (id: string, dir: 'up' | 'down') => void;
  generateResearch: () => void;
  recomputeChecklist: () => void;
  submit: () => void;
  reset: () => void;
}

export const useOnboarding = create<OnboardingStore>((set, get) => ({
  currentStep: 0,
  inviteCode: 'D17-PS26',
  groupName: 'Group D-17',
  details: { ...EMPTY_DETAILS },
  team: { ...EMPTY_TEAM },
  mentors: { ...EMPTY_MENTORS },
  analysis: null,
  analysisPhase: 'idle',
  documents: [],
  github: { ...DEFAULT_GITHUB },
  roadmap: { ...EMPTY_ROADMAP },
  research: null,
  checklist: { ...EMPTY_CHECKLIST },
  submitted: false,

  setStep: (step) => set({ currentStep: step }),
  nextStep: () => set((s) => ({ currentStep: Math.min(s.currentStep + 1, 9) })),
  prevStep: () => set((s) => ({ currentStep: Math.max(s.currentStep - 1, 0) })),

  updateDetails: (patch) => set((s) => ({ details: { ...s.details, ...patch } })),

  setTeamMode: (mode) => set((s) => ({ team: { ...s.team, mode } })),
  setGroupName: (groupName) => set({ groupName }),
  regenerateInviteCode: () => set({ inviteCode: `PS-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Math.floor(10 + Math.random() * 89)}` }),

  addMember: (m) => set((s) => {
    const members = [...s.team.members, m];
    return { team: { ...s.team, members, ...computeTeamStats(members) } };
  }),

  removeMember: (id) => set((s) => {
    const members = s.team.members.filter((m) => m.id !== id);
    return { team: { ...s.team, members, ...computeTeamStats(members) } };
  }),

  setLeader: (id) => set((s) => ({
    team: { ...s.team, members: s.team.members.map((m) => ({ ...m, isLeader: m.id === id })) },
  })),

  setMemberContribution: (id, pct) => set((s) => ({
    team: { ...s.team, members: s.team.members.map((m) => m.id === id ? { ...m, contribution: pct } : m) },
  })),

  setMentor: (slot, f) => set((s) => ({ mentors: { ...s.mentors, [slot]: f } })),

  runAnalysis: async (onPhase) => {
    const phases: AnalysisPhase[] = ['similar', 'papers', 'innovation', 'patent', 'timeline', 'suggestions'];
    for (const p of phases) {
      set({ analysisPhase: p });
      onPhase(p);
      await delay(800 + Math.random() * 600);
    }
    set({ analysisPhase: 'done', analysis: { ...ANALYSIS_RESULT } });
    onPhase('done');
  },

  addDocument: (doc) => set((s) => ({ documents: [...s.documents, doc] })),
  removeDocument: (id) => set((s) => ({ documents: s.documents.filter((d) => d.id !== id) })),

  analyzeDocument: (id) => {
    set((s) => ({ documents: s.documents.map((d) => d.id === id ? { ...d, status: 'analyzing' } : d) }));
    setTimeout(() => {
      set((s) => ({
        documents: s.documents.map((d) => d.id === id ? {
          ...d, status: 'analyzed',
          summary: 'AI extracted key requirements and identified the primary problem domain. The document covers system architecture, data flow, and expected outcomes.',
          keywords: ['computer vision', 'waste classification', 'YOLOv8', 'edge deployment', 'real-time detection'],
          techStack: ['Python', 'PyTorch', 'FastAPI', 'React', 'Docker'],
          requirements: ['Camera module access', 'Edge GPU device', 'Waste image dataset', 'Cloud storage for logs'],
        } : d),
      }));
    }, 2200);
  },

  connectGithub: () => {
    set({ github: { ...CONNECTED_REPO } });
  },

  setGithubField: (field, value) => set((s) => ({ github: { ...s.github, [field]: value } })),

  generateRoadmap: () => set({ roadmap: { milestones: ROADMAP_MILESTONES.map((m) => ({ ...m })), view: get().roadmap.view || 'gantt' } }),

  setRoadmapView: (view) => set((s) => ({ roadmap: { ...s.roadmap, view } })),

  reorderMilestone: (id, dir) => set((s) => {
    const milestones = [...s.roadmap.milestones];
    const i = milestones.findIndex((m) => m.id === id);
    const j = dir === 'up' ? i - 1 : i + 1;
    if (i < 0 || j < 0 || j >= milestones.length) return {};
    [milestones[i], milestones[j]] = [milestones[j], milestones[i]];
    return { roadmap: { ...s.roadmap, milestones } };
  }),

  generateResearch: () => set({
    research: { resources: RESEARCH_RESOURCES, gap: RESEARCH_GAP, futureScope: RESEARCH_FUTURE_SCOPE },
  }),

  recomputeChecklist: () => set((s) => ({
    checklist: {
      documents: s.documents.length >= 4,
      guide: s.mentors.guide !== null,
      team: s.team.members.length >= 2,
      repository: s.github.connected,
      timeline: s.roadmap.milestones.length > 0,
      research: s.research !== null,
    },
  })),

  submit: () => set({ submitted: true }),
  reset: () => set({
    currentStep: 0, details: { ...EMPTY_DETAILS }, team: { ...EMPTY_TEAM },
    mentors: { ...EMPTY_MENTORS }, analysis: null, analysisPhase: 'idle',
    documents: [], github: { ...DEFAULT_GITHUB }, roadmap: { ...EMPTY_ROADMAP },
    research: null, checklist: { ...EMPTY_CHECKLIST }, submitted: false,
  }),
}));

function computeTeamStats(members: TeamMember[]): { compatibilityScore: number; skillCoverage: number } {
  if (members.length === 0) return { compatibilityScore: 0, skillCoverage: 0 };
  const uniqueSkills = new Set(members.flatMap((m) => m.name));
  const balance = Math.min(members.length / 3, 1);
  const compatibility = Math.round(60 + balance * 25 + Math.min(members.length * 5, 15));
  const coverage = Math.round(Math.min(uniqueSkills.size * 12, 100));
  return { compatibilityScore: Math.min(compatibility, 98), skillCoverage: Math.min(coverage, 95) };
}

function delay(ms: number): Promise<void> {
  return new Promise((res) => setTimeout(res, ms));
}
