import { motion } from 'framer-motion';
import { FileText, ExternalLink, Quote } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import { Badge } from '@/components/ui';
import type { ResearchPaper } from '../types';

export function SimilarPapersSection({ papers }: { papers: ResearchPaper[] }) {
  return (
    <ResultSection index={1} title="Similar Research Papers" icon={<FileText size={16} />} accent="sky">
      <div className="space-y-3">
        {papers.map((paper, i) => (
          <motion.div
            key={paper.id}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07 }}
            className="group rounded-2xl border border-app-border bg-app-surface-2 p-4 hover:border-app-border-strong transition-colors"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-app-text leading-snug">{paper.title}</h4>
                <p className="text-[12px] text-app-subtle mt-1">{paper.authors} · {paper.year} · {paper.venue}</p>
              </div>
              <SimilarityRing value={paper.similarity} />
            </div>
            <p className="text-[13px] text-app-muted leading-relaxed mb-3">{paper.summary}</p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1">
                {paper.solvedAspects.map((s) => (
                  <span key={s} className="text-[10px] px-2 py-0.5 rounded-md bg-app-surface border border-app-border text-app-subtle">
                    {s}
                  </span>
                ))}
              </div>
              <Badge color="slate" className="ml-auto">
                <Quote size={11} /> {paper.citations} citations
              </Badge>
              <a
                href={paper.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[12px] font-medium text-brand-primary hover:underline"
              >
                View Paper <ExternalLink size={12} />
              </a>
            </div>
          </motion.div>
        ))}
      </div>
    </ResultSection>
  );
}

function SimilarityRing({ value }: { value: number }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const color = value >= 80 ? '#f43f5e' : value >= 70 ? '#f59e0b' : '#10b981';
  return (
    <div className="relative h-12 w-12 shrink-0">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 44 44">
        <circle cx="22" cy="22" r={r} fill="none" stroke="rgb(var(--border))" strokeWidth="3.5" />
        <motion.circle
          cx="22" cy="22" r={r} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          whileInView={{ strokeDashoffset: circ - (circ * value / 100) }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center text-[11px] font-bold" style={{ color }}>
        {value}%
      </div>
    </div>
  );
}
