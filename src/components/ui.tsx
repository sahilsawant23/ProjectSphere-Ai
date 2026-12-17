import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function Card({ children, className = '', hover = true, delay = 0 }: { children: ReactNode; className?: string; hover?: boolean; delay?: number; }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={hover ? { y: -4 } : undefined}
      className={`bg-app-surface border border-app-border rounded-2xl shadow-soft ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Badge({ children, color = 'slate', className = '' }: { children: ReactNode; color?: string; className?: string; }) {
  const colors: Record<string, string> = {
    slate: 'bg-app-surface-2 text-app-muted border-app-border',
    emerald: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    sky: 'bg-sky-500/10 text-sky-500 border-sky-500/20',
    amber: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    rose: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    violet: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    cyan: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    indigo: 'bg-indigo-500/10 text-indigo-500 border-indigo-500/20',
    teal: 'bg-teal-500/10 text-teal-500 border-teal-500/20',
  };
  return (
    <span className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-full border ${colors[color] ?? colors.slate} ${className}`}>
      {children}
    </span>
  );
}

export function StatCard({ label, value, sub, trend, icon: Icon, accent = 'emerald', delay = 0 }: {
  label: string; value: string; sub?: string; trend?: number; icon: React.ElementType; accent?: string; delay?: number;
}) {
  const accentMap: Record<string, string> = {
    emerald: 'text-emerald-500 bg-emerald-500/10',
    sky: 'text-sky-500 bg-sky-500/10',
    amber: 'text-amber-500 bg-amber-500/10',
    rose: 'text-rose-500 bg-rose-500/10',
    violet: 'text-violet-500 bg-violet-500/10',
  };
  return (
    <Card delay={delay} className="p-5">
      <div className="flex items-start justify-between">
        <div className={`h-10 w-10 rounded-xl flex items-center justify-center ${accentMap[accent]}`}>
          <Icon size={20} />
        </div>
        {typeof trend === 'number' && (
          <span className={`flex items-center gap-0.5 text-xs font-medium ${trend >= 0 ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-app-text font-display tracking-tight">{value}</div>
        <div className="text-sm text-app-muted mt-0.5">{label}</div>
        {sub && <div className="text-[11px] text-app-subtle mt-1">{sub}</div>}
      </div>
    </Card>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, center = false }: { eyebrow?: string; title: ReactNode; subtitle?: string; center?: boolean; }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-brand-primary bg-brand-primary/10 px-2.5 py-1 rounded-full mb-3"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-4xl font-bold text-app-text font-display tracking-tight"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-app-muted mt-3 text-base sm:text-lg leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
