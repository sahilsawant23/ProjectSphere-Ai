import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Sparkles, ExternalLink, FileText, Database, Code2, Cloud, GitBranch, AlertCircle, Target } from 'lucide-react';
import { useOnboarding } from '../store';
import { AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import type { ResearchResource } from '../types';

export function StepResearch() {
  const { research, generateResearch } = useOnboarding();

  if (!research) {
    return (
      <div>
        <StepHeader icon={<BookOpen size={20} />} title="AI Research Center" subtitle="Get AI-curated recommendations for IEEE papers, datasets, APIs, and frameworks." />
        <AISuggestionPanel items={AI_SUGGESTIONS.research} />
        <div className="flex flex-col items-center justify-center text-center py-16">
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-brand-primary/15 to-brand-accent/15 flex items-center justify-center mb-5">
            <BookOpen size={32} className="text-brand-primary" />
          </div>
          <h3 className="text-lg font-semibold font-display text-app-text">Discover research resources</h3>
          <p className="text-sm text-app-muted mt-1.5 max-w-md">
            The AI will recommend IEEE and Springer papers, GitHub projects, datasets, APIs, libraries, and frameworks — all matched to your project domain.
          </p>
          <button onClick={generateResearch} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white gradient-primary px-6 py-3 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
            <Sparkles size={16} /> Find Research Resources
          </button>
        </div>
      </div>
    );
  }

  const grouped = groupByType(research.resources);

  return (
    <div>
      <StepHeader icon={<BookOpen size={20} />} title="AI Research Center" subtitle="Curated resources matched to your project — read the top papers before finalizing your synopsis." />

      {/* Resources by type */}
      <div className="space-y-5 mt-6">
        {Object.entries(grouped).map(([type, items], gi) => (
          <motion.div key={type} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: gi * 0.1 }}>
            <h4 className="text-[13px] font-semibold text-app-text mb-2.5 flex items-center gap-2">
              {typeIcon(type)} {type} <span className="text-app-subtle font-normal">({items.length})</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {items.map((r) => <ResourceCard key={r.id} resource={r} />)}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Gap + Future scope */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-app-border bg-rose-500/5 p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <AlertCircle size={15} className="text-rose-500" />
            <h4 className="text-[13px] font-semibold text-rose-500">Research Gap</h4>
          </div>
          <ul className="space-y-2">
            {research.gap.map((g) => (
              <li key={g} className="flex items-start gap-2 text-[12px] text-app-muted leading-snug">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" /> {g}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="rounded-2xl border border-app-border bg-sky-500/5 p-4">
          <div className="flex items-center gap-2 mb-2.5">
            <Target size={15} className="text-sky-500" />
            <h4 className="text-[13px] font-semibold text-sky-500">Future Scope</h4>
          </div>
          <ul className="space-y-2">
            {research.futureScope.map((f) => (
              <li key={f} className="flex items-start gap-2 text-[12px] text-app-muted leading-snug">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" /> {f}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

function ResourceCard({ resource }: { resource: ResearchResource }) {
  return (
    <motion.div layout className="rounded-2xl border border-app-border bg-app-surface-2 p-4 hover:border-brand-primary/30 transition-colors">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h5 className="text-sm font-semibold text-app-text leading-snug">{resource.title}</h5>
        <span className="text-[10px] font-bold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full shrink-0">{resource.relevance}%</span>
      </div>
      <div className="text-[11px] text-app-subtle mb-2">{resource.source}</div>
      <p className="text-[12px] text-app-muted leading-relaxed mb-3">{resource.summary}</p>
      <a href={resource.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-primary hover:underline">
        Open resource <ExternalLink size={12} />
      </a>
    </motion.div>
  );
}

function typeIcon(type: string) {
  const icons: Record<string, React.ReactNode> = {
    IEEE: <FileText size={14} className="text-violet-500" />,
    Springer: <FileText size={14} className="text-sky-500" />,
    ACM: <FileText size={14} className="text-amber-500" />,
    GitHub: <GitBranch size={14} className="text-emerald-500" />,
    Dataset: <Database size={14} className="text-rose-500" />,
    API: <Cloud size={14} className="text-cyan-500" />,
    Library: <Code2 size={14} className="text-teal-500" />,
    Framework: <Code2 size={14} className="text-indigo-500" />,
  };
  return icons[type] ?? <FileText size={14} className="text-app-muted" />;
}

function groupByType(resources: ResearchResource[]): Record<string, ResearchResource[]> {
  return resources.reduce((acc, r) => {
    (acc[r.type] ??= []).push(r);
    return acc;
  }, {} as Record<string, ResearchResource[]>);
}
