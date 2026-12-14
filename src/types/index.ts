export type Role =
  | 'student'
  | 'faculty'
  | 'hod'
  | 'admin'
  | 'industry'
  | 'recruiter'
  | 'examiner';

export type BackendRole =
  | 'STUDENT'
  | 'FACULTY_GUIDE'
  | 'HOD'
  | 'ADMIN'
  | 'INDUSTRY_PARTNER'
  | 'RECRUITER'
  | 'EXAMINER';

export interface RoleMeta {
  id: Role;
  backendRole: BackendRole;
  dashboardPath: string;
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
  backendRole?: BackendRole;
  avatar: string;
  department?: string;
  year?: string;
  prn?: string;
  teamId?: string | null;
  assignedProjectIds?: string[];
  status?: 'ACTIVE' | 'SUSPENDED';
  verified?: boolean;
}

export interface RegisteredAccount extends User {
  createdAt?: string;
  provider?: 'credentials' | 'google' | 'github';
}

export type AuthEventType =
  | 'SIGNUP'
  | 'LOGIN_SUCCESS'
  | 'LOGIN_FAILED'
  | 'OTP_SENT'
  | 'OTP_VERIFIED'
  | 'ROUTE_BLOCKED'
  | 'PRIVILEGE_ESCALATION_BLOCKED'
  | 'AGENT_EXECUTED'
  | 'AGENT_FORBIDDEN'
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
  number: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  icon: string;
  color: string;
  outputs: string[];
  capabilities: string[];
}

export interface SeriesPoint {
  label: string;
  value: number;
  value2?: number;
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
  description?: string;
}
