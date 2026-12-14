import { create } from 'zustand';
import type { Role, User, AuthAuditEntry, AuthEventType, BackendRole } from '@/types';
import { apiRequest, getStoredToken, setStoredToken } from '@/lib/apiClient';
import { ROLE_USERS } from '@/data/roles';
import { toBackendRole, toFrontendRole } from '@/lib/rbac';

function makeAudit(
  event: AuthEventType,
  email: string,
  role: Role | 'anonymous',
  status: 'success' | 'warning' | 'error',
  detail: string
): AuthAuditEntry {
  return {
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    event,
    email,
    role,
    status,
    detail,
  };
}

interface ServerUserPayload {
  id: string;
  name: string;
  email: string;
  role: BackendRole;
  department?: string;
  year?: string;
  prn?: string;
  teamId?: string | null;
  assignedProjectIds?: string[];
  status?: 'ACTIVE' | 'SUSPENDED';
  verified?: boolean;
  avatar?: string;
}

function mapServerUser(u: ServerUserPayload): User {
  const feRole = toFrontendRole(u.role);
  return {
    id: u.id,
    name: u.name,
    email: u.email,
    role: feRole,
    backendRole: u.role,
    avatar: u.avatar || ROLE_USERS[feRole].avatar,
    department: u.department,
    year: u.year,
    prn: u.prn,
    teamId: u.teamId,
    assignedProjectIds: u.assignedProjectIds || [],
    status: u.status || 'ACTIVE',
    verified: u.verified ?? true,
  };
}

interface AuthResult {
  ok: boolean;
  error?: string;
  user?: User;
}

interface StudentRegisterInput {
  name: string;
  email: string;
  password: string;
  prn?: string;
  department?: string;
}

interface AuthState {
  role: Role | null;
  backendRole: BackendRole | null;
  user: User | null;
  token: string | null;
  hydrated: boolean;
  loading: boolean;
  accessDeniedMessage: string | null;
  auditLog: AuthAuditEntry[];
  hydrateSession: () => Promise<void>;
  loginWithCredentials: (email: string, password: string) => Promise<AuthResult>;
  registerStudent: (input: StudentRegisterInput) => Promise<AuthResult>;
  logout: () => Promise<void>;
  triggerAccessDenied: (message: string, attemptedPath?: string) => void;
  clearAccessDenied: () => void;
  logEvent: (
    event: AuthEventType,
    email: string,
    role: Role | 'anonymous',
    status: 'success' | 'warning' | 'error',
    detail: string
  ) => void;
}

export const useAuth = create<AuthState>()((set, get) => ({
  role: null,
  backendRole: null,
  user: null,
  token: getStoredToken(),
  hydrated: false,
  loading: false,
  accessDeniedMessage: null,
  auditLog: [],

  hydrateSession: async () => {
    const token = getStoredToken();
    set({ loading: true });
    try {
      const res = await apiRequest<{ user?: ServerUserPayload }>('/api/auth/me', { token });
      if (res.ok && res.data?.user) {
        const mapped = mapServerUser(res.data.user);
        set({
          user: mapped,
          role: mapped.role,
          backendRole: toBackendRole(mapped.role),
          token,
          hydrated: true,
          loading: false,
        });
        return;
      }
      // Server rejected or session expired — never trust stale localStorage
      setStoredToken(null);
      set({ user: null, role: null, backendRole: null, token: null, hydrated: true, loading: false });
    } catch {
      set({ user: null, role: null, backendRole: null, token: null, hydrated: true, loading: false });
    }
  },

  loginWithCredentials: async (rawEmail, password) => {
    const email = rawEmail.trim().toLowerCase();
    set({ loading: true });
    try {
      const res = await apiRequest<{ user?: ServerUserPayload; token?: string; error?: string }>('/api/auth/login', {
        method: 'POST',
        body: { email, password },
        token: null,
      });

      if (!res.ok || !res.data.user || !res.data.token) {
        set((s) => ({
          loading: false,
          auditLog: [
            makeAudit('LOGIN_FAILED', email || '(empty)', 'anonymous', 'error', res.data.error || 'Server rejected credentials'),
            ...s.auditLog,
          ].slice(0, 40),
        }));
        return { ok: false, error: res.data.error || 'Invalid email or password.' };
      }

      const mapped = mapServerUser(res.data.user);
      setStoredToken(res.data.token);
      set((s) => ({
        user: mapped,
        role: mapped.role,
        backendRole: mapped.backendRole || toBackendRole(mapped.role),
        token: res.data.token!,
        hydrated: true,
        loading: false,
        accessDeniedMessage: null,
        auditLog: [
          makeAudit('LOGIN_SUCCESS', mapped.email, mapped.role, 'success', `Server authenticated as ${mapped.backendRole}`),
          ...s.auditLog,
        ].slice(0, 40),
      }));
      return { ok: true, user: mapped };
    } catch {
      set({ loading: false });
      return { ok: false, error: 'Unable to reach ProjectSphere authentication server.' };
    }
  },

  registerStudent: async ({ name, email, password, prn, department }) => {
    const cleanEmail = email.trim().toLowerCase();
    set({ loading: true });
    try {
      const res = await apiRequest<{ user?: ServerUserPayload; token?: string; error?: string }>('/api/auth/register', {
        method: 'POST',
        body: { name, email: cleanEmail, password, prn, department },
        token: null,
      });

      if (!res.ok || !res.data.user || !res.data.token) {
        set((s) => ({
          loading: false,
          auditLog: [
            makeAudit('LOGIN_FAILED', cleanEmail, 'student', 'warning', res.data.error || 'Registration failed'),
            ...s.auditLog,
          ].slice(0, 40),
        }));
        return { ok: false, error: res.data.error || 'Registration failed.' };
      }

      const mapped = mapServerUser(res.data.user);
      setStoredToken(res.data.token);
      set((s) => ({
        user: mapped,
        role: 'student',
        backendRole: 'STUDENT',
        token: res.data.token!,
        hydrated: true,
        loading: false,
        accessDeniedMessage: null,
        auditLog: [
          makeAudit('SIGNUP', mapped.email, 'student', 'success', 'Registered new verified STUDENT account via server'),
          ...s.auditLog,
        ].slice(0, 40),
      }));
      return { ok: true, user: mapped };
    } catch {
      set({ loading: false });
      return { ok: false, error: 'Unable to reach registration endpoint.' };
    }
  },

  logout: async () => {
    const prev = get().user;
    try {
      await apiRequest('/api/auth/logout', { method: 'POST' });
    } catch {
      // still clear client session
    }
    setStoredToken(null);
    set((s) => ({
      role: null,
      backendRole: null,
      user: null,
      token: null,
      accessDeniedMessage: null,
      auditLog: [
        makeAudit('LOGOUT', prev?.email ?? 'unknown', prev?.role ?? 'anonymous', 'warning', 'Signed out & server session cleared'),
        ...s.auditLog,
      ].slice(0, 40),
    }));
  },

  triggerAccessDenied: (message, attemptedPath) => {
    const u = get().user;
    set((s) => ({
      accessDeniedMessage: message,
      auditLog: [
        makeAudit(
          'ROUTE_BLOCKED',
          u?.email ?? 'anonymous',
          u?.role ?? 'anonymous',
          'error',
          `${message}${attemptedPath ? ` (${attemptedPath})` : ''}`
        ),
        ...s.auditLog,
      ].slice(0, 40),
    }));
  },

  clearAccessDenied: () => set({ accessDeniedMessage: null }),

  logEvent: (event, email, role, status, detail) => {
    set((s) => ({
      auditLog: [makeAudit(event, email, role, status, detail), ...s.auditLog].slice(0, 40),
    }));
  },
}));
