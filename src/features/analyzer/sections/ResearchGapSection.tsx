import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Wrench, Target } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { ResearchGap } from '../types';

export function ResearchGapSection({ gap }: { gap: ResearchGap }) {
  const blocks = [
    { title: 'Already Solved', icon: CheckCircle2, color: 'emerald', items: gap.solved },
    { title: 'Still Unsolved', icon: AlertCircle, color: 'rose', items: gap.unsolved },
    { title: 'Missing Technologies', icon: Wrench, color: 'amber', items: gap.missingTech },
    { title: 'Future Opportunities', icon: Target, color: 'sky', items: gap.opportunities },
  ];

  return (
    <ResultSection index={2} title="Research Gap Analysis" icon={<Target size={16} />} accent="emerald">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {blocks.map((b, i) => (
          <motion.div
            key={b.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <b.icon size={16} className={colorFor(b.color)} />
              <h4 className="text-sm font-semibold text-app-text">{b.title}</h4>
              <span className={`ml-auto text-[11px] font-medium ${colorFor(b.color)}`}>{b.items.length}</span>
            </div>
            <ul className="space-y-2">
              {b.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[13px] text-app-muted leading-snug">
                  <span className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${dotFor(b.color)}`} />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </ResultSection>
  );
}

function colorFor(c: string) {
  const m: Record<string, string> = { emerald: 'text-emerald-500', rose: 'text-rose-500', amber: 'text-amber-500', sky: 'text-sky-500' };
  return m[c] ?? 'text-app-muted';
}
function dotFor(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500', rose: 'bg-rose-500', amber: 'bg-amber-500', sky: 'bg-sky-500' };
  return m[c] ?? 'bg-app-subtle';
}
