import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Clock, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { Card, Badge } from '@/components/ui';

interface CalEvent {
  id: string;
  title: string;
  time: string;
  color: string;
}

const INITIAL_EVENTS: Record<number, CalEvent[]> = {
  14: [{ id: 'e1', title: 'Stage I Rehearsal & Vercel Push', time: '9:30 PM', color: 'sky' }],
  15: [{ id: 'e2', title: 'Phase I Exam Presentation (D-17)', time: '10:30 AM', color: 'emerald' }],
  18: [{ id: 'e3', title: 'Guide Sync — Dr. P. R. Patil', time: '4:00 PM', color: 'amber' }],
  22: [{ id: 'e4', title: 'Stage II Backend & MySQL Kickoff', time: '2:00 PM', color: 'rose' }],
};

export function CalendarPage() {
  const [offset, setOffset] = useState(0);
  const [eventsMap, setEventsMap] = useState<Record<number, CalEvent[]>>(INITIAL_EVENTS);
  const [showModal, setShowModal] = useState(false);
  const [evDay, setEvDay] = useState(15);
  const [evTitle, setEvTitle] = useState('');
  const [evTime, setEvTime] = useState('11:00 AM');
  const [evColor, setEvColor] = useState('emerald');

  const today = new Date();
  const base = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const month = base.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const shortMonth = base.toLocaleString('en-US', { month: 'short' });
  const daysInMonth = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const startDay = new Date(base.getFullYear(), base.getMonth(), 1).getDay();
  const todayDate = today.getDate();

  const cells: (number | null)[] = [...Array(startDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim()) return;
    const item: CalEvent = { id: `ev_${Date.now()}`, title: evTitle.trim(), time: evTime || 'All day', color: evColor };
    setEventsMap((prev) => ({
      ...prev,
      [evDay]: [...(prev[evDay] ?? []), item],
    }));
    setEvTitle('');
    setShowModal(false);
  };

  const removeEvent = (day: number, id: string) => {
    setEventsMap((prev) => {
      const nextList = (prev[day] ?? []).filter((x) => x.id !== id);
      const copy = { ...prev };
      if (nextList.length === 0) delete copy[day];
      else copy[day] = nextList;
      return copy;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Calendar</h2>
          <p className="text-app-muted text-sm">Click any date or "+ New event" to schedule viva dates, mentor syncs, and deadlines</p>
        </div>
        <button
          onClick={() => {
            setEvDay(todayDate);
            setShowModal(true);
          }}
          className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity"
        >
          <Plus size={15} /> New event
        </button>
      </div>

      <Card className="p-5" delay={0.1}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold font-display text-app-text text-lg">{month}</h3>
          <div className="flex gap-1">
            <button onClick={() => setOffset(offset - 1)} className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"><ChevronLeft size={16} /></button>
            <button onClick={() => setOffset(0)} className="px-3 h-8 rounded-lg border border-app-border bg-app-surface text-xs text-app-muted hover:text-app-text">Today</button>
            <button onClick={() => setOffset(offset + 1)} className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"><ChevronRight size={16} /></button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div key={d} className="text-center text-[11px] font-semibold text-app-subtle py-1.5">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {cells.map((day, i) => {
            const isToday = offset === 0 && day === todayDate;
            const events = day ? eventsMap[day] ?? [] : [];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.004 }}
                onClick={() => {
                  if (day) {
                    setEvDay(day);
                    setShowModal(true);
                  }
                }}
                className={`min-h-[72px] sm:min-h-[88px] rounded-xl p-1.5 border ${
                  day ? 'border-app-border bg-app-surface cursor-pointer hover:border-brand-primary/40' : 'border-transparent'
                } ${isToday ? 'ring-2 ring-brand-primary' : ''}`}
              >
                {day && (
                  <>
                    <div className={`text-[11px] font-medium mb-1 ${isToday ? 'text-brand-primary font-bold' : 'text-app-muted'}`}>{day}</div>
                    <div className="space-y-1">
                      {events.map((e) => (
                        <div key={e.id} className={`text-[10px] px-1.5 py-0.5 rounded truncate ${evBg(e.color)}`}>
                          {e.title}
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </Card>

      <Card className="p-5" delay={0.2}>
        <h3 className="font-semibold font-display text-app-text mb-3">Scheduled Milestones & Syncs</h3>
        <div className="space-y-2.5">
          {Object.entries(eventsMap).map(([day, evs]) =>
            evs.map((e) => (
              <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-app-surface-2 border border-app-border">
                <div className="h-10 w-10 rounded-xl gradient-primary text-white flex flex-col items-center justify-center shrink-0">
                  <span className="text-[9px] uppercase leading-none">{shortMonth}</span>
                  <span className="text-sm font-bold leading-none">{day}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-app-text">{e.title}</div>
                  <div className="text-[11px] text-app-subtle flex items-center gap-1"><Clock size={11} /> {e.time}</div>
                </div>
                <Badge color={e.color}>{e.color}</Badge>
                <button onClick={() => removeEvent(Number(day), e.id)} className="text-app-subtle hover:text-rose-500">
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>
      </Card>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <form onSubmit={addEvent} className="w-full max-w-sm rounded-2xl bg-app-surface border border-app-border p-5 space-y-3.5 shadow-float">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-app-text">Schedule Event ({shortMonth} {evDay})</h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-app-muted"><X size={16} /></button>
            </div>
            <input
              required
              value={evTitle}
              onChange={(e) => setEvTitle(e.target.value)}
              placeholder="Event title (e.g., External Viva Review)"
              className="w-full bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={1}
                max={daysInMonth}
                value={evDay}
                onChange={(e) => setEvDay(Number(e.target.value))}
                className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
              />
              <input value={evTime} onChange={(e) => setEvTime(e.target.value)} placeholder="Time" className="bg-app-surface-2 border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none" />
              <select value={evColor} onChange={(e) => setEvColor(e.target.value)} className="bg-app-surface-2 border border-app-border rounded-xl px-2 py-2 text-xs text-app-text outline-none">
                <option value="emerald">Emerald</option>
                <option value="sky">Sky</option>
                <option value="amber">Amber</option>
                <option value="rose">Rose</option>
              </select>
            </div>
            <button type="submit" className="w-full gradient-primary text-white py-2.5 rounded-xl text-xs font-medium shadow-glow">
              Add Event to Calendar
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function evBg(c: string) {
  const m: Record<string, string> = {
    emerald: 'bg-emerald-500/15 text-emerald-500',
    amber: 'bg-amber-500/15 text-amber-500',
    rose: 'bg-rose-500/15 text-rose-500',
    sky: 'bg-sky-500/15 text-sky-500',
  };
  return m[c] ?? m.emerald;
}
