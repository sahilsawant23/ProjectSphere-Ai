import { useState } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Zap, TrendingUp, ThumbsUp, Search } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { leaderboard } from '@/data/dashboard';
import { useAuth } from '@/store/auth';

export function LeaderboardPage() {
  const { user } = useAuth();
  const [rows, setRows] = useState(leaderboard);
  const [query, setQuery] = useState('');
  const [endorsed, setEndorsed] = useState<string[]>([]);

  const top3 = rows.slice(0, 3);
  const filtered = rows.filter(
    (p) => !query.trim() || p.name.toLowerCase().includes(query.toLowerCase()) || p.project.toLowerCase().includes(query.toLowerCase())
  );

  const giveKudos = (name: string) => {
    if (endorsed.includes(name)) return;
    setEndorsed((prev) => [...prev, name]);
    setRows((prev) => prev.map((r) => (r.name === name ? { ...r, xp: r.xp + 50, score: Math.min(100, r.score + 1) } : r)));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold font-display tracking-tight">Leaderboard</h2>
          <p className="text-app-muted text-sm">Sandip University CSE Final Year · Innovation & Commit Ranking</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search student or project..."
            className="w-full bg-app-surface border border-app-border rounded-xl pl-8 pr-3 py-1.5 text-xs text-app-text outline-none"
          />
        </div>
      </div>

      {/* Podium */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto">
        {[top3[1], top3[0], top3[2]].map((p, i) => {
          const place = i === 1 ? 1 : i === 0 ? 2 : 3;
          const heights = ['h-32', 'h-44', 'h-28'];
          return (
            <motion.div
              key={p.rank}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center"
            >
              <div className="relative mb-2">
                <img src={p.avatar} alt={p.name} className={`rounded-full object-cover border-4 ${place === 1 ? 'h-16 w-16 sm:h-20 sm:w-20 border-amber-400' : 'h-14 w-14 sm:h-16 sm:w-16 border-app-border'}`} />
                {place === 1 && <div className="absolute -top-4 left-1/2 -translate-x-1/2"><Crown size={20} className="text-amber-400 fill-amber-400" /></div>}
              </div>
              <div className="text-center mb-2">
                <div className="text-[13px] font-semibold text-app-text truncate">{p.name}</div>
                <div className="text-[11px] text-app-subtle truncate">{p.project}</div>
              </div>
              <div className={`w-full ${heights[i]} rounded-t-2xl flex flex-col items-center justify-center pt-3 ${place === 1 ? 'gradient-primary' : place === 2 ? 'bg-slate-400/20' : 'bg-orange-400/20'} ${place === 1 ? 'text-white' : 'text-app-text'}`}>
                <div className="text-3xl font-bold font-display">{place}</div>
                <div className={`text-sm font-bold mt-1 ${place === 1 ? 'text-white' : 'text-brand-primary'}`}>{p.score}</div>
                <div className={`text-[10px] ${place === 1 ? 'text-white/70' : 'text-app-subtle'}`}>score</div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full Ranking */}
      <Card className="p-5" delay={0.2}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold font-display text-app-text flex items-center gap-2"><Trophy size={16} className="text-amber-500" /> Full ranking</h3>
          <Badge color="emerald">Top {filtered.length}</Badge>
        </div>
        <div className="space-y-2">
          {filtered.map((p, i) => {
            const isEndorsed = endorsed.includes(p.name);
            return (
              <motion.div
                key={p.rank}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl border transition-colors ${p.name === user?.name ? 'bg-brand-primary/5 border-brand-primary/30' : 'bg-app-surface-2 border-app-border hover:border-app-border-strong'}`}
              >
                <span className={`w-6 text-center text-sm font-bold ${p.rank <= 3 ? 'text-amber-500' : 'text-app-subtle'}`}>#{p.rank}</span>
                <img src={p.avatar} alt={p.name} className="h-9 w-9 rounded-full object-cover" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-app-text truncate flex items-center gap-2">
                    {p.name}
                    {p.name === user?.name && <Badge color="emerald">You</Badge>}
                  </div>
                  <div className="text-[11px] text-app-subtle truncate">{p.project}</div>
                </div>
                <div className="hidden sm:flex items-center gap-1 text-[12px] text-app-muted"><Zap size={12} className="text-violet-500" /> {p.xp.toLocaleString()} XP</div>
                <button
                  onClick={() => giveKudos(p.name)}
                  disabled={isEndorsed}
                  className={`flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-lg border ${
                    isEndorsed ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500' : 'border-app-border bg-app-surface text-app-muted hover:text-app-text'
                  }`}
                >
                  <ThumbsUp size={11} /> {isEndorsed ? '+50 XP ✓' : 'Kudos'}
                </button>
                <div className="text-right min-w-[42px]">
                  <div className="text-base font-bold text-brand-primary">{p.score}</div>
                  <div className="text-[10px] text-app-subtle flex items-center justify-end gap-0.5"><TrendingUp size={9} /> score</div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
