import { motion } from 'framer-motion';
import { Brain, ArrowRight } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import { analyzerIcon } from '../iconMap';
import type { AIRecommendation } from '../types';

export function RecommendationsSection({ recommendations }: { recommendations: AIRecommendation[] }) {
  return (
    <ResultSection index={10} title="AI Recommendations" icon={<Brain size={16} />} accent="rose">
      <div className="space-y-2.5">
        {recommendations.map((rec, i) => {
          const Icon = analyzerIcon(rec.icon);
          return (
            <motion.div
              key={rec.id}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group flex items-start gap-3.5 rounded-2xl border border-app-border bg-app-surface-2 p-4 hover:border-rose-500/30 transition-colors"
            >
              <div className="h-10 w-10 rounded-xl bg-rose-500/10 text-rose-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-sm font-semibold text-app-text">{rec.title}</h4>
                  <span className={`text-[10px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${impactBadge(rec.impact)}`}>
                    {rec.impact} impact
                  </span>
                </div>
                <p className="text-[12px] text-app-muted mt-1.5 leading-relaxed">{rec.detail}</p>
              </div>
              <ArrowRight size={16} className="text-app-subtle opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
            </motion.div>
          );
        })}
      </div>
    </ResultSection>
  );
}

function impactBadge(impact: string) {
  const m: Record<string, string> = {
    high: 'bg-rose-500/10 text-rose-500 border border-rose-500/20',
    medium: 'bg-amber-500/10 text-amber-500 border border-amber-500/20',
    low: 'bg-sky-500/10 text-sky-500 border border-sky-500/20',
  };
  return m[impact] ?? m.low;
}
