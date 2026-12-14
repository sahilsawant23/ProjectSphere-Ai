import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Mail,
  Lock,
  User as UserIcon,
  CheckCircle2,
  Eye,
  EyeOff,
  Shield,
  Github,
  AlertCircle,
  KeyRound,
  BadgeCheck,
  Wand2,
  Hash,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ROLES, ROLE_USERS, DEMO_PASSWORDS } from '@/data/roles';
import { useAuth } from '@/store/auth';
import type { Role } from '@/types';

function passwordScore(pw: string): { label: string; bars: number; color: string } {
  let score = 0;
  if (pw.length >= 6) score++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 1) return { label: 'Weak', bars: 1, color: 'bg-rose-500' };
  if (score === 2) return { label: 'Moderate', bars: 2, color: 'bg-amber-500' };
  return { label: 'Strong', bars: 3, color: 'bg-emerald-500' };
}

export function AuthPage() {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [step, setStep] = useState<'role' | 'form' | 'otp'>('role');
  const [selected, setSelected] = useState<Role | null>('student');

  const [fullName, setFullName] = useState('');
  const [prn, setPrn] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [requireOtp, setRequireOtp] = useState(true);
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [oauthProvider, setOauthProvider] = useState<'google' | 'github' | null>(null);

  const navigate = useNavigate();
  const { loginWithCredentials, registerAccount, loginWithOAuth, auditLog, accounts, logEvent } = useAuth();

  const activeRoleMeta = ROLES.find((r) => r.id === selected);
  const pwStrength = passwordScore(password);

  const fillDemo = () => {
    if (!selected) return;
    const demo = ROLE_USERS[selected];
    setMode('signin');
    setEmail(demo.email);
    setPassword(DEMO_PASSWORDS[selected]);
    setFullName(demo.name);
    setPrn(demo.prn ?? '');
    setError(null);
  };

  const startOtpChallenge = (targetEmail: string, targetRole: Role) => {
    const code = String(Math.floor(100000 + Math.random() * 900000));
    setGeneratedOtp(code);
    setOtpInput('');
    logEvent('OTP_SENT', targetEmail, targetRole, 'success', `Issued 6-digit verification OTP (${code}) for 2FA demo`);
    setStep('otp');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    setError(null);

    const trimmedEmail = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid institutional or personal email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    if (mode === 'signup') {
      if (fullName.trim().length < 2) {
        setError('Please enter your full name (minimum 2 characters).');
        return;
      }
      const res = registerAccount({
        name: fullName,
        email: trimmedEmail,
        password,
        role: selected,
        prn: selected === 'student' ? prn : undefined,
      });
      if (!res.ok) {
        setError(res.error ?? 'Registration failed.');
        return;
      }
      if (requireOtp) {
        startOtpChallenge(trimmedEmail, selected);
      } else {
        navigate('/app');
      }
      return;
    }

    // Sign In
    const res = loginWithCredentials(trimmedEmail, password, selected);
    if (!res.ok) {
      setError(res.error ?? 'Authentication failed.');
      return;
    }
    if (requireOtp) {
      startOtpChallenge(trimmedEmail, selected);
    } else {
      navigate('/app');
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    if (otpInput.trim() !== generatedOtp) {
      setError('Invalid 6-digit OTP code. Check the simulated inbox banner above.');
      logEvent('LOGIN_FAILED', email || 'user', selected, 'error', 'Incorrect 2FA OTP entered');
      return;
    }
    logEvent('OTP_VERIFIED', email || ROLE_USERS[selected].email, selected, 'success', '2FA OTP verified — session unlocked');
    navigate('/app');
  };

  const handleOAuthConfirm = (provider: 'google' | 'github') => {
    if (!selected) return;
    const demo = ROLE_USERS[selected];
    loginWithOAuth(provider, selected, {
      name: demo.name,
      email: provider === 'github' ? `${demo.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}@users.noreply.github.com` : demo.email,
    });
    setOauthProvider(null);
    navigate('/app');
  };

  return (
    <div className="min-h-screen bg-app flex">
      {/* Left brand + Live Auth Telemetry panel */}
      <div className="hidden lg:flex w-[44%] relative overflow-hidden flex-col justify-between p-10 bg-app-subtle border-r border-app-border">
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="absolute -top-20 -left-20 h-80 w-80 rounded-full bg-emerald-500/15 blur-[100px] animate-aurora" />
        <div className="absolute bottom-0 -right-20 h-80 w-80 rounded-full bg-sky-500/15 blur-[100px] animate-aurora" style={{ animationDelay: '5s' }} />

        <Link to="/" className="relative inline-flex items-center">
          <ProjectSphereLogo variant="navbar" animated />
        </Link>

        <div className="relative space-y-6">
          <div>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold font-display leading-tight tracking-tight">
              Role-Based Access & <span className="gradient-text">Live Authentication</span>
            </motion.h2>
            <p className="text-app-muted mt-3 text-sm leading-relaxed max-w-md">
              Verify institutional credentials, create new student/mentor accounts, test 2FA OTP verification, and observe real-time RBAC & JWT security logging.
            </p>
          </div>

          <div className="space-y-2.5">
            {[
              '7 RBAC roles (Student, Guide, HOD, Admin, Industry, Recruiter, Examiner)',
              'Credential validation + simulated HS256 JWT token issuance',
              '2-Step 6-digit OTP verification & GitHub/Google OAuth flow',
              `${accounts.length} active accounts persisted in session registry`,
            ].map((f) => (
              <div key={f} className="flex items-center gap-2 text-xs text-app-muted">
                <CheckCircle2 size={15} className="text-emerald-500 shrink-0" /> {f}
              </div>
            ))}
          </div>

          {/* Live Auth Audit Preview Card */}
          <div className="rounded-2xl border border-app-border bg-app-surface/90 backdrop-blur p-4 space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-app-text flex items-center gap-1.5">
                <Shield size={14} className="text-emerald-500" /> Live Security & Auth Audit Feed
              </span>
              <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-500">LIVE</span>
            </div>
            <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
              {auditLog.slice(0, 5).map((entry) => (
                <div key={entry.id} className="text-[11px] flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-app-surface-2 border border-app-border/70">
                  <div className="truncate">
                    <span
                      className={`font-mono font-semibold mr-1.5 ${
                        entry.status === 'success' ? 'text-emerald-500' : entry.status === 'warning' ? 'text-amber-500' : 'text-rose-500'
                      }`}
                    >
                      {entry.event}
                    </span>
                    <span className="text-app-muted">{entry.detail}</span>
                  </div>
                  <span className="font-mono text-[10px] text-app-subtle shrink-0">{entry.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative text-xs text-app-subtle">
          Sandip University CSE • Group D-17 • Stage I Authentication & RBAC Portal
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between p-5">
          <div className="flex items-center gap-3">
            <Link to="/" className="lg:hidden inline-flex items-center">
              <ProjectSphereLogo variant="navbar" />
            </Link>
            <Link to="/" className="flex items-center gap-1.5 text-sm text-app-muted hover:text-app-text transition-colors">
              <ArrowLeft size={16} /> Home
            </Link>
          </div>
          <ThemeToggle />
        </div>

        <div className="flex-1 flex items-center justify-center px-5 pb-10">
          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              {step === 'role' && (
                <motion.div key="role" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <h1 className="text-2xl font-bold font-display tracking-tight">Choose your role</h1>
                  <p className="text-app-muted text-sm mt-1.5">Each role enforces dedicated permissions, routes, and dashboards.</p>
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {ROLES.map((r, i) => (
                      <motion.button
                        key={r.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => setSelected(r.id)}
                        className={`text-left p-3.5 rounded-2xl border transition-all ${
                          selected === r.id ? 'border-brand-primary bg-brand-primary/5 shadow-glow' : 'border-app-border bg-app-surface hover:border-app-border-strong'
                        }`}
                      >
                        <div className={`text-sm font-semibold ${selected === r.id ? 'text-brand-primary' : 'text-app-text'}`}>{r.label}</div>
                        <div className="text-[11px] text-app-subtle mt-0.5 leading-snug">{r.tagline}</div>
                      </motion.button>
                    ))}
                  </div>
                  <button
                    disabled={!selected}
                    onClick={() => {
                      setError(null);
                      setStep('form');
                    }}
                    className="w-full mt-6 flex items-center justify-center gap-2 gradient-primary text-white py-3 rounded-xl font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
                  >
                    Continue as {activeRoleMeta?.label} <ArrowRight size={16} />
                  </button>
                </motion.div>
              )}

              {step === 'form' && (
                <motion.div key="form" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => {
                        setError(null);
                        setStep('role');
                      }}
                      className="flex items-center gap-1.5 text-sm text-app-muted hover:text-app-text transition-colors"
                    >
                      <ArrowLeft size={15} /> Change role
                    </button>
                    <button
                      type="button"
                      onClick={fillDemo}
                      className="flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-brand-primary/30 bg-brand-primary/10 text-brand-primary hover:bg-brand-primary/15 transition-colors"
                    >
                      <Wand2 size={13} /> Fill {activeRoleMeta?.label} Demo
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-1">
                    <h1 className="text-2xl font-bold font-display tracking-tight">{mode === 'signup' ? 'Create account' : 'Sign in'}</h1>
                    <span className="text-xs font-medium text-brand-primary bg-brand-primary/10 px-2.5 py-0.5 rounded-full">{activeRoleMeta?.label}</span>
                  </div>
                  <p className="text-app-muted text-sm mt-1">
                    {mode === 'signup'
                      ? 'Register a new persistent user account or switch to Sign In.'
                      : `Verify ${activeRoleMeta?.label} credentials or use "Fill ${activeRoleMeta?.label} Demo".`}
                  </p>

                  <div className="flex gap-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setOauthProvider('google')}
                      className="flex-1 flex items-center justify-center gap-2 border border-app-border bg-app-surface rounded-xl py-2.5 text-sm font-medium hover:bg-app-surface-2 transition-colors"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" />
                        <path fill="#FBBC05" d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z" />
                        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z" />
                      </svg>
                      Google
                    </button>
                    <button
                      type="button"
                      onClick={() => setOauthProvider('github')}
                      className="flex-1 flex items-center justify-center gap-2 border border-app-border bg-app-surface rounded-xl py-2.5 text-sm font-medium hover:bg-app-surface-2 transition-colors"
                    >
                      <Github size={16} /> GitHub
                    </button>
                  </div>

                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-app-border" />
                    <span className="text-xs text-app-subtle">or with credentials</span>
                    <div className="flex-1 h-px bg-app-border" />
                  </div>

                  {error && (
                    <div className="mb-3.5 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-400">
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleFormSubmit} className="space-y-3">
                    {mode === 'signup' && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field
                          icon={UserIcon}
                          label="Full name"
                          type="text"
                          placeholder="Tanvi Deore"
                          value={fullName}
                          onChange={setFullName}
                        />
                        {selected === 'student' && (
                          <Field
                            icon={Hash}
                            label="University PRN"
                            type="text"
                            placeholder="230105131399"
                            value={prn}
                            onChange={setPrn}
                          />
                        )}
                      </div>
                    )}

                    <Field
                      icon={Mail}
                      label="University / Work Email"
                      type="email"
                      placeholder={selected ? ROLE_USERS[selected].email : 'you@sandipuniversity.edu.in'}
                      value={email}
                      onChange={setEmail}
                    />
                    <Field
                      icon={Lock}
                      label="Password"
                      type="password"
                      placeholder="Minimum 6 characters"
                      value={password}
                      onChange={setPassword}
                    />

                    {mode === 'signup' && password.length > 0 && (
                      <div className="space-y-1">
                        <div className="flex gap-1.5">
                          {[1, 2, 3].map((b) => (
                            <div
                              key={b}
                              className={`h-1 flex-1 rounded-full ${pwStrength.bars >= b ? pwStrength.color : 'bg-app-border'}`}
                            />
                          ))}
                        </div>
                        <div className="text-[11px] text-app-subtle">Password strength: {pwStrength.label}</div>
                      </div>
                    )}

                    <label className="flex items-center gap-2 text-xs text-app-muted cursor-pointer pt-1 select-none">
                      <input
                        type="checkbox"
                        checked={requireOtp}
                        onChange={(e) => setRequireOtp(e.target.checked)}
                        className="rounded border-app-border accent-emerald-500"
                      />
                      Require 6-digit OTP verification (2FA demonstration)
                    </label>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 gradient-primary text-white py-3 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-glow"
                    >
                      {mode === 'signup' ? 'Create account & Verify' : 'Sign in'} <ArrowRight size={16} />
                    </button>
                  </form>

                  <p className="text-center text-sm text-app-muted mt-4">
                    {mode === 'signup' ? 'Already have an account?' : 'New to ProjectSphere?'}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setError(null);
                        setMode(mode === 'signup' ? 'signin' : 'signup');
                      }}
                      className="text-brand-primary font-medium hover:underline"
                    >
                      {mode === 'signup' ? 'Sign in' : 'Create account'}
                    </button>
                  </p>
                </motion.div>
              )}

              {step === 'otp' && (
                <motion.div key="otp" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
                  <button
                    onClick={() => {
                      setError(null);
                      setStep('form');
                    }}
                    className="flex items-center gap-1.5 text-sm text-app-muted hover:text-app-text mb-4 transition-colors"
                  >
                    <ArrowLeft size={15} /> Back to credentials
                  </button>
                  <div className="flex items-center gap-2 mb-1">
                    <KeyRound size={20} className="text-emerald-500" />
                    <h1 className="text-2xl font-bold font-display tracking-tight">2-Step OTP Verification</h1>
                  </div>
                  <p className="text-app-muted text-sm mt-1">
                    Enter the 6-digit verification code sent to <span className="text-app-text font-medium">{email}</span>.
                  </p>

                  {/* Simulated University Inbox Banner so Examiner sees OTP clearly */}
                  <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs space-y-1">
                    <div className="font-semibold text-emerald-400 flex items-center gap-1.5">
                      <BadgeCheck size={15} /> Simulated Verification Email (Stage I Demo)
                    </div>
                    <div className="text-app-muted">
                      Your ProjectSphere verification code is:{' '}
                      <span className="font-mono font-bold text-base text-app-text tracking-widest ml-1">{generatedOtp}</span>
                    </div>
                  </div>

                  {error && (
                    <div className="mt-3 flex items-start gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-400">
                      <AlertCircle size={15} className="mt-0.5 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <form onSubmit={handleVerifyOtp} className="mt-4 space-y-3.5">
                    <Field
                      icon={Shield}
                      label="6-Digit OTP Code"
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={otpInput}
                      onChange={setOtpInput}
                    />
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 gradient-primary text-white py-3 rounded-xl font-medium hover:opacity-90 transition-opacity shadow-glow"
                    >
                      Verify OTP & Enter Workspace <ArrowRight size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (selected) startOtpChallenge(email, selected);
                      }}
                      className="w-full text-xs text-app-muted hover:text-app-text py-1"
                    >
                      Resend new verification code
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Simulated OAuth Consent Modal */}
      {oauthProvider && selected && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm rounded-2xl bg-app-surface border border-app-border p-5 space-y-4 shadow-float">
            <div className="flex items-center justify-between">
              <div className="font-semibold text-app-text flex items-center gap-2">
                {oauthProvider === 'github' ? <Github size={18} /> : <Shield size={18} className="text-sky-500" />}
                {oauthProvider === 'github' ? 'GitHub OAuth Authorization' : 'Google Sign-In'}
              </div>
              <button onClick={() => setOauthProvider(null)} className="text-xs text-app-muted hover:text-app-text">
                Cancel
              </button>
            </div>
            <p className="text-xs text-app-muted leading-relaxed">
              Authorize <strong>ProjectSphere AI</strong> to sign in as <strong>{ROLE_USERS[selected].name}</strong> ({activeRoleMeta?.label}) and issue a session JWT.
            </p>
            <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border text-xs">
              <div className="font-semibold text-app-text">{ROLE_USERS[selected].name}</div>
              <div className="text-app-muted">{ROLE_USERS[selected].email}</div>
            </div>
            <button
              onClick={() => handleOAuthConfirm(oauthProvider)}
              className="w-full gradient-primary text-white py-2.5 rounded-xl text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Authorize & Continue
            </button>
          </div>
        </div>
      )}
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
  icon: React.ElementType;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const [show, setShow] = useState(false);
  const isPw = type === 'password';
  return (
    <div>
      <label className="text-xs font-medium text-app-muted mb-1.5 block">{label}</label>
      <div className="relative">
        <Icon size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
        <input
          type={isPw && show ? 'text' : type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-app-surface-2 border border-app-border rounded-xl pl-10 pr-10 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50 transition-colors"
        />
        {isPw && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-app-subtle hover:text-app-text"
          >
            {show ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </div>
    </div>
  );
}
