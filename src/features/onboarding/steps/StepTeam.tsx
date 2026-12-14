import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, UserPlus, LogIn, Sparkles, Search, Crown, X, Star, Check,
  Copy, Share2, MessageCircle, ExternalLink, RefreshCw, GraduationCap,
} from 'lucide-react';
import { useOnboarding } from '../store';
import { STUDENTS, AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import { buildInviteUrls } from '@/lib/inviteLinks';
import type { TeamMember } from '../types';

const MODES = [
  { id: 'create' as const, label: 'Create Team', icon: UserPlus, desc: 'Build a new team & share link' },
  { id: 'join' as const, label: 'Join via Link/Code', icon: LogIn, desc: 'Join an existing group link' },
  { id: 'ai' as const, label: 'AI Team Formation', icon: Sparkles, desc: 'Let AI build the optimal team' },
  { id: 'invite' as const, label: 'Share WhatsApp Invite', icon: Share2, desc: 'Send student & guide links' },
];

export function StepTeam() {
  const navigate = useNavigate();
  const {
    team, details, inviteCode, groupName,
    setGroupName, regenerateInviteCode, setTeamMode,
    addMember, removeMember, setLeader, setMemberContribution,
  } = useOnboarding();
  const [query, setQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [copiedWhich, setCopiedWhich] = useState<'student' | 'guide' | null>(null);
  const [joinUrlInput, setJoinUrlInput] = useState('');
  const [joinFriendName, setJoinFriendName] = useState('');
  const [joinMessage, setJoinMessage] = useState<string | null>(null);

  const { studentUrl, guideUrl, studentWhatsapp, guideWhatsapp } = buildInviteUrls(
    inviteCode,
    groupName,
    details.title || 'ProjectSphere AI'
  );

  const copyLink = async (which: 'student' | 'guide', url: string) => {
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      // ignore clipboard fallback
    }
    setCopiedWhich(which);
    setTimeout(() => setCopiedWhich(null), 2500);
  };

  const handleJoinViaCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinUrlInput.trim() || !joinFriendName.trim()) return;
    const extracted = joinUrlInput.includes('/join/')
      ? joinUrlInput.split('/join/')[1].split('?')[0]
      : joinUrlInput.trim();
    addMember({
      id: `joined_${Date.now()}`,
      name: joinFriendName.trim(),
      avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200',
      role: 'Joined via Link',
      contribution: 25,
      isLeader: false,
    });
    setJoinMessage(`${joinFriendName.trim()} joined group "${extracted}" successfully!`);
    setJoinFriendName('');
    setTimeout(() => setJoinMessage(null), 3200);
  };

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

        {team.mode === 'join' && (
          <motion.form
            onSubmit={handleJoinViaCode}
            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
            className="mt-4 rounded-2xl border border-brand-primary/25 bg-app-surface-2 p-4 space-y-3"
          >
            <div className="text-xs font-semibold text-app-text">Paste Group Joining Link or Invite Code</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                value={joinUrlInput}
                onChange={(e) => setJoinUrlInput(e.target.value)}
                placeholder="Paste link or code (e.g. D17-PS26)"
                className="bg-app-surface border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
              />
              <input
                value={joinFriendName}
                onChange={(e) => setJoinFriendName(e.target.value)}
                placeholder="Your Full Name (e.g. Sahil Sawant)"
                className="bg-app-surface border border-app-border rounded-xl px-3 py-2 text-xs text-app-text outline-none"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button type="submit" className="text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white">
                Join Group Now
              </button>
              <button
                type="button"
                onClick={() => navigate(`/join/${encodeURIComponent(inviteCode)}?role=member&group=${encodeURIComponent(groupName)}`)}
                className="text-xs px-3 py-2 rounded-xl border border-app-border bg-app-surface text-app-muted hover:text-app-text"
              >
                Open Full Join Page →
              </button>
            </div>
            {joinMessage && <div className="text-xs text-emerald-500 font-medium">{joinMessage}</div>}
          </motion.form>
        )}

        {/* Share Group Joining Links (Student Friends + Project Guide via WhatsApp / Copy Link) */}
        <div className="mt-5 rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-sm font-semibold text-app-text flex items-center gap-2">
                <Share2 size={15} className="text-emerald-500" /> Share Group & Guide Joining Links
              </div>
              <p className="text-[11px] text-app-muted mt-0.5">
                Copy the link or share directly via WhatsApp so friends join as teammates and faculty join as your Guide.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <input
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                className="w-28 bg-app-surface border border-app-border rounded-lg px-2 py-1 text-xs text-app-text font-medium outline-none"
              />
              <span className="text-xs font-mono px-2 py-1 rounded-lg bg-app-surface border border-app-border text-brand-primary">{inviteCode}</span>
              <button
                type="button"
                onClick={regenerateInviteCode}
                title="Generate new invite code"
                className="p-1.5 rounded-lg border border-app-border bg-app-surface text-app-muted hover:text-app-text"
              >
                <RefreshCw size={12} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Student Friends Invite Link */}
            <div className="rounded-xl bg-app-surface border border-app-border p-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-app-text">
                <span className="flex items-center gap-1.5"><Users size={13} className="text-sky-500" /> Student Friends Joining Link</span>
                {copiedWhich === 'student' && <span className="text-[11px] text-emerald-500">Copied ✓</span>}
              </div>
              <div className="text-[11px] font-mono bg-app-surface-2 border border-app-border rounded-lg px-2.5 py-1.5 text-app-muted truncate">
                {studentUrl}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => copyLink('student', studentUrl)}
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text hover:border-brand-primary/50"
                >
                  <Copy size={12} /> Copy Link
                </button>
                <a
                  href={studentWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle size={12} /> Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => navigate(`/join/${encodeURIComponent(inviteCode)}?role=member&group=${encodeURIComponent(groupName)}&project=${encodeURIComponent(details.title || 'ProjectSphere AI')}`)}
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400"
                >
                  <ExternalLink size={12} /> Open Student Join Page
                </button>
              </div>
            </div>

            {/* Project Guide Invite Link */}
            <div className="rounded-xl bg-app-surface border border-app-border p-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-app-text">
                <span className="flex items-center gap-1.5"><GraduationCap size={13} className="text-emerald-500" /> Faculty Guide Joining Link</span>
                {copiedWhich === 'guide' && <span className="text-[11px] text-emerald-500">Copied ✓</span>}
              </div>
              <div className="text-[11px] font-mono bg-app-surface-2 border border-app-border rounded-lg px-2.5 py-1.5 text-app-muted truncate">
                {guideUrl}
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => copyLink('guide', guideUrl)}
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text hover:border-brand-primary/50"
                >
                  <Copy size={12} /> Copy Guide Link
                </button>
                <a
                  href={guideWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle size={12} /> Send Guide WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => navigate(`/join/${encodeURIComponent(inviteCode)}?role=guide&group=${encodeURIComponent(groupName)}&project=${encodeURIComponent(details.title || 'ProjectSphere AI')}`)}
                  className="flex items-center gap-1 text-[11px] font-medium px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                >
                  <ExternalLink size={12} /> Open Guide Join Page
                </button>
              </div>
            </div>
          </div>
        </div>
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
