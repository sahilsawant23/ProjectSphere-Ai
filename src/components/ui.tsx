import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function Card({
  children,
  className = '',
  hover = false,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.35, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`bg-app-surface border border-app-border rounded-xl shadow-soft ${
        hover ? 'transition-colors hover:border-app-border-strong' : ''
      } ${className}`}
    >
      {children}
    </motion.div>
  );
}

export function Badge({
  children,
  color = 'slate',
  className = '',
}: {
  children: ReactNode;
  color?: string;
  className?: string;
}) {
  const colors: Record<string, string> = {
    slate: 'bg-app-surface-2 text-app-muted border-app-border',
    emerald: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border-emerald-600/20',
    sky: 'bg-blue-600/10 text-blue-700 dark:text-blue-400 border-blue-600/20',
    amber: 'bg-amber-600/10 text-amber-700 dark:text-amber-400 border-amber-600/20',
    rose: 'bg-red-600/10 text-red-700 dark:text-red-400 border-red-600/20',
    violet: 'bg-slate-600/10 text-slate-700 dark:text-slate-300 border-slate-500/25',
    cyan: 'bg-blue-600/10 text-blue-700 dark:text-blue-400 border-blue-600/20',
    indigo: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    teal: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border-emerald-600/20',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded-md border ${
        colors[color] ?? colors.slate
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  sub,
  trend,
  icon: Icon,
  accent = 'emerald',
  delay = 0,
}: {
  label: string;
  value: string;
  sub?: string;
  trend?: number;
  icon: React.ElementType;
  accent?: string;
  delay?: number;
}) {
  const accentMap: Record<string, string> = {
    emerald: 'text-emerald-700 dark:text-emerald-400 bg-emerald-600/10',
    sky: 'text-brand-primary bg-brand-primary/10',
    amber: 'text-amber-700 dark:text-amber-400 bg-amber-600/10',
    rose: 'text-red-700 dark:text-red-400 bg-red-600/10',
    violet: 'text-brand-accent bg-brand-accent/10',
  };
  return (
    <Card delay={delay} className="p-5">
      <div className="flex items-start justify-between">
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${accentMap[accent] ?? accentMap.sky}`}>
          <Icon size={18} />
        </div>
        {typeof trend === 'number' && (
          <span
            className={`flex items-center gap-0.5 text-xs font-medium tabular-nums ${
              trend >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
            }`}
          >
            {trend >= 0 ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <div className="text-2xl font-bold text-app-text font-display tracking-tight tabular-nums">{value}</div>
        <div className="text-sm text-app-muted mt-0.5">{label}</div>
        {sub && <div className="text-[11px] text-app-subtle mt-1">{sub}</div>}
      </div>
    </Card>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  center = false,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent mb-2.5">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-semibold text-app-text font-display tracking-tight leading-[1.15]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-app-muted mt-3 text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
