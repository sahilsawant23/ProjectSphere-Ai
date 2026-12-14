import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FolderKanban,
  ClipboardList,
  GitBranch,
  Building2,
  Users,
  GraduationCap,
  Mic,
  Settings as SettingsIcon,
  Plus,
  CheckCircle2,
  XCircle,
  RefreshCw,
  GitCommit,
  Star,
  Calendar,
  Send,
  Sparkles,
  Download,
  Shield,
  X,
} from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { useAuth } from '@/store/auth';
import { ROLES } from '@/data/roles';
import type { Role } from '@/types';

function ToastBanner({ msg }: { msg: string | null }) {
  if (!msg) return null;
  return (
    <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-400 flex items-center gap-2">
      <CheckCircle2 size={15} /> {msg}
    </div>
  );
}

/* ============================================================================
   1. PROJECTS PAGE (/app/projects)
============================================================================ */
export function ProjectsPage() {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([
    {
      id: 'p1',
      title: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform',
      group: 'D-17',
      domain: 'AI / EdTech Web App',
      guide: 'Dr. P. R. Patil',
      progress: 89,
      status: 'Active — Stage I',
      starred: true,
      members: ['Tanvi Deore', 'Sahil Sawant', 'Niraj Aher', 'Pratap Jadhav'],
    },
    {
      id: 'p2',
      title: 'MediScan AI: Automated Pneumonia & Tumor Screening',
      group: 'D-12',
      domain: 'Healthcare / Deep Learning',
      guide: 'Dr. Priya Sharma',
      progress: 69,
      status: 'In Progress',
      starred: false,
      members: ['Aarav Kulkarni', 'Sneha Patil', 'Omkar Kale'],
    },
    {
      id: 'p3',
      title: 'SmartGrid Load Forecaster Using LSTM & IoT Telemetry',
      group: 'D-08',
      domain: 'Energy / IoT',
      guide: 'Prof. Rajesh Khanna',
      progress: 45,
      status: 'At Risk',
      starred: false,
      members: ['Rohan Deshmukh', 'Priya Joshi', 'Yash More'],
    },
    {
      id: 'p4',
      title: 'FinGuard: Real-Time UPI Fraud Detection Engine',
      group: 'D-19',
      domain: 'FinTech / Cybersecurity',
      guide: 'Dr. P. R. Patil',
      progress: 72,
      status: 'In Review',
      starred: true,
      members: ['Karan Shinde', 'Meera Naik', 'Siddharth Pawar'],
    },
  ]);
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDomain, setNewDomain] = useState('AI / Machine Learning');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 3000);
  };

  const toggleStar = (id: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, starred: !p.starred } : p)));
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setProjects((prev) => [
      {
        id: `p_${Date.now()}`,
        title: newTitle.trim(),
        group: `D-${Math.floor(20 + Math.random() * 20)}`,
        domain: newDomain,
        guide: 'Dr. P. R. Patil',
        progress: 15,
        status: 'Newly Proposed',
        starred: true,
        members: ['You (Team Lead)'],
      },
      ...prev,
    ]);
    setNewTitle('');
    setShowNew(false);
    notify('New project proposal created and added to temporary workspace.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <FolderKanban className="text-brand-primary" size={23} /> Projects Workspace
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Browse active final-year projects, track milestones, or launch a new proposal.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate('/app/onboarding')}
            className="text-xs font-medium px-3.5 py-2 rounded-xl border border-app-border bg-app-surface text-app-text hover:bg-app-surface-2"
          >
            Open 10-Step Wizard
          </button>
          <button
            onClick={() => setShowNew(true)}
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white shadow-glow"
          >
            <Plus size={14} /> Quick Add Project
          </button>
        </div>
      </div>

      <ToastBanner msg={toast} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <Card key={p.id} className="p-5 flex flex-col justify-between space-y-4">
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge color="sky">{p.group}</Badge>
                  <Badge color={p.status.includes('Risk') ? 'rose' : 'emerald'}>{p.status}</Badge>
                </div>
                <button onClick={() => toggleStar(p.id)} className={p.starred ? 'text-amber-400' : 'text-app-subtle hover:text-amber-400'}>
                  <Star size={16} fill={p.starred ? 'currentColor' : 'none'} />
                </button>
              </div>
              <h3 className="font-semibold text-app-text leading-snug">{p.title}</h3>
              <div className="text-xs text-app-muted">
                Domain: {p.domain} • Guide: {p.guide}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {p.members.map((m) => (
                  <span key={m} className="text-[11px] px-2 py-0.5 rounded-md bg-app-surface-2 border border-app-border text-app-muted">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-app-border">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-app-muted">Overall Completion</span>
                  <span className="font-semibold text-app-text">{p.progress}%</span>
                </div>
                <div className="h-2 rounded-full bg-app-surface-2 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => navigate('/app/kanban')}
                  className="text-xs px-3 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text hover:border-brand-primary/50"
                >
                  Open Kanban
                </button>
                <button
                  onClick={() => navigate('/app/research-gap')}
                  className="text-xs px-3 py-1.5 rounded-lg border border-brand-primary/30 bg-brand-primary/10 text-brand-primary"
                >
                  Analyze Gaps
                </button>
                <button
                  onClick={() => notify(`Opened snapshot summary for ${p.group} (${p.progress}% complete).`)}
                  className="text-xs px-3 py-1.5 rounded-lg bg-app-surface-2 text-app-muted hover:text-app-text"
                >
                  View Summary
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {showNew && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleCreate} className="w-full max-w-md rounded-2xl bg-app-surface border border-app-border p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-app-text">Propose New Project</h3>
              <button type="button" onClick={() => setShowNew(false)} className="text-app-muted">
                <X size={16} />
              </button>
            </div>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Project Title (e.g., AI Smart Campus Assistant)"
              className="w-full bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
            />
            <input
              value={newDomain}
              onChange={(e) => setNewDomain(e.target.value)}
              placeholder="Domain"
              className="w-full bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
            />
            <button type="submit" className="w-full gradient-primary text-white py-2.5 rounded-xl text-xs font-medium">
              Create Project
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
   2. APPROVALS PAGE (/app/approvals)
============================================================================ */
export function ApprovalsPage() {
  const [items, setItems] = useState([
    { id: 'ap1', group: 'D-17', title: 'ProjectSphere Stage I Synopsis & A3 Poster', type: 'Synopsis + Poster', submittedBy: 'Tanvi Deore', date: 'Dec 14, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap2', group: 'D-12', title: 'MediScan AI — SRS & Dataset Approval', type: 'SRS Document', submittedBy: 'Aarav Kulkarni', date: 'Dec 13, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap3', group: 'D-19', title: 'FinGuard — MySQL ERD & API Specification', type: 'Design Review', submittedBy: 'Karan Shinde', date: 'Dec 12, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap4', group: 'D-08', title: 'SmartGrid — Problem Statement Revision', type: 'Proposal', submittedBy: 'Rohan Deshmukh', date: 'Dec 11, 2026', status: 'Revision Requested' as 'Pending' | 'Approved' | 'Revision Requested' },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const act = (id: string, status: 'Approved' | 'Revision Requested') => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
    const target = items.find((x) => x.id === id);
    setToast(`${target?.group} submission marked as "${status}".`);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <ClipboardList className="text-brand-primary" size={23} /> Project & Document Approvals
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Review team synopses, SRS submissions, and milestone sign-offs.</p>
      </div>
      <ToastBanner msg={toast} />
      <div className="space-y-3">
        {items.map((it) => (
          <Card key={it.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" hover={false}>
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge color="sky">{it.group}</Badge>
                <Badge color={it.status === 'Approved' ? 'emerald' : it.status === 'Pending' ? 'amber' : 'rose'}>{it.status}</Badge>
                <span className="text-[11px] text-app-subtle">{it.type}</span>
              </div>
              <div className="font-semibold text-sm text-app-text">{it.title}</div>
              <div className="text-xs text-app-muted">Submitted by {it.submittedBy} • {it.date}</div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => act(it.id, 'Approved')}
                className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg gradient-primary text-white"
              >
                <CheckCircle2 size={13} /> Approve
              </button>
              <button
                onClick={() => act(it.id, 'Revision Requested')}
                className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-rose-500"
              >
                <XCircle size={13} /> Request Revision
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   3. GITHUB INTEGRATION PAGE (/app/github)
============================================================================ */
export function GitHubIntegrationPage() {
  const [syncing, setSyncing] = useState(false);
  const [commits, setCommits] = useState([
    { hash: '14d745f', author: 'Sahil Sawant', msg: 'feat: ProjectSphere Stage I app with live Auth, 2FA OTP & Vercel config', time: 'Just now', files: 79 },
    { hash: '8a32c19', author: 'Tanvi Deore', msg: 'docs: add IEEE survey diagnostics & Stage I poster assets', time: '2 hours ago', files: 12 },
    { hash: '4f91e02', author: 'Niraj Aher', msg: 'schema: finalize 12-table MySQL ERD & foreign key constraints', time: 'Yesterday', files: 5 },
    { hash: '9b74a11', author: 'Pratap Jadhav', msg: 'ui: polish Kanban drag-drop & role dashboards', time: '2 days ago', files: 9 },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const syncNow = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setCommits((prev) => [
        {
          hash: Math.random().toString(16).slice(2, 9),
          author: 'Sahil Sawant',
          msg: 'sync: fetched latest HEAD from github.com/sahilsawant23/ProjectSphere-Ai',
          time: 'Just now',
          files: 3,
        },
        ...prev,
      ]);
      setToast('Synchronized repository metadata & contributor commits via GitHub REST API simulation.');
      setTimeout(() => setToast(null), 3000);
    }, 500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <GitBranch className="text-brand-primary" size={23} /> GitHub Repository Analytics
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Connected Repository: github.com/sahilsawant23/ProjectSphere-Ai (branch: main)</p>
        </div>
        <button
          onClick={syncNow}
          disabled={syncing}
          className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white shadow-glow"
        >
          <RefreshCw size={14} className={syncing ? 'animate-spin' : ''} /> {syncing ? 'Syncing...' : 'Sync Commits Now'}
        </button>
      </div>
      <ToastBanner msg={toast} />
      <Card className="p-5 space-y-3" hover={false}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-app-text">Recent Commit Activity</h3>
          <Badge color="emerald">Connected • Healthy</Badge>
        </div>
        <div className="space-y-2">
          {commits.map((c) => (
            <div key={c.hash} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-app-surface-2 border border-app-border text-xs">
              <div className="flex items-start gap-2.5 min-w-0">
                <GitCommit size={15} className="text-emerald-500 mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <div className="font-medium text-app-text truncate">{c.msg}</div>
                  <div className="text-app-muted mt-0.5">
                    <span className="font-mono text-brand-primary">{c.hash}</span> • {c.author} • {c.files} files
                  </div>
                </div>
              </div>
              <span className="text-app-subtle shrink-0">{c.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

/* ============================================================================
   4. EXAMINER REVIEWS (/app/reviews) & AI VIVA (/app/viva)
============================================================================ */
export function ExaminerReviewsPage() {
  const [scores, setScores] = useState({ innovation: 22, architecture: 23, implementation: 21, presentation: 22 });
  const [comment, setComment] = useState('Well-structured 4-layer architecture, clean ER diagram, and live Stage I authentication demo.');
  const [submitted, setSubmitted] = useState(false);
  const total = scores.innovation + scores.architecture + scores.implementation + scores.presentation;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <ClipboardList className="text-indigo-500" size={23} /> External Examiner Evaluation Panel
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Score Phase I submissions for Group D-17 (ProjectSphere AI) and submit audit-logged evaluation marks.</p>
      </div>
      {submitted && <ToastBanner msg={`Official Phase I Evaluation (${total}/100) recorded in Examiner Audit Trail.`} />}
      <Card className="p-5 space-y-4" hover={false}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <div className="font-bold text-app-text">Group D-17 — ProjectSphere: AI-Powered Final Year Project Collaboration Platform</div>
            <div className="text-xs text-app-muted">Tanvi Deore, Sahil Sawant, Niraj Aher, Pratap Jadhav • Guide: Dr. P. R. Patil</div>
          </div>
          <Badge color="indigo">Total Score: {total} / 100</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(
            [
              ['innovation', 'Problem & Innovation ( /25)'],
              ['architecture', 'Architecture, UML & ERD ( /25)'],
              ['implementation', 'Frontend & Auth Prototype ( /25)'],
              ['presentation', 'Synopsis, Survey & Viva ( /25)'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="p-3 rounded-xl bg-app-surface-2 border border-app-border space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-app-text">
                <span>{label}</span>
                <span className="text-brand-primary font-bold">{scores[key]} / 25</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                value={scores[key]}
                onChange={(e) => setScores((s) => ({ ...s, [key]: Number(e.target.value) }))}
                className="w-full accent-emerald-500"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="text-xs font-medium text-app-muted block mb-1.5">Examiner Remarks</label>
          <textarea
            rows={3}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="w-full bg-app-surface-2 border border-app-border rounded-xl p-3 text-xs text-app-text outline-none"
          />
        </div>

        <button
          onClick={() => setSubmitted(true)}
          className="flex items-center gap-1.5 text-xs font-medium px-4 py-2.5 rounded-xl gradient-primary text-white shadow-glow"
        >
          <Send size={14} /> Submit Official Evaluation Marks
        </button>
      </Card>
    </div>
  );
}

export function AIVivaPage() {
  const bank = [
    { q: 'How does ProjectSphere use K-Means clustering without violating fairness in student grouping?', topic: 'K-Means AI' },
    { q: 'Explain how RBAC and JWT protect routes between Students, Faculty Guides, and External Examiners.', topic: 'Auth & RBAC' },
    { q: 'Why did you choose a 12-table normalized MySQL schema over a single unstructured collection?', topic: 'Database & ERD' },
    { q: 'What is the role of GitHub REST API commit tracking alongside Kanban tasks?', topic: 'System Architecture' },
  ];
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState<{ confidence: number; knowledge: number; feedback: string } | null>(null);

  const evaluate = () => {
    const words = answer.trim().split(/\s+/).filter(Boolean).length;
    const score = Math.min(96, Math.max(72, 68 + words));
    setResult({
      confidence: Math.min(95, score + 2),
      knowledge: score,
      feedback: words >= 8 ? 'Clear technical explanation covering core workflow and architecture.' : 'Concise answer; mention database/RBAC details for full marks.',
    });
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <Mic className="text-indigo-500" size={23} /> AI Viva Examiner Simulator
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Interactive adaptive question bank for Phase I viva assessment.</p>
      </div>
      <Card className="p-5 space-y-4" hover={false}>
        <div className="flex items-center justify-between">
          <Badge color="indigo">Topic: {bank[qIdx].topic}</Badge>
          <button
            onClick={() => {
              setQIdx((qIdx + 1) % bank.length);
              setResult(null);
              setAnswer('');
            }}
            className="text-xs font-medium text-brand-primary hover:underline"
          >
            Next Question →
          </button>
        </div>
        <div className="text-base font-semibold text-app-text">Q{qIdx + 1}. {bank[qIdx].q}</div>
        <textarea
          rows={3}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type student viva response here to evaluate..."
          className="w-full bg-app-surface-2 border border-app-border rounded-xl p-3 text-xs text-app-text outline-none"
        />
        <button
          onClick={evaluate}
          className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
        >
          <Sparkles size={14} /> Evaluate Response
        </button>
        {result && (
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs space-y-1">
            <div className="font-semibold text-emerald-400">
              Confidence: {result.confidence}% • Technical Score: {result.knowledge}%
            </div>
            <div className="text-app-muted">{result.feedback}</div>
          </div>
        )}
      </Card>
    </div>
  );
}

/* ============================================================================
   5. ADMIN: USERS (/app/users) & DEPARTMENTS (/app/departments) & HOD FACULTY (/app/faculty)
============================================================================ */
export function UsersAdminPage() {
  const { accounts, registerAccount } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('student');
  const [toast, setToast] = useState<string | null>(null);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const res = registerAccount({ name, email, password: 'User@123', role });
    setToast(res.ok ? `Provisioned new ${role} user: ${name}` : res.error ?? 'Could not add user');
    if (res.ok) {
      setName('');
      setEmail('');
    }
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <Users className="text-brand-primary" size={23} /> Platform Users & Roles ({accounts.length})
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Manage active Sandip University students, guides, HODs, industry mentors, and examiners.</p>
      </div>
      <ToastBanner msg={toast} />

      <Card className="p-4" hover={false}>
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none">
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>{r.label}</option>
            ))}
          </select>
          <button type="submit" className="flex items-center justify-center gap-1 text-xs font-medium gradient-primary text-white rounded-xl py-2">
            <Plus size={14} /> Add User
          </button>
        </form>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {accounts.map((u) => (
          <Card key={u.id} className="p-3.5 flex items-center justify-between gap-3" hover={false}>
            <div className="min-w-0">
              <div className="font-semibold text-sm text-app-text truncate">{u.name}</div>
              <div className="text-xs text-app-muted truncate">{u.email}</div>
              {u.prn && <div className="text-[11px] text-app-subtle">PRN: {u.prn}</div>}
            </div>
            <Badge color="emerald">{u.role.toUpperCase()}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function DepartmentsPage() {
  const [toast, setToast] = useState<string | null>(null);
  const depts = [
    { name: 'Computer Science & Engineering (CSE)', teams: 36, students: 142, guides: 14, avgProgress: 84 },
    { name: 'Information Technology (IT)', teams: 25, students: 98, guides: 10, avgProgress: 81 },
    { name: 'Electronics & Computer Engineering (ECE)', teams: 19, students: 76, guides: 9, avgProgress: 76 },
    { name: 'Mechanical Engineering', teams: 14, students: 54, guides: 7, avgProgress: 73 },
  ];
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <Building2 className="text-brand-primary" size={23} /> Departments & Cohort Overview
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Institutional summary across engineering departments.</p>
        </div>
        <button
          onClick={() => {
            setToast('Exported institutional department report summary (CSV ready).');
            setTimeout(() => setToast(null), 3000);
          }}
          className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white"
        >
          <Download size={14} /> Export Dept Summary
        </button>
      </div>
      <ToastBanner msg={toast} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {depts.map((d) => (
          <Card key={d.name} className="p-5 space-y-2">
            <div className="font-semibold text-app-text">{d.name}</div>
            <div className="text-xs text-app-muted">
              {d.teams} Teams • {d.students} Students • {d.guides} Faculty Guides
            </div>
            <div className="h-2 rounded-full bg-app-surface-2 overflow-hidden mt-2">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${d.avgProgress}%` }} />
            </div>
            <div className="text-[11px] text-emerald-500 font-medium">Average Progress: {d.avgProgress}%</div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function FacultyWorkloadPage() {
  const [guides, setGuides] = useState([
    { name: 'Dr. P. R. Patil', spec: 'AI / Software Engineering', teams: 4, capacity: 5 },
    { name: 'Dr. Priya Sharma', spec: 'Deep Learning & Medical Imaging', teams: 5, capacity: 5 },
    { name: 'Prof. Rajesh Khanna', spec: 'Cloud & Distributed Systems', teams: 3, capacity: 5 },
    { name: 'Prof. Neha Kulkarni', spec: 'Cybersecurity & Networks', teams: 2, capacity: 4 },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const assignTeam = (idx: number) => {
    setGuides((prev) => prev.map((g, i) => (i === idx && g.teams < g.capacity ? { ...g, teams: g.teams + 1 } : g)));
    setToast(`Updated team allocation for ${guides[idx].name}.`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <Users className="text-violet-500" size={23} /> Faculty Guides & Workload
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Balance project supervision quotas across department faculty.</p>
      </div>
      <ToastBanner msg={toast} />
      <div className="space-y-3">
        {guides.map((g, idx) => (
          <Card key={g.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" hover={false}>
            <div>
              <div className="font-semibold text-sm text-app-text">{g.name}</div>
              <div className="text-xs text-app-muted">{g.spec} • Supervising {g.teams}/{g.capacity} groups</div>
            </div>
            <button
              disabled={g.teams >= g.capacity}
              onClick={() => assignTeam(idx)}
              className="text-xs px-3 py-1.5 rounded-lg gradient-primary text-white disabled:opacity-40"
            >
              {g.teams >= g.capacity ? 'At Full Capacity' : '+ Assign Group'}
            </button>
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ============================================================================
   6. RECRUITER TALENT (/app/talent), INDUSTRY INTERNS (/app/interns), SETTINGS (/app/settings)
============================================================================ */
export function TalentPoolPage() {
  const [shortlisted, setShortlisted] = useState<string[]>(['Tanvi Deore', 'Sahil Sawant']);
  const [toast, setToast] = useState<string | null>(null);
  const candidates = [
    { name: 'Tanvi Deore', project: 'ProjectSphere AI', score: 92, cgpa: 8.9, skills: ['React', 'System Design', 'SQL'] },
    { name: 'Sahil Sawant', project: 'ProjectSphere AI', score: 91, cgpa: 8.7, skills: ['TypeScript', 'Node.js', 'REST APIs'] },
    { name: 'Niraj Aher', project: 'ProjectSphere AI', score: 87, cgpa: 8.5, skills: ['MySQL', 'Express', 'Python'] },
    { name: 'Pratap Jadhav', project: 'ProjectSphere AI', score: 86, cgpa: 8.4, skills: ['React', 'Tailwind', 'QA Testing'] },
  ];

  const toggleShortlist = (name: string) => {
    setShortlisted((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
    setToast(`Updated interview shortlist for ${name}.`);
    setTimeout(() => setToast(null), 2500);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <GraduationCap className="text-rose-500" size={23} /> Verified Student Talent Pool
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Browse innovation scores, verified skills, and schedule campus interviews.</p>
      </div>
      <ToastBanner msg={toast} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {candidates.map((c) => {
          const isSaved = shortlisted.includes(c.name);
          return (
            <Card key={c.name} className="p-4 space-y-3" hover={false}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-app-text">{c.name}</div>
                  <div className="text-xs text-app-muted">{c.project} • CGPA {c.cgpa}</div>
                </div>
                <Badge color="emerald">Score {c.score}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <Badge key={s} color="sky">{s}</Badge>
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => toggleShortlist(c.name)}
                  className={`text-xs px-3 py-1.5 rounded-lg border ${
                    isSaved ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' : 'border-app-border bg-app-surface-2 text-app-text'
                  }`}
                >
                  {isSaved ? 'Shortlisted ✓' : 'Shortlist Candidate'}
                </button>
                <button
                  onClick={() => {
                    setToast(`Interview invite queued for ${c.name}.`);
                    setTimeout(() => setToast(null), 2500);
                  }}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg gradient-primary text-white"
                >
                  <Calendar size={12} /> Schedule Interview
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function InternsPage() {
  const [problems, setProblems] = useState([
    { id: 'ind1', title: 'Automated GitHub PR Risk Scorer', company: 'TechCorp Engineering', matchedTeam: 'Group D-17', status: 'Matched' },
    { id: 'ind2', title: 'Real-Time Edge Vision Defect Detector', company: 'VisionLabs India', matchedTeam: 'Group D-12', status: 'Open' },
  ]);
  const [title, setTitle] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const post = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setProblems((prev) => [{ id: `ind_${Date.now()}`, title: title.trim(), company: 'TechCorp Engineering', matchedTeam: 'Seeking Team', status: 'Open' }, ...prev]);
    setTitle('');
    setToast('Published new industry problem statement to campus portal.');
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <GraduationCap className="text-cyan-500" size={23} /> Industry Mentorship & Interns
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Publish industry problem statements and track student teams.</p>
      </div>
      <ToastBanner msg={toast} />
      <Card className="p-4" hover={false}>
        <form onSubmit={post} className="flex gap-2">
          <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post new industry problem statement..." className="flex-1 bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <button type="submit" className="text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white">Post Problem</button>
        </form>
      </Card>
      <div className="space-y-3">
        {problems.map((p) => (
          <Card key={p.id} className="p-4 flex items-center justify-between gap-3" hover={false}>
            <div>
              <div className="font-semibold text-sm text-app-text">{p.title}</div>
              <div className="text-xs text-app-muted">{p.company} • {p.matchedTeam}</div>
            </div>
            <Badge color={p.status === 'Matched' ? 'emerald' : 'sky'}>{p.status}</Badge>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function SettingsPage() {
  const { user, role } = useAuth();
  const [twoFa, setTwoFa] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="space-y-5 max-w-2xl">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <SettingsIcon className="text-brand-primary" size={23} /> Account & Security Settings
        </h2>
        <p className="text-sm text-app-muted mt-0.5">Configure profile preferences, notifications, and 2FA security.</p>
      </div>
      <ToastBanner msg={toast} />
      <Card className="p-5 space-y-4" hover={false}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
            <div className="text-app-subtle">Display Name</div>
            <div className="font-semibold text-app-text mt-0.5">{user?.name}</div>
          </div>
          <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border">
            <div className="text-app-subtle">Role / Email</div>
            <div className="font-semibold text-app-text mt-0.5 uppercase">{role} • {user?.email}</div>
          </div>
        </div>
        <label className="flex items-center justify-between p-3 rounded-xl bg-app-surface-2 border border-app-border text-xs cursor-pointer">
          <span className="flex items-center gap-2 text-app-text"><Shield size={15} className="text-emerald-500" /> Enforce 2FA OTP verification on sign-in</span>
          <input type="checkbox" checked={twoFa} onChange={(e) => setTwoFa(e.target.checked)} className="accent-emerald-500" />
        </label>
        <label className="flex items-center justify-between p-3 rounded-xl bg-app-surface-2 border border-app-border text-xs cursor-pointer">
          <span className="text-app-text">Receive automated AI risk & milestone alerts</span>
          <input type="checkbox" checked={emailAlerts} onChange={(e) => setEmailAlerts(e.target.checked)} className="accent-emerald-500" />
        </label>
        <button
          onClick={() => {
            setToast('Preferences saved cleanly for this session.');
            setTimeout(() => setToast(null), 2500);
          }}
          className="text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
        >
          Save Preferences
        </button>
      </Card>
    </div>
  );
}
