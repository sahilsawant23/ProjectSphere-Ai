import { motion } from 'framer-motion';
import {
  TrendingUp, GitCommit, Zap, Trophy, Calendar, Clock, AlertTriangle, ArrowRight,
  CheckCircle2, Sparkles, Target, Flame, Award, BookOpen, GitPullRequest, MessageSquare,
  Moon, Bug, FileText, Users, Building2, ShieldCheck, ClipboardList, Mic, GraduationCap,
  type LucideIcon,
} from 'lucide-react';

const ACH_ICONS: Record<string, LucideIcon> = { GitCommit, Zap, BookOpen, Moon, Bug, Award };
import { Card, StatCard, Badge } from '@/components/ui';
import {
  projectProgress, commitActivity, skillRadar, innovationTrend,
  leaderboard, upcomingMeetings, achievements,
} from '@/data/dashboard';
import {
  AreaChart, Area, BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, Radar,
  ResponsiveContainer, Tooltip, XAxis, YAxis,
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
    stats: Array<{ label: string; value: string; sub: string; trend: number; icon: LucideIcon; accent: string }>;
    suggestions: Array<{ t: string; c: string; icon: LucideIcon }>;
    quick: Array<{ l: string; i: LucideIcon; c: string; p: string }>;
  }
> = {
  student: {
    subtitle: 'Here is your ProjectSphere workspace & sprint snapshot.',
    primaryBtn: { label: 'Run AI Agent', path: '/app/agents' },
    secondaryBtn: { label: 'Tasks', path: '/app/kanban' },
    stats: [
      { label: 'Project Progress', value: '88%', sub: 'ProjectSphere AI (D-17)', trend: 11, icon: TrendingUp, accent: 'emerald' },
      { label: 'Innovation Score', value: '91', sub: 'Top 3% in CSE dept', trend: 8, icon: Zap, accent: 'sky' },
      { label: 'Commits this week', value: '190', sub: 'Vercel auto-deploy active', trend: 19, icon: GitCommit, accent: 'violet' },
      { label: 'Leaderboard Rank', value: '#1', sub: 'CSE Final Year', trend: 2, icon: Trophy, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Stage I synopsis & A3 poster verified — ready for viva demo.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Run Research Gap Analyzer to verify IEEE paper novelty.', c: 'sky', icon: FileText },
      { t: 'Your team velocity rose 11% ahead of final submission.', c: 'emerald', icon: TrendingUp },
    ],
    quick: [
      { l: 'New Task', i: CheckCircle2, c: 'emerald', p: '/app/kanban' },
      { l: 'Run AI Agent', i: Sparkles, c: 'sky', p: '/app/agents' },
      { l: 'View Analytics', i: TrendingUp, c: 'violet', p: '/app/analytics' },
      { l: 'GitHub Repo', i: GitPullRequest, c: 'rose', p: '/app/github' },
      { l: 'Gap Analyzer', i: BookOpen, c: 'amber', p: '/app/research-gap' },
      { l: 'Messages', i: MessageSquare, c: 'teal', p: '/app/messages' },
    ],
  },
  faculty: {
    subtitle: 'Monitor mentored cohorts, early risk alerts, and proposal approvals.',
    primaryBtn: { label: 'Monitor Students', path: '/app/students' },
    secondaryBtn: { label: 'Approvals (5)', path: '/app/approvals' },
    stats: [
      { label: 'Assigned Students', value: '9', sub: 'Across 4 project groups', trend: 6, icon: GraduationCap, accent: 'emerald' },
      { label: 'Pending Approvals', value: '5', sub: 'Synopses & SRS docs', trend: 4, icon: ClipboardList, accent: 'sky' },
      { label: 'Active Risk Alerts', value: '4', sub: '2 High risk (Group D-08)', trend: -12, icon: AlertTriangle, accent: 'rose' },
      { label: 'Avg Team Progress', value: '74%', sub: 'D-17 leads at 90%', trend: 9, icon: TrendingUp, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Group D-08 (SmartGrid) has 0 commits in 9 days — send nudge.', c: 'amber', icon: AlertTriangle },
      { t: 'Group D-17 Stage I synopsis & diagrams ready for sign-off.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Review MediScan AI dataset preprocessing milestone today.', c: 'sky', icon: FileText },
    ],
    quick: [
      { l: 'Student Monitor', i: GraduationCap, c: 'emerald', p: '/app/students' },
      { l: 'Approvals Queue', i: ClipboardList, c: 'sky', p: '/app/approvals' },
      { l: 'AI Agents', i: Sparkles, c: 'violet', p: '/app/agents' },
      { l: 'Cohort Analytics', i: TrendingUp, c: 'rose', p: '/app/analytics' },
      { l: 'Schedule Sync', i: Calendar, c: 'amber', p: '/app/calendar' },
      { l: 'Messages', i: MessageSquare, c: 'teal', p: '/app/messages' },
    ],
  },
  hod: {
    subtitle: 'Department-wide oversight across teams, K-Means grouping, and faculty workload.',
    primaryBtn: { label: 'Dept & K-Means Teams', path: '/app/departments' },
    secondaryBtn: { label: 'Faculty Workload', path: '/app/faculty' },
    stats: [
      { label: 'Department Teams', value: '36', sub: '142 CSE Final Year Students', trend: 12, icon: Building2, accent: 'emerald' },
      { label: 'Faculty Guides', value: '14', sub: 'Avg 2.6 groups per mentor', trend: 5, icon: Users, accent: 'sky' },
      { label: 'At-Risk Projects', value: '3', sub: 'Automated early risk flag', trend: -8, icon: AlertTriangle, accent: 'rose' },
      { label: 'Stage I Readiness', value: '86%', sub: '31 / 36 groups approved', trend: 14, icon: CheckCircle2, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Run K-Means clustering rebalance on unassigned elective cohort.', c: 'sky', icon: Sparkles },
      { t: 'Dr. Priya Sharma is at 5/5 guide capacity — route new teams to Prof. Neha.', c: 'amber', icon: AlertTriangle },
      { t: 'Export NAAC/NBA Stage I compliance summary before tomorrow.', c: 'emerald', icon: FileText },
    ],
    quick: [
      { l: 'Dept & K-Means', i: Building2, c: 'emerald', p: '/app/departments' },
      { l: 'Faculty Workload', i: Users, c: 'sky', p: '/app/faculty' },
      { l: 'Risk Monitor', i: GraduationCap, c: 'rose', p: '/app/students' },
      { l: 'Dept Projects', i: Target, c: 'violet', p: '/app/projects' },
      { l: 'HOD Approvals', i: ClipboardList, c: 'amber', p: '/app/approvals' },
      { l: 'Analytics', i: TrendingUp, c: 'teal', p: '/app/analytics' },
    ],
  },
  admin: {
    subtitle: 'Platform governance, RBAC user provisioning, security logs, and system health.',
    primaryBtn: { label: 'Security & JWT Logs', path: '/app/logs' },
    secondaryBtn: { label: 'Users & RBAC', path: '/app/users' },
    stats: [
      { label: 'Registered Accounts', value: '10+', sub: '7 active RBAC roles', trend: 18, icon: Users, accent: 'emerald' },
      { label: 'Active Departments', value: '4', sub: 'CSE, IT, ECE, Mech', trend: 5, icon: Building2, accent: 'sky' },
      { label: 'Auth Security Status', value: '99.9%', sub: 'HS256 JWT + 2FA OTP', trend: 4, icon: ShieldCheck, accent: 'violet' },
      { label: 'Pending Approvals', value: '4', sub: 'Proposals & industry posts', trend: 2, icon: ClipboardList, accent: 'amber' },
    ],
    suggestions: [
      { t: 'All 7 RBAC roles verified with route-level JWT guard enforcement.', c: 'emerald', icon: ShieldCheck },
      { t: 'Review newly registered user audit trail in Security & Auth Logs.', c: 'sky', icon: FileText },
      { t: '1 pending industry problem listing awaiting admin publication.', c: 'amber', icon: AlertTriangle },
    ],
    quick: [
      { l: 'Security & JWT', i: ShieldCheck, c: 'emerald', p: '/app/logs' },
      { l: 'Users & RBAC', i: Users, c: 'sky', p: '/app/users' },
      { l: 'Departments', i: Building2, c: 'violet', p: '/app/departments' },
      { l: 'All Projects', i: Target, c: 'rose', p: '/app/projects' },
      { l: 'Approvals', i: ClipboardList, c: 'amber', p: '/app/approvals' },
      { l: 'Settings', i: Sparkles, c: 'teal', p: '/app/settings' },
    ],
  },
  industry: {
    subtitle: 'Publish real-world problem statements, mentor campus teams, and review interns.',
    primaryBtn: { label: 'Problems & Interns', path: '/app/interns' },
    secondaryBtn: { label: 'Candidate Pool', path: '/app/talent' },
    stats: [
      { label: 'Published Problems', value: '4', sub: '2 matched with CSE cohorts', trend: 25, icon: Sparkles, accent: 'emerald' },
      { label: 'Active Interns', value: '8', sub: 'Sandip University D-17 & D-12', trend: 14, icon: GraduationCap, accent: 'sky' },
      { label: 'PRs Reviewed', value: '34', sub: 'GitHub mentor integration', trend: 16, icon: GitCommit, accent: 'violet' },
      { label: 'Pre-Placement Offers', value: '3', sub: 'Shortlisted from Stage I', trend: 20, icon: Trophy, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Group D-17 completed Auth + RBAC architecture milestone ahead of SLA.', c: 'emerald', icon: CheckCircle2 },
      { t: '2 open industry problem statements need mentor assignment.', c: 'amber', icon: AlertTriangle },
      { t: 'Inspect live commit activity on ProjectSphere-Ai repository.', c: 'sky', icon: GitPullRequest },
    ],
    quick: [
      { l: 'Post Problem', i: Sparkles, c: 'emerald', p: '/app/interns' },
      { l: 'Sponsored Teams', i: Target, c: 'sky', p: '/app/projects' },
      { l: 'Candidate Pool', i: Users, c: 'violet', p: '/app/talent' },
      { l: 'Mentor Reviews', i: ClipboardList, c: 'rose', p: '/app/reviews' },
      { l: 'Repo Activity', i: GitPullRequest, c: 'amber', p: '/app/github' },
      { l: 'Sync Calendar', i: Calendar, c: 'teal', p: '/app/calendar' },
    ],
  },
  recruiter: {
    subtitle: 'Discover verified final-year builders, GitHub activity, and schedule campus interviews.',
    primaryBtn: { label: 'Talent Pool', path: '/app/talent' },
    secondaryBtn: { label: 'Interviews', path: '/app/calendar' },
    stats: [
      { label: 'Verified Candidates', value: '142', sub: 'CSE & IT Final Year', trend: 15, icon: GraduationCap, accent: 'emerald' },
      { label: 'Shortlisted Talent', value: '6', sub: 'Top 5% Innovation Score', trend: 12, icon: Trophy, accent: 'sky' },
      { label: 'Avg GitHub Score', value: '89', sub: 'Live commit verification', trend: 9, icon: GitCommit, accent: 'violet' },
      { label: 'Scheduled Interviews', value: '4', sub: 'Tomorrow & Friday slots', trend: 18, icon: Calendar, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Tanvi Deore & Sahil Sawant rank top 2% in Full-Stack + AI rubric.', c: 'emerald', icon: Trophy },
      { t: 'Inspect live GitHub commit history before tomorrow interview slot.', c: 'sky', icon: GitPullRequest },
      { t: 'Compare leaderboard scores across 4 capstone domains.', c: 'amber', icon: TrendingUp },
    ],
    quick: [
      { l: 'Talent Pool', i: GraduationCap, c: 'emerald', p: '/app/talent' },
      { l: 'Showcase', i: Target, c: 'sky', p: '/app/projects' },
      { l: 'Leaderboard', i: Trophy, c: 'violet', p: '/app/leaderboard' },
      { l: 'GitHub Stats', i: GitPullRequest, c: 'rose', p: '/app/github' },
      { l: 'Interviews', i: Calendar, c: 'amber', p: '/app/calendar' },
      { l: 'Messages', i: MessageSquare, c: 'teal', p: '/app/messages' },
    ],
  },
  examiner: {
    subtitle: 'Conduct fair Stage I rubric scoring, run AI Viva evaluations, and audit submissions.',
    primaryBtn: { label: 'Rubric Evaluation', path: '/app/reviews' },
    secondaryBtn: { label: 'AI Viva Examiner', path: '/app/viva' },
    stats: [
      { label: 'Assigned Groups', value: '4', sub: 'D-17, D-12, D-19, D-08', trend: 5, icon: Users, accent: 'emerald' },
      { label: 'Pending Reviews', value: '4', sub: 'Stage I Synopsis & PPTs', trend: 10, icon: ClipboardList, accent: 'sky' },
      { label: 'AI Viva Readiness', value: '92%', sub: 'Adaptive question bank active', trend: 14, icon: Mic, accent: 'violet' },
      { label: 'Audit Trail', value: '100%', sub: 'Signed examiner timestamps', trend: 8, icon: ShieldCheck, accent: 'amber' },
    ],
    suggestions: [
      { t: 'Group D-17 (ProjectSphere AI) live demo & survey paper ready for scoring.', c: 'emerald', icon: CheckCircle2 },
      { t: 'Run AI Viva Simulator questions on K-Means & 12-table MySQL ERD.', c: 'sky', icon: Mic },
      { t: 'Group D-08 shows low commit velocity — inspect risk notes first.', c: 'amber', icon: AlertTriangle },
    ],
    quick: [
      { l: 'Score Rubrics', i: ClipboardList, c: 'emerald', p: '/app/reviews' },
      { l: 'AI Viva', i: Mic, c: 'sky', p: '/app/viva' },
      { l: 'Cohort Monitor', i: GraduationCap, c: 'violet', p: '/app/students' },
      { l: 'Submissions', i: Target, c: 'rose', p: '/app/projects' },
      { l: 'Gap Analyzer', i: BookOpen, c: 'amber', p: '/app/research-gap' },
      { l: 'Audit Logs', i: ShieldCheck, c: 'teal', p: '/app/logs' },
    ],
  },
};

export function OverviewPage() {
  const { user, role } = useAuth();
  const navigate = useNavigate();
  const cfg = ROLE_OVERVIEW[role ?? 'student'];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Welcome back, {user?.name.split(' ')[0]}</h2>
          <p className="text-app-muted text-sm mt-1">
            {cfg.subtitle} ({new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })})
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate(cfg.primaryBtn.path)} className="flex items-center gap-1.5 text-sm font-medium bg-brand-primary hover:bg-brand-600 text-white px-3.5 py-2 rounded-lg transition-colors">
            <Sparkles size={15} /> {cfg.primaryBtn.label}
          </button>
          <button onClick={() => navigate(cfg.secondaryBtn.path)} className="flex items-center gap-1.5 text-sm font-medium border border-app-border bg-app-surface text-app-text px-3.5 py-2 rounded-lg hover:bg-app-surface-2 transition-colors">
            <Target size={15} /> {cfg.secondaryBtn.label}
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cfg.stats.map((st, idx) => (
          <StatCard
            key={st.label}
            label={st.label}
            value={st.value}
            sub={st.sub}
            trend={st.trend}
            icon={st.icon}
            accent={st.accent}
            delay={idx * 0.06}
          />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="lg:col-span-2 p-5" delay={0.1}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold font-display text-app-text">Project Progress</h3>
              <p className="text-xs text-app-subtle">Planned vs actual completion</p>
            </div>
            <Badge color="emerald">On track</Badge>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={projectProgress}>
              <defs>
                <linearGradient id="pv" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D4ED8" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="#1D4ED8" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pv2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C2410C" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#C2410C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#1D4ED8" strokeWidth={2.2} fill="url(#pv)" name="Actual" />
              <Area type="monotone" dataKey="value2" stroke="#C2410C" strokeWidth={1.8} strokeDasharray="4 4" fill="url(#pv2)" name="Planned" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5" delay={0.16}>
          <h3 className="font-semibold font-display text-app-text mb-1">Skill Radar</h3>
          <p className="text-xs text-app-subtle mb-2">AI-evaluated competency</p>
          <ResponsiveContainer width="100%" height={240}>
            <RadarChart data={skillRadar}>
              <PolarGrid stroke="rgb(var(--border))" />
              <PolarAngleAxis dataKey="skill" tick={{ fill: 'rgb(var(--text-muted))', fontSize: 11 }} />
              <Radar dataKey="value" stroke="#1D4ED8" fill="#1D4ED8" fillOpacity={0.22} strokeWidth={2} />
              <Tooltip contentStyle={tooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Second row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Commit activity */}
        <Card className="p-5" delay={0.2}>
          <h3 className="font-semibold font-display text-app-text mb-1">GitHub Activity</h3>
          <p className="text-xs text-app-subtle mb-3">Commits this week</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={commitActivity}>
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgb(var(--border) / 0.3)' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} fill="#1D4ED8" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Upcoming meetings */}
        <Card className="p-5" delay={0.26}>
          <h3 className="font-semibold font-display text-app-text mb-3 flex items-center gap-2"><Calendar size={16} className="text-brand-primary" /> Upcoming</h3>
          <div className="space-y-3">
            {upcomingMeetings.map((m) => (
              <div key={m.id} className="flex gap-3 p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <div className="h-9 w-9 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center shrink-0"><Clock size={16} /></div>
                <div className="min-w-0">
                  <div className="text-[13px] font-medium text-app-text leading-snug">{m.title}</div>
                  <div className="text-[11px] text-app-subtle mt-0.5">{m.time} · {m.with}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* AI suggestions */}
        <Card className="p-5" delay={0.32}>
          <h3 className="font-semibold font-display text-app-text mb-1 flex items-center gap-2"><Sparkles size={16} className="text-brand-primary" /> Workspace Advisories</h3>
          <p className="text-xs text-app-subtle mb-3">Actionable signals for your role</p>
          <div className="space-y-2.5">
            {cfg.suggestions.map((s, i) => (
              <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 + i * 0.1 }}
                className="flex gap-2.5 p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <s.icon size={15} className={`mt-0.5 shrink-0 ${s.c === 'amber' ? 'text-amber-500' : s.c === 'sky' ? 'text-sky-500' : 'text-emerald-500'}`} />
                <span className="text-[12px] text-app-muted leading-snug">{s.t}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </div>

      {/* Third row: leaderboard + achievements + innovation trend */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="p-5" delay={0.36}>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold font-display text-app-text flex items-center gap-2"><Trophy size={16} className="text-amber-500" /> Leaderboard</h3>
            <button onClick={() => navigate('/app/leaderboard')} className="text-[11px] text-brand-primary hover:underline flex items-center gap-0.5">View all <ArrowRight size={11} /></button>
          </div>
          <div className="space-y-2">
            {leaderboard.slice(0, 5).map((p) => (
              <div key={p.rank} className={`flex items-center gap-3 p-2 rounded-xl ${p.name === user?.name ? 'bg-brand-primary/5 border border-brand-primary/20' : ''}`}>
                <span className={`w-5 text-center text-sm font-bold ${p.rank === 1 ? 'text-amber-500' : p.rank === 2 ? 'text-slate-400' : p.rank === 3 ? 'text-orange-400' : 'text-app-subtle'}`}>{p.rank}</span>
                <img src={p.avatar} alt={p.name} className="h-7 w-7 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-app-text truncate">{p.name}</div>
                  <div className="text-[11px] text-app-subtle truncate">{p.project}</div>
                </div>
                <span className="text-sm font-bold text-brand-primary">{p.score}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5" delay={0.42}>
          <h3 className="font-semibold font-display text-app-text mb-1 flex items-center gap-2"><Award size={16} className="text-violet-500" /> Achievements</h3>
          <p className="text-xs text-app-subtle mb-3">4 of 6 unlocked</p>
          <div className="grid grid-cols-3 gap-2">
            {achievements.map((a) => (
              <div key={a.id} className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border text-center ${a.unlocked ? 'bg-violet-500/5 border-violet-500/20' : 'bg-app-surface-2 border-app-border opacity-50'}`}>
                {(() => { const Ic = ACH_ICONS[a.icon] ?? Award; return <Ic size={20} className={a.unlocked ? 'text-violet-500' : 'text-app-subtle'} />; })()}
                <span className="text-[10px] text-app-muted leading-tight">{a.name}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/20">
            <Flame size={18} className="text-amber-500" />
            <div className="flex-1">
              <div className="text-[12px] font-medium text-app-text">12-day streak</div>
              <div className="text-[10px] text-app-subtle">Keep it up!</div>
            </div>
            <span className="text-lg font-bold text-amber-500">+150 XP</span>
          </div>
        </Card>

        <Card className="p-5" delay={0.48}>
          <h3 className="font-semibold font-display text-app-text mb-1 flex items-center gap-2"><TrendingUp size={16} className="text-emerald-500" /> Innovation Trend</h3>
          <p className="text-xs text-app-subtle mb-3">Last 8 weeks</p>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={innovationTrend}>
              <defs><linearGradient id="iv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#15803D" stopOpacity={0.25} /><stop offset="100%" stopColor="#15803D" stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#15803D" strokeWidth={2.2} fill="url(#iv)" />
            </AreaChart>
          </ResponsiveContainer>
          <div className="flex items-center gap-2 mt-2 text-[12px]">
            <span className="text-emerald-500 font-medium flex items-center gap-0.5"><TrendingUp size={12} /> +29 pts</span>
            <span className="text-app-subtle">since W1</span>
          </div>
        </Card>
      </div>

      {/* Quick actions */}
      <Card className="p-5" delay={0.52}>
        <h3 className="font-semibold font-display text-app-text mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {cfg.quick.map((a) => (
            <button key={a.l} onClick={() => navigate(a.p)} className="flex flex-col items-center gap-2 p-3.5 rounded-xl bg-app-surface-2 border border-app-border hover:border-app-border-strong hover:-translate-y-0.5 transition-all">
              <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${qaBg(a.c)}`}><a.i size={18} className={qaText(a.c)} /></div>
              <span className="text-[12px] font-medium text-app-text">{a.l}</span>
            </button>
          ))}
        </div>
      </Card>
    </div>
  );
}

const FileTextMini = FileText;
const tooltipStyle = {
  background: 'rgb(var(--surface))', border: '1px solid rgb(var(--border))',
  borderRadius: 12, fontSize: 12, color: 'rgb(var(--text))', padding: '8px 12px',
  boxShadow: '0 8px 24px rgb(0 0 0 / 0.12)',
};

function qaBg(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500/10', sky: 'bg-sky-500/10', violet: 'bg-violet-500/10', rose: 'bg-rose-500/10', amber: 'bg-amber-500/10', teal: 'bg-teal-500/10' };
  return m[c] ?? m.emerald;
}
function qaText(c: string) {
  const m: Record<string, string> = { emerald: 'text-emerald-500', sky: 'text-sky-500', violet: 'text-violet-500', rose: 'text-rose-500', amber: 'text-amber-500', teal: 'text-teal-500' };
  return m[c] ?? m.emerald;
}
