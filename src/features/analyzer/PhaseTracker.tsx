import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Database } from 'lucide-react';
import type { AnalyzerPhase, LoadingStep } from './types';

interface PhaseTrackerProps {
  steps: LoadingStep[];
  phase: AnalyzerPhase;
}

export function PhaseTracker({ steps, phase }: PhaseTrackerProps) {
  const activeIdx = steps.findIndex((s) => s.id === phase);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
      {steps.map((step, i) => {
        const done = activeIdx > i || phase === 'done';
        const active = activeIdx === i;
        return (
          <motion.div
            key={step.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`flex items-start gap-2.5 p-3 rounded-xl border transition-colors ${
              done ? 'border-emerald-500/20 bg-emerald-500/5'
              : active ? 'border-brand-primary/30 bg-brand-primary/5'
              : 'border-app-border bg-app-surface'
            }`}
          >
            <div className="shrink-0 mt-0.5">
              {done ? <CheckCircle2 size={16} className="text-emerald-500" />
              : active ? <Loader2 size={16} className="text-brand-primary animate-spin" />
              : <Database size={16} className="text-app-subtle" />}
            </div>
            <div className="min-w-0">
              <div className={`text-[13px] font-medium ${done || active ? 'text-app-text' : 'text-app-subtle'}`}>
                {step.label}
              </div>
              <AnimatePresence mode="wait">
                {active && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="text-[11px] text-app-subtle mt-0.5">{step.detail}</div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
