import { motion } from 'framer-motion';
import { Sparkles, Eraser, Lightbulb, FileSearch } from 'lucide-react';
import type { AnalyzerPhase } from './types';

interface InputCardProps {
  idea: string;
  setIdea: (v: string) => void;
  onAnalyze: () => void;
  onClear: () => void;
  onExample: (text: string) => void;
  examples: string[];
  busy: boolean;
}

export function InputCard({ idea, setIdea, onAnalyze, onClear, onExample, examples, busy }: InputCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative rounded-3xl border border-app-border bg-app-surface shadow-soft overflow-hidden"
    >
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 h-48 w-48 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="relative p-6 sm:p-8">
        <div className="flex items-center gap-2.5 mb-1">
          <FileSearch size={18} className="text-brand-primary" />
          <label htmlFor="idea-input" className="text-sm font-semibold text-app-text">Describe your project idea</label>
        </div>
        <p className="text-xs text-app-subtle mb-4">The more detail you give, the more accurate the gap analysis.</p>

        <textarea
          id="idea-input"
          value={idea}
          onChange={(e) => setIdea(e.target.value)}
          disabled={busy}
          rows={4}
          placeholder="Describe your project idea in detail..."
          className="w-full resize-none rounded-2xl bg-app-surface-2 border border-app-border p-4 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15 transition-all disabled:opacity-60"
        />

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4">
          <button
            onClick={onAnalyze}
            disabled={busy || !idea.trim()}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium text-white gradient-primary px-5 py-2.5 rounded-xl shadow-glow hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles size={16} /> Analyze Idea
          </button>
          <button
            onClick={onClear}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 text-sm font-medium border border-app-border bg-app-surface text-app-text px-5 py-2.5 rounded-xl hover:bg-app-surface-2 transition-colors disabled:opacity-40"
          >
            <Eraser size={16} /> Clear
          </button>
        </div>

        <div className="mt-6 pt-5 border-t border-app-border">
          <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-app-subtle mb-3">
            <Lightbulb size={13} className="text-amber-500" /> Example ideas
          </div>
          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex}
                onClick={() => onExample(ex)}
                disabled={busy}
                className="text-[12px] px-3 py-1.5 rounded-xl bg-app-surface-2 border border-app-border text-app-muted hover:text-brand-primary hover:border-brand-primary/30 transition-colors text-left disabled:opacity-40"
              >
                {ex}
              </button>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function LoadingSequence({ phase }: { phase: AnalyzerPhase }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="rounded-3xl border border-app-border bg-app-surface shadow-soft p-6 sm:p-8"
    >
      <div className="flex flex-col items-center text-center py-6">
        <ScannerAnimation />
        <motion.h3
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="text-lg font-semibold font-display text-app-text mt-5"
        >
          Analyzing your idea
        </motion.h3>
        <p className="text-sm text-app-muted mt-1 max-w-md">
          Searching academic databases, comparing methodologies, and identifying research gaps.
        </p>
      </div>
    </motion.div>
  );
}

function ScannerAnimation() {
  return (
    <div className="relative h-20 w-20">
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-brand-primary/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-primary"
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        className="absolute inset-3 rounded-full border-2 border-transparent border-b-brand-accent"
        animate={{ rotate: -360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <Sparkles size={22} className="text-brand-primary" />
      </div>
    </div>
  );
}
