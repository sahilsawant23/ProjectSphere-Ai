import type { ReactNode } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function Card({
  children,
  className = '',
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}) {
  return (
    <div
      className={`bg-app-surface border border-app-border rounded-lg ${
        hover ? 'transition-colors hover:border-app-border-strong' : ''
      } ${className}`}
    >
      {children}
    </div>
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
    emerald: 'bg-emerald-700/10 text-emerald-800 dark:text-emerald-400 border-emerald-700/20',
    sky: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    amber: 'bg-amber-700/10 text-amber-800 dark:text-amber-400 border-amber-700/20',
    rose: 'bg-red-700/10 text-red-800 dark:text-red-400 border-red-700/20',
    violet: 'bg-app-surface-2 text-app-text border-app-border',
    cyan: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    indigo: 'bg-brand-primary/10 text-brand-primary border-brand-primary/20',
    teal: 'bg-emerald-700/10 text-emerald-800 dark:text-emerald-400 border-emerald-700/20',
  };
  return (
    <span
      className={`inline-flex items-center gap-1 text-[11px] font-medium px-2 py-0.5 rounded border ${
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
    emerald: 'text-emerald-800 dark:text-emerald-400',
    sky: 'text-brand-primary',
    amber: 'text-amber-800 dark:text-amber-400',
    rose: 'text-red-700 dark:text-red-400',
    violet: 'text-brand-accent',
  };
  return (
    <div className="bg-app-surface border border-app-border rounded-lg p-4">
      <div className="flex items-center justify-between text-app-subtle">
        <span className="text-xs font-medium text-app-muted">{label}</span>
        <Icon size={15} className={accentMap[accent] ?? 'text-app-muted'} />
      </div>
      <div className="mt-2 flex items-baseline justify-between gap-2">
        <div className="text-2xl font-semibold text-app-text font-display tracking-tight tabular-nums">{value}</div>
        {typeof trend === 'number' && (
          <span
            className={`flex items-center gap-0.5 text-[11px] font-mono tabular-nums ${
              trend >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'
            }`}
          >
            {trend >= 0 ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            {Math.abs(trend)}%
          </span>
        )}
      </div>
      {sub && <div className="text-[11px] text-app-subtle mt-1">{sub}</div>}
    </div>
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
        <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-brand-accent mb-2">
          {eyebrow}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl font-semibold text-app-text font-display tracking-tight leading-[1.18]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-app-muted mt-2.5 text-sm sm:text-base leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
