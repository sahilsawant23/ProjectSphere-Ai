import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, UserPlus, LogIn, Sparkles, Search, Crown, X, Star, Check } from 'lucide-react';
import { useOnboarding } from '../store';
import { STUDENTS, AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import type { TeamMember } from '../types';

const MODES = [
  { id: 'create' as const, label: 'Create Team', icon: UserPlus, desc: 'Build a new team from scratch' },
  { id: 'join' as const, label: 'Join Team', icon: LogIn, desc: 'Join an existing team via code' },
  { id: 'ai' as const, label: 'AI Team Formation', icon: Sparkles, desc: 'Let AI build the optimal team' },
  { id: 'invite' as const, label: 'Invite Members', icon: Users, desc: 'Send email invitations' },
];

export function StepTeam() {
  const { team, setTeamMode, addMember, removeMember, setLeader, setMemberContribution } = useOnboarding();
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);

  const filtered = STUDENTS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.skills.some((sk) => sk.toLowerCase().includes(query.toLowerCase()))
  );

  const handleAdd = (s: typeof STUDENTS[number]) => {
    if (team.members.some((m) => m.id === s.id)) return;
    const member: TeamMember = {
      id: s.id, name: s.name, avatar: s.avatar,
      role: team.members.length === 0 ? 'Team Leader' : 'Member',
      contribution: team.members.length === 0 ? 40 : 20,
      isLeader: team.members.length === 0,
    };
    addMember(member);
  };

  const handleAITeam = () => {
    const picks = STUDENTS.slice(0, 3);
    picks.forEach((s, i) => {
      if (team.members.some((m) => m.id === s.id)) return;
      addMember({
        id: s.id, name: s.name, avatar: s.avatar,
        role: i === 0 ? 'Team Leader' : i === 1 ? 'ML Engineer' : 'Full-Stack Dev',
        contribution: i === 0 ? 40 : i === 1 ? 35 : 25,
        isLeader: i === 0,
      });
    });
  };

  return (
    <div>
      <StepHeader icon={<Users size={20} />} title="Team Formation" subtitle="Assemble your team — AI can recommend the best balanced combination." />
      <AISuggestionPanel items={AI_SUGGESTIONS.team} />

      <div className="mt-6">
        <label className="text-[13px] font-medium text-app-text mb-2 block">How would you like to form your team?</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {MODES.map((m) => (
            <button
              key={m.id}
              onClick={() => { setTeamMode(m.id); if (m.id === 'create' || m.id === 'ai' || m.id === 'invite') setShowSearch(true); }}
              className={`text-left rounded-xl border p-3.5 transition-all ${team.mode === m.id ? 'border-brand-primary bg-brand-primary/5 ring-2 ring-brand-primary/15' : 'border-app-border bg-app-surface-2 hover:border-app-border-strong'}`}
            >
              <m.icon size={18} className={team.mode === m.id ? 'text-brand-primary' : 'text-app-muted'} />
              <div className="text-sm font-medium text-app-text mt-2">{m.label}</div>
              <div className="text-[11px] text-app-subtle mt-0.5">{m.desc}</div>
            </button>
          ))}
        </div>

        {team.mode === 'ai' && (
          <motion.button
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            onClick={handleAITeam}
            disabled={team.members.length >= 3}
            className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-white gradient-primary px-4 py-2.5 rounded-xl shadow-glow hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Sparkles size={15} /> {team.members.length >= 3 ? 'AI team formed' : 'Generate optimal team'}
          </motion.button>
        )}
      </div>

      {/* Team stats */}
      {team.members.length > 0 && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <StatCard label="Team Members" value={`${team.members.length}`} icon={Users} color="sky" />
          <StatCard label="Compatibility" value={`${team.compatibilityScore}%`} icon={Sparkles} color="emerald" />
          <StatCard label="Skill Coverage" value={`${team.skillCoverage}%`} icon={Check} color="violet" />
        </motion.div>
      )}

      {/* Current team */}
      <AnimatePresence>
        {team.members.length > 0 && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="mt-6">
            <h4 className="text-[13px] font-semibold text-app-text mb-3">Current Team</h4>
            <div className="space-y-2.5">
              {team.members.map((m) => (
                <motion.div
                  key={m.id} layout
                  initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }}
                  className="flex items-center gap-3 rounded-2xl border border-app-border bg-app-surface-2 p-3.5"
                >
                  <img src={m.avatar} alt={m.name} className="h-10 w-10 rounded-xl object-cover" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-app-text">{m.name}</span>
                      {m.isLeader && <Crown size={13} className="text-amber-500" />}
                    </div>
                    <span className="text-[12px] text-app-subtle">{m.role}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-right">
                      <div className="text-[10px] text-app-subtle">Contribution</div>
                      <input
                        type="range" min={5} max={50} value={m.contribution}
                        onChange={(e) => setMemberContribution(m.id, Number(e.target.value))}
                        className="w-20 accent-brand-primary"
                      />
                    </div>
                    <span className="text-sm font-bold text-app-text w-9 text-right">{m.contribution}%</span>
                    <button onClick={() => removeMember(m.id)} className="text-app-subtle hover:text-rose-500 transition-colors">
                      <X size={16} />
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="flex gap-2 mt-3">
              {team.members.filter((m) => !m.isLeader).length > 0 && (
                <div className="text-[11px] text-app-subtle">Click the crown to change leader:</div>
              )}
              {team.members.filter((m) => !m.isLeader).map((m) => (
                <button key={m.id} onClick={() => setLeader(m.id)} className="text-[11px] px-2 py-1 rounded-lg border border-app-border text-app-muted hover:border-amber-500/30 hover:text-amber-500 transition-colors">
                  Make {m.name.split(' ')[0]} leader
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Student search */}
      {showSearch && (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          <h4 className="text-[13px] font-semibold text-app-text mb-3">Search Students</h4>
          <div className="relative mb-3">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-app-subtle" />
            <input
              value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or skill..."
              className="w-full rounded-xl bg-app-surface-2 border border-app-border pl-10 pr-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50 focus:ring-2 focus:ring-brand-primary/15"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filtered.map((s) => {
              const added = team.members.some((m) => m.id === s.id);
              return (
                <motion.div
                  key={s.id} layout
                  className="rounded-2xl border border-app-border bg-app-surface-2 p-4"
                >
                  <div className="flex items-start gap-3">
                    <img src={s.avatar} alt={s.name} className="h-11 w-11 rounded-xl object-cover" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-app-text">{s.name}</div>
                      <div className="text-[11px] text-app-subtle">{s.department}</div>
                    </div>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${availBadge(s.availability)}`}>
                      {s.availability}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {s.skills.slice(0, 3).map((sk) => (
                      <span key={sk} className="text-[10px] px-1.5 py-0.5 rounded-md bg-app-surface border border-app-border text-app-subtle">{sk}</span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="flex items-center gap-1 text-[12px] text-app-muted">
                      <Star size={12} className="text-amber-500" /> CGPA {s.cgpa}
                    </span>
                    <button
                      onClick={() => handleAdd(s)} disabled={added || s.availability === 'unavailable'}
                      className={`text-[12px] font-medium px-2.5 py-1.5 rounded-lg transition-colors ${
                        added ? 'bg-emerald-500/10 text-emerald-500'
                        : s.availability === 'unavailable' ? 'bg-app-surface text-app-subtle cursor-not-allowed'
                        : 'gradient-primary text-white hover:opacity-90'
                      }`}
                    >
                      {added ? <Check size={13} /> : 'Add'}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function availBadge(a: string) {
  const m: Record<string, string> = {
    available: 'border-emerald-500/20 text-emerald-500 bg-emerald-500/5',
    busy: 'border-amber-500/20 text-amber-500 bg-amber-500/5',
    unavailable: 'border-rose-500/20 text-rose-500 bg-rose-500/5',
  };
  return m[a] ?? m.available;
}

function StatCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: React.ElementType; color: string }) {
  const bg = { emerald: 'bg-emerald-500/10 text-emerald-500', sky: 'bg-sky-500/10 text-sky-500', violet: 'bg-violet-500/10 text-violet-500' };
  return (
    <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4 flex items-center gap-3">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center ${bg[color as keyof typeof bg]}`}>
        <Icon size={17} />
      </div>
      <div>
        <div className="text-lg font-bold font-display text-app-text">{value}</div>
        <div className="text-[11px] text-app-subtle">{label}</div>
      </div>
    </div>
  );
}
