import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface SectionProps {
  index: number;
  title: string;
  icon: ReactNode;
  accent?: string;
  children: ReactNode;
}

export function ResultSection({ index, title, icon, accent = 'emerald', children }: SectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="rounded-3xl border border-app-border bg-app-surface shadow-soft overflow-hidden"
    >
      <div className="flex items-center gap-3 px-5 sm:px-6 py-4 border-b border-app-border">
        <span className={`h-6 w-6 rounded-lg flex items-center justify-center text-[11px] font-bold ${accentBg(accent)}`}>
          {String(index).padStart(2, '0')}
        </span>
        <div className="flex items-center gap-2 flex-1 min-w-0">
          <span className={`shrink-0 ${accentText(accent)}`}>{icon}</span>
          <h3 className="text-base font-semibold font-display text-app-text truncate">{title}</h3>
        </div>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
    </motion.section>
  );
}

function accentBg(c: string) {
  const m: Record<string, string> = {
    emerald: 'bg-emerald-500/15 text-emerald-500', sky: 'bg-sky-500/15 text-sky-500',
    amber: 'bg-amber-500/15 text-amber-500', rose: 'bg-rose-500/15 text-rose-500',
    violet: 'bg-violet-500/15 text-violet-500', cyan: 'bg-cyan-500/15 text-cyan-500',
    indigo: 'bg-indigo-500/15 text-indigo-500', teal: 'bg-teal-500/15 text-teal-500',
  };
  return m[c] ?? m.emerald;
}
function accentText(c: string) {
  const m: Record<string, string> = {
    emerald: 'text-emerald-500', sky: 'text-sky-500', amber: 'text-amber-500',
    rose: 'text-rose-500', violet: 'text-violet-500', cyan: 'text-cyan-500',
    indigo: 'text-indigo-500', teal: 'text-teal-500',
  };
  return m[c] ?? m.emerald;
}

export { accentBg, accentText };
