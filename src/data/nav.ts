import {
  LayoutDashboard, Compass, BookOpen, KanbanSquare, GitPullRequest, FileText,
  Presentation, Mic, Users, BarChart3, Calendar, Settings, Bell, MessageSquare,
  Trophy, GitBranch, FolderKanban, TrendingUp, ShieldCheck, Building2, GraduationCap,
  ClipboardList, ScanSearch, Rocket, Route, FolderOpen, Brain, type LucideIcon,
} from 'lucide-react';

const I = (n: string): LucideIcon => {
  const map: Record<string, LucideIcon> = {
    LayoutDashboard, Compass, BookOpen, KanbanSquare, GitPullRequest, FileText,
    Presentation, Mic, Users, BarChart3, Calendar, Settings, Bell, MessageSquare,
    Trophy, GitBranch, FolderKanban, TrendingUp, ShieldCheck, Building2, GraduationCap,
    ClipboardList, ScanSearch, Rocket, Route, FolderOpen, Brain,
  };
  return map[n] ?? LayoutDashboard;
};

export interface NavDef {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

export const iconFor = (name: string): LucideIcon => I(name);

export const STUDENT_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'projects', label: 'Projects', icon: 'FolderKanban' },
  { id: 'onboarding', label: 'Register Project', icon: 'Rocket' },
  { id: 'intelligence', label: 'Intelligence Lab', icon: 'Brain' },
  { id: 'documents', label: 'Documents & Feedback', icon: 'FileText' },
  { id: 'agents', label: 'AI Agents', icon: 'Compass', badge: 8 },
  { id: 'kanban', label: 'Kanban Board', icon: 'KanbanSquare' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
  { id: 'leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { id: 'github', label: 'GitHub', icon: 'GitBranch' },
  { id: 'research-gap', label: 'Research Gap Analyzer', icon: 'ScanSearch' },
  { id: 'presentation', label: 'Examiner Mode', icon: 'Presentation' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 3 },
];

export const FACULTY_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'students', label: 'Students', icon: 'GraduationCap' },
  { id: 'approvals', label: 'Approvals', icon: 'ClipboardList', badge: 5 },
  { id: 'documents', label: 'Documents & Feedback', icon: 'FileText' },
  { id: 'intelligence', label: 'K-Means & AI Lab', icon: 'Brain' },
  { id: 'agents', label: 'AI Agents', icon: 'Compass', badge: 8 },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
  { id: 'presentation', label: 'Examiner Mode', icon: 'Presentation' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 7 },
];

export const ADMIN_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'departments', label: 'Departments', icon: 'Building2' },
  { id: 'users', label: 'Users & RBAC', icon: 'Users' },
  { id: 'faculty', label: 'Faculty Guides', icon: 'GraduationCap' },
  { id: 'projects', label: 'All Projects', icon: 'FolderKanban' },
  { id: 'documents', label: 'Documents Archive', icon: 'FileText' },
  { id: 'approvals', label: 'Approvals', icon: 'ClipboardList', badge: 4 },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'logs', label: 'Security & Auth Logs', icon: 'ShieldCheck' },
  { id: 'presentation', label: 'Examiner Mode', icon: 'Presentation' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export const RECRUITER_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'talent', label: 'Talent Pool', icon: 'GraduationCap', badge: 6 },
  { id: 'projects', label: 'Project Showcase', icon: 'FolderKanban' },
  { id: 'leaderboard', label: 'Top Innovators', icon: 'Trophy' },
  { id: 'github', label: 'GitHub Portfolios', icon: 'GitBranch' },
  { id: 'calendar', label: 'Interviews', icon: 'Calendar' },
  { id: 'analytics', label: 'Hiring Analytics', icon: 'BarChart3' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 2 },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export const INDUSTRY_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'interns', label: 'Problem & Interns', icon: 'GraduationCap', badge: 4 },
  { id: 'projects', label: 'Sponsored Projects', icon: 'FolderKanban' },
  { id: 'talent', label: 'Candidate Pool', icon: 'Users' },
  { id: 'reviews', label: 'Mentor Reviews', icon: 'ClipboardList' },
  { id: 'github', label: 'Repo Activity', icon: 'GitBranch' },
  { id: 'calendar', label: 'Sync Schedule', icon: 'Calendar' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 3 },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export const EXAMINER_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'presentation', label: 'Presentation Mode', icon: 'Presentation' },
  { id: 'reviews', label: 'Rubric Evaluation', icon: 'ClipboardList', badge: 4 },
  { id: 'documents', label: 'Approved Docs', icon: 'FileText' },
  { id: 'intelligence', label: 'AI Methodology Lab', icon: 'Brain' },
  { id: 'viva', label: 'AI Viva Examiner', icon: 'Mic' },
  { id: 'students', label: 'Cohort Monitor', icon: 'GraduationCap' },
  { id: 'projects', label: 'Submissions', icon: 'FolderKanban' },
  { id: 'research-gap', label: 'Novelty & Gap Check', icon: 'ScanSearch' },
  { id: 'analytics', label: 'Score Analytics', icon: 'BarChart3' },
  { id: 'logs', label: 'Audit Trail', icon: 'ShieldCheck' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

export const HOD_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'departments', label: 'Dept & K-Means Teams', icon: 'Building2' },
  { id: 'intelligence', label: 'K-Means Simulator', icon: 'Brain' },
  { id: 'documents', label: 'Docs & Reviews', icon: 'FileText' },
  { id: 'faculty', label: 'Faculty Workload', icon: 'Users' },
  { id: 'students', label: 'Students & Risk Alerts', icon: 'GraduationCap' },
  { id: 'projects', label: 'Dept Projects', icon: 'FolderKanban' },
  { id: 'approvals', label: 'Approvals', icon: 'ClipboardList', badge: 5 },
  { id: 'analytics', label: 'Dept Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Review Calendar', icon: 'Calendar' },
  { id: 'presentation', label: 'Examiner Mode', icon: 'Presentation' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 4 },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
];

import type { Role } from '@/types';

export const NAV_FOR_ROLE: Record<Role, NavDef[]> = {
  student: STUDENT_NAV,
  faculty: FACULTY_NAV,
  hod: HOD_NAV,
  admin: ADMIN_NAV,
  industry: INDUSTRY_NAV,
  recruiter: RECRUITER_NAV,
  examiner: EXAMINER_NAV,
};
