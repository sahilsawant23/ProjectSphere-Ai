import {
  LayoutDashboard, Compass, BookOpen, KanbanSquare, GitPullRequest, FileText,
  Presentation, Mic, Users, BarChart3, Calendar, Settings, Bell, MessageSquare,
  Trophy, GitBranch, FolderKanban, TrendingUp, ShieldCheck, Building2, GraduationCap,
  ClipboardList, ScanSearch, Rocket, Route, FolderOpen, type LucideIcon,
} from 'lucide-react';

const I = (n: string): LucideIcon => {
  const map: Record<string, LucideIcon> = {
    LayoutDashboard, Compass, BookOpen, KanbanSquare, GitPullRequest, FileText,
    Presentation, Mic, Users, BarChart3, Calendar, Settings, Bell, MessageSquare,
    Trophy, GitBranch, FolderKanban, TrendingUp, ShieldCheck, Building2, GraduationCap,
    ClipboardList, ScanSearch, Rocket, Route, FolderOpen,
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
  { id: 'agents', label: 'AI Agents', icon: 'Compass', badge: 8 },
  { id: 'kanban', label: 'Kanban Board', icon: 'KanbanSquare' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
  { id: 'leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { id: 'github', label: 'GitHub', icon: 'GitBranch' },
  { id: 'research-gap', label: 'Research Gap Analyzer', icon: 'ScanSearch' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 3 },
];

export const FACULTY_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'students', label: 'Students', icon: 'GraduationCap' },
  { id: 'approvals', label: 'Approvals', icon: 'ClipboardList', badge: 5 },
  { id: 'agents', label: 'AI Agents', icon: 'Compass', badge: 8 },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
  { id: 'messages', label: 'Messages', icon: 'MessageSquare', badge: 7 },
];

export const ADMIN_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'departments', label: 'Departments', icon: 'Building2' },
  { id: 'users', label: 'Users', icon: 'Users' },
  { id: 'projects', label: 'Projects', icon: 'FolderKanban' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'logs', label: 'System Logs', icon: 'ShieldCheck' },
];

export const RECRUITER_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'talent', label: 'Talent Pool', icon: 'GraduationCap' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'calendar', label: 'Interviews', icon: 'Calendar' },
];

export const INDUSTRY_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'projects', label: 'Projects', icon: 'FolderKanban' },
  { id: 'interns', label: 'Interns', icon: 'GraduationCap' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
];

export const EXAMINER_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'reviews', label: 'Reviews', icon: 'ClipboardList', badge: 4 },
  { id: 'viva', label: 'AI Viva', icon: 'Mic' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
];

export const HOD_NAV: NavDef[] = [
  { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
  { id: 'faculty', label: 'Faculty', icon: 'Users' },
  { id: 'projects', label: 'Projects', icon: 'FolderKanban' },
  { id: 'analytics', label: 'Analytics', icon: 'BarChart3' },
  { id: 'approvals', label: 'Approvals', icon: 'ClipboardList', badge: 2 },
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
