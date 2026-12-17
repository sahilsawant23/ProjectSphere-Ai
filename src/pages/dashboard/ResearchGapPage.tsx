import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ScanSearch, Sparkles, RotateCcw, Download, ShieldAlert, Check } from 'lucide-react';
import { Badge } from '@/components/ui';
import { InputCard, LoadingSequence } from '@/features/analyzer/InputCard';
import { PhaseTracker } from '@/features/analyzer/PhaseTracker';
import { AnalyzerSkeleton } from '@/features/analyzer/LoadingSkeleton';
import { analyzeIdea, getExampleIdeas, LOADING_STEPS } from '@/features/analyzer/api';
import type { AnalyzerResult, AnalyzerPhase } from '@/features/analyzer/types';
import { SimilarPapersSection } from '@/features/analyzer/sections/SimilarPapersSection';
import { ResearchGapSection } from '@/features/analyzer/sections/ResearchGapSection';
import { NovelFeaturesSection } from '@/features/analyzer/sections/NovelFeaturesSection';
import { InnovationScoreSection } from '@/features/analyzer/sections/InnovationScoreSection';
import { TechStackSection } from '@/features/analyzer/sections/TechStackSection';
import { TimelineSection } from '@/features/analyzer/sections/TimelineSection';
import { DifficultySection } from '@/features/analyzer/sections/DifficultySection';
import { PaperSummarySection } from '@/features/analyzer/sections/PaperSummarySection';
import { PatentSection } from '@/features/analyzer/sections/PatentSection';
import { RecommendationsSection } from '@/features/analyzer/sections/RecommendationsSection';

export function ResearchGapPage() {
  const [idea, setIdea] = useState('');
  const [phase, setPhase] = useState<AnalyzerPhase>('idle');
  const [result, setResult] = useState<AnalyzerResult | null>(null);
  const [customNotes, setCustomNotes] = useState('');
  const [exported, setExported] = useState(false);
  const examples = getExampleIdeas();

  const handleExportReport = () => {
    if (!result) return;
    const lines = [
      '# ProjectSphere Research Gap Analysis Summary (Guided Heuristic)',
      '',
      `## Idea / Problem Prompt`,
      idea,
      '',
      `## Identified Unsolved Research Gaps`,
      ...result.gap.unsolved.map((u) => `- ${u}`),
      '',
      `## Opportunities`,
      ...result.gap.opportunities.map((o) => `- ${o}`),
      '',
      `## Faculty / Student Validation Notes`,
      customNotes || '(No additional notes added)',
      '',
      '> Disclaimer: Generated for brainstorming and planning guidance. Validate citations, DOIs, and originality against peer-reviewed databases.',
    ].join('\n');
    const blob = new Blob([lines], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'projectsphere-research-gap-summary.md';
    a.click();
    URL.revokeObjectURL(url);
    setExported(true);
    setTimeout(() => setExported(false), 2500);
  };

  const busy = phase !== 'idle' && phase !== 'done';

  const handleAnalyze = async () => {
    if (!idea.trim() || busy) return;
    setResult(null);
    setPhase('search-ieee');
    const res = await analyzeIdea(idea, setPhase);
    setResult(res);
  };

  const handleClear = () => {
    setIdea('');
    setResult(null);
    setPhase('idle');
  };

  const handleExample = (text: string) => {
    setIdea(text);
    setResult(null);
    setPhase('idle');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2.5 mb-1">
          <ScanSearch size={22} className="text-brand-primary" />
          <h2 className="text-2xl font-semibold font-display tracking-tight">Research Gap Analyzer</h2>
          <Badge color="sky">Heuristic Studio</Badge>
        </div>
        <p className="text-app-muted text-sm">Decompose your problem statement to identify literature gaps, limitations, and scope refinements.</p>
      </div>

      {/* Input */}
      <InputCard
        idea={idea}
        setIdea={setIdea}
        onAnalyze={handleAnalyze}
        onClear={handleClear}
        onExample={handleExample}
        examples={examples}
        busy={busy}
      />

      {/* Loading + phase tracker */}
      <AnimatePresence mode="wait">
        {busy && (
          <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-4">
            <LoadingSequence phase={phase} />
            <PhaseTracker steps={LOADING_STEPS} phase={phase} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Results */}
      <AnimatePresence mode="wait">
        {result && phase === 'done' && !busy && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            {/* Result summary bar */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-brand-primary/20 bg-gradient-to-r from-brand-primary/5 to-brand-accent/5 p-4"
            >
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center text-white shrink-0">
                  <Sparkles size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-app-text">Analysis complete</div>
                  <div className="text-[12px] text-app-subtle">Analyzed {result.papers.length} papers · {result.score.categories.length} innovation dimensions</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleExportReport}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium border border-app-border bg-app-surface text-app-text px-3.5 py-2 rounded-xl hover:bg-app-surface-2 transition-colors"
                >
                  {exported ? <Check size={14} className="text-emerald-600" /> : <Download size={14} />}
                  {exported ? 'Exported .md' : 'Export report'}
                </button>
                <button
                  onClick={handleClear}
                  className="inline-flex items-center gap-1.5 text-[13px] font-medium text-white gradient-primary px-3.5 py-2 rounded-xl hover:opacity-90 transition-opacity"
                >
                  <RotateCcw size={14} /> New analysis
                </button>
              </div>
            </motion.div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex flex-col gap-2 text-xs text-amber-900">
              <div className="flex items-start gap-2">
                <ShieldAlert size={16} className="text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Academic Integrity Notice:</strong> Output below is a Stage I guided heuristic structure — not verified bibliographic proof. Always inspect primary IEEE/ACM/Scopus papers and edit your own validation notes below before submission.
                </span>
              </div>
              <textarea
                value={customNotes}
                onChange={(e) => setCustomNotes(e.target.value)}
                rows={2}
                placeholder="Edit / add your validated literature notes or refined objectives before exporting..."
                className="w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
              />
            </div>

            <SimilarPapersSection papers={result.papers} />
            <ResearchGapSection gap={result.gap} />
            <NovelFeaturesSection features={result.features} />
            <InnovationScoreSection score={result.score} />
            <TechStackSection tech={result.tech} />
            <TimelineSection timeline={result.timeline} />
            <DifficultySection difficulty={result.difficulty} />
            <PaperSummarySection comparison={result.comparison} gap={result.gap} />
            <PatentSection patent={result.patent} />
            <RecommendationsSection recommendations={result.recommendations} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Initial empty state */}
      <AnimatePresence>
        {phase === 'idle' && !result && (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center text-center py-16"
          >
            <div className="h-16 w-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center mb-4">
              <ScanSearch size={28} className="text-brand-primary" />
            </div>
            <h3 className="text-lg font-semibold font-display text-app-text">Ready to analyze your idea</h3>
            <p className="text-sm text-app-muted mt-1.5 max-w-md">
              Describe your project idea above to generate a structured research-gap framework, methodology outline, and tech-stack recommendation guide.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-8 max-w-md w-full">
              {[
                { label: 'Analysis stages', value: '6' },
                { label: 'Gap dimensions', value: '5' },
                { label: 'Score categories', value: '6' },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-app-border bg-app-surface p-3">
                  <div className="text-lg font-bold font-display gradient-text">{s.value}</div>
                  <div className="text-[11px] text-app-subtle mt-0.5">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
