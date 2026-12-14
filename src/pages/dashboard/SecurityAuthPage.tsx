import { useEffect, useState } from 'react';
import { ShieldCheck, KeyRound, Lock, CheckCircle2, XCircle, AlertTriangle, RefreshCw } from 'lucide-react';
import { useAuth } from '@/store/auth';
import { apiRequest } from '@/lib/apiClient';
import { NAV_FOR_ROLE } from '@/data/nav';
import { Card, Badge } from '@/components/ui';

interface ServerAuditEntry {
  id: string;
  actorEmail: string;
  actorRole: string;
  eventType: string;
  resourcePath: string;
  outcome: 'SUCCESS' | 'WARNING' | 'DENIED' | 'ERROR';
  detail: string;
  createdAt: string;
}

export function SecurityAuthPage() {
  const { user, role, backendRole, token, auditLog } = useAuth();
  const currentNavIds = role ? new Set(NAV_FOR_ROLE[role].map((n) => n.id)) : new Set<string>();
  const [serverLogs, setServerLogs] = useState<ServerAuditEntry[]>([]);
  const [probeResult, setProbeResult] = useState<{ path: string; status: number; message: string } | null>(null);

  const loadServerLogs = async () => {
    const res = await apiRequest<{ logs?: ServerAuditEntry[]; error?: string }>('/api/admin/audit');
    if (res.ok && Array.isArray(res.data.logs)) {
      setServerLogs(res.data.logs);
    }
  };

  useEffect(() => {
    if (backendRole === 'ADMIN' || backendRole === 'EXAMINER') {
      loadServerLogs();
    }
  }, [backendRole]);

  const runProbe = async (path: string) => {
    const res = await apiRequest<{ error?: string; notice?: string }>(path);
    setProbeResult({
      path,
      status: res.status,
      message: res.ok ? res.data.notice || '200 OK Authorized' : res.data.error || `${res.status} Forbidden`,
    });
    if (backendRole === 'ADMIN' || backendRole === 'EXAMINER') {
      loadServerLogs();
    }
  };

  const protectedModules = [
    { id: 'overview', label: 'Role Dashboard Overview' },
    { id: 'agents', label: 'AI Agents Ecosystem' },
    { id: 'kanban', label: 'Task Kanban Board' },
    { id: 'documents', label: 'Documents & Feedback' },
    { id: 'approvals', label: 'Project Approvals' },
    { id: 'reviews', label: 'Examiner Reviews & Scoring' },
    { id: 'users', label: 'Admin User & Role Provisioning' },
    { id: 'logs', label: 'Security & Audit Logs' },
    { id: 'talent', label: 'Recruiter Talent Showcase' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold font-display text-app-text flex items-center gap-2">
            <ShieldCheck className="text-emerald-500" size={22} /> Zero-Trust Authentication & Server RBAC Status
          </h2>
          <p className="text-sm text-app-muted mt-0.5">
            Role identity is derived exclusively by the backend server from signed HttpOnly/Bearer tokens. Public role switching is disabled.
          </p>
        </div>
        <Badge color="emerald">Server Role: {backendRole ?? role?.toUpperCase()}</Badge>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-app-text flex items-center gap-2">
              <KeyRound size={17} className="text-brand-primary" /> Verified Session Identity
            </h3>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-500">
              {user?.verified ? 'Verified Account' : 'Pending'}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
              <div className="text-[11px] text-app-subtle">Authenticated Account</div>
              <div className="font-semibold text-app-text truncate">{user?.name}</div>
              <div className="text-xs text-app-muted truncate">{user?.email}</div>
            </div>
            <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
              <div className="text-[11px] text-app-subtle">Locked Backend Role</div>
              <div className="font-semibold text-brand-primary font-mono">{backendRole}</div>
              <div className="text-xs text-app-muted truncate">{user?.department}</div>
            </div>
          </div>

          <div className="rounded-xl bg-app-surface-2 border border-app-border p-3 font-mono text-xs space-y-2 overflow-x-auto">
            <div className="text-[11px] text-app-subtle uppercase tracking-wider">Signed Token Fingerprint</div>
            <div className="text-emerald-500 break-all">{token ? `${token.slice(0, 48)}...` : 'HttpOnly cookie active'}</div>
          </div>

          {/* Live 403 Enforcement Probe */}
          <div className="pt-2 border-t border-app-border space-y-2">
            <div className="text-xs font-semibold text-app-text">Live Backend API Authorization Probe (Tests 200 vs 403 Forbidden)</div>
            <div className="flex flex-wrap gap-1.5">
              {[
                ['/api/roles/student', 'GET /api/roles/student'],
                ['/api/roles/guide', 'GET /api/roles/guide'],
                ['/api/roles/hod', 'GET /api/roles/hod'],
                ['/api/roles/admin', 'GET /api/roles/admin'],
                ['/api/admin/users', 'GET /api/admin/users'],
              ].map(([p, label]) => (
                <button
                  key={p}
                  onClick={() => runProbe(p)}
                  className="text-[11px] font-mono px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface-2 hover:border-brand-primary text-app-text"
                >
                  {label}
                </button>
              ))}
            </div>
            {probeResult && (
              <div className={`p-3 rounded-xl border text-xs font-mono ${
                probeResult.status === 200
                  ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
                  : 'border-rose-500/30 bg-rose-500/10 text-rose-500'
              }`}>
                HTTP {probeResult.status} on {probeResult.path} → {probeResult.message}
              </div>
            )}
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-semibold text-app-text flex items-center gap-2">
              <Lock size={17} className="text-sky-500" /> Module Access Matrix ({backendRole})
            </h3>
            <span className="text-[11px] text-app-subtle">Read-only policy</span>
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
                      <XCircle size={14} /> 403 Denied
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Audit Log */}
      <Card className="p-5 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-app-text">
            {serverLogs.length > 0 ? `Server Audit Trail (${serverLogs.length})` : `Client Session Security Log (${auditLog.length})`}
          </h3>
          {(backendRole === 'ADMIN' || backendRole === 'EXAMINER') && (
            <button onClick={loadServerLogs} className="inline-flex items-center gap-1 text-xs text-brand-primary font-semibold">
              <RefreshCw size={13} /> Refresh Server Logs
            </button>
          )}
        </div>
        <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
          {serverLogs.length > 0 ? (
            serverLogs.map((entry) => (
              <div key={entry.id} className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-app-surface-2 border border-app-border text-xs">
                <div className="flex items-start gap-2.5 min-w-0">
                  {entry.outcome === 'SUCCESS' ? (
                    <CheckCircle2 size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                  ) : entry.outcome === 'WARNING' ? (
                    <AlertTriangle size={15} className="text-amber-500 mt-0.5 shrink-0" />
                  ) : (
                    <XCircle size={15} className="text-rose-500 mt-0.5 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-semibold text-app-text">{entry.eventType}</span>
                      <span className="text-app-muted truncate">{entry.actorEmail}</span>
                      <span className="text-[10px] uppercase px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary">{entry.actorRole}</span>
                    </div>
                    <div className="text-app-subtle mt-0.5">{entry.detail}</div>
                  </div>
                </div>
                <span className="font-mono text-[11px] text-app-subtle shrink-0">{entry.createdAt.slice(11, 19)}</span>
              </div>
            ))
          ) : auditLog.length === 0 ? (
            <div className="text-xs text-app-subtle py-6 text-center">No security events recorded in this session yet.</div>
          ) : (
            auditLog.map((entry) => (
              <div key={entry.id} className="flex items-start justify-between gap-3 p-2.5 rounded-xl bg-app-surface-2 border border-app-border text-xs">
                <div className="min-w-0">
                  <span className="font-mono font-semibold text-app-text mr-2">{entry.event}</span>
                  <span className="text-app-subtle">{entry.detail}</span>
                </div>
                <span className="font-mono text-[11px] text-app-subtle shrink-0">{entry.timestamp}</span>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  );
}
