import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Paperclip, Phone, Video, PhoneOff, FileText } from 'lucide-react';
import { Card } from '@/components/ui';

interface ChatMsg {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
  attachment?: string;
}

const CONVERSATIONS = [
  { id: 'c1', name: 'Dr. P. R. Patil', role: 'Project Guide · SOCSE', avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Synopsis & A3 poster look ready for tomorrow.', time: '2m', unread: 1, online: true },
  { id: 'c2', name: 'Group D-17 Team', role: 'ProjectSphere AI · 4 members', avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Sahil pushed the WhatsApp invite link feature!', time: '14m', unread: 3, online: true },
  { id: 'c3', name: 'Vikram Reddy', role: 'Industry Mentor · TechCorp', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Let us review the GitHub API demo Friday', time: '3h', unread: 0, online: true },
  { id: 'c4', name: 'Sara Chen', role: 'Recruiter · Google', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Shortlisted Group D-17 portfolios', time: '1d', unread: 0, online: false },
];

const INITIAL_THREADS: Record<string, ChatMsg[]> = {
  c1: [
    { id: 'm1', from: 'them', text: 'Good work on the Stage I report, diagrams, and IEEE survey paper.', time: '10:30 AM' },
    { id: 'm2', from: 'me', text: 'Thank you Sir! We also deployed the live Vercel prototype with RBAC and 2FA OTP.', time: '10:32 AM' },
    { id: 'm3', from: 'them', text: 'Synopsis & A3 poster look ready for tomorrow. Keep the speaker script handy.', time: '10:38 AM' },
  ],
  c2: [
    { id: 'm4', from: 'them', text: 'Tanvi: Updated the D-17 speaker notes and PPT slides.', time: '9:15 PM' },
    { id: 'm5', from: 'me', text: 'Awesome — Niraj, is the 12-table MySQL ERD synced cleanly?', time: '9:18 PM' },
    { id: 'm6', from: 'them', text: 'Sahil pushed the WhatsApp invite link feature to Vercel!', time: '9:24 PM' },
  ],
  c3: [
    { id: 'm7', from: 'them', text: 'Impressed by the live K-Means candidate grouping workflow.', time: '2:10 PM' },
    { id: 'm8', from: 'them', text: 'Let us review the GitHub API demo Friday.', time: '2:14 PM' },
  ],
  c4: [
    { id: 'm9', from: 'them', text: 'We reviewed Group D-17 GitHub commits and React architecture — great work.', time: 'Yesterday' },
  ],
};

export function MessagesPage() {
  const [activeId, setActiveId] = useState('c1');
  const [threads, setThreads] = useState<Record<string, ChatMsg[]>>(INITIAL_THREADS);
  const [input, setInput] = useState('');
  const [search, setSearch] = useState('');
  const [callMode, setCallMode] = useState<'audio' | 'video' | null>(null);
  const [attachment, setAttachment] = useState<string | null>(null);

  const active = CONVERSATIONS.find((c) => c.id === activeId) ?? CONVERSATIONS[0];
  const msgs = threads[active.id] ?? [];
  const visibleConvs = CONVERSATIONS.filter(
    (c) => !search.trim() || c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase())
  );

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() && !attachment) return;
    const text = input.trim() || 'Shared project file attachment';
    const targetId = active.id;
    const targetName = active.name;
    const newMsg: ChatMsg = {
      id: `m_${Date.now()}`,
      from: 'me',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: attachment ?? undefined,
    };
    setThreads((prev) => ({ ...prev, [targetId]: [...(prev[targetId] ?? []), newMsg] }));
    setInput('');
    setAttachment(null);

    setTimeout(() => {
      setThreads((prev) => ({
        ...prev,
        [targetId]: [
          ...(prev[targetId] ?? []),
          {
            id: `r_${Date.now()}`,
            from: 'them',
            text: `Received ("${text.slice(0, 36)}${text.length > 36 ? '...' : ''}") — ${targetName.split(' ')[0]} acknowledged.`,
            time: 'Just now',
          },
        ],
      }));
    }, 650);
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">Messages</h2>
        <p className="text-app-muted text-sm">Real-time chat, file attachments, and quick sync calls with guides, team & mentors</p>
      </div>

      <Card className="overflow-hidden" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] h-[600px]">
          {/* Conversations list */}
          <div className="border-r border-app-border flex flex-col">
            <div className="p-3 border-b border-app-border">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search conversations..."
                  className="w-full bg-app-surface-2 border border-app-border rounded-lg pl-9 pr-3 py-2 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {visibleConvs.map((c) => {
                const list = threads[c.id] ?? [];
                const lastTxt = list[list.length - 1]?.text ?? c.last;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className={`w-full flex items-center gap-3 p-3 border-b border-app-border text-left transition-colors ${
                      active.id === c.id ? 'bg-brand-primary/5' : 'hover:bg-app-surface-2'
                    }`}
                  >
                    <div className="relative shrink-0">
                      <img src={c.avatar} alt={c.name} className="h-10 w-10 rounded-full object-cover" />
                      {c.online && <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-app-surface" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-medium text-app-text truncate">{c.name}</span>
                        <span className="text-[10px] text-app-subtle shrink-0">{c.time}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] text-app-subtle truncate">{lastTxt}</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat */}
          <div className="flex flex-col">
            <div className="flex items-center gap-3 p-3.5 border-b border-app-border">
              <img src={active.avatar} alt={active.name} className="h-9 w-9 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-app-text truncate">{active.name}</div>
                <div className="text-[11px] text-app-subtle flex items-center gap-1.5">
                  {active.online && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />} {active.role}
                </div>
              </div>
              <button
                onClick={() => setCallMode('audio')}
                title="Start Voice Call"
                className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-emerald-500"
              >
                <Phone size={15} />
              </button>
              <button
                onClick={() => setCallMode('video')}
                title="Start Video Sync"
                className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-sky-500"
              >
                <Video size={15} />
              </button>
            </div>

            {callMode && (
              <div className="bg-emerald-500/10 border-b border-emerald-500/20 px-4 py-2.5 flex items-center justify-between text-xs">
                <span className="text-emerald-400 font-medium">
                  {callMode === 'video' ? 'Video Sync' : 'Voice Call'} active with {active.name}... (WebRTC Stage I Demo)
                </span>
                <button
                  onClick={() => setCallMode(null)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-rose-500 text-white text-[11px]"
                >
                  <PhoneOff size={12} /> End
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-app-subtle/30">
              {msgs.map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === 'me' ? 'gradient-primary text-white rounded-br-md' : 'bg-app-surface border border-app-border text-app-text rounded-bl-md'}`}>
                    {m.attachment && (
                      <div className="flex items-center gap-1.5 text-xs bg-black/15 rounded-lg px-2 py-1 mb-1.5">
                        <FileText size={13} /> {m.attachment}
                      </div>
                    )}
                    {m.text}
                    <div className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-white/60' : 'text-app-subtle'}`}>{m.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {attachment && (
              <div className="px-3 pt-2 flex items-center justify-between text-xs text-emerald-500 bg-app-surface-2 border-t border-app-border">
                <span className="flex items-center gap-1.5"><FileText size={13} /> Attached: {attachment}</span>
                <button type="button" onClick={() => setAttachment(null)} className="text-rose-500 text-[11px]">Remove</button>
              </div>
            )}

            <form onSubmit={send} className="p-3 border-t border-app-border flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAttachment('ProjectSphere_Synopsis_D17.docx')}
                title="Attach Sample Project Document"
                className="h-9 w-9 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
              >
                <Paperclip size={16} />
              </button>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={`Message ${active.name}...`} className="flex-1 bg-app-surface-2 border border-app-border rounded-xl px-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50" />
              <button type="submit" className="h-9 w-9 rounded-xl gradient-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"><Send size={16} /></button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}
