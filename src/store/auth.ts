import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Role, User, RegisteredAccount, AuthAuditEntry, AuthEventType } from '@/types';
import { ROLE_USERS, SEEDED_ACCOUNTS } from '@/data/roles';

function toBase64Url(input: string): string {
  return btoa(unescape(encodeURIComponent(input)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

export function createSimulatedJwt(user: User): string {
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = toBase64Url(
    JSON.stringify({
      sub: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      dept: user.department ?? 'Computer Science & Engineering',
      iat: now,
      exp: now + 60 * 60 * 8,
    })
  );
  const sig = toBase64Url(`ps_${user.id}_${user.role}_${now}`).slice(0, 32);
  return `${header}.${payload}.${sig}`;
}

export function decodeSimulatedJwt(token: string | null): Record<string, unknown> | null {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    return JSON.parse(decodeURIComponent(escape(atob(b64))));
  } catch {
    return null;
  }
}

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

function toPublicUser(acc: RegisteredAccount): User {
  return {
    id: acc.id,
    name: acc.name,
    email: acc.email,
    role: acc.role,
    avatar: acc.avatar,
    department: acc.department,
    year: acc.year,
    prn: acc.prn,
  };
}

interface AuthResult {
  ok: boolean;
  error?: string;
  user?: User;
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Role;
  prn?: string;
  department?: string;
}

interface AuthState {
  role: Role | null;
  user: User | null;
  token: string | null;
  accounts: RegisteredAccount[];
  auditLog: AuthAuditEntry[];
  login: (role: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
  loginWithCredentials: (email: string, password: string, expectedRole?: Role) => AuthResult;
  registerAccount: (input: RegisterInput) => AuthResult;
  loginWithOAuth: (provider: 'google' | 'github', role: Role, profile?: { name: string; email: string }) => AuthResult;
  logEvent: (event: AuthEventType, email: string, role: Role | 'anonymous', status: 'success' | 'warning' | 'error', detail: string) => void;
  clearAuditLog: () => void;
}

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      role: null,
      user: null,
      token: null,
      accounts: SEEDED_ACCOUNTS,
      auditLog: [
        makeAudit('LOGIN_SUCCESS', 'tanvi.deore@sandipuniversity.edu.in', 'student', 'success', 'Seeded Sandip University CSE D-17 registry initialized'),
      ],

      login: (role) => {
        const user = ROLE_USERS[role];
        const token = createSimulatedJwt(user);
        set((s) => ({
          role,
          user,
          token,
          auditLog: [makeAudit('LOGIN_SUCCESS', user.email, role, 'success', `Quick role session started as ${role}`), ...s.auditLog].slice(0, 40),
        }));
      },

      logout: () => {
        const prev = get().user;
        set((s) => ({
          role: null,
          user: null,
          token: null,
          auditLog: [
            makeAudit('LOGOUT', prev?.email ?? 'unknown', prev?.role ?? 'anonymous', 'warning', 'Session & JWT cleared on sign out'),
            ...s.auditLog,
          ].slice(0, 40),
        }));
      },

      switchRole: (role) => {
        const user = ROLE_USERS[role];
        const token = createSimulatedJwt(user);
        set((s) => ({
          role,
          user,
          token,
          auditLog: [makeAudit('ROLE_SWITCH', user.email, role, 'success', `Switched RBAC context to ${role}`), ...s.auditLog].slice(0, 40),
        }));
      },

      loginWithCredentials: (rawEmail, password, expectedRole) => {
        const email = rawEmail.trim().toLowerCase();
        const { accounts } = get();
        const found = accounts.find((a) => a.email.toLowerCase() === email);
        if (!found) {
          set((s) => ({
            auditLog: [makeAudit('LOGIN_FAILED', email || '(empty)', expectedRole ?? 'anonymous', 'error', 'Account not found in registry'), ...s.auditLog].slice(0, 40),
          }));
          return { ok: false, error: 'No account found with this email. Try Sign Up or use "Fill Demo Credentials".' };
        }
        if (found.password !== password) {
          set((s) => ({
            auditLog: [makeAudit('LOGIN_FAILED', email, found.role, 'error', 'Invalid password submitted'), ...s.auditLog].slice(0, 40),
          }));
          return { ok: false, error: 'Incorrect password. Verify credentials or click "Fill Demo Credentials".' };
        }
        if (expectedRole && found.role !== expectedRole) {
          set((s) => ({
            auditLog: [
              makeAudit('LOGIN_FAILED', email, expectedRole, 'warning', `RBAC role mismatch: account is '${found.role}', selected '${expectedRole}'`),
              ...s.auditLog,
            ].slice(0, 40),
          }));
          return {
            ok: false,
            error: `This account is registered as "${found.role.toUpperCase()}", not "${expectedRole.toUpperCase()}". Change role or sign in with a ${expectedRole} account.`,
          };
        }
        const user = toPublicUser(found);
        const token = createSimulatedJwt(user);
        set((s) => ({
          role: user.role,
          user,
          token,
          auditLog: [makeAudit('LOGIN_SUCCESS', user.email, user.role, 'success', `Verified password credentials & issued JWT`), ...s.auditLog].slice(0, 40),
        }));
        return { ok: true, user };
      },

      registerAccount: ({ name, email: rawEmail, password, role, prn, department }) => {
        const email = rawEmail.trim().toLowerCase();
        const cleanName = name.trim();
        const { accounts } = get();
        if (accounts.some((a) => a.email.toLowerCase() === email)) {
          set((s) => ({
            auditLog: [makeAudit('LOGIN_FAILED', email, role, 'warning', 'Duplicate email registration blocked'), ...s.auditLog].slice(0, 40),
          }));
          return { ok: false, error: 'An account with this email already exists. Switch to Sign In.' };
        }
        const newAccount: RegisteredAccount = {
          id: `u_${Date.now().toString().slice(-4)}`,
          name: cleanName,
          email,
          role,
          avatar: ROLE_USERS[role].avatar,
          department: department || 'Computer Science & Engineering',
          year: role === 'student' ? 'Final Year (Sem VII)' : undefined,
          prn: prn?.trim() || undefined,
          password,
          createdAt: new Date().toISOString(),
          provider: 'credentials',
        };
        const user = toPublicUser(newAccount);
        const token = createSimulatedJwt(user);
        set((s) => ({
          accounts: [newAccount, ...s.accounts],
          role: user.role,
          user,
          token,
          auditLog: [makeAudit('SIGNUP', user.email, user.role, 'success', `Registered new ${role} account (${user.name}) & issued JWT`), ...s.auditLog].slice(0, 40),
        }));
        return { ok: true, user };
      },

      loginWithOAuth: (provider, role, profile) => {
        const base = ROLE_USERS[role];
        const user: User = {
          ...base,
          name: profile?.name ?? base.name,
          email: profile?.email ?? base.email,
        };
        const token = createSimulatedJwt(user);
        set((s) => ({
          role,
          user,
          token,
          auditLog: [
            makeAudit('OAUTH_LOGIN', user.email, role, 'success', `Authorized via ${provider === 'github' ? 'GitHub OAuth' : 'Google OAuth'} as ${role}`),
            ...s.auditLog,
          ].slice(0, 40),
        }));
        return { ok: true, user };
      },

      logEvent: (event, email, role, status, detail) => {
        set((s) => ({
          auditLog: [makeAudit(event, email, role, status, detail), ...s.auditLog].slice(0, 40),
        }));
      },

      clearAuditLog: () => set({ auditLog: [] }),
    }),
    { name: 'ps-auth' }
  )
);
