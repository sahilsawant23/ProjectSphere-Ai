import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Clock } from 'lucide-react';
import { useState } from 'react';
import { Card, Badge } from '@/components/ui';

const EVENTS: Record<number, { title: string; time: string; color: string }[]> = {
  24: [{ title: 'Guide sync — Dr. Priya', time: '4:00 PM', color: 'emerald' }],
  26: [{ title: 'Auth review deadline', time: 'All day', color: 'amber' }],
  28: [{ title: 'RAG pipeline due', time: '6:00 PM', color: 'rose' }],
  30: [{ title: 'Analytics module demo', time: '2:00 PM', color: 'sky' }],
};

export function CalendarPage() {
  const [offset, setOffset] = useState(0);
  const today = new Date();
  const base = new Date(today.getFullYear(), today.getMonth() + offset, 1);
  const month = base.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  const startDay = new Date(base.getFullYear(), base.getMonth(), 1).getDay();
  const todayDate = today.getDate();

  const cells: (number | null)[] = [...Array(startDay).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Calendar</h2>
          <p className="text-app-muted text-sm">Meetings, deadlines, and milestones</p>
        </div>
        <button className="flex items-center gap-1.5 text-sm font-medium gradient-primary text-white px-3.5 py-2 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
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
            const events = day ? EVENTS[day] ?? [] : [];
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.005 }}
                className={`min-h-[72px] sm:min-h-[88px] rounded-xl p-1.5 border ${day ? 'border-app-border bg-app-surface' : 'border-transparent'} ${isToday ? 'ring-2 ring-brand-primary' : ''}`}
              >
                {day && (
                  <>
                    <div className={`text-[11px] font-medium mb-1 ${isToday ? 'text-brand-primary' : 'text-app-muted'}`}>{day}</div>
                    <div className="space-y-1">
                      {events.map((e, j) => (
                        <div key={j} className={`text-[10px] px-1.5 py-0.5 rounded truncate ${evBg(e.color)}`}>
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
        <h3 className="font-semibold font-display text-app-text mb-3">Upcoming this week</h3>
        <div className="space-y-2.5">
          {Object.entries(EVENTS).map(([day, evs]) => (
            <div key={day} className="flex items-center gap-3 p-3 rounded-xl bg-app-surface-2 border border-app-border">
              <div className="h-10 w-10 rounded-xl gradient-primary text-white flex flex-col items-center justify-center shrink-0">
                <span className="text-[9px] uppercase leading-none">Jul</span>
                <span className="text-sm font-bold leading-none">{day}</span>
              </div>
              {evs.map((e) => (
                <div key={e.title} className="flex-1 min-w-0">
                  <div className="text-[13px] font-medium text-app-text">{e.title}</div>
                  <div className="text-[11px] text-app-subtle flex items-center gap-1 mt-0.5"><Clock size={11} /> {e.time}</div>
                </div>
              ))}
              <Badge color={evs[0].color}>Deadline</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function evBg(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400', amber: 'bg-amber-500/15 text-amber-600 dark:text-amber-400', rose: 'bg-rose-500/15 text-rose-600 dark:text-rose-400', sky: 'bg-sky-500/15 text-sky-600 dark:text-sky-400' };
  return m[c] ?? 'bg-app-surface-2 text-app-muted';
}
