import { motion, AnimatePresence } from 'framer-motion';
import type { ReactNode } from 'react';
import { Check, AlertCircle, Sparkles, ChevronDown } from 'lucide-react';

interface FieldProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  required?: boolean;
  maxLength?: number;
  rows?: number;
  suggestion?: string;
  icon?: ReactNode;
  error?: string;
}

export function TextField({ label, value, onChange, placeholder, required, maxLength, suggestion, icon, error }: FieldProps) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[13px] font-medium text-app-text mb-1.5">
        {icon}
        {label}
        {required && <span className="text-rose-500">*</span>}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className={`w-full rounded-xl bg-app-surface-2 border px-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none transition-all ${
          error ? 'border-rose-500/50 focus:ring-2 focus:ring-rose-500/15'
          : 'border-app-border focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15'
        }`}
      />
      <FieldFooter value={value} maxLength={maxLength} suggestion={suggestion} error={error} />
    </div>
  );
}

export function TextAreaField({ label, value, onChange, placeholder, required, maxLength, rows = 4, suggestion, error }: FieldProps) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[13px] font-medium text-app-text mb-1.5">
        {label}
        {required && <span className="text-rose-500">*</span>}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        className={`w-full resize-none rounded-xl bg-app-surface-2 border px-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none transition-all ${
          error ? 'border-rose-500/50'
          : 'border-app-border focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15'
        }`}
      />
      <FieldFooter value={value} maxLength={maxLength} suggestion={suggestion} error={error} />
    </div>
  );
}

export function SelectField({ label, value, onChange, options, required, placeholder, error }: {
  label: string; value: string; onChange: (v: string) => void; options: string[];
  required?: boolean; placeholder?: string; error?: string;
}) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-[13px] font-medium text-app-text mb-1.5">
        {label}
        {required && <span className="text-rose-500">*</span>}
      </label>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`w-full appearance-none rounded-xl bg-app-surface-2 border px-3.5 py-2.5 text-sm text-app-text outline-none transition-all cursor-pointer pr-9 ${
            value === '' ? 'text-app-subtle' : ''
          } ${error ? 'border-rose-500/50' : 'border-app-border focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15'}`}
        >
          <option value="">{placeholder ?? 'Select...'}</option>
          {options.map((o) => <option key={o} value={o} className="text-app-text bg-app-surface">{o}</option>)}
        </select>
        <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-app-subtle pointer-events-none" />
      </div>
      {error && <FieldError msg={error} />}
    </div>
  );
}

function FieldFooter({ value, maxLength, suggestion, error }: { value: string; maxLength?: number; suggestion?: string; error?: string }) {
  return (
    <div className="min-h-[18px] mt-1 flex items-center gap-2">
      {error ? (
        <FieldError msg={error} />
      ) : (
        <>
          {maxLength && (
            <span className={`text-[11px] ${value.length > maxLength * 0.9 ? 'text-amber-500' : 'text-app-subtle'}`}>
              {value.length}/{maxLength}
            </span>
          )}
          <AnimatePresence>
            {suggestion && value.length > 5 && (
              <motion.div
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1 text-[11px] text-brand-primary"
              >
                <Sparkles size={10} /> {suggestion}
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}
    </div>
  );
}

function FieldError({ msg }: { msg: string }) {
  return (
    <span className="flex items-center gap-1 text-[11px] text-rose-500">
      <AlertCircle size={11} /> {msg}
    </span>
  );
}

export function OptionPills({ options, value, onChange, columns = 3 }: {
  options: { id: string; label: string; desc?: string; icon?: ReactNode }[];
  value: string; onChange: (v: string) => void; columns?: number;
}) {
  const cols = columns === 2 ? 'sm:grid-cols-2' : columns === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3';
  return (
    <div className={`grid grid-cols-1 ${cols} gap-2.5`}>
      {options.map((o) => {
        const active = value === o.id;
        return (
          <button
            key={o.id}
            onClick={() => onChange(o.id)}
            className={`text-left rounded-xl border p-3.5 transition-all ${
              active ? 'border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/15'
              : 'border-app-border bg-app-surface-2 hover:border-app-border-strong'
            }`}
          >
            <div className="flex items-center gap-2">
              {active ? <Check size={15} className="text-brand-primary shrink-0" /> : o.icon ?? <div className="h-3.5 w-3.5 rounded-full border-2 border-app-border" />}
              <span className="text-sm font-medium text-app-text">{o.label}</span>
            </div>
            {o.desc && <p className="text-[11px] text-app-subtle mt-1.5 ml-6">{o.desc}</p>}
          </button>
        );
      })}
    </div>
  );
}

export function StepHeader({ icon, title, subtitle }: { icon: ReactNode; title: string; subtitle: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="h-11 w-11 rounded-2xl gradient-primary text-white flex items-center justify-center shadow-glow shrink-0">
        {icon}
      </div>
      <div>
        <h2 className="text-xl font-bold font-display text-app-text tracking-tight">{title}</h2>
        <p className="text-[13px] text-app-muted mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

export function AISuggestionPanel({ title = 'AI Suggestions', items }: { title?: string; items: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-brand-primary/20 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 p-4"
    >
      <div className="flex items-center gap-2 mb-2.5">
        <Sparkles size={14} className="text-brand-primary" />
        <span className="text-[13px] font-semibold text-app-text">{title}</span>
      </div>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <motion.li
            key={i}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-2 text-[12px] text-app-muted leading-relaxed"
          >
            <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-primary shrink-0" />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}

export function ScoreRing({ value, size = 120, label, gradientId = 'scoreGrad' }: {
  value: number; size?: number; label?: string; gradientId?: string;
}) {
  const r = (size - 18) / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div className="flex flex-col items-center">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90" viewBox={`0 0 ${size} ${size}`}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#0ea5e9" />
            </linearGradient>
          </defs>
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--border))" strokeWidth="9" />
          <motion.circle
            cx={size / 2} cy={size / 2} r={r} fill="none" stroke={`url(#${gradientId})`} strokeWidth="9" strokeLinecap="round"
            strokeDasharray={circ}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - (circ * value / 100) }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold font-display text-app-text">{value}</span>
          {label && <span className="text-[10px] text-app-subtle mt-0.5">{label}</span>}
        </div>
      </div>
    </div>
  );
}
