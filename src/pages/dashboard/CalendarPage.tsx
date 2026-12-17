import { ChevronLeft, ChevronRight, Plus, Clock, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui';

interface CalEvent {
  id: string;
  title: string;
  time: string;
  color: string;
}

const INITIAL_EVENTS: Record<number, CalEvent[]> = {
  14: [{ id: 'e1', title: 'Stage I Rehearsal & Build Check', time: '9:30 PM', color: 'sky' }],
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

  const cells: (number | null)[] = [
    ...Array(startDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!evTitle.trim()) return;
    const item: CalEvent = {
      id: `ev_${Date.now()}`,
      title: evTitle.trim(),
      time: evTime || 'All day',
      color: evColor,
    };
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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-app-border pb-4">
        <div>
          <h2 className="text-2xl font-semibold font-display tracking-tight">Milestone Calendar</h2>
          <p className="text-app-muted text-sm mt-0.5">
            Schedule viva dates, faculty syncs, and submission deadlines.
          </p>
        </div>
        <button
          onClick={() => {
            setEvDay(todayDate);
            setShowModal(true);
          }}
          className="flex items-center gap-1.5 text-xs font-semibold bg-brand-primary hover:bg-brand-600 text-white dark:text-[#0F1114] px-3.5 py-2 rounded-md transition-colors self-start sm:self-auto"
        >
          <Plus size={14} /> Schedule Event
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Month Grid */}
        <div className="lg:col-span-8 bg-app-surface border border-app-border rounded-md overflow-hidden">
          <div className="px-5 py-3.5 border-b border-app-border flex items-center justify-between">
            <h3 className="font-semibold text-app-text text-base">{month}</h3>
            <div className="flex gap-1">
              <button
                onClick={() => setOffset(offset - 1)}
                className="h-8 w-8 rounded border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
                aria-label="Previous month"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                onClick={() => setOffset(0)}
                className="px-3 h-8 rounded border border-app-border bg-app-surface text-xs text-app-muted hover:text-app-text"
              >
                Today
              </button>
              <button
                onClick={() => setOffset(offset + 1)}
                className="h-8 w-8 rounded border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
                aria-label="Next month"
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 border-b border-app-border bg-app-surface-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d} className="text-center font-mono text-[10px] uppercase text-app-subtle py-2">
                {d}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-px bg-app-border">
            {cells.map((day, i) => {
              const isToday = offset === 0 && day === todayDate;
              const events = day ? eventsMap[day] ?? [] : [];
              return (
                <div
                  key={i}
                  onClick={() => {
                    if (day) {
                      setEvDay(day);
                      setShowModal(true);
                    }
                  }}
                  className={`min-h-[76px] sm:min-h-[92px] p-1.5 bg-app-surface ${
                    day ? 'cursor-pointer hover:bg-app-surface-2/60' : 'bg-app-surface-2/40'
                  }`}
                >
                  {day && (
                    <>
                      <div
                        className={`text-[11px] font-mono mb-1 ${
                          isToday
                            ? 'inline-block px-1.5 py-0.5 rounded bg-brand-primary text-white dark:text-[#0F1114] font-semibold'
                            : 'text-app-muted'
                        }`}
                      >
                        {day}
                      </div>
                      <div className="space-y-1">
                        {events.map((e) => (
                          <div key={e.id} className={`text-[10px] px-1.5 py-0.5 rounded truncate ${evBg(e.color)}`}>
                            {e.title}
                          </div>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Agenda Rail */}
        <div className="lg:col-span-4 bg-app-surface border border-app-border rounded-md p-5 space-y-3">
          <h3 className="text-sm font-semibold text-app-text">Scheduled Milestones & Syncs</h3>
          <div className="divide-y divide-app-border border-t border-app-border">
            {Object.entries(eventsMap).map(([day, evs]) =>
              evs.map((e) => (
                <div key={e.id} className="py-3 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="font-mono text-center px-2 py-1 rounded bg-app-surface-2 border border-app-border shrink-0">
                      <div className="text-[9px] uppercase text-app-subtle leading-none">{shortMonth}</div>
                      <div className="text-xs font-semibold text-app-text mt-0.5">{day}</div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-app-text leading-snug">{e.title}</div>
                      <div className="text-[11px] text-app-subtle flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> {e.time}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <Badge color={e.color}>{e.color}</Badge>
                    <button
                      onClick={() => removeEvent(Number(day), e.id)}
                      className="text-app-subtle hover:text-red-700"
                      aria-label="Remove event"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form
            onSubmit={addEvent}
            className="w-full max-w-sm rounded-lg bg-app-surface border border-app-border p-5 space-y-3.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-sm text-app-text">
                Schedule Event ({shortMonth} {evDay})
              </h3>
              <button type="button" onClick={() => setShowModal(false)} className="text-app-muted">
                <X size={16} />
              </button>
            </div>
            <input
              required
              value={evTitle}
              onChange={(e) => setEvTitle(e.target.value)}
              placeholder="Event title (e.g., External Viva Review)"
              className="w-full bg-app-surface-2 border border-app-border rounded-md px-3 py-2 text-xs text-app-text outline-none focus:border-brand-primary"
            />
            <div className="grid grid-cols-3 gap-2">
              <input
                type="number"
                min={1}
                max={daysInMonth}
                value={evDay}
                onChange={(e) => setEvDay(Number(e.target.value))}
                className="bg-app-surface-2 border border-app-border rounded-md px-3 py-2 text-xs text-app-text outline-none"
              />
              <input
                value={evTime}
                onChange={(e) => setEvTime(e.target.value)}
                placeholder="Time"
                className="bg-app-surface-2 border border-app-border rounded-md px-3 py-2 text-xs text-app-text outline-none"
              />
              <select
                value={evColor}
                onChange={(e) => setEvColor(e.target.value)}
                className="bg-app-surface-2 border border-app-border rounded-md px-2 py-2 text-xs text-app-text outline-none"
              >
                <option value="emerald">Milestone</option>
                <option value="sky">Review</option>
                <option value="amber">Sync</option>
                <option value="rose">Deadline</option>
              </select>
            </div>
            <button
              type="submit"
              className="w-full bg-brand-primary hover:bg-brand-600 text-white dark:text-[#0F1114] py-2 rounded-md text-xs font-semibold transition-colors"
            >
              Add Event
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

function evBg(c: string) {
  const m: Record<string, string> = {
    emerald: 'bg-emerald-700/10 text-emerald-800 dark:text-emerald-400',
    amber: 'bg-amber-700/10 text-amber-800 dark:text-amber-400',
    rose: 'bg-red-700/10 text-red-800 dark:text-red-400',
    sky: 'bg-brand-primary/10 text-brand-primary',
  };
  return m[c] ?? m.emerald;
}
