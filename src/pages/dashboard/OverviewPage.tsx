import { motion } from 'framer-motion';
import {
  TrendingUp, GitCommit, Zap, Trophy, Calendar, Clock, AlertTriangle, ArrowRight,
  CheckCircle2, Sparkles, Target, Flame, Award, BookOpen, GitPullRequest, MessageSquare,
  Moon, Bug, FileText,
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

export function OverviewPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Welcome back, {user?.name.split(' ')[0]}</h2>
          <p className="text-app-muted text-sm mt-1">Here's your project snapshot for today, {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => navigate('/app/agents')} className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
            <Sparkles size={15} /> Run AI Agent
          </button>
          <button onClick={() => navigate('/app/kanban')} className="flex items-center gap-1.5 text-sm font-medium border border-app-border bg-app-surface text-app-text px-3.5 py-2 rounded-xl hover:bg-app-surface-2 transition-colors">
            <Target size={15} /> Tasks
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Project Progress" value="88%" sub="NeuralDoc AI" trend={11} icon={TrendingUp} accent="emerald" delay={0} />
        <StatCard label="Innovation Score" value="91" sub="Top 3% in dept" trend={8} icon={Zap} accent="sky" delay={0.06} />
        <StatCard label="Commits this week" value="247" sub="9 PRs merged" trend={19} icon={GitCommit} accent="violet" delay={0.12} />
        <StatCard label="Leaderboard Rank" value="#1" sub="CSE Final Year" trend={2} icon={Trophy} accent="amber" delay={0.18} />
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
                  <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pv2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0ea5e9" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="rgb(var(--text-subtle))" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2.5} fill="url(#pv)" name="Actual" />
              <Area type="monotone" dataKey="value2" stroke="#0ea5e9" strokeWidth={2} fill="url(#pv2)" name="Planned" />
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
              <Radar dataKey="value" stroke="#10b981" fill="#10b981" fillOpacity={0.3} strokeWidth={2} />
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
              <Bar dataKey="value" radius={[6, 6, 0, 0]} fill="#10b981" />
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
        <Card className="p-5" delay={0.32} >
          <h3 className="font-semibold font-display text-app-text mb-1 flex items-center gap-2"><Sparkles size={16} className="text-brand-accent" /> AI Suggestions</h3>
          <p className="text-xs text-app-subtle mb-3">From your project brain</p>
          <div className="space-y-2.5">
            {[
              { t: 'RAG pipeline deadline is tight — pair with Rohan today.', c: 'amber', icon: AlertTriangle },
              { t: 'Documentation is lagging. Generate SDD from commits?', c: 'sky', icon: FileTextMini },
              { t: 'Your innovation score rose 8pts. Great momentum!', c: 'emerald', icon: TrendingUp },
            ].map((s, i) => (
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
              <defs><linearGradient id="iv" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="100%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
              <XAxis dataKey="label" stroke="rgb(var(--text-subtle))" fontSize={11} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={2.5} fill="url(#iv)" />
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
          {[
            { l: 'New Task', i: CheckCircle2, c: 'emerald', p: '/app/kanban' },
            { l: 'Run AI Agent', i: Sparkles, c: 'sky', p: '/app/agents' },
            { l: 'View Analytics', i: TrendingUp, c: 'violet', p: '/app/analytics' },
            { l: 'GitHub', i: GitPullRequest, c: 'rose', p: '/app/github' },
            { l: 'Messages', i: MessageSquare, c: 'amber', p: '/app/messages' },
            { l: 'Research', i: BookOpen, c: 'teal', p: '/app/agents' },
          ].map((a) => (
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
