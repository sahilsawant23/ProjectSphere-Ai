import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, MessageSquare, Calendar as Cal, Flag, ArrowRight, Trash2, Search, X } from 'lucide-react';
import { kanbanColumns } from '@/data/dashboard';
import type { KanbanCard, KanbanColumn } from '@/types';

const STORAGE_KEY = 'ps-kanban-board';

export function KanbanPage() {
  const [columns, setColumns] = useState<KanbanColumn[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as KanbanColumn[]) : kanbanColumns;
    } catch {
      return kanbanColumns;
    }
  });
  const [dragging, setDragging] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | KanbanCard['priority']>('all');
  const [showModal, setShowModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCol, setNewCol] = useState('inprogress');
  const [newPriority, setNewPriority] = useState<KanbanCard['priority']>('high');
  const [newAssignee, setNewAssignee] = useState('Tanvi');
  const [newDue, setNewDue] = useState('Dec 18');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(columns));
    } catch {
      // ignore quota error
    }
  }, [columns]);

  const onDrop = (colId: string) => {
    if (!dragging) return;
    moveCardTo(dragging, colId);
    setDragging(null);
  };

  const moveCardTo = (cardId: string, targetColId: string) => {
    setColumns((prev) => {
      const next = prev.map((c) => ({ ...c, cards: [...c.cards] }));
      let card: KanbanCard | undefined;
      for (const col of next) {
        const idx = col.cards.findIndex((c) => c.id === cardId);
        if (idx > -1) {
          card = col.cards.splice(idx, 1)[0];
          break;
        }
      }
      if (card) {
        const updated = {
          ...card,
          progress: targetColId === 'done' ? 100 : targetColId === 'review' ? 90 : targetColId === 'inprogress' ? 50 : 0,
        };
        const target = next.find((c) => c.id === targetColId);
        target?.cards.unshift(updated);
      }
      return next;
    });
  };

  const deleteCard = (cardId: string) => {
    setColumns((prev) => prev.map((c) => ({ ...c, cards: c.cards.filter((k) => k.id !== cardId) })));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const card: KanbanCard = {
      id: `k_${Date.now()}`,
      title: newTitle.trim(),
      priority: newPriority,
      assignees: [newAssignee],
      tags: ['sprint-7', 'd-17'],
      progress: newCol === 'done' ? 100 : newCol === 'review' ? 90 : newCol === 'inprogress' ? 45 : 0,
      due: newDue || 'Dec 20',
      comments: 0,
    };
    setColumns((prev) => prev.map((c) => (c.id === newCol ? { ...c, cards: [card, ...c.cards] } : c)));
    setNewTitle('');
    setShowModal(false);
  };

  const colOrder = columns.map((c) => c.id);

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Kanban Board</h2>
          <p className="text-app-muted text-sm">ProjectSphere AI (D-17) · Drag cards or click Move to update workflow status</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity"
        >
          <Plus size={15} /> New task
        </button>
      </div>

      {/* Filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tasks..."
            className="w-full bg-app-surface border border-app-border rounded-xl pl-8 pr-3 py-1.5 text-xs text-app-text outline-none"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {(['all', 'urgent', 'high', 'medium', 'low'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setPriorityFilter(p)}
              className={`px-2.5 py-1 rounded-lg text-[11px] capitalize border ${
                priorityFilter === p ? 'border-brand-primary bg-brand-primary/10 text-brand-primary font-medium' : 'border-app-border bg-app-surface text-app-muted'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((col) => {
          const nextColId = colOrder[(colOrder.indexOf(col.id) + 1) % colOrder.length];
          const cards = col.cards.filter((card) => {
            if (priorityFilter !== 'all' && card.priority !== priorityFilter) return false;
            if (query.trim() && !card.title.toLowerCase().includes(query.toLowerCase())) return false;
            return true;
          });
          return (
            <div
              key={col.id}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => onDrop(col.id)}
              className="bg-app-subtle/50 rounded-2xl border border-app-border p-3 min-h-[240px]"
            >
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: col.color }} />
                  <span className="text-sm font-semibold text-app-text">{col.title}</span>
                  <span className="text-[11px] text-app-subtle bg-app-surface-2 px-1.5 py-0.5 rounded-full">{cards.length}</span>
                </div>
              </div>
              <div className="space-y-2.5">
                <AnimatePresence>
                  {cards.map((card) => (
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
                      <div className="mt-2.5 pt-2 border-t border-app-border flex items-center justify-between">
                        <button
                          onClick={() => moveCardTo(card.id, nextColId)}
                          className="flex items-center gap-1 text-[10px] font-medium text-brand-primary hover:underline"
                        >
                          Move to {columns.find((c) => c.id === nextColId)?.title} <ArrowRight size={10} />
                        </button>
                        <button onClick={() => deleteCard(card.id)} className="text-app-subtle hover:text-rose-500">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={handleAddTask} className="w-full max-w-md rounded-2xl bg-app-surface border border-app-border p-5 space-y-3.5 shadow-float">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-app-text">Create New Sprint Task</h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-app-muted"><X size={16} /></button>
            </div>
            <input
              required
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Task title (e.g., Connect MySQL Express REST API)"
              className="w-full bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
            />
            <div className="grid grid-cols-2 gap-2.5">
              <select value={newCol} onChange={(e) => setNewCol(e.target.value)} className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none">
                {columns.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
              <select value={newPriority} onChange={(e) => setNewPriority(e.target.value as KanbanCard['priority'])} className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none">
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <select value={newAssignee} onChange={(e) => setNewAssignee(e.target.value)} className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none">
                <option>Tanvi</option>
                <option>Sahil</option>
                <option>Niraj</option>
                <option>Pratap</option>
              </select>
              <input value={newDue} onChange={(e) => setNewDue(e.target.value)} placeholder="Due Date" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
            </div>
            <button type="submit" className="w-full gradient-primary text-white py-2.5 rounded-xl text-xs font-medium shadow-glow">
              Add Task to Board
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function priorityColor(p: string) {
  const m: Record<string, string> = { low: 'text-slate-400', medium: 'text-sky-500', high: 'text-amber-500', urgent: 'text-rose-500' };
  return m[p] ?? m.low;
}
