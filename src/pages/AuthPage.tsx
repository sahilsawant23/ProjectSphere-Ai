import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  User as UserIcon,
  Check,
  Eye,
  EyeOff,
  Shield,
  AlertCircle,
  KeyRound,
  Hash,
  Loader2,
  ShieldAlert,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { apiRequest } from '@/lib/apiClient';
import { getDashboardBasePath } from '@/lib/rbac';
import { useAuth } from '@/store/auth';

interface DemoAccountInfo {
  role: string;
  email: string;
  demoPassword: string;
  label: string;
}

export function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [prn, setPrn] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccountInfo[]>([]);

  const navigate = useNavigate();
  const { user, role, accessDeniedMessage, clearAccessDenied, loginWithCredentials, registerStudent, auditLog } = useAuth();

  useEffect(() => {
    if (user && role) {
      navigate(getDashboardBasePath(role), { replace: true });
    }
  }, [user, role, navigate]);

  useEffect(() => {
    apiRequest<{ enabled?: boolean; accounts?: DemoAccountInfo[] }>('/api/auth/demo-accounts')
      .then((res) => {
        if (res.ok && res.data.enabled && Array.isArray(res.data.accounts)) {
          setDemoAccounts(res.data.accounts);
        }
      })
      .catch(() => {});
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    clearAccessDenied();
    setSubmitting(true);

    if (mode === 'signin') {
      const res = await loginWithCredentials(email, password);
      setSubmitting(false);
      if (!res.ok || !res.user) {
        setError(res.error || 'Authentication failed.');
        return;
      }
      navigate(getDashboardBasePath(res.user.role), { replace: true });
      return;
    }

    // Public Registration strictly creates a STUDENT account only
    const res = await registerStudent({ name: fullName, email, password, prn });
    setSubmitting(false);
    if (!res.ok || !res.user) {
      setError(res.error || 'Registration failed.');
      return;
    }
    navigate('/student/dashboard', { replace: true });
  };

  const handleUseDemoAccount = async (acct: DemoAccountInfo) => {
    setMode('signin');
    setEmail(acct.email);
    setPassword(acct.demoPassword);
    setError(null);
    setSubmitting(true);
    const res = await loginWithCredentials(acct.email, acct.demoPassword);
    setSubmitting(false);
    if (res.ok && res.user) {
      navigate(getDashboardBasePath(res.user.role), { replace: true });
    } else {
      setError(res.error || 'Demo login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-app text-app-text flex">
      {/* Left institutional security ledger */}
      <div className="hidden lg:flex w-[44%] flex-col justify-between p-10 bg-app-subtle border-r border-app-border">
        <Link to="/" className="inline-flex items-center">
          <ProjectSphereLogo variant="navbar" />
        </Link>

        <div className="space-y-6 max-w-md">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent mb-2">
              Zero-Trust Academic Gateway
            </div>
            <h2 className="text-3xl font-semibold font-display leading-tight tracking-tight">
              Server-derived{' '}
              <span className="font-editorial italic font-normal text-brand-primary">RBAC authentication</span>.
            </h2>
            <p className="text-app-muted text-sm mt-2.5 leading-relaxed">
              Your workspace and permissions are determined exclusively by your verified server account—never by client-side role selectors.
            </p>
          </div>

          <div className="border border-app-border rounded-xl bg-app-surface divide-y divide-app-border text-xs">
            {[
              'Scrypt salted password hashing + HMAC-SHA256 HttpOnly JWT sessions',
              'Server routes role automatically: /student, /guide, /hod, /admin, /industry, /recruiter, /examiner',
              'Public sign-up enforces STUDENT accounts only; privileged roles require Admin provisioning',
              'Direct unauthorized URL or API access returns HTTP 403 and writes AUDIT_LOGS',
            ].map((f) => (
              <div key={f} className="p-3.5 flex items-start gap-2.5 text-app-muted">
                <Check size={14} className="text-emerald-700 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{f}</span>
              </div>
            ))}
          </div>

          {auditLog.length > 0 && (
            <div className="rounded-xl border border-app-border bg-app-surface p-4 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-app-text flex items-center gap-1.5">
                  <Shield size={14} className="text-emerald-700 dark:text-emerald-400" /> Client Session Telemetry
                </span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {auditLog.slice(0, 4).map((entry) => (
                  <div
                    key={entry.id}
                    className="text-[11px] flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md bg-app-surface-2 border border-app-border/70"
                  >
                    <span className="truncate">
                      <strong className="font-mono text-brand-primary mr-1.5">{entry.event}</strong>
                      <span className="text-app-muted">{entry.detail}</span>
                    </span>
                    <span className="font-mono text-[10px] text-app-subtle shrink-0">{entry.timestamp}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="text-xs text-app-subtle font-mono">
          ProjectSphere · Sandip University SOCSE
        </div>
      </div>

      {/* Right auth form */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-5 border-b border-app-border lg:border-b-0">
          <div className="flex items-center gap-3">
            <Link to="/" className="lg:hidden inline-flex items-center">
              <ProjectSphereLogo variant="navbar" />
            </Link>
            <Link
              to="/"
              className="flex items-center gap-1.5 text-xs font-medium text-app-muted hover:text-app-text transition-colors"
            >
              <ArrowLeft size={15} /> Home
            </Link>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex-1 flex items-center justify-center px-6 py-8">
          <div className="w-full max-w-md space-y-6">
            {accessDeniedMessage && (
              <div className="p-3.5 rounded-lg border border-red-600/30 bg-red-600/10 text-xs text-red-700 dark:text-red-400 flex items-start gap-2">
                <ShieldAlert size={16} className="shrink-0 mt-0.5" />
                <span>{accessDeniedMessage}</span>
              </div>
            )}

            <div className="flex rounded-lg p-1 bg-app-surface-2 border border-app-border">
              <button
                type="button"
                onClick={() => {
                  setMode('signin');
                  setError(null);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                  mode === 'signin'
                    ? 'bg-app-surface text-app-text border border-app-border shadow-soft'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                Sign In (Role Auto-Detected)
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('signup');
                  setError(null);
                }}
                className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                  mode === 'signup'
                    ? 'bg-app-surface text-app-text border border-app-border shadow-soft'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                Student Sign Up
              </button>
            </div>

            <div>
              <h1 className="text-2xl font-semibold font-display tracking-tight">
                {mode === 'signin' ? 'Sign in to ProjectSphere' : 'Create Student Account'}
              </h1>
              <p className="text-xs text-app-muted mt-1 leading-relaxed">
                {mode === 'signin'
                  ? 'Authenticate with your institutional credentials. Your role dashboard is derived directly by the backend.'
                  : 'Public registration creates a verified STUDENT account only. Institutional roles are provisioned by Administrators.'}
              </p>
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-lg border border-red-600/30 bg-red-600/10 p-3 text-xs text-red-700 dark:text-red-400">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3.5">
              {mode === 'signup' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <Field
                    icon={UserIcon}
                    label="Full Name"
                    type="text"
                    placeholder="Alex Rivera"
                    value={fullName}
                    onChange={setFullName}
                  />
                  <Field
                    icon={Hash}
                    label="University PRN"
                    type="text"
                    placeholder="230105131399"
                    value={prn}
                    onChange={setPrn}
                  />
                </div>
              )}

              <Field
                icon={Mail}
                label="Institutional / Account Email"
                type="email"
                placeholder="student@projectsphere.demo"
                value={email}
                onChange={setEmail}
              />

              <Field
                icon={Lock}
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={setPassword}
              />

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex items-center justify-center gap-2 bg-brand-primary hover:bg-brand-600 text-white py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Authenticating on Server...
                  </>
                ) : mode === 'signin' ? (
                  <>
                    Sign In <ArrowRight size={15} />
                  </>
                ) : (
                  <>
                    Register Student Account <ArrowRight size={15} />
                  </>
                )}
              </button>
            </form>

            {/* Seeded Examination Demo Credentials Box */}
            {demoAccounts.length > 0 && mode === 'signin' && (
              <div className="rounded-xl border border-app-border bg-app-surface p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-app-text flex items-center gap-1.5">
                    <KeyRound size={14} className="text-brand-primary" /> External Examination Demo Accounts
                  </span>
                  <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded bg-app-surface-2 text-brand-accent border border-app-border">
                    Stage I Demo
                  </span>
                </div>
                <p className="text-[11px] text-app-muted leading-relaxed">
                  Each role has its own seeded credentials and authenticates independently via{' '}
                  <code className="font-mono text-brand-primary">POST /api/auth/login</code>.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {demoAccounts.map((acct) => (
                    <button
                      key={acct.role}
                      type="button"
                      disabled={submitting}
                      onClick={() => handleUseDemoAccount(acct)}
                      className="text-left p-2.5 rounded-lg border border-app-border bg-app-surface-2 hover:border-brand-primary transition-colors text-[11px]"
                    >
                      <div className="font-semibold text-app-text truncate">{acct.label}</div>
                      <div className="text-app-subtle font-mono truncate">{acct.email}</div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  type,
  placeholder,
  value,
  onChange,
}: {
  icon: typeof Mail;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  const [show, setShow] = useState(false);
  const actualType = type === 'password' && show ? 'text' : type;
  return (
    <label className="block">
      <span className="text-xs font-medium text-app-muted">{label}</span>
      <div className="mt-1.5 flex items-center gap-2.5 bg-app-surface border border-app-border rounded-lg px-3.5 py-2.5 focus-within:border-brand-primary transition-colors">
        <Icon size={15} className="text-app-subtle shrink-0" />
        <input
          type={actualType}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={label !== 'University PRN'}
          className="flex-1 bg-transparent outline-none text-sm text-app-text placeholder:text-app-subtle"
        />
        {type === 'password' && (
          <button type="button" onClick={() => setShow(!show)} className="text-app-subtle hover:text-app-text">
            {show ? <EyeOff size={15} /> : <Eye size={15} />}
          </button>
        )}
      </div>
    </label>
  );
}
