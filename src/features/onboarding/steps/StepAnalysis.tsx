import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Lightbulb, ShieldCheck, DollarSign, Clock, AlertTriangle, TrendingUp, Loader2, CheckCircle2 } from 'lucide-react';
import { useOnboarding } from '../store';
import { ANALYSIS_PHASES } from '../data';
import { StepHeader, ScoreRing } from '../components';
import type { AnalysisPhase } from '../types';

export function StepAnalysis() {
  const { analysis, analysisPhase, runAnalysis } = useOnboarding();
  const [running, setRunning] = useState(false);

  const handleRun = async () => {
    setRunning(true);
    await runAnalysis(() => {});
    setRunning(false);
  };

  if (!analysis && !running) {
    return (
      <div>
        <StepHeader icon={<Sparkles size={20} />} title="Project Analysis" subtitle="AI will score your idea against millions of papers and patent databases." />
        <div className="flex flex-col items-center justify-center text-center py-16">
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-brand-primary/15 to-brand-accent/15 flex items-center justify-center mb-5">
            <Sparkles size={32} className="text-brand-primary" />
          </div>
          <h3 className="text-lg font-semibold font-display text-app-text">Ready to analyze</h3>
          <p className="text-sm text-app-muted mt-1.5 max-w-md">
            Click below to run the full AI analysis — it searches similar projects, analyzes research papers, checks patent similarity, and estimates your timeline.
          </p>
          <button
            onClick={handleRun}
            className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white gradient-primary px-6 py-3 rounded-xl shadow-glow hover:opacity-90 transition-opacity"
          >
            <Sparkles size={16} /> Analyze Project
          </button>
        </div>
      </div>
    );
  }

  if (running && analysisPhase !== 'done') {
    return (
      <div>
        <StepHeader icon={<Sparkles size={20} />} title="Project Analysis" subtitle="AI is analyzing your project in real-time..." />
        <AnalysisLoader phase={analysisPhase} />
      </div>
    );
  }

  if (!analysis) return null;

  return (
    <div>
      <StepHeader icon={<Sparkles size={20} />} title="Project Analysis" subtitle="Your project has been analyzed. Review the scores below." />

      <div className="flex items-center gap-2 mb-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
        <CheckCircle2 size={16} className="text-emerald-500" />
        <span className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400">Analysis complete — all scores calculated against 11M+ papers and 2.3M patents.</span>
      </div>

      {/* Top score rings */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <ScoreCard label="Innovation" value={analysis.innovationScore} icon={Sparkles} color="violet" />
        <ScoreCard label="Complexity" value={analysis.complexityScore} icon={TrendingUp} color="sky" />
        <ScoreCard label="Commercial" value={analysis.commercialPotential} icon={DollarSign} color="emerald" />
        <ScoreCard label="Patent" value={analysis.patentPotential} icon={ShieldCheck} color="amber" />
      </div>

      {/* Main rings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-5 flex flex-col items-center">
          <ScoreRing value={analysis.successProbability} label="Success Probability" size={140} gradientId="successGrad" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-5 flex flex-col items-center">
          <ScoreRing value={analysis.riskScore} label="Risk Score" size={140} gradientId="riskGrad" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-5">
          <h4 className="text-[13px] font-semibold text-app-text mb-3">Analysis Summary</h4>
          <div className="space-y-2.5">
            <SummaryRow icon={TrendingUp} label="Difficulty" value={analysis.difficulty} color="text-amber-500" />
            <SummaryRow icon={DollarSign} label="Estimated Cost" value={analysis.estimatedCost} color="text-emerald-500" />
            <SummaryRow icon={Clock} label="Expected Timeline" value={analysis.expectedTimeline} color="text-sky-500" />
            <SummaryRow icon={AlertTriangle} label="Risk Level" value={analysis.riskLevel} color="text-rose-500" />
          </div>
        </motion.div>
      </div>

      {/* Research gap */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-5">
        <div className="flex items-center gap-2 mb-2">
          <Lightbulb size={15} className="text-brand-primary" />
          <h4 className="text-[13px] font-semibold text-app-text">Research Gap Identified</h4>
        </div>
        <p className="text-[13px] text-app-muted leading-relaxed">{analysis.researchGap}</p>
      </motion.div>
    </div>
  );
}

function AnalysisLoader({ phase }: { phase: AnalysisPhase }) {
  return (
    <div className="flex flex-col items-center py-10">
      <ScannerRing />
      <h3 className="text-lg font-semibold font-display text-app-text mt-6">Analyzing your project</h3>
      <p className="text-sm text-app-muted mt-1">This takes about 5 seconds...</p>

      <div className="w-full max-w-md mt-8 space-y-2">
        {ANALYSIS_PHASES.map((p, i) => {
          const activeIdx = ANALYSIS_PHASES.findIndex((s) => s.id === phase);
          const done = activeIdx > i || phase === 'done';
          const active = activeIdx === i;
          return (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}
              className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${done ? 'border-emerald-500/20 bg-emerald-500/5' : active ? 'border-brand-primary/30 bg-brand-primary/5' : 'border-app-border bg-app-surface'}`}
            >
              {done ? <CheckCircle2 size={16} className="text-emerald-500" />
              : active ? <Loader2 size={16} className="text-brand-primary animate-spin" />
              : <div className="h-4 w-4 rounded-full border-2 border-app-border" />}
              <span className={`text-[13px] ${done || active ? 'text-app-text' : 'text-app-subtle'}`}>{p.label}...</span>
              {active && <motion.span className="ml-auto text-[11px] text-brand-primary" animate={{ opacity: [0.5, 1, 0.5] }} transition={{ duration: 1.2, repeat: Infinity }}>working</motion.span>}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

function ScannerRing() {
  return (
    <div className="relative h-24 w-24">
      <motion.div className="absolute inset-0 rounded-full border-2 border-brand-primary/20" animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="absolute inset-0 rounded-full border-2 border-transparent border-t-brand-primary" animate={{ rotate: 360 }} transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }} />
      <motion.div className="absolute inset-3 rounded-full border-2 border-transparent border-b-brand-accent" animate={{ rotate: -360 }} transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }} />
      <div className="absolute inset-0 flex items-center justify-center"><Sparkles size={26} className="text-brand-primary" /></div>
    </div>
  );
}

function ScoreCard({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ElementType; color: string }) {
  const bg = { violet: 'bg-violet-500/10 text-violet-500', sky: 'bg-sky-500/10 text-sky-500', emerald: 'bg-emerald-500/10 text-emerald-500', amber: 'bg-amber-500/10 text-amber-500' };
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center mb-3 ${bg[color as keyof typeof bg]}`}><Icon size={17} /></div>
      <div className="flex items-end gap-1">
        <span className="text-2xl font-bold font-display text-app-text">{value}</span>
        <span className="text-[12px] text-app-subtle mb-1">/100</span>
      </div>
      <div className="text-[11px] text-app-subtle mt-0.5">{label}</div>
      <div className="h-1.5 bg-app-surface rounded-full overflow-hidden mt-2.5">
        <motion.div className="h-full rounded-full" style={{ background: value >= 80 ? '#10b981' : value >= 60 ? '#0ea5e9' : '#f59e0b' }} initial={{ width: 0 }} animate={{ width: `${value}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
      </div>
    </motion.div>
  );
}

function SummaryRow({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: string; color: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon size={14} className={color} />
      <span className="text-[12px] text-app-subtle">{label}</span>
      <span className="text-[13px] font-medium text-app-text ml-auto">{value}</span>
    </div>
  );
}
