import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import { analyzerIcon } from '../iconMap';
import type { TechRecommendation } from '../types';

export function TechStackSection({ tech }: { tech: TechRecommendation[] }) {
  return (
    <ResultSection index={5} title="Technology Recommendations" icon={<Layers size={16} />} accent="teal">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {tech.map((cat, i) => {
          const Icon = analyzerIcon(cat.icon);
          return (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="h-8 w-8 rounded-lg bg-teal-500/10 text-teal-500 flex items-center justify-center">
                  <Icon size={15} />
                </div>
                <h4 className="text-sm font-semibold text-app-text">{cat.category}</h4>
              </div>
              <div className="space-y-2.5">
                {cat.picks.map((pick) => (
                  <div key={pick.name} className="rounded-xl bg-app-surface border border-app-border p-2.5">
                    <div className="text-[13px] font-medium text-app-text">{pick.name}</div>
                    <p className="text-[11px] text-app-subtle mt-1 leading-relaxed">{pick.reason}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </ResultSection>
  );
}
