import { useState } from 'react';
import { Search, Check, ThumbsUp } from 'lucide-react';
import { Badge } from '@/components/ui';
import { leaderboard } from '@/data/dashboard';
import { useAuth } from '@/store/auth';

export function LeaderboardPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState(leaderboard);
  const [query, setQuery] = useState('');
  const [endorsed, setEndorsed] = useState<string[]>([]);

  const filtered = rows.filter(
    (p) =>
      !query.trim() ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.project.toLowerCase().includes(query.toLowerCase())
  );

  const endorseRecord = (name: string) => {
    if (endorsed.includes(name)) return;
    setEndorsed((prev) => [...prev, name]);
    setRows((prev) =>
      prev.map((r) => (r.name === name ? { ...r, score: Math.min(100, r.score + 1) } : r))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-app-border pb-4">
        <div>
          <h2 className="text-2xl font-semibold font-display tracking-tight">Cohort Standings</h2>
          <p className="text-app-muted text-sm mt-0.5">
            Sandip University CSE Final Year · Stage I milestone completion & rubric standings
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter student or group..."
            className="w-full bg-app-surface border border-app-border rounded-md pl-8 pr-3 py-1.5 text-xs text-app-text outline-none focus:border-brand-primary"
          />
        </div>
      </div>

      {/* Top 3 Summary Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-app-border border border-app-border rounded-md overflow-hidden">
        {rows.slice(0, 3).map((p) => (
          <div key={p.rank} className="bg-app-surface p-4 sm:p-5 flex items-center gap-3.5">
            <span className="font-mono text-sm font-semibold text-brand-accent w-6">0{p.rank}</span>
            <img src={p.avatar} alt={p.name} className="h-10 w-10 rounded-full object-cover shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-semibold text-app-text truncate">{p.name}</div>
              <div className="text-xs text-app-subtle truncate">{p.project}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-lg font-semibold font-display text-app-text tabular-nums">{p.score}</div>
              <div className="text-[10px] font-mono text-app-subtle">/ 100</div>
            </div>
          </div>
        ))}
      </div>

      {/* Full Cohort Table */}
      <div className="bg-app-surface border border-app-border rounded-md overflow-hidden">
        <div className="px-5 py-3.5 border-b border-app-border flex items-center justify-between">
          <h3 className="text-sm font-semibold text-app-text">Evaluated Student Records</h3>
          <span className="font-mono text-xs text-app-subtle">{filtered.length} records</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-app-surface-2 border-b border-app-border text-app-subtle font-mono uppercase text-[10px]">
              <tr>
                <th className="px-5 py-3">Rank</th>
                <th className="px-5 py-3">Student</th>
                <th className="px-5 py-3">Project Group</th>
                <th className="px-5 py-3 text-right">Readiness</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-app-border">
              {filtered.map((p) => {
                const isEndorsed = endorsed.includes(p.name);
                return (
                  <tr
                    key={p.rank}
                    className={p.name === user?.name ? 'bg-app-surface-2' : 'hover:bg-app-surface-2/50'}
                  >
                    <td className="px-5 py-3.5 font-mono text-app-subtle tabular-nums">#{p.rank}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <img src={p.avatar} alt={p.name} className="h-7 w-7 rounded-full object-cover shrink-0" />
                        <span className="font-medium text-app-text">{p.name}</span>
                        {p.name === user?.name && <Badge color="sky">You</Badge>}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-app-muted">{p.project}</td>
                    <td className="px-5 py-3.5 text-right font-mono font-semibold text-app-text tabular-nums">
                      {p.score} / 100
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => endorseRecord(p.name)}
                        disabled={isEndorsed}
                        className={`inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded border transition-colors ${
                          isEndorsed
                            ? 'border-emerald-700/25 bg-emerald-700/10 text-emerald-800 dark:text-emerald-400'
                            : 'border-app-border bg-app-surface text-app-muted hover:text-app-text hover:border-app-border-strong'
                        }`}
                      >
                        {isEndorsed ? (
                          <>
                            <Check size={11} /> Endorsed
                          </>
                        ) : (
                          <>
                            <ThumbsUp size={11} /> Endorse
                          </>
                        )}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
