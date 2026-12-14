import { ShieldCheck, KeyRound, Lock, CheckCircle2, XCircle, AlertTriangle, Trash2, Users } from 'lucide-react';
import { useAuth, decodeSimulatedJwt } from '@/store/auth';
import { NAV_FOR_ROLE } from '@/data/nav';
import { ROLES } from '@/data/roles';
import { Card, Badge } from '@/components/ui';

export function SecurityAuthPage() {
  const { user, role, token, accounts, auditLog, clearAuditLog, switchRole } = useAuth();
  const decoded = decodeSimulatedJwt(token);
  const currentNavIds = role ? new Set(NAV_FOR_ROLE[role].map((n) => n.id)) : new Set<string>();

  const protectedModules = [
    { id: 'overview', label: 'Dashboard Overview' },
    { id: 'agents', label: 'AI Agents Runner' },
    { id: 'kanban', label: 'Task Kanban Board' },
    { id: 'research-gap', label: 'Research Gap Analyzer' },
    { id: 'approvals', label: 'Project Approvals' },
    { id: 'reviews', label: 'Examiner Reviews & Scoring' },
    { id: 'users', label: 'User & Role Administration' },
    { id: 'logs', label: 'Security & Auth Logs' },
    { id: 'talent', label: 'Recruiter Talent Pool' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold font-display text-app-text flex items-center gap-2">
            <ShieldCheck className="text-emerald-500" size={22} /> Live Authentication, JWT & RBAC Monitor
          </h2>
          <p className="text-sm text-app-muted mt-0.5">
            Stage I interactive security & role-based access control telemetry (localStorage + simulated HS256 JWT; Stage II connects to Node/Express & MySQL USERS).
          </p>
        </div>
        <Badge color="emerald">Session Active: {role?.toUpperCase()}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Active Session + JWT Claims */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-app-text flex items-center gap-2">
              <KeyRound size={17} className="text-brand-primary" /> Active JWT Session Claims
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">HS256 Verified</span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
              <div className="text-[11px] text-app-subtle">Authenticated User</div>
              <div className="font-semibold text-app-text truncate">{user?.name}</div>
              <div className="text-xs text-app-muted truncate">{user?.email}</div>
            </div>
            <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
              <div className="text-[11px] text-app-subtle">Assigned RBAC Role</div>
              <div className="font-semibold text-brand-primary uppercase">{role}</div>
              <div className="text-xs text-app-muted">{user?.prn ? `PRN: ${user.prn}` : user?.department}</div>
            </div>
          </div>

          <div className="rounded-xl bg-app-surface-2 border border-app-border p-3 font-mono text-xs space-y-2 overflow-x-auto">
            <div className="text-[11px] text-app-subtle uppercase tracking-wider">Signed JWT Token Preview</div>
            <div className="text-emerald-500 break-all">{token ?? 'No token issued'}</div>
            {decoded && (
              <>
                <div className="text-[11px] text-app-subtle uppercase tracking-wider pt-2">Decoded Claims Payload</div>
                <pre className="text-app-text whitespace-pre-wrap">{JSON.stringify(decoded, null, 2)}</pre>
              </>
            )}
          </div>
        </Card>

        {/* RBAC Enforcement Matrix */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <h3 className="font-semibold text-app-text flex items-center gap-2">
              <Lock size={17} className="text-sky-500" /> RBAC Route Enforcement ({role?.toUpperCase()})
            </h3>
            <select
              value={role ?? 'student'}
              onChange={(e) => switchRole(e.target.value as NonNullable<typeof role>)}
              className="text-xs bg-app-surface-2 border border-app-border rounded-lg px-2.5 py-1.5 text-app-text outline-none"
            >
              {ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  Test Role: {r.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {protectedModules.map((mod) => {
              const allowed = currentNavIds.has(mod.id);
              return (
                <div
                  key={mod.id}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl border text-xs ${
                    allowed ? 'border-emerald-500/25 bg-emerald-500/5 text-app-text' : 'border-app-border bg-app-surface-2 text-app-subtle opacity-75'
                  }`}
                >
                  <span className="truncate pr-2">{mod.label}</span>
                  {allowed ? (
                    <span className="flex items-center gap-1 text-emerald-500 font-medium shrink-0">
                      <CheckCircle2 size={14} /> Allowed
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-rose-500 font-medium shrink-0">
                      <XCircle size={14} /> Restricted
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Live Auth Audit Log + Registered Accounts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <Card className="p-5 lg:col-span-2 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-app-text">Live Authentication Audit Log ({auditLog.length})</h3>
            <button
              onClick={clearAuditLog}
              className="flex items-center gap-1 text-xs text-app-muted hover:text-rose-500 transition-colors"
            >
              <Trash2 size={13} /> Clear
            </button>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {auditLog.length === 0 ? (
              <div className="text-xs text-app-subtle py-6 text-center">No audit events recorded yet.</div>
            ) : (
              auditLog.map((entry) => (
                <div key={entry.id} className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-app-surface-2 border border-app-border text-xs">
                  <div className="flex items-start gap-2.5 min-w-0">
                    {entry.status === 'success' ? (
                      <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                    ) : entry.status === 'warning' ? (
                      <AlertTriangle size={15} className="text-amber-500 mt-0.5 shrink-0" />
                    ) : (
                      <XCircle size={15} className="text-rose-500 mt-0.5 shrink-0" />
                    )}
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono font-semibold text-app-text">{entry.event}</span>
                        <span className="text-app-muted truncate">{entry.email}</span>
                        <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary">{entry.role}</span>
                      </div>
                      <div className="text-app-subtle mt-0.5">{entry.detail}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] text-app-subtle shrink-0">{entry.timestamp}</span>
                </div>
              ))
            )}
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <h3 className="font-semibold text-app-text flex items-center gap-2">
            <Users size={16} className="text-brand-primary" /> Registered Users ({accounts.length})
          </h3>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {accounts.map((acc) => (
              <div key={acc.id} className="p-2.5 rounded-xl bg-app-surface-2 border border-app-border text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-app-text truncate">{acc.name}</span>
                  <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500">{acc.role}</span>
                </div>
                <div className="text-app-muted truncate">{acc.email}</div>
                {acc.prn && <div className="text-[11px] text-app-subtle mt-0.5">PRN: {acc.prn}</div>}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
