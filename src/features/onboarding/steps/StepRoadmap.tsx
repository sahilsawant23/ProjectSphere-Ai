import { motion, AnimatePresence } from 'framer-motion';
import { Route, Sparkles, Calendar, KanbanSquare, BarChart3, ArrowUp, ArrowDown, Check } from 'lucide-react';
import { useOnboarding } from '../store';
import { AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import type { RoadmapView } from '../types';

export function StepRoadmap() {
  const { roadmap, generateRoadmap, setRoadmapView, reorderMilestone } = useOnboarding();

  if (roadmap.milestones.length === 0) {
    return (
      <div>
        <StepHeader icon={<Route size={20} />} title="AI Roadmap Generator" subtitle="Automatically generate your project timeline, sprints, milestones, and weekly tasks." />
        <AISuggestionPanel items={AI_SUGGESTIONS.roadmap} />
        <div className="flex flex-col items-center justify-center text-center py-16">
          <div className="h-20 w-20 rounded-3xl bg-gradient-to-br from-brand-primary/15 to-brand-accent/15 flex items-center justify-center mb-5">
            <Route size={32} className="text-brand-primary" />
          </div>
          <h3 className="text-lg font-semibold font-display text-app-text">Generate your roadmap</h3>
          <p className="text-sm text-app-muted mt-1.5 max-w-md">
            The AI will create a complete 14-week timeline with sprints, milestones, dependencies, and weekly tasks — all editable.
          </p>
          <button onClick={generateRoadmap} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white gradient-primary px-6 py-3 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
            <Sparkles size={16} /> Generate Roadmap
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <StepHeader icon={<Route size={20} />} title="AI Roadmap Generator" subtitle="Your project timeline is ready — switch views, reorder tasks, and adjust dependencies." />

      <div className="flex items-center justify-between mb-4">
        <div className="text-[12px] text-app-subtle">{roadmap.milestones.length} milestones · 14 weeks</div>
        <div className="flex gap-1.5 rounded-xl border border-app-border bg-app-surface-2 p-1">
          {(['gantt', 'kanban', 'calendar'] as RoadmapView['view'][]).map((v) => {
            const Icon = v === 'gantt' ? BarChart3 : v === 'kanban' ? KanbanSquare : Calendar;
            return (
              <button
                key={v}
                onClick={() => setRoadmapView(v)}
                className={`flex items-center gap-1.5 text-[12px] font-medium px-3 py-1.5 rounded-lg transition-colors capitalize ${roadmap.view === v ? 'bg-brand-primary text-white' : 'text-app-muted hover:text-app-text'}`}
              >
                <Icon size={13} /> {v}
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={roadmap.view} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {roadmap.view === 'gantt' && <GanttView milestones={roadmap.milestones} onReorder={reorderMilestone} />}
          {roadmap.view === 'kanban' && <KanbanView milestones={roadmap.milestones} />}
          {roadmap.view === 'calendar' && <CalendarView milestones={roadmap.milestones} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function GanttView({ milestones, onReorder }: { milestones: RoadmapView['milestones']; onReorder: (id: string, dir: 'up' | 'down') => void }) {
  return (
    <div className="space-y-2">
      {milestones.map((m, i) => (
        <motion.div key={m.id} layout className="flex items-center gap-3 rounded-xl border border-app-border bg-app-surface-2 p-3">
          <div className="flex flex-col gap-0.5 shrink-0">
            <button onClick={() => onReorder(m.id, 'up')} disabled={i === 0} className="text-app-subtle hover:text-brand-primary disabled:opacity-30 transition-colors"><ArrowUp size={12} /></button>
            <button onClick={() => onReorder(m.id, 'down')} disabled={i === milestones.length - 1} className="text-app-subtle hover:text-brand-primary disabled:opacity-30 transition-colors"><ArrowDown size={12} /></button>
          </div>
          <div className="w-20 shrink-0 text-[11px] font-medium text-brand-primary">{m.week}</div>
          <div className="w-40 shrink-0">
            <div className="text-[13px] font-medium text-app-text">{m.title}</div>
            <div className="text-[10px] text-app-subtle">{m.tasks.length} tasks</div>
          </div>
          <div className="flex-1 relative h-7 bg-app-surface rounded-lg overflow-hidden">
            <motion.div
              className="absolute inset-y-0 left-0 gradient-primary rounded-lg flex items-center px-2"
              initial={{ width: 0 }}
              animate={{ width: `${100 / milestones.length}%` }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <span className="text-[10px] text-white font-medium truncate">{m.title}</span>
            </motion.div>
          </div>
          {m.dependencies.length > 0 && (
            <div className="text-[10px] text-app-subtle shrink-0 hidden sm:block">
              depends: {m.dependencies.join(', ')}
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

function KanbanView({ milestones }: { milestones: RoadmapView['milestones'] }) {
  const cols = [
    { id: 'todo', label: 'To Do', color: 'border-app-border' },
    { id: 'active', label: 'In Progress', color: 'border-sky-500/30' },
    { id: 'done', label: 'Done', color: 'border-emerald-500/30' },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {cols.map((col) => {
        const items = milestones.filter((m) => m.status === col.id || (col.id === 'todo' && m.status === 'todo'));
        return (
          <div key={col.id} className={`rounded-2xl border ${col.color} bg-app-surface-2 p-3 min-h-[200px]`}>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[13px] font-semibold text-app-text">{col.label}</span>
              <span className="text-[11px] text-app-subtle">{items.length}</span>
            </div>
            <div className="space-y-2">
              {items.map((m) => (
                <div key={m.id} className="rounded-xl bg-app-surface border border-app-border p-3">
                  <div className="text-[12px] font-medium text-app-text">{m.title}</div>
                  <div className="text-[10px] text-brand-primary mt-0.5">{m.week}</div>
                  <div className="flex flex-wrap gap-1 mt-2">
                    {m.tasks.slice(0, 2).map((t) => <span key={t} className="text-[9px] px-1.5 py-0.5 rounded bg-app-surface-2 text-app-subtle">{t}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function CalendarView({ milestones }: { milestones: RoadmapView['milestones'] }) {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  return (
    <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
      <div className="grid grid-cols-7 gap-1.5 mb-2">
        {days.map((d) => <div key={d} className="text-center text-[11px] font-medium text-app-subtle py-1">{d}</div>)}
      </div>
      <div className="grid grid-cols-7 gap-1.5">
        {Array.from({ length: 14 * 7 }).map((_, i) => {
          const weekIdx = Math.floor(i / 7);
          const milestone = milestones[weekIdx];
          const isStart = i % 7 === 0;
          return (
            <div key={i} className="aspect-square rounded-lg border border-app-border bg-app-surface p-1 text-[9px]">
              {isStart && milestone && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: weekIdx * 0.05 }}
                  className="h-full rounded bg-brand-primary/15 text-brand-primary px-1 py-0.5 truncate font-medium"
                >
                  {milestone.title}
                </motion.div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
