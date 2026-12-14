import { motion } from 'framer-motion';
import { Table } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { PaperComparison, ResearchGap } from '../types';

export function PaperSummarySection({ comparison, gap }: { comparison: PaperComparison[]; gap: ResearchGap }) {
  return (
    <ResultSection index={8} title="Research Paper Summary" icon={<Table size={16} />} accent="indigo">
      <div className="overflow-x-auto -mx-2 px-2">
        <table className="w-full text-left text-[12px] min-w-[640px]">
          <thead>
            <tr className="border-b border-app-border">
              {['Paper', 'Approach', 'Dataset', 'Accuracy', 'Key Limitation'].map((h) => (
                <th key={h} className="py-2.5 px-3 font-semibold text-app-text whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {comparison.map((row, i) => (
              <motion.tr
                key={row.paper}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="border-b border-app-border hover:bg-app-surface-2 transition-colors"
              >
                <td className="py-3 px-3 font-medium text-app-text whitespace-nowrap">{row.paper}</td>
                <td className="py-3 px-3 text-app-muted">{row.approach}</td>
                <td className="py-3 px-3 text-app-muted">{row.dataset}</td>
                <td className="py-3 px-3 font-medium text-emerald-500 whitespace-nowrap">{row.accuracy}</td>
                <td className="py-3 px-3 text-rose-500/90">{row.limitation}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        <motion.div
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="rounded-2xl border border-app-border bg-rose-500/5 p-4"
        >
          <h4 className="text-sm font-semibold text-rose-500 mb-2.5">Consolidated Research Gap</h4>
          <ul className="space-y-2">
            {gap.unsolved.slice(0, 3).map((g) => (
              <li key={g} className="flex items-start gap-2 text-[12px] text-app-muted leading-snug">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-rose-500 shrink-0" /> {g}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="rounded-2xl border border-app-border bg-sky-500/5 p-4"
        >
          <h4 className="text-sm font-semibold text-sky-500 mb-2.5">Future Scope</h4>
          <ul className="space-y-2">
            {gap.opportunities.slice(0, 3).map((g) => (
              <li key={g} className="flex items-start gap-2 text-[12px] text-app-muted leading-snug">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-sky-500 shrink-0" /> {g}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </ResultSection>
  );
}
