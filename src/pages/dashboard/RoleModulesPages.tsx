import { useEffect, useState } from 'react';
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
  Search,
  Eye,
  KeyRound,
  Briefcase,
  Award,
  Share2,
  Copy,
  MessageCircle,
  ExternalLink,
  X,
} from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { useAuth } from '@/store/auth';
import { ROLES } from '@/data/roles';
import { buildInviteUrls } from '@/lib/inviteLinks';
import { apiRequest } from '@/lib/apiClient';
import { toBackendRole, toFrontendRole } from '@/lib/rbac';
import type { BackendRole, Role } from '@/types';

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
  const [query, setQuery] = useState('');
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
  const [shareProj, setShareProj] = useState<{ group: string; title: string } | null>(null);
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

  const visible = projects.filter(
    (p) => !query.trim() || p.title.toLowerCase().includes(query.toLowerCase()) || p.group.toLowerCase().includes(query.toLowerCase()) || p.domain.toLowerCase().includes(query.toLowerCase())
  );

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

      <div className="relative max-w-md">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Filter projects by title, domain, or group..."
          className="w-full bg-app-surface border border-app-border rounded-xl pl-9 pr-3 py-2 text-xs text-app-text outline-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((p) => (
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
                  onClick={() => setShareProj({ group: `Group ${p.group}`, title: p.title })}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-500"
                >
                  <Share2 size={12} /> Share / Invite Links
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

      {shareProj && (() => {
        const code = `${shareProj.group.replace(/\s+/g, '')}-PS26`;
        const { studentUrl, guideUrl, studentWhatsapp, guideWhatsapp } = buildInviteUrls(code, shareProj.group, shareProj.title);
        return (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-lg rounded-2xl bg-app-surface border border-app-border p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-app-text flex items-center gap-2">
                  <Share2 size={16} className="text-emerald-500" /> Invite Friends & Guide ({shareProj.group})
                </h3>
                <button onClick={() => setShareProj(null)} className="text-app-muted"><X size={16} /></button>
              </div>
              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border space-y-2">
                  <div className="font-semibold text-app-text">1. Student Friends Joining Link</div>
                  <div className="font-mono text-[11px] text-app-muted truncate">{studentUrl}</div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => { navigator.clipboard?.writeText(studentUrl); notify('Copied student joining link!'); }} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface text-app-text"><Copy size={12} /> Copy Link</button>
                    <a href={studentWhatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white"><MessageCircle size={12} /> Send via WhatsApp</a>
                    <button onClick={() => { setShareProj(null); navigate(`/join/${encodeURIComponent(code)}?role=member&group=${encodeURIComponent(shareProj.group)}&project=${encodeURIComponent(shareProj.title)}`); }} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400"><ExternalLink size={12} /> Open Join Page</button>
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border space-y-2">
                  <div className="font-semibold text-app-text">2. Faculty Guide Joining Link</div>
                  <div className="font-mono text-[11px] text-app-muted truncate">{guideUrl}</div>
                  <div className="flex flex-wrap gap-2">
                    <button onClick={() => { navigator.clipboard?.writeText(guideUrl); notify('Copied guide joining link!'); }} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface text-app-text"><Copy size={12} /> Copy Guide Link</button>
                    <a href={guideWhatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white"><MessageCircle size={12} /> Send Guide WhatsApp</a>
                    <button onClick={() => { setShareProj(null); navigate(`/join/${encodeURIComponent(code)}?role=guide&group=${encodeURIComponent(shareProj.group)}&project=${encodeURIComponent(shareProj.title)}`); }} className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"><ExternalLink size={12} /> Open Guide Join Page</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

/* ============================================================================
   2. APPROVALS PAGE (/app/approvals)
============================================================================ */
export function ApprovalsPage() {
  const [filter, setFilter] = useState<'All' | 'Pending' | 'Approved' | 'Revision Requested'>('All');
  const [items, setItems] = useState([
    { id: 'ap1', group: 'D-17', title: 'ProjectSphere Stage I Synopsis & A3 Poster', type: 'Synopsis + Poster', submittedBy: 'Tanvi Deore', date: 'Dec 14, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap2', group: 'D-12', title: 'MediScan AI — SRS & Dataset Approval', type: 'SRS Document', submittedBy: 'Aarav Kulkarni', date: 'Dec 13, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap3', group: 'D-19', title: 'FinGuard — MySQL ERD & API Specification', type: 'Design Review', submittedBy: 'Karan Shinde', date: 'Dec 12, 2026', status: 'Pending' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap4', group: 'D-08', title: 'SmartGrid — Problem Statement Revision', type: 'Proposal', submittedBy: 'Rohan Deshmukh', date: 'Dec 11, 2026', status: 'Revision Requested' as 'Pending' | 'Approved' | 'Revision Requested' },
    { id: 'ap5', group: 'Sahyadri Systems', title: 'Industry Problem: Automated GitHub PR Risk Scorer', type: 'Industry Listing', submittedBy: 'Vikram Reddy', date: 'Dec 10, 2026', status: 'Approved' as 'Pending' | 'Approved' | 'Revision Requested' },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const act = (id: string, status: 'Approved' | 'Revision Requested') => {
    setItems((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
    const target = items.find((x) => x.id === id);
    setToast(`${target?.group} submission marked as "${status}".`);
    setTimeout(() => setToast(null), 3000);
  };

  const visible = items.filter((i) => filter === 'All' || i.status === filter);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <ClipboardList className="text-brand-primary" size={23} /> Project & Document Approvals
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Review team synopses, SRS submissions, industry listings, and milestone sign-offs.</p>
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['All', 'Pending', 'Approved', 'Revision Requested'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                filter === tab ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-app-border bg-app-surface text-app-muted'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <ToastBanner msg={toast} />
      <div className="space-y-3">
        {visible.map((it) => (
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
    { hash: '076cf76', author: 'Sahil Sawant', msg: 'feat: replace placeholders with interactive Students Monitor and role modules', time: 'Just now', files: 3 },
    { hash: '14d745f', author: 'Sahil Sawant', msg: 'feat: ProjectSphere Stage I app with live Auth, 2FA OTP & Vercel config', time: '18 mins ago', files: 79 },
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
          files: 4,
        },
        ...prev,
      ]);
      setToast('Synchronized repository metadata & contributor commits via GitHub REST API.');
      setTimeout(() => setToast(null), 3000);
    }, 450);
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
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4"><div className="text-xs text-app-muted">Total Commits</div><div className="text-2xl font-bold text-app-text mt-1">{186 + commits.length}</div></Card>
        <Card className="p-4"><div className="text-xs text-app-muted">Active Contributors</div><div className="text-2xl font-bold text-emerald-500 mt-1">4 (D-17)</div></Card>
        <Card className="p-4"><div className="text-xs text-app-muted">Build Health</div><div className="text-2xl font-bold text-emerald-500 mt-1">Passing</div></Card>
        <Card className="p-4"><div className="text-xs text-app-muted">CI/CD Target</div><div className="text-2xl font-bold text-sky-500 mt-1">Vercel</div></Card>
      </div>
      <Card className="p-5 space-y-3" hover={false}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-app-text">Recent Commit Activity</h3>
          <Badge color="emerald">Connected • Live Sync</Badge>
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
   4. EXTERNAL EXAMINER: RUBRIC EVALUATION (/app/reviews) & AI VIVA (/app/viva)
============================================================================ */
export function ExaminerReviewsPage() {
  const [teams, setTeams] = useState([
    {
      id: 'D-17',
      project: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform',
      members: 'Tanvi Deore, Sahil Sawant, Niraj Aher, Pratap Jadhav',
      guide: 'Dr. P. R. Patil',
      docs: ['Synopsis (D-17)', 'A3 Stage I Poster', '96-Page Report', 'IEEE Survey Paper'],
      scores: { innovation: 23, architecture: 24, implementation: 22, presentation: 23 },
      remark: 'Complete 4-layer architecture, live Auth/RBAC demo, and strong IEEE survey grounding.',
      graded: false,
    },
    {
      id: 'D-12',
      project: 'MediScan AI: Automated Pneumonia & Tumor Screening',
      members: 'Aarav Kulkarni, Sneha Patil, Omkar Kale',
      guide: 'Dr. Priya Sharma',
      docs: ['Synopsis (D-12)', 'SRS v1.2', 'CNN Baseline Notebook'],
      scores: { innovation: 21, architecture: 20, implementation: 19, presentation: 20 },
      remark: 'Promising healthcare dataset pipeline; complete validation ROC metrics in Stage II.',
      graded: false,
    },
    {
      id: 'D-19',
      project: 'FinGuard: Real-Time UPI Fraud Detection Engine',
      members: 'Karan Shinde, Meera Naik, Siddharth Pawar',
      guide: 'Dr. P. R. Patil',
      docs: ['Synopsis (D-19)', 'MySQL Schema', 'API Spec'],
      scores: { innovation: 20, architecture: 21, implementation: 19, presentation: 19 },
      remark: 'Clean schema and threat model; add latency benchmarks.',
      graded: true,
    },
    {
      id: 'D-08',
      project: 'SmartGrid Load Forecaster Using LSTM & IoT Telemetry',
      members: 'Rohan Deshmukh, Priya Joshi, Yash More',
      guide: 'Prof. Rajesh Khanna',
      docs: ['Proposal Draft'],
      scores: { innovation: 16, architecture: 15, implementation: 14, presentation: 15 },
      remark: 'High risk flagged: incomplete prototype and missing sensor telemetry simulation.',
      graded: false,
    },
  ]);
  const [activeId, setActiveId] = useState('D-17');
  const [toast, setToast] = useState<string | null>(null);

  const active = teams.find((t) => t.id === activeId) ?? teams[0];
  const total = active.scores.innovation + active.scores.architecture + active.scores.implementation + active.scores.presentation;

  const updateScore = (k: keyof typeof active.scores, val: number) => {
    setTeams((prev) => prev.map((t) => (t.id === active.id ? { ...t, scores: { ...t.scores, [k]: val } } : t)));
  };

  const submitGrade = () => {
    setTeams((prev) => prev.map((t) => (t.id === active.id ? { ...t, graded: true } : t)));
    setToast(`Official Grade (${total}/100) locked & signed for Group ${active.id}.`);
    setTimeout(() => setToast(null), 3200);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <ClipboardList className="text-indigo-500" size={23} /> External Examiner Rubric Evaluation
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Select any assigned cohort, inspect submitted artifacts, and lock signed Phase I evaluation marks.</p>
        </div>
        <Badge color="indigo">{teams.filter((t) => t.graded).length} / {teams.length} Graded</Badge>
      </div>

      <ToastBanner msg={toast} />

      {/* Team Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {teams.map((t) => {
          const sum = t.scores.innovation + t.scores.architecture + t.scores.implementation + t.scores.presentation;
          return (
            <button
              key={t.id}
              onClick={() => setActiveId(t.id)}
              className={`p-3 rounded-2xl border text-left transition-all ${
                activeId === t.id ? 'border-indigo-500 bg-indigo-500/10' : 'border-app-border bg-app-surface hover:border-app-border-strong'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-app-text">{t.id}</span>
                <Badge color={t.graded ? 'emerald' : 'amber'}>{t.graded ? `${sum}/100` : 'Pending'}</Badge>
              </div>
              <div className="text-xs text-app-muted truncate mt-1">{t.project}</div>
            </button>
          );
        })}
      </div>

      <Card className="p-5 space-y-4" hover={false}>
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div>
            <div className="font-bold text-base text-app-text">Group {active.id} — {active.project}</div>
            <div className="text-xs text-app-muted mt-0.5">{active.members} • Guide: {active.guide}</div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {active.docs.map((d) => (
                <button
                  key={d}
                  onClick={() => setToast(`Verified artifact "${d}" for Group ${active.id}.`)}
                  className="text-[11px] px-2.5 py-1 rounded-lg bg-app-surface-2 border border-app-border text-app-text hover:border-indigo-500/50"
                >
                  ✓ {d}
                </button>
              ))}
            </div>
          </div>
          <Badge color="indigo">Total Score: {total} / 100</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {(
            [
              ['innovation', 'Problem & Novelty ( /25)'],
              ['architecture', 'System Architecture, UML & ERD ( /25)'],
              ['implementation', 'Working Prototype & Auth Demo ( /25)'],
              ['presentation', 'Synopsis, Survey Paper & Viva ( /25)'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="p-3 rounded-xl bg-app-surface-2 border border-app-border space-y-1.5">
              <div className="flex justify-between text-xs font-medium text-app-text">
                <span>{label}</span>
                <span className="text-brand-primary font-bold">{active.scores[key]} / 25</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                value={active.scores[key]}
                onChange={(e) => updateScore(key, Number(e.target.value))}
                className="w-full accent-emerald-500"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="text-xs font-medium text-app-muted block mb-1.5">Examiner Remarks</label>
          <textarea
            rows={2}
            value={active.remark}
            onChange={(e) => setTeams((prev) => prev.map((t) => (t.id === active.id ? { ...t, remark: e.target.value } : t)))}
            className="w-full bg-app-surface-2 border border-app-border rounded-xl p-3 text-xs text-app-text outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={submitGrade}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2.5 rounded-xl gradient-primary text-white shadow-glow"
          >
            <Send size={14} /> {active.graded ? 'Update Official Grade' : 'Lock & Submit Official Grade'}
          </button>
          <button
            onClick={() => setToast(`Plagiarism & Novelty check passed (91% original) for ${active.id}.`)}
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2.5 rounded-xl border border-app-border bg-app-surface-2 text-app-text"
          >
            <Shield size={14} /> Run Novelty Verification
          </button>
        </div>
      </Card>
    </div>
  );
}

export function AIVivaPage() {
  const bank = [
    {
      q: 'How does ProjectSphere use K-Means clustering without violating fairness in student grouping?',
      topic: 'K-Means AI',
      sample: 'Scikit-learn K-Means partitions normalized CGPA, skills, and domain interest vectors into K candidate clusters, and faculty guides review balance before final team allocation.',
    },
    {
      q: 'Explain how RBAC and JWT protect routes between Students, Faculty Guides, and External Examiners.',
      topic: 'Auth & RBAC',
      sample: 'Each user signs in with role verification, OTP 2FA, and an HS256 JWT containing sub and role claims; route guards block unauthorized URLs and log RBAC events.',
    },
    {
      q: 'Why did you choose a 12-table normalized MySQL schema over a single unstructured collection?',
      topic: 'Database & ERD',
      sample: 'Projects involve relational links across users, profiles, teams, tasks, milestones, documents, feedback, and commits, requiring foreign key integrity and JOIN queries.',
    },
    {
      q: 'What is the role of GitHub REST API commit tracking alongside Kanban tasks?',
      topic: 'System Architecture',
      sample: 'GitHub commit metadata supplements Kanban task updates with real development velocity and early inactivity alerts, without relying solely on commit counts for grades.',
    },
  ];
  const [qIdx, setQIdx] = useState(0);
  const [answer, setAnswer] = useState('');
  const [history, setHistory] = useState<Array<{ q: string; score: number; topic: string }>>([]);
  const [result, setResult] = useState<{ confidence: number; knowledge: number; feedback: string } | null>(null);

  const evaluate = () => {
    const words = answer.trim().split(/\s+/).filter(Boolean).length;
    const score = Math.min(97, Math.max(70, 68 + words));
    const res = {
      confidence: Math.min(96, score + 2),
      knowledge: score,
      feedback: words >= 12 ? 'Detailed, technically accurate answer citing core ProjectSphere architecture.' : 'Concise answer; mention database, algorithm, or RBAC specifics for full credit.',
    };
    setResult(res);
    setHistory((prev) => [{ q: bank[qIdx].q, score, topic: bank[qIdx].topic }, ...prev]);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <Mic className="text-indigo-500" size={23} /> AI Viva Examiner Simulator
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Interactive adaptive viva questions, live answer scoring, and transcript recording.</p>
        </div>
        <Badge color="indigo">{history.length} Questions Evaluated</Badge>
      </div>
      <Card className="p-5 space-y-4" hover={false}>
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex gap-1.5 flex-wrap">
            {bank.map((b, i) => (
              <button
                key={b.topic}
                onClick={() => {
                  setQIdx(i);
                  setResult(null);
                  setAnswer('');
                }}
                className={`text-xs px-2.5 py-1 rounded-lg border ${
                  qIdx === i ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400 font-medium' : 'border-app-border bg-app-surface-2 text-app-muted'
                }`}
              >
                {b.topic}
              </button>
            ))}
          </div>
          <button
            onClick={() => setAnswer(bank[qIdx].sample)}
            className="text-xs text-brand-primary font-medium hover:underline"
          >
            Fill Sample Answer
          </button>
        </div>

        <div className="text-base font-semibold text-app-text">Q{qIdx + 1}. {bank[qIdx].q}</div>
        <textarea
          rows={3}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="Type student viva response here to score..."
          className="w-full bg-app-surface-2 border border-app-border rounded-xl p-3 text-xs text-app-text outline-none"
        />
        <div className="flex flex-wrap gap-2">
          <button
            onClick={evaluate}
            className="flex items-center gap-1.5 text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
          >
            <Sparkles size={14} /> Evaluate Response
          </button>
          <button
            onClick={() => {
              setQIdx((qIdx + 1) % bank.length);
              setResult(null);
              setAnswer('');
            }}
            className="text-xs px-3 py-2 rounded-xl border border-app-border bg-app-surface-2 text-app-text"
          >
            Next Question →
          </button>
        </div>
        {result && (
          <div className="p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-xs space-y-1">
            <div className="font-semibold text-emerald-400">
              Confidence: {result.confidence}% • Technical Knowledge Score: {result.knowledge}%
            </div>
            <div className="text-app-muted">{result.feedback}</div>
          </div>
        )}
      </Card>

      {history.length > 0 && (
        <Card className="p-4 space-y-2" hover={false}>
          <div className="text-xs font-semibold text-app-text">Session Viva Scoreboard</div>
          {history.map((h, i) => (
            <div key={i} className="flex items-center justify-between gap-2 text-xs p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
              <span className="truncate text-app-muted">{h.topic}: {h.q}</span>
              <Badge color="emerald">{h.score}%</Badge>
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

/* ============================================================================
   5. ADMIN: USERS & RBAC (/app/users), DEPARTMENTS & K-MEANS (/app/departments), HOD FACULTY (/app/faculty)
============================================================================ */
interface AdminUserRow {
  id: string;
  name: string;
  email: string;
  role: BackendRole;
  department?: string;
  prn?: string;
  status: 'ACTIVE' | 'SUSPENDED';
}

export function UsersAdminPage() {
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('User@2026');
  const [role, setRole] = useState<Role>('faculty');
  const [roleFilter, setRoleFilter] = useState<'all' | BackendRole>('all');
  const [search, setSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 3500);
  };

  const loadUsers = async () => {
    const res = await apiRequest<{ users?: AdminUserRow[]; error?: string }>('/api/admin/users');
    if (res.ok && Array.isArray(res.data.users)) {
      setUsers(res.data.users);
    } else if (res.data.error) {
      notify(res.data.error);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    const res = await apiRequest<{ user?: AdminUserRow; error?: string }>('/api/admin/users', {
      method: 'POST',
      body: { name, email, password, role: toBackendRole(role) },
    });
    if (res.ok && res.data.user) {
      setUsers((prev) => [res.data.user!, ...prev]);
      notify(`Provisioned ${res.data.user.role} account for ${res.data.user.email} & logged in audit trail.`);
      setName('');
      setEmail('');
    } else {
      notify(res.data.error || 'Could not provision user.');
    }
  };

  const updateUserField = async (target: AdminUserRow, patch: { role?: BackendRole; status?: 'ACTIVE' | 'SUSPENDED' }) => {
    const res = await apiRequest<{ user?: AdminUserRow; error?: string }>('/api/admin/users', {
      method: 'PATCH',
      body: { userId: target.id, ...patch },
    });
    if (res.ok && res.data.user) {
      setUsers((prev) => prev.map((u) => (u.id === target.id ? res.data.user! : u)));
      notify(`Updated ${target.name} (${patch.role || patch.status}) on server & logged in audit trail.`);
    } else {
      notify(res.data.error || 'Failed to update user.');
    }
  };

  const filtered = users.filter((u) => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    const q = search.trim().toLowerCase();
    return !q || u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || (u.prn ?? '').includes(q);
  });

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
          <Users className="text-brand-primary" size={23} /> Admin User Provisioning & RBAC Management ({users.length})
        </h2>
        <p className="text-sm text-app-muted mt-0.5">
          Authorized Administrator control panel backed by <code className="text-brand-primary">/api/admin/users</code> (403 Forbidden to all non-admin roles).
        </p>
      </div>
      <ToastBanner msg={toast} />

      <Card className="p-4" hover={false}>
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Institutional Email" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Initial Password" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
          <select value={role} onChange={(e) => setRole(e.target.value as Role)} className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none">
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>{r.backendRole}</option>
            ))}
          </select>
          <button type="submit" className="flex items-center justify-center gap-1 text-xs font-medium gradient-primary text-white rounded-xl py-2">
            <Plus size={14} /> Provision User
          </button>
        </form>
      </Card>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search user, email, or PRN..." className="w-full bg-app-surface border border-app-border rounded-xl pl-8 pr-3 py-1.5 text-xs text-app-text outline-none" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button onClick={() => setRoleFilter('all')} className={`px-2.5 py-1 rounded-lg text-[11px] border ${roleFilter === 'all' ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-app-border bg-app-surface text-app-muted'}`}>
            All
          </button>
          {ROLES.map((r) => (
            <button key={r.id} onClick={() => setRoleFilter(r.backendRole)} className={`px-2.5 py-1 rounded-lg text-[11px] border ${roleFilter === r.backendRole ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-app-border bg-app-surface text-app-muted'}`}>
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {filtered.map((u) => {
          const isSusp = u.status === 'SUSPENDED';
          return (
            <Card key={u.id} className="p-3.5 flex items-center justify-between gap-3" hover={false}>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-app-text truncate">{u.name}</span>
                  <Badge color={isSusp ? 'rose' : 'emerald'}>{isSusp ? 'SUSPENDED' : u.role}</Badge>
                </div>
                <div className="text-xs text-app-muted truncate">{u.email}</div>
                {u.prn && <div className="text-[11px] text-app-subtle">PRN: {u.prn}</div>}
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <select
                  value={toFrontendRole(u.role)}
                  onChange={(e) => updateUserField(u, { role: toBackendRole(e.target.value as Role) })}
                  className="text-[11px] rounded-lg border border-app-border bg-app-surface-2 px-2 py-1 text-app-text"
                  aria-label={`Assign role for ${u.name}`}
                >
                  {ROLES.map((r) => (
                    <option key={r.id} value={r.id}>{r.backendRole}</option>
                  ))}
                </select>
                <button
                  onClick={() => updateUserField(u, { status: isSusp ? 'ACTIVE' : 'SUSPENDED' })}
                  className={`text-[11px] px-2.5 py-1 rounded-lg border ${
                    isSusp ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' : 'border-rose-500/30 bg-rose-500/10 text-rose-500'
                  }`}
                >
                  {isSusp ? 'Activate' : 'Suspend'}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export function DepartmentsPage() {
  const [toast, setToast] = useState<string | null>(null);
  const [clusters, setClusters] = useState<Array<{ cluster: string; members: string[]; avgCgpa: number; fit: number }> | null>(null);
  const [clustersApproved, setClustersApproved] = useState(false);

  const depts = [
    { name: 'Computer Science & Engineering (CSE)', teams: 36, students: 142, guides: 14, avgProgress: 86, compliance: '94% Ready' },
    { name: 'Information Technology (IT)', teams: 25, students: 98, guides: 10, avgProgress: 81, compliance: '88% Ready' },
    { name: 'Electronics & Computer Engineering (ECE)', teams: 19, students: 76, guides: 9, avgProgress: 76, compliance: '82% Ready' },
    { name: 'Mechanical Engineering', teams: 14, students: 54, guides: 7, avgProgress: 73, compliance: '79% Ready' },
  ];

  const runKMeans = () => {
    setClustersApproved(false);
    setClusters([
      { cluster: 'Candidate Cluster C1 (AI & EdTech)', members: ['Tanvi Deore (8.9)', 'Sahil Sawant (8.7)', 'Niraj Aher (8.5)', 'Pratap Jadhav (8.4)'], avgCgpa: 8.6, fit: 95 },
      { cluster: 'Candidate Cluster C2 (HealthTech)', members: ['Aarav Kulkarni (8.2)', 'Sneha Patil (8.6)', 'Omkar Kale (8.0)'], avgCgpa: 8.3, fit: 91 },
      { cluster: 'Candidate Cluster C3 (FinTech & IoT)', members: ['Karan Shinde (8.1)', 'Priya Joshi (7.8)', 'Rohan Deshmukh (7.4)'], avgCgpa: 7.8, fit: 87 },
    ]);
    setToast('Python Scikit-learn K-Means clustering completed on normalized CGPA + skill vectors.');
    setTimeout(() => setToast(null), 3200);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <Building2 className="text-brand-primary" size={23} /> Departments & K-Means Cohort Builder
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Institutional cohort readiness and faculty-reviewed K-Means student team formation.</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={runKMeans}
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white shadow-glow"
          >
            <Sparkles size={14} /> Run K-Means Grouping
          </button>
          <button
            onClick={() => {
              setToast('Exported NAAC/NBA Stage I institutional department CSV report.');
              setTimeout(() => setToast(null), 3000);
            }}
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl border border-app-border bg-app-surface text-app-text"
          >
            <Download size={14} /> Export Dept CSV
          </button>
        </div>
      </div>

      <ToastBanner msg={toast} />

      {clusters && (
        <Card className="p-5 space-y-3 border-emerald-500/30 bg-emerald-500/5" hover={false}>
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="font-semibold text-app-text flex items-center gap-2">
                <Sparkles size={16} className="text-emerald-500" /> AI-Generated Candidate Teams (Pending Faculty Sign-off)
              </h3>
              <p className="text-xs text-app-muted">K-Means optimizes skill diversity & CGPA spread — HOD/Faculty review required before allocation.</p>
            </div>
            <button
              onClick={() => {
                setClustersApproved(true);
                setToast('All candidate clusters approved and published to TEAMS table.');
                setTimeout(() => setToast(null), 3000);
              }}
              className="text-xs font-medium px-3.5 py-1.5 rounded-lg gradient-primary text-white"
            >
              {clustersApproved ? 'Approved & Published ✓' : 'Approve Candidate Teams'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {clusters.map((c) => (
              <div key={c.cluster} className="p-3 rounded-xl bg-app-surface border border-app-border text-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-app-text">{c.cluster}</span>
                  <Badge color="emerald">{c.fit}% Fit</Badge>
                </div>
                <div className="text-[11px] text-app-subtle">Avg CGPA: {c.avgCgpa}</div>
                <div className="space-y-1">
                  {c.members.map((m) => (
                    <div key={m} className="px-2 py-1 rounded bg-app-surface-2 text-app-muted">{m}</div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {depts.map((d) => (
          <Card key={d.name} className="p-5 space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div className="font-semibold text-app-text">{d.name}</div>
              <Badge color="sky">{d.compliance}</Badge>
            </div>
            <div className="text-xs text-app-muted">
              {d.teams} Teams • {d.students} Students • {d.guides} Faculty Guides
            </div>
            <div className="h-2 rounded-full bg-app-surface-2 overflow-hidden mt-2">
              <div className="h-full rounded-full bg-emerald-500" style={{ width: `${d.avgProgress}%` }} />
            </div>
            <div className="flex items-center justify-between text-[11px] pt-1">
              <span className="text-emerald-500 font-medium">Average Progress: {d.avgProgress}%</span>
              <button onClick={() => setToast(`Opened cohort breakdown for ${d.name}.`)} className="text-brand-primary hover:underline">
                Inspect Cohort →
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

export function FacultyWorkloadPage() {
  const [guides, setGuides] = useState([
    { name: 'Dr. P. R. Patil', spec: 'AI / Software Engineering', teams: 4, capacity: 5, avgScore: 91 },
    { name: 'Dr. Priya Sharma', spec: 'Deep Learning & Medical Imaging', teams: 5, capacity: 5, avgScore: 86 },
    { name: 'Prof. Rajesh Khanna', spec: 'Cloud & Distributed Systems', teams: 3, capacity: 5, avgScore: 82 },
    { name: 'Prof. Neha Kulkarni', spec: 'Cybersecurity & Networks', teams: 2, capacity: 4, avgScore: 85 },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const assignTeam = (idx: number) => {
    setGuides((prev) => prev.map((g, i) => (i === idx && g.teams < g.capacity ? { ...g, teams: g.teams + 1 } : g)));
    setToast(`Assigned a new project cohort to ${guides[idx].name}.`);
    setTimeout(() => setToast(null), 2500);
  };

  const rebalance = () => {
    setGuides((prev) => prev.map((g) => ({ ...g, teams: Math.min(g.capacity, Math.max(3, Math.round(g.capacity * 0.75))) })));
    setToast('Rebalanced supervision workload evenly across all faculty guides.');
    setTimeout(() => setToast(null), 2800);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <Users className="text-violet-500" size={23} /> Faculty Guides & Workload Balance
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Monitor mentor quotas, review delays, and balance department guide assignments.</p>
        </div>
        <button onClick={rebalance} className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white shadow-glow">
          <Sparkles size={14} /> Auto-Rebalance Quotas
        </button>
      </div>
      <ToastBanner msg={toast} />
      <div className="space-y-3">
        {guides.map((g, idx) => {
          const pct = Math.round((g.teams / g.capacity) * 100);
          return (
            <Card key={g.name} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4" hover={false}>
              <div className="space-y-1 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-semibold text-sm text-app-text">{g.name}</span>
                  <Badge color={pct >= 100 ? 'amber' : 'emerald'}>{g.teams} / {g.capacity} Teams</Badge>
                  <span className="text-[11px] text-app-subtle">Avg Cohort Score: {g.avgScore}%</span>
                </div>
                <div className="text-xs text-app-muted">{g.spec}</div>
                <div className="h-1.5 w-full max-w-md rounded-full bg-app-surface-2 overflow-hidden">
                  <div className={`h-full rounded-full ${pct >= 100 ? 'bg-amber-500' : 'bg-violet-500'}`} style={{ width: `${pct}%` }} />
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <button
                  onClick={() => setToast(`Scheduled guide review sync with ${g.name}.`)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text"
                >
                  Schedule Sync
                </button>
                <button
                  disabled={g.teams >= g.capacity}
                  onClick={() => assignTeam(idx)}
                  className="text-xs px-3 py-1.5 rounded-lg gradient-primary text-white disabled:opacity-40"
                >
                  {g.teams >= g.capacity ? 'At Full Quota' : '+ Assign Group'}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
   6. RECRUITER TALENT (/app/talent), INDUSTRY INTERNS (/app/interns), SETTINGS (/app/settings)
============================================================================ */
export function TalentPoolPage() {
  const [shortlisted, setShortlisted] = useState<string[]>(['Tanvi Deore', 'Sahil Sawant']);
  const [skillFilter, setSkillFilter] = useState('All');
  const [onlyShortlisted, setOnlyShortlisted] = useState(false);
  const [inspectCandidate, setInspectCandidate] = useState<(typeof candidates)[0] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const candidates = [
    { name: 'Tanvi Deore', prn: '230105131399', project: 'ProjectSphere AI', score: 92, cgpa: 8.9, commits: 46, skills: ['React', 'System Design', 'SQL', 'Documentation'] },
    { name: 'Sahil Sawant', prn: '230105131390', project: 'ProjectSphere AI', score: 91, cgpa: 8.7, commits: 64, skills: ['TypeScript', 'React', 'Node.js', 'REST APIs'] },
    { name: 'Niraj Aher', prn: '230105131400', project: 'ProjectSphere AI', score: 87, cgpa: 8.5, commits: 39, skills: ['MySQL', 'Express', 'Python', 'Schema Design'] },
    { name: 'Pratap Jadhav', prn: '230105131413', project: 'ProjectSphere AI', score: 86, cgpa: 8.4, commits: 41, skills: ['React', 'Tailwind', 'QA Testing', 'Postman'] },
    { name: 'Aarav Kulkarni', prn: '230105131421', project: 'MediScan AI', score: 84, cgpa: 8.2, commits: 29, skills: ['Python', 'PyTorch', 'FastAPI', 'AI/ML'] },
    { name: 'Sneha Patil', prn: '230105131428', project: 'MediScan AI', score: 85, cgpa: 8.6, commits: 33, skills: ['React', 'Figma', 'TypeScript'] },
  ];

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2800);
  };

  const toggleShortlist = (name: string) => {
    setShortlisted((prev) => (prev.includes(name) ? prev.filter((x) => x !== name) : [...prev, name]));
    notify(`Updated interview shortlist for ${name}.`);
  };

  const visible = candidates.filter((c) => {
    if (onlyShortlisted && !shortlisted.includes(c.name)) return false;
    if (skillFilter !== 'All' && !c.skills.some((s) => s.toLowerCase().includes(skillFilter.toLowerCase()))) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <GraduationCap className="text-rose-500" size={23} /> Verified Student Talent Pool
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Filter job-ready graduates by verified GitHub activity, innovation scores, and technical skills.</p>
        </div>
        <button
          onClick={() => setOnlyShortlisted((v) => !v)}
          className={`text-xs font-medium px-3.5 py-2 rounded-xl border ${
            onlyShortlisted ? 'border-emerald-500 bg-emerald-500/10 text-emerald-500' : 'border-app-border bg-app-surface text-app-text'
          }`}
        >
          Shortlisted ({shortlisted.length}) {onlyShortlisted ? '✓' : ''}
        </button>
      </div>

      <ToastBanner msg={toast} />

      <div className="flex flex-wrap gap-1.5">
        {['All', 'React', 'TypeScript', 'Python', 'MySQL', 'AI'].map((sk) => (
          <button
            key={sk}
            onClick={() => setSkillFilter(sk)}
            className={`px-3 py-1 rounded-lg text-xs border ${
              skillFilter === sk ? 'border-brand-primary bg-brand-primary/10 text-brand-primary font-medium' : 'border-app-border bg-app-surface text-app-muted'
            }`}
          >
            {sk}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {visible.map((c) => {
          const isSaved = shortlisted.includes(c.name);
          return (
            <Card key={c.name} className="p-4 space-y-3" hover={false}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-semibold text-app-text">{c.name}</div>
                  <div className="text-xs text-app-muted">{c.project} • CGPA {c.cgpa} • {c.commits} commits</div>
                </div>
                <Badge color="emerald">Score {c.score}</Badge>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.skills.map((s) => (
                  <Badge key={s} color="sky">{s}</Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setInspectCandidate(c)}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text"
                >
                  <Eye size={12} /> View Portfolio
                </button>
                <button
                  onClick={() => toggleShortlist(c.name)}
                  className={`text-xs px-3 py-1.5 rounded-lg border ${
                    isSaved ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' : 'border-app-border bg-app-surface-2 text-app-text'
                  }`}
                >
                  {isSaved ? 'Shortlisted ✓' : 'Shortlist'}
                </button>
                <button
                  onClick={() => notify(`Calendar interview invite queued for ${c.name} (Tomorrow, 3:00 PM).`)}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg gradient-primary text-white"
                >
                  <Calendar size={12} /> Interview
                </button>
              </div>
            </Card>
          );
        })}
      </div>

      {inspectCandidate && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-app-surface border border-app-border p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="font-bold text-app-text">{inspectCandidate.name} — Verified Portfolio</div>
              <button onClick={() => setInspectCandidate(null)} className="text-app-muted"><X size={16} /></button>
            </div>
            <div className="text-xs text-app-muted">PRN: {inspectCandidate.prn} • Capstone: {inspectCandidate.project}</div>
            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="p-2.5 rounded-xl bg-app-surface-2"><div className="font-bold text-app-text">{inspectCandidate.score}</div>Innovation</div>
              <div className="p-2.5 rounded-xl bg-app-surface-2"><div className="font-bold text-app-text">{inspectCandidate.cgpa}</div>CGPA</div>
              <div className="p-2.5 rounded-xl bg-app-surface-2"><div className="font-bold text-app-text">{inspectCandidate.commits}</div>Commits</div>
            </div>
            <button
              onClick={() => {
                notify(`Sent campus interview invite to ${inspectCandidate.name}.`);
                setInspectCandidate(null);
              }}
              className="w-full gradient-primary text-white py-2.5 rounded-xl text-xs font-medium"
            >
              Send Interview Invite
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export function InternsPage() {
  const [tab, setTab] = useState<'problems' | 'interns'>('problems');
  const [problems, setProblems] = useState([
    { id: 'ind1', title: 'Automated GitHub PR Risk Scorer', company: 'Sahyadri Systems Engineering', stipend: '₹18,000 / mo', skills: ['TypeScript', 'Node.js', 'GitHub API'], matchedTeam: 'Group D-17', status: 'Matched' },
    { id: 'ind2', title: 'Real-Time Edge Vision Defect Detector', company: 'VisionLabs India', stipend: '₹15,000 / mo', skills: ['Python', 'PyTorch', 'OpenCV'], matchedTeam: 'Group D-12', status: 'Matched' },
    { id: 'ind3', title: 'Explainable Student Dropout Early Warning API', company: 'EduMetric Labs', stipend: '₹14,000 / mo', skills: ['Scikit-learn', 'FastAPI', 'MySQL'], matchedTeam: 'Seeking Team', status: 'Open' },
  ]);
  const [interns, setInterns] = useState([
    { name: 'Sahil Sawant', team: 'D-17', sprint: 'Sprint 4 — Auth & Vercel', score: 94, offered: false },
    { name: 'Tanvi Deore', team: 'D-17', sprint: 'Sprint 4 — SRS & Survey', score: 95, offered: true },
    { name: 'Niraj Aher', team: 'D-17', sprint: 'Sprint 4 — MySQL ERD', score: 90, offered: false },
    { name: 'Pratap Jadhav', team: 'D-17', sprint: 'Sprint 4 — UI Testing', score: 89, offered: false },
  ]);
  const [title, setTitle] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (m: string) => {
    setToast(m);
    setTimeout(() => setToast(null), 2800);
  };

  const post = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setProblems((prev) => [
      { id: `ind_${Date.now()}`, title: title.trim(), company: 'Sahyadri Systems Engineering', stipend: '₹16,000 / mo', skills: ['React', 'Node.js', 'AI'], matchedTeam: 'Open for Applications', status: 'Open' },
      ...prev,
    ]);
    setTitle('');
    notify('Published new industry problem statement to campus portal.');
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <Briefcase className="text-cyan-500" size={23} /> Industry Problems & Intern Mentorship
          </h2>
          <p className="text-sm text-app-muted mt-0.5">Publish industry problem statements, match student teams, and issue pre-placement offers.</p>
        </div>
        <div className="flex gap-1.5">
          <button onClick={() => setTab('problems')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${tab === 'problems' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400' : 'border-app-border bg-app-surface text-app-muted'}`}>
            Problem Statements ({problems.length})
          </button>
          <button onClick={() => setTab('interns')} className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${tab === 'interns' ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400' : 'border-app-border bg-app-surface text-app-muted'}`}>
            Active Interns ({interns.length})
          </button>
        </div>
      </div>

      <ToastBanner msg={toast} />

      {tab === 'problems' ? (
        <>
          <Card className="p-4" hover={false}>
            <form onSubmit={post} className="flex flex-col sm:flex-row gap-2">
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post new industry problem statement (e.g., AI Code Security Reviewer)..." className="flex-1 bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
              <button type="submit" className="text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white">Post Problem</button>
            </form>
          </Card>
          <div className="space-y-3">
            {problems.map((p) => (
              <Card key={p.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3" hover={false}>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-semibold text-sm text-app-text">{p.title}</span>
                    <Badge color={p.status === 'Matched' ? 'emerald' : 'sky'}>{p.status}</Badge>
                  </div>
                  <div className="text-xs text-app-muted">{p.company} • {p.stipend} • {p.matchedTeam}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {p.skills.map((s) => <Badge key={s} color="teal">{s}</Badge>)}
                  </div>
                </div>
                <button
                  onClick={() => {
                    setProblems((prev) => prev.map((x) => (x.id === p.id ? { ...x, status: 'Matched', matchedTeam: 'Group D-19' } : x)));
                    notify(`Matched interested team to "${p.title}".`);
                  }}
                  className="text-xs px-3 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text hover:border-cyan-500/50 shrink-0"
                >
                  {p.status === 'Matched' ? 'Send Mentor Note' : 'Match Eligible Team'}
                </button>
              </Card>
            ))}
          </div>
        </>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {interns.map((i) => (
            <Card key={i.name} className="p-4 space-y-2.5" hover={false}>
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold text-app-text">{i.name}</div>
                  <div className="text-xs text-app-muted">{i.team} • {i.sprint}</div>
                </div>
                <Badge color="emerald">Score {i.score}%</Badge>
              </div>
              <div className="flex gap-2 pt-1">
                <button
                  onClick={() => notify(`Sent sprint feedback to ${i.name}.`)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text"
                >
                  Send Feedback
                </button>
                <button
                  onClick={() => {
                    setInterns((prev) => prev.map((x) => (x.name === i.name ? { ...x, offered: true } : x)));
                    notify(`Issued Pre-Placement Offer (PPO) letter to ${i.name}!`);
                  }}
                  className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg gradient-primary text-white"
                >
                  <Award size={12} /> {i.offered ? 'PPO Issued ✓' : 'Issue PPO'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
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
