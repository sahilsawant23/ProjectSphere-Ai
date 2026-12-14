import { motion } from 'framer-motion';
import { CalendarClock, Check } from 'lucide-react';
import { ResultSection } from '../ResultSection';
import type { TimelinePhase } from '../types';

export function TimelineSection({ timeline }: { timeline: TimelinePhase[] }) {
  return (
    <ResultSection index={6} title="Project Timeline & Roadmap" icon={<CalendarClock size={16} />} accent="sky">
      <div className="relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-app-border" />
        <div className="space-y-4">
          {timeline.map((phase, i) => (
            <motion.div
              key={phase.week}
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="relative pl-8"
            >
              <div className="absolute left-0 top-1 h-4 w-4 rounded-full border-2 border-brand-primary bg-app-surface flex items-center justify-center">
                <div className="h-1.5 w-1.5 rounded-full bg-brand-primary" />
              </div>
              <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h4 className="text-sm font-semibold text-app-text">{phase.title}</h4>
                  <span className="text-[11px] font-medium text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full shrink-0">
                    {phase.week}
                  </span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1">
                  {phase.tasks.map((task) => (
                    <span key={task} className="text-[12px] text-app-muted flex items-center gap-1.5">
                      <Check size={12} className="text-emerald-500 shrink-0" /> {task}
                    </span>
                  ))}
                </div>
                <div className="text-[11px] text-app-subtle mt-2 pt-2 border-t border-app-border">
                  Duration: {phase.duration}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </ResultSection>
  );
}
