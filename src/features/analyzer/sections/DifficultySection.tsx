import { motion } from 'framer-motion';
import { Activity, DollarSign, Users, Clock, ShieldAlert } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { DifficultyAssessment } from '../types';

export function DifficultySection({ difficulty }: { difficulty: DifficultyAssessment }) {
  const items = [
    { label: 'Difficulty Level', value: difficulty.level, icon: Activity, color: 'amber' },
    { label: 'Estimated Budget', value: difficulty.budget, icon: DollarSign, color: 'emerald' },
    { label: 'Recommended Team Size', value: difficulty.teamSize, icon: Users, color: 'sky' },
    { label: 'Expected Development Time', value: difficulty.devTime, icon: Clock, color: 'violet' },
  ];

  return (
    <ResultSection index={7} title="Estimated Difficulty" icon={<Activity size={16} />} accent="amber">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
        {items.map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.06 }}
            className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
          >
            <div className={`h-9 w-9 rounded-xl flex items-center justify-center mb-3 ${bgFor(item.color)}`}>
              <item.icon size={17} className={textFor(item.color)} />
            </div>
            <div className="text-base font-bold font-display text-app-text">{item.value}</div>
            <div className="text-[11px] text-app-subtle mt-0.5">{item.label}</div>
          </motion.div>
        ))}
      </div>
      <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert size={16} className="text-amber-500" />
          <h4 className="text-sm font-semibold text-app-text">Risk Level: {difficulty.riskLevel}</h4>
          <span className="ml-auto text-sm font-bold text-amber-500">{difficulty.riskScore}%</span>
        </div>
        <div className="h-2.5 bg-app-surface rounded-full overflow-hidden">
          <motion.div
            className="h-full rounded-full"
            style={{ background: difficulty.riskScore < 40 ? '#10b981' : difficulty.riskScore < 60 ? '#f59e0b' : '#f43f5e' }}
            initial={{ width: 0 }}
            whileInView={{ width: `${difficulty.riskScore}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </div>
        <p className="text-[11px] text-app-subtle mt-2">
          Primary risks: edge-hardware latency variance, dataset collection effort, and federated learning convergence.
        </p>
      </div>
    </ResultSection>
  );
}

function bgFor(c: string) {
  const m: Record<string, string> = { amber: 'bg-amber-500/10', emerald: 'bg-emerald-500/10', sky: 'bg-sky-500/10', violet: 'bg-violet-500/10' };
  return m[c] ?? 'bg-app-surface-2';
}
function textFor(c: string) {
  const m: Record<string, string> = { amber: 'text-amber-500', emerald: 'text-emerald-500', sky: 'text-sky-500', violet: 'text-violet-500' };
  return m[c] ?? 'text-app-muted';
}
