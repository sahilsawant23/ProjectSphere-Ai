import { motion } from 'framer-motion';
import {
  LayoutDashboard, TrendingUp, Clock, CheckSquare, BookOpen, GitBranch,
  Users, GraduationCap, Heart, Sparkles, Activity,
} from 'lucide-react';
import { useOnboarding } from '../store';
import { StepHeader } from '../components';
import type { ReactNode } from 'react';

export function StepPreview() {
  const { details, analysis, team, github, roadmap, documents, mentors, research } = useOnboarding();

  const widgets: { label: string; value: string; icon: ReactNode; color: string }[] = [
    { label: 'Innovation Score', value: analysis ? `${analysis.innovationScore}` : '—', icon: <Sparkles size={16} />, color: 'violet' },
    { label: 'Team Members', value: `${team.members.length}`, icon: <Users size={16} />, color: 'sky' },
    { label: 'Milestones', value: `${roadmap.milestones.length}`, icon: <Clock size={16} />, color: 'amber' },
    { label: 'Documents', value: `${documents.length}`, icon: <CheckSquare size={16} />, color: 'emerald' },
    { label: 'Commits', value: github.connected ? `${github.commits}` : '0', icon: <GitBranch size={16} />, color: 'rose' },
    { label: 'Health Score', value: analysis ? `${analysis.successProbability}%` : '—', icon: <Heart size={16} />, color: 'emerald' },
  ];

  return (
    <div>
      <StepHeader icon={<LayoutDashboard size={20} />} title="Dashboard Preview" subtitle="This is what your guide and team will see once your project is live." />

      <div className="mt-6 rounded-2xl border border-app-border bg-app-surface overflow-hidden">
        {/* Mini dashboard header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-app-border bg-gradient-to-r from-brand-primary/5 to-brand-accent/5">
          <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center text-white">
            <LayoutDashboard size={18} />
          </div>
          <div>
            <div className="text-sm font-semibold text-app-text">{details.title || 'Your Project'}</div>
            <div className="text-[11px] text-app-subtle">{details.domain || 'Domain not set'} · {details.department || 'Department'}</div>
          </div>
          <span className="ml-auto text-[11px] font-medium px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center gap-1">
            <Activity size={11} /> Active
          </span>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-px bg-app-border">
          {widgets.map((w, i) => (
            <motion.div
              key={w.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              className="bg-app-surface p-4"
            >
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center mb-2 ${colorBg(w.color)}`}>{w.icon}</div>
              <div className="text-xl font-bold font-display text-app-text">{w.value}</div>
              <div className="text-[10px] text-app-subtle mt-0.5">{w.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Mini chart + sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-px bg-app-border">
          <div className="bg-app-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={15} className="text-brand-primary" />
              <h4 className="text-[13px] font-semibold text-app-text">Innovation Trend</h4>
            </div>
            <MiniChart analysis={analysis} />
          </div>
          <div className="bg-app-surface p-5">
            <div className="flex items-center gap-2 mb-4">
              <Clock size={15} className="text-sky-500" />
              <h4 className="text-[13px] font-semibold text-app-text">Upcoming Milestones</h4>
            </div>
            <div className="space-y-2">
              {roadmap.milestones.slice(0, 3).map((m) => (
                <div key={m.id} className="flex items-center gap-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
                  <span className="text-[12px] text-app-muted flex-1 truncate">{m.title}</span>
                  <span className="text-[10px] text-brand-primary font-medium">{m.week}</span>
                </div>
              ))}
              {roadmap.milestones.length === 0 && <div className="text-[12px] text-app-subtle">Generate a roadmap to see milestones</div>}
            </div>
          </div>
        </div>

        {/* Bottom strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-app-border">
          <PreviewStrip icon={<Users size={14} className="text-sky-500" />} label="Team" value={`${team.members.length} members`} />
          <PreviewStrip icon={<GraduationCap size={14} className="text-violet-500" />} label="Guide" value={mentors.guide?.name ?? 'Not selected'} />
          <PreviewStrip icon={<BookOpen size={14} className="text-emerald-500" />} label="Research" value={`${research?.resources.length ?? 0} resources`} />
        </div>
      </div>

      <p className="text-[12px] text-app-subtle mt-4 text-center">
        This preview updates live as you complete each step. Your guide sees this dashboard after you submit.
      </p>
    </div>
  );
}

function MiniChart({ analysis }: { analysis: ReturnType<typeof useOnboarding.getState>['analysis'] }) {
  const points = analysis
    ? [40, 52, 61, 68, 75, 81, analysis.innovationScore]
    : [0, 0, 0, 0, 0, 0, 0];
  const max = 100;
  return (
    <div className="flex items-end gap-2 h-24">
      {points.map((p, i) => (
        <motion.div
          key={i}
          className="flex-1 rounded-t-md gradient-primary"
          initial={{ height: 0 }}
          animate={{ height: `${(p / max) * 100}%` }}
          transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}

function PreviewStrip({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <div className="bg-app-surface p-4 flex items-center gap-3">
      {icon}
      <div>
        <div className="text-[10px] text-app-subtle">{label}</div>
        <div className="text-[13px] font-medium text-app-text truncate">{value}</div>
      </div>
    </div>
  );
}

function colorBg(c: string) {
  const m: Record<string, string> = {
    violet: 'bg-violet-500/10 text-violet-500', sky: 'bg-sky-500/10 text-sky-500',
    amber: 'bg-amber-500/10 text-amber-500', emerald: 'bg-emerald-500/10 text-emerald-500',
    rose: 'bg-rose-500/10 text-rose-500',
  };
  return m[c] ?? 'bg-app-surface-2 text-app-muted';
}
