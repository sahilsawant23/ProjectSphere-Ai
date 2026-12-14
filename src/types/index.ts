export type Role =
  | 'student'
  | 'faculty'
  | 'hod'
  | 'admin'
  | 'industry'
  | 'recruiter'
  | 'examiner';

export interface RoleMeta {
  id: Role;
  label: string;
  tagline: string;
  description: string;
  accent: string;
  capabilities: string[];
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  badge?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  department?: string;
  year?: string;
  prn?: string;
}

export interface RegisteredAccount extends User {
  password: string;
  createdAt: string;
  provider?: 'credentials' | 'google' | 'github';
}

export type AuthEventType =
  | 'SIGNUP'
  | 'LOGIN_SUCCESS'
  | 'LOGIN_FAILED'
  | 'OTP_SENT'
  | 'OTP_VERIFIED'
  | 'OAUTH_LOGIN'
  | 'ROLE_SWITCH'
  | 'ROUTE_BLOCKED'
  | 'LOGOUT';

export interface AuthAuditEntry {
  id: string;
  timestamp: string;
  event: AuthEventType;
  email: string;
  role: Role | 'anonymous';
  status: 'success' | 'warning' | 'error';
  detail: string;
}

export interface AgentDef {
  id: string;
  name: string;
  role: string;
  description: string;
  icon: string;
  color: string;
  outputs: string[];
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
  cards: KanbanCard[];
}

export interface KanbanCard {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  assignees: string[];
  tags: string[];
  progress: number;
  due: string;
  comments: number;
}

export interface SeriesPoint {
  label: string;
  value: number;
  value2?: number;
}
