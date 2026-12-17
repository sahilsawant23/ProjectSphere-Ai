import { useState } from 'react';
import {
  TrendingUp, GitCommit, Zap, Trophy, Calendar, Clock, AlertTriangle, ArrowRight,
  CheckCircle2, Sparkles, Target, BookOpen, GitPullRequest, MessageSquare,
  FileText, Users, Building2, ShieldCheck, ClipboardList, Mic, GraduationCap,
  type LucideIcon,
} from 'lucide-react';
import { Badge } from '@/components/ui';
import {
  projectProgress, commitActivity, leaderboard, upcomingMeetings,
} from '@/data/dashboard';
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts';
import { useAuth } from '@/store/auth';
import { useNavigate } from 'react-router-dom';
import type { Role } from '@/types';

const ROLE_OVERVIEW: Record<
  Role,
  {
    subtitle: string;
    primaryBtn: { label: string; path: string };
    secondaryBtn: { label: string; path: string };
    stats: Array<{ label: string; value: string; sub: string; trend: number }>;
    suggestions: Array<{ t: string; c: string; icon: LucideIcon }>;
    quick: Array<{ l: string; i: LucideIcon; p: string }>;
  }
> = {
  student: {
    subtitle: 'Group D-17 capstone workspace and milestone status.',
    primaryBtn: { label: 'Run AI Agent', path: '/app/agents' },
    secondaryBtn: { label: 'Kanban Board', path: '/app/kanban' },
    stats: [
      { label: 'Milestone Completion', value: '88%', sub: 'Group D-17 · Stage I', trend: 11 },
      { label: 'Rubric Readiness', value: '91 / 100', sub: 'SRS, ERD & UI verified', trend: 8 },
      { label: 'Weekly Commits', value: '47', sub: 'ProjectSphere-Ai repo', trend: 12 },
      { label: 'Cohort Standing', value: '#1', sub: 'CSE Final Year', trend: 2 },
    ],
    suggestions: [
      { t: 'Stage I synopsis & A3 poster verified — ready for viva demo.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Run Research Gap Analyzer to verify IEEE survey novelty.', c: 'sky', icon: FileText },
      { t: 'Team sprint velocity rose 11% ahead of final Stage I review.', c: 'emerald', icon: TrendingUp },
    ],
    quick: [
      { l: 'Task Board', i: CheckCircle2, p: '/app/kanban' },
      { l: 'AI Agents', i: Sparkles, p: '/app/agents' },
      { l: 'Analytics', i: TrendingUp, p: '/app/analytics' },
      { l: 'GitHub Repo', i: GitPullRequest, p: '/app/github' },
      { l: 'Gap Analyzer', i: BookOpen, p: '/app/research-gap' },
      { l: 'Messages', i: MessageSquare, p: '/app/messages' },
    ],
  },
  faculty: {
    subtitle: 'Assigned student cohorts, early risk alerts, and proposal reviews.',
    primaryBtn: { label: 'Monitor Students', path: '/app/students' },
    secondaryBtn: { label: 'Approvals (5)', path: '/app/approvals' },
    stats: [
      { label: 'Assigned Students', value: '9', sub: 'Across 4 project groups', trend: 6 },
      { label: 'Pending Approvals', value: '5', sub: 'Synopses & SRS docs', trend: 4 },
      { label: 'Active Risk Alerts', value: '4', sub: '2 High risk (Group D-08)', trend: -12 },
      { label: 'Avg Team Progress', value: '74%', sub: 'D-17 leads at 90%', trend: 9 },
    ],
    suggestions: [
      { t: 'Group D-08 (SmartGrid) has 0 commits in 9 days — send check-in.', c: 'amber', icon: AlertTriangle },
      { t: 'Group D-17 Stage I synopsis & diagrams ready for sign-off.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Review MediScan AI dataset preprocessing milestone today.', c: 'sky', icon: FileText },
    ],
    quick: [
      { l: 'Student Monitor', i: GraduationCap, p: '/app/students' },
      { l: 'Approvals Queue', i: ClipboardList, p: '/app/approvals' },
      { l: 'AI Agents', i: Sparkles, p: '/app/agents' },
      { l: 'Cohort Analytics', i: TrendingUp, p: '/app/analytics' },
      { l: 'Calendar', i: Calendar, p: '/app/calendar' },
      { l: 'Messages', i: MessageSquare, p: '/app/messages' },
    ],
  },
  hod: {
    subtitle: 'Department oversight across teams, K-Means grouping, and faculty workload.',
    primaryBtn: { label: 'Dept & K-Means', path: '/app/departments' },
    secondaryBtn: { label: 'Faculty Workload', path: '/app/faculty' },
    stats: [
      { label: 'Department Teams', value: '36', sub: '142 CSE Final Year Students', trend: 12 },
      { label: 'Faculty Guides', value: '14', sub: 'Avg 2.6 groups per mentor', trend: 5 },
      { label: 'At-Risk Projects', value: '3', sub: 'Automated early risk flag', trend: -8 },
      { label: 'Stage I Readiness', value: '86%', sub: '31 / 36 groups approved', trend: 14 },
    ],
    suggestions: [
      { t: 'Run K-Means clustering rebalance on unassigned elective cohort.', c: 'sky', icon: Sparkles },
      { t: 'Dr. Priya Sharma is at 5/5 guide capacity — route new teams to Prof. Neha.', c: 'amber', icon: AlertTriangle },
      { t: 'Export NAAC/NBA Stage I compliance summary before tomorrow.', c: 'emerald', icon: FileText },
    ],
    quick: [
      { l: 'Dept & K-Means', i: Building2, p: '/app/departments' },
      { l: 'Faculty Workload', i: Users, p: '/app/faculty' },
      { l: 'Risk Monitor', i: GraduationCap, p: '/app/students' },
      { l: 'Dept Projects', i: Target, p: '/app/projects' },
      { l: 'HOD Approvals', i: ClipboardList, p: '/app/approvals' },
      { l: 'Analytics', i: TrendingUp, p: '/app/analytics' },
    ],
  },
  admin: {
    subtitle: 'Platform governance, RBAC user provisioning, and security audit logs.',
    primaryBtn: { label: 'Security & JWT Logs', path: '/app/logs' },
    secondaryBtn: { label: 'Users & RBAC', path: '/app/users' },
    stats: [
      { label: 'Registered Accounts', value: '10+', sub: '7 active RBAC roles', trend: 18 },
      { label: 'Active Departments', value: '4', sub: 'CSE, IT, ECE, Mech', trend: 5 },
      { label: 'Auth Integrity', value: '99.9%', sub: 'HS256 JWT + Scrypt', trend: 4 },
      { label: 'Pending Approvals', value: '4', sub: 'Proposals & industry posts', trend: 2 },
    ],
    suggestions: [
      { t: 'All 7 RBAC roles verified with route-level JWT guard enforcement.', c: 'emerald', icon: ShieldCheck },
      { t: 'Review newly registered user audit trail in Security & Auth Logs.', c: 'sky', icon: FileText },
      { t: '1 pending industry problem listing awaiting admin publication.', c: 'amber', icon: AlertTriangle },
    ],
    quick: [
      { l: 'Security & JWT', i: ShieldCheck, p: '/app/logs' },
      { l: 'Users & RBAC', i: Users, p: '/app/users' },
      { l: 'Departments', i: Building2, p: '/app/departments' },
      { l: 'All Projects', i: Target, p: '/app/projects' },
      { l: 'Approvals', i: ClipboardList, p: '/app/approvals' },
      { l: 'Settings', i: Sparkles, p: '/app/settings' },
    ],
  },
  industry: {
    subtitle: 'Publish problem statements, mentor campus teams, and review interns.',
    primaryBtn: { label: 'Problems & Interns', path: '/app/interns' },
    secondaryBtn: { label: 'Candidate Pool', path: '/app/talent' },
    stats: [
      { label: 'Published Problems', value: '4', sub: '2 matched with CSE cohorts', trend: 25 },
      { label: 'Active Interns', value: '8', sub: 'Sandip University D-17 & D-12', trend: 14 },
      { label: 'PRs Reviewed', value: '34', sub: 'GitHub mentor integration', trend: 16 },
      { label: 'Internship Offers', value: '3', sub: 'Shortlisted from Stage I', trend: 20 },
    ],
    suggestions: [
      { t: 'Group D-17 completed Auth + RBAC architecture milestone ahead of schedule.', c: 'emerald', icon: CheckCircle2 },
      { t: '2 open industry problem statements need mentor assignment.', c: 'amber', icon: AlertTriangle },
      { t: 'Inspect recent commit activity on ProjectSphere-Ai repository.', c: 'sky', icon: GitPullRequest },
    ],
    quick: [
      { l: 'Post Problem', i: Sparkles, p: '/app/interns' },
      { l: 'Sponsored Teams', i: Target, p: '/app/projects' },
      { l: 'Candidate Pool', i: Users, p: '/app/talent' },
      { l: 'Mentor Reviews', i: ClipboardList, p: '/app/reviews' },
      { l: 'Repo Activity', i: GitPullRequest, p: '/app/github' },
      { l: 'Sync Calendar', i: Calendar, p: '/app/calendar' },
    ],
  },
  recruiter: {
    subtitle: 'Discover consented final-year builders, portfolios, and interview slots.',
    primaryBtn: { label: 'Talent Pool', path: '/app/talent' },
    secondaryBtn: { label: 'Interviews', path: '/app/calendar' },
    stats: [
      { label: 'Verified Candidates', value: '142', sub: 'CSE & IT Final Year', trend: 15 },
      { label: 'Shortlisted Talent', value: '6', sub: 'Top 5% Capstone Review', trend: 12 },
      { label: 'Avg Portfolio Score', value: '89', sub: 'Approved public showcases', trend: 9 },
      { label: 'Scheduled Interviews', value: '4', sub: 'Campus slots this week', trend: 18 },
    ],
    suggestions: [
      { t: 'Tanvi Deore & Sahil Sawant rank top in Full-Stack + AI rubric.', c: 'emerald', icon: Trophy },
      { t: 'Inspect public repository architecture before tomorrow interview slot.', c: 'sky', icon: GitPullRequest },
      { t: 'Compare cohort standings across 4 capstone domains.', c: 'amber', icon: TrendingUp },
    ],
    quick: [
      { l: 'Talent Pool', i: GraduationCap, p: '/app/talent' },
      { l: 'Showcase', i: Target, p: '/app/projects' },
      { l: 'Cohort Directory', i: Trophy, p: '/app/leaderboard' },
      { l: 'GitHub Stats', i: GitPullRequest, p: '/app/github' },
      { l: 'Interviews', i: Calendar, p: '/app/calendar' },
      { l: 'Messages', i: MessageSquare, p: '/app/messages' },
    ],
  },
  examiner: {
    subtitle: 'Conduct Stage I rubric scoring, viva checks, and submission audits.',
    primaryBtn: { label: 'Rubric Evaluation', path: '/app/reviews' },
    secondaryBtn: { label: 'AI Viva Examiner', path: '/app/viva' },
    stats: [
      { label: 'Assigned Groups', value: '4', sub: 'D-17, D-12, D-19, D-08', trend: 5 },
      { label: 'Pending Reviews', value: '4', sub: 'Stage I Synopsis & PPTs', trend: 10 },
      { label: 'Viva Bank Ready', value: '92%', sub: 'Adaptive rubric questions', trend: 14 },
      { label: 'Audit Trail', value: '100%', sub: 'Signed examiner timestamps', trend: 8 },
    ],
    suggestions: [
      { t: 'Group D-17 (ProjectSphere AI) live demo & survey paper ready for scoring.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Run AI Viva Simulator questions on K-Means & 12-table MySQL ERD.', c: 'sky', icon: Mic },
      { t: 'Group D-08 shows low commit velocity — inspect risk notes first.', c: 'amber', icon: AlertTriangle },
    ],
    quick: [
      { l: 'Score Rubrics', i: ClipboardList, p: '/app/reviews' },
      { l: 'AI Viva', i: Mic, p: '/app/viva' },
      { l: 'Cohort Monitor', i: GraduationCap, p: '/app/students' },
      { l: 'Submissions', i: Target, p: '/app/projects' },
      { l: 'Gap Analyzer', i: BookOpen, p: '/app/research-gap' },
      { l: 'Audit Logs', i: ShieldCheck, p: '/app/logs' },
    ],
  },
};

export function OverviewPage() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const cfg = ROLE_OVERVIEW[role ?? 'student'];
  const [chartTab, setChartTab] = useState<'progress' | 'commits'>('progress');

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-app-border pb-4">
        <div>
          <div className="font-mono text-[11px] uppercase tracking-wider text-app-subtle">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
          </div>
          <h2 className="text-2xl font-semibold font-display tracking-tight mt-1">
            Welcome back, {user?.name.split(' ')[0]}
          </h2>
          <p className="text-app-muted text-sm mt-0.5">{cfg.subtitle}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => navigate(cfg.secondaryBtn.path)}
            className="flex items-center gap-1.5 text-xs font-medium border border-app-border-strong bg-app-surface text-app-text px-3.5 py-2 rounded-md hover:bg-app-surface-2 transition-colors"
          >
            <Target size={14} /> {cfg.secondaryBtn.label}
          </button>
          <button
            onClick={() => navigate(cfg.primaryBtn.path)}
            className="flex items-center gap-1.5 text-xs font-semibold bg-brand-primary hover:bg-brand-600 text-white dark:text-[#0F1114] px-3.5 py-2 rounded-md transition-colors"
          >
            <Sparkles size={14} /> {cfg.primaryBtn.label}
          </button>
        </div>
      </div>

      {/* Flat Hairline KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-app-border border border-app-border rounded-md overflow-hidden">
        {cfg.stats.map((st) => (
          <div key={st.label} className="bg-app-surface p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2 text-xs text-app-muted">
              <span>{st.label}</span>
              <span
                className={`font-mono text-[11px] tabular-nums ${
                  st.trend >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
                }`}
              >
                {st.trend >= 0 ? `+${st.trend}%` : `${st.trend}%`}
              </span>
            </div>
            <div className="text-2xl font-semibold font-display text-app-text tracking-tight tabular-nums mt-1.5">
              {st.value}
            </div>
            <div className="text-[11px] text-app-subtle mt-1">{st.sub}</div>
          </div>
        ))}
      </div>

      {/* Asymmetric 12-Column Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Left Pane (8 cols) */}
        <div className="lg:col-span-8 space-y-6">
          {/* Primary Telemetry Chart */}
          <div className="bg-app-surface border border-app-border rounded-md p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-app-border">
              <div>
                <h3 className="text-sm font-semibold text-app-text">
                  {chartTab === 'progress' ? 'Planned vs. Actual Milestone Progress' : 'Weekly Repository Commits'}
                </h3>
                <p className="text-xs text-app-subtle mt-0.5">
                  {chartTab === 'progress'
                    ? 'Stage I progression across Jan–Jul checkpoints'
                    : 'Commit frequency synced from linked project repository'}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <button
                  onClick={() => setChartTab('progress')}
                  className={`pb-0.5 transition-colors ${
                    chartTab === 'progress'
                      ? 'font-semibold text-brand-primary border-b-2 border-brand-primary'
                      : 'text-app-muted hover:text-app-text'
                  }`}
                >
                  Milestones
                </button>
                <button
                  onClick={() => setChartTab('commits')}
                  className={`pb-0.5 transition-colors ${
                    chartTab === 'commits'
                      ? 'font-semibold text-brand-primary border-b-2 border-brand-primary'
                      : 'text-app-muted hover:text-app-text'
                  }`}
                >
                  Commits
                </button>
              </div>
            </div>

            {chartTab === 'progress' ? (
              <ResponsiveContainer width="100%" height={230}>
                <AreaChart data={projectProgress}>
                  <defs>
                    <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(var(--primary))" stopOpacity={0.18} />
                      <stop offset="100%" stopColor="rgb(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="value" stroke="rgb(var(--primary))" strokeWidth={2} fill="url(#pv)" name="Actual %" />
                  <Area type="monotone" dataKey="value2" stroke="rgb(var(--accent))" strokeWidth={1.75} strokeDasharray="4 4" fill="none" name="Planned %" />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <ResponsiveContainer width="100%" height={230}>
                <BarChart data={commitActivity}>
                  <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgb(var(--border) / 0.3)' }} />
                  <Bar dataKey="value" radius={[3, 3, 0, 0]} fill="rgb(var(--primary))" name="Commits" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Cohort Standings Table */}
          <div className="bg-app-surface border border-app-border rounded-md overflow-hidden">
            <div className="px-5 py-3.5 border-b border-app-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-app-text">Cohort Milestone Standings</h3>
                <p className="text-xs text-app-subtle">Top evaluated Stage I records</p>
              </div>
              <button
                onClick={() => navigate('/app/leaderboard')}
                className="text-xs font-medium text-brand-primary hover:underline inline-flex items-center gap-1"
              >
                Full directory <ArrowRight size={12} />
              </button>
            </div>
            <div className="divide-y divide-app-border">
              {leaderboard.slice(0, 5).map((p) => (
                <div
                  key={p.rank}
                  className={`px-5 py-3 flex items-center gap-3 text-xs ${
                    p.name === user?.name ? 'bg-app-surface-2' : ''
                  }`}
                >
                  <span className="font-mono text-app-subtle w-5 tabular-nums">#{p.rank}</span>
                  <img src={p.avatar} alt={p.name} className="h-7 w-7 rounded-full object-cover shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-app-text truncate">{p.name}</div>
                    <div className="text-[11px] text-app-subtle truncate">{p.project}</div>
                  </div>
                  {p.name === user?.name && <Badge color="sky">Current User</Badge>}
                  <span className="font-mono font-semibold text-app-text tabular-nums">{p.score} / 100</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Rail (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Advisories */}
          <div className="bg-app-surface border border-app-border rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-app-text">Role Advisories</h3>
              <Zap size={14} className="text-brand-accent" />
            </div>
            <div className="divide-y divide-app-border border-t border-app-border">
              {cfg.suggestions.map((s, i) => (
                <div key={i} className="py-3 flex gap-2.5 items-start text-xs">
                  <s.icon
                    size={14}
                    className={`mt-0.5 shrink-0 ${
                      s.c === 'amber'
                        ? 'text-amber-700 dark:text-amber-400'
                        : s.c === 'sky'
                        ? 'text-brand-primary'
                        : 'text-emerald-700 dark:text-emerald-400'
                    }`}
                  />
                  <span className="text-app-muted leading-relaxed">{s.t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Schedule */}
          <div className="bg-app-surface border border-app-border rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-app-text">Upcoming Schedule</h3>
              <Clock size={14} className="text-app-subtle" />
            </div>
            <div className="divide-y divide-app-border border-t border-app-border">
              {upcomingMeetings.map((m) => (
                <div key={m.id} className="py-3 space-y-0.5">
                  <div className="text-xs font-medium text-app-text leading-snug">{m.title}</div>
                  <div className="text-[11px] text-app-subtle">{m.time} · {m.with}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Module Links */}
          <div className="bg-app-surface border border-app-border rounded-md p-5 space-y-3">
            <h3 className="text-sm font-semibold text-app-text">Workspace Modules</h3>
            <div className="grid grid-cols-2 gap-1.5">
              {cfg.quick.map((a) => (
                <button
                  key={a.l}
                  onClick={() => navigate(a.p)}
                  className="flex items-center gap-2 px-2.5 py-2 rounded-md border border-app-border bg-app-surface-2 hover:border-app-border-strong text-left text-xs font-medium text-app-text transition-colors"
                >
                  <a.i size={13} className="text-brand-primary shrink-0" />
                  <span className="truncate">{a.l}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const tooltipStyle = {
  background: 'rgb(var(--surface))',
  border: '1px solid rgb(var(--border))',
  borderRadius: 6,
  fontSize: 12,
  color: 'rgb(var(--text))',
  padding: '6px 10px',
};
