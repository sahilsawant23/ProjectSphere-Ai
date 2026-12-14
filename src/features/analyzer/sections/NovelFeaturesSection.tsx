import { motion } from 'framer-motion';
import { Lightbulb } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import { analyzerIcon } from '../iconMap';
import type { NovelFeature } from '../types';

export function NovelFeaturesSection({ features }: { features: NovelFeature[] }) {
  return (
    <ResultSection index={3} title="Novel Feature Suggestions" icon={<Lightbulb size={16} />} accent="amber">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {features.map((f, i) => {
          const Icon = analyzerIcon(f.icon);
          return (
            <motion.div
              key={f.id}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="rounded-2xl border border-app-border bg-app-surface-2 p-4 hover:border-amber-500/30 transition-colors"
            >
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center shrink-0">
                  <Icon size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-semibold text-app-text">{f.name}</h4>
                    <span className="text-[11px] font-bold text-amber-500 shrink-0">{f.innovation}%</span>
                  </div>
                  <p className="text-[12px] text-app-muted mt-1.5 leading-relaxed">{f.rationale}</p>
                  <div className="mt-2.5 h-1.5 bg-app-surface rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-amber-500 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${f.innovation}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </ResultSection>
  );
}
