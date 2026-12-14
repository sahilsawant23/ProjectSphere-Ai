import { motion } from 'framer-motion';
import { ShieldCheck, TrendingUp, Rocket, Globe } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { PatentOpportunity } from '../types';

export function PatentSection({ patent }: { patent: PatentOpportunity }) {
  const metrics = [
    { label: 'Commercial Potential', value: patent.commercialPotential, icon: TrendingUp, color: 'emerald' },
    { label: 'Startup Potential', value: patent.startupPotential, icon: Rocket, color: 'sky' },
    { label: 'Global Impact', value: patent.globalImpact, icon: Globe, color: 'violet' },
  ];

  return (
    <ResultSection index={9} title="Patent Opportunity" icon={<ShieldCheck size={16} />} accent="emerald">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-center">
        <ProbabilityRing value={patent.probability} />
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
              >
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center mb-2.5 ${bgFor(m.color)}`}>
                  <m.icon size={17} className={textFor(m.color)} />
                </div>
                <div className="text-sm font-bold font-display text-app-text">{m.value}</div>
                <div className="text-[11px] text-app-subtle mt-0.5">{m.label}</div>
              </motion.div>
            ))}
          </div>
          <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
            <h4 className="text-sm font-semibold text-app-text mb-2.5">Recommended Filing Areas</h4>
            <div className="flex flex-wrap gap-2">
              {patent.filingAreas.map((area) => (
                <span key={area} className="text-[12px] px-2.5 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                  {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </ResultSection>
  );
}

function ProbabilityRing({ value }: { value: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative h-36 w-36">
        <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="patentGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#14b8a6" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(var(--border))" strokeWidth="9" />
          <motion.circle
            cx="60" cy="60" r={r} fill="none" stroke="url(#patentGrad)" strokeWidth="9" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            whileInView={{ strokeDashoffset: circ - (circ * value / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-4xl font-bold font-display text-app-text"
          >
            {value}%
          </motion.span>
          <span className="text-[11px] text-app-subtle mt-0.5">Patent Probability</span>
        </div>
      </div>
    </div>
  );
}

function bgFor(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500/10', sky: 'bg-sky-500/10', violet: 'bg-violet-500/10' };
  return m[c] ?? 'bg-app-surface-2';
}
function textFor(c: string) {
  const m: Record<string, string> = { emerald: 'text-emerald-500', sky: 'text-sky-500', violet: 'text-violet-500' };
  return m[c] ?? 'text-app-muted';
}
