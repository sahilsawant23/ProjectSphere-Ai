import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare, Calendar as Cal, Flag } from 'lucide-react';
import { kanbanColumns } from '@/data/dashboard';
import type { KanbanCard } from '@/types';

export function KanbanPage() {
  const [columns, setColumns] = useState(kanbanColumns);
  const [dragging, setDragging] = useState<string | null>(null);

  const onDrop = (colId: string) => {
    if (!dragging) return;
    setColumns((prev) => {
      const next = prev.map((c) => ({ ...c, cards: [...c.cards] }));
      let card: KanbanCard | undefined;
      for (const col of next) {
        const idx = col.cards.findIndex((c) => c.id === dragging);
        if (idx > -1) { card = col.cards.splice(idx, 1)[0]; break; }
      }
      if (card) {
        const target = next.find((c) => c.id === colId);
        target?.cards.unshift(card);
      }
      return next;
    });
    setDragging(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Kanban Board</h2>
          <p className="text-app-muted text-sm">NeuralDoc AI · Sprint 7 · Drag cards to update status</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
          <Plus size={15} /> New task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => (
          <div
            key={col.id}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(col.id)}
            className="bg-app-subtle/50 rounded-2xl border border-app-border p-3 min-h-[200px]"
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: col.color }} />
                <span className="text-sm font-semibold text-app-text">{col.title}</span>
                <span className="text-[11px] text-app-subtle bg-app-surface-2 px-1.5 py-0.5 rounded-full">{col.cards.length}</span>
              </div>
            </div>
            <div className="space-y-2.5">
              <AnimatePresence>
                {col.cards.map((card) => (
                  <motion.div
                    key={card.id}
                    layout
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    draggable
                    onDragStart={() => setDragging(card.id)}
                    onDragEnd={() => setDragging(null)}
                    whileDrag={{ scale: 1.04, cursor: 'grabbing' }}
                    className={`bg-app-surface border border-app-border rounded-xl p-3.5 shadow-soft cursor-grab hover:border-app-border-strong transition-colors ${dragging === card.id ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[13px] font-medium text-app-text leading-snug">{card.title}</span>
                      <Flag size={12} className={priorityColor(card.priority)} />
                    </div>
                    {card.progress > 0 && card.progress < 100 && (
                      <div className="h-1.5 bg-app-surface-2 rounded-full overflow-hidden mb-2.5">
                        <div className="h-full gradient-primary rounded-full" style={{ width: `${card.progress}%` }} />
                      </div>
                    )}
                    <div className="flex flex-wrap gap-1 mb-2.5">
                      {card.tags.map((t) => (
                        <span key={t} className="text-[10px] px-1.5 py-0.5 rounded bg-app-surface-2 text-app-subtle border border-app-border">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-app-subtle">
                      <div className="flex items-center gap-1"><Cal size={11} /> {card.due}</div>
                      <div className="flex items-center gap-2">
                        <span className="flex items-center gap-0.5"><MessageSquare size={11} /> {card.comments}</span>
                        <div className="flex -space-x-1.5">
                          {card.assignees.map((a) => (
                            <span key={a} className="h-5 w-5 rounded-full bg-brand-primary/20 border border-app-surface text-[9px] flex items-center justify-center text-brand-primary font-medium">{a[0]}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function priorityColor(p: string) {
  const m: Record<string, string> = { low: 'text-slate-400', medium: 'text-sky-500', high: 'text-amber-500', urgent: 'text-rose-500' };
  return m[p] ?? m.low;
}
