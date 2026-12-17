import { Sparkles, Eraser, Lightbulb, FileSearch, Loader2 } from 'lucide-react';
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
    <div className="relative rounded-lg border border-app-border bg-app-surface overflow-hidden">
      <div className="relative p-6 sm:p-7">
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
          className="w-full resize-none rounded-md bg-app-surface-2 border border-app-border p-4 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary transition-colors disabled:opacity-60"
        />

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 mt-4">
          <button
            onClick={onAnalyze}
            disabled={busy || !idea.trim()}
            className="inline-flex items-center justify-center gap-2 text-xs font-semibold text-white dark:text-[#0F1114] bg-brand-primary hover:bg-brand-600 px-4 py-2.5 rounded-md transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles size={15} /> Analyze Idea
          </button>
          <button
            onClick={onClear}
            disabled={busy}
            className="inline-flex items-center justify-center gap-2 text-xs font-medium border border-app-border bg-app-surface text-app-text px-4 py-2.5 rounded-md hover:bg-app-surface-2 transition-colors disabled:opacity-40"
          >
            <Eraser size={15} /> Clear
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
    </div>
  );
}

export function LoadingSequence({ phase }: { phase: AnalyzerPhase }) {
  void phase;
  return (
    <div className="rounded-lg border border-app-border bg-app-surface p-6 sm:p-8">
      <div className="flex flex-col items-center text-center py-4">
        <Loader2 size={22} className="text-brand-primary animate-spin" />
        <h3 className="text-base font-semibold font-display text-app-text mt-4">
          Analyzing your project scope
        </h3>
        <p className="text-xs text-app-muted mt-1 max-w-md">
          Structuring problem framing, comparing related approaches, and drafting research gaps.
        </p>
      </div>
    </div>
  );
}
