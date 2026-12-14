import type { BackendRole, Role } from '@/types';

const BE_TO_FE: Record<BackendRole, Role> = {
  STUDENT: 'student',
  FACULTY_GUIDE: 'faculty',
  HOD: 'hod',
  ADMIN: 'admin',
  INDUSTRY_PARTNER: 'industry',
  RECRUITER: 'recruiter',
  EXAMINER: 'examiner',
};

const FE_TO_BE: Record<Role, BackendRole> = {
  student: 'STUDENT',
  faculty: 'FACULTY_GUIDE',
  hod: 'HOD',
  admin: 'ADMIN',
  industry: 'INDUSTRY_PARTNER',
  recruiter: 'RECRUITER',
  examiner: 'EXAMINER',
};

export const ROLE_DASHBOARD_PATHS: Record<Role, string> = {
  student: '/student/dashboard',
  faculty: '/guide/dashboard',
  hod: '/hod/dashboard',
  admin: '/admin/dashboard',
  industry: '/industry/dashboard',
  recruiter: '/recruiter/dashboard',
  examiner: '/examiner/dashboard',
};

export const ROUTE_SEGMENT_TO_ROLE: Record<string, Role> = {
  student: 'student',
  guide: 'faculty',
  hod: 'hod',
  admin: 'admin',
  industry: 'industry',
  recruiter: 'recruiter',
  examiner: 'examiner',
};

export function toFrontendRole(role: string): Role {
  if (role in BE_TO_FE) return BE_TO_FE[role as BackendRole];
  if (role in FE_TO_BE) return role as Role;
  return 'student';
}

export function toBackendRole(role: Role): BackendRole {
  return FE_TO_BE[role];
}

export function getDashboardBasePath(role: Role | BackendRole | null | undefined): string {
  if (!role) return '/auth';
  const fe = toFrontendRole(role);
  return ROLE_DASHBOARD_PATHS[fe];
}

export function getApiScopeSlug(role: Role): string {
  return role === 'faculty' ? 'guide' : role;
}
