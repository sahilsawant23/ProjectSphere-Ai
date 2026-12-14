import { motion } from 'framer-motion';
import { Gauge } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { InnovationScore } from '../types';

export function InnovationScoreSection({ score }: { score: InnovationScore }) {
  return (
    <ResultSection index={4} title="Innovation Score" icon={<Gauge size={16} />} accent="violet">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-center">
        <OverallRing value={score.overall} />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {score.categories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[13px] font-medium text-app-text">{cat.label}</span>
                <span className="text-sm font-bold font-display" style={{ color: scoreColor(cat.value) }}>{cat.value}</span>
              </div>
              <div className="h-2 bg-app-surface rounded-full overflow-hidden mb-2">
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: scoreColor(cat.value) }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${cat.value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
              </div>
              <p className="text-[11px] text-app-subtle leading-relaxed">{cat.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </ResultSection>
  );
}

function OverallRing({ value }: { value: number }) {
  const r = 52;
  const circ = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative h-36 w-36">
        <svg className="h-36 w-36 -rotate-90" viewBox="0 0 120 120">
          <defs>
            <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(var(--border))" strokeWidth="9" />
          <motion.circle
            cx="60" cy="60" r={r} fill="none" stroke="url(#scoreGrad)" strokeWidth="9" strokeLinecap="round"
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
            {value}
          </motion.span>
          <span className="text-[11px] text-app-subtle mt-0.5">Overall Innovation</span>
        </div>
      </div>
      <div className="mt-3 text-center">
        <span className="inline-flex items-center gap-1 text-[12px] font-medium px-2.5 py-1 rounded-full bg-violet-500/10 text-violet-500 border border-violet-500/20">
          {value >= 85 ? 'Highly Innovative' : value >= 70 ? 'Strongly Novel' : 'Moderately Novel'}
        </span>
      </div>
    </div>
  );
}

function scoreColor(v: number) {
  if (v >= 85) return '#10b981';
  if (v >= 70) return '#0ea5e9';
  if (v >= 55) return '#f59e0b';
  return '#f43f5e';
}
