import { useState } from 'react';
import { Search, Send, Paperclip, Phone, Video, PhoneOff, FileText } from 'lucide-react';

interface ChatMsg {
  id: string;
  from: 'me' | 'them';
  text: string;
  time: string;
  attachment?: string;
}

const CONVERSATIONS = [
  {
    id: 'c1',
    name: 'Dr. P. R. Patil',
    role: 'Project Guide · SOCSE',
    avatar: 'https://images.pexels.com/photos/1212984/pexels-photo-1212984.jpeg?auto=compress&cs=tinysrgb&w=120',
    last: 'Synopsis & A3 poster look ready for tomorrow.',
    time: '2m',
    unread: 1,
    online: true,
  },
  {
    id: 'c2',
    name: 'Group D-17 Team',
    role: 'ProjectSphere · 4 members',
    avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=120',
    last: 'Updated the invite link workflow for guide onboarding.',
    time: '14m',
    unread: 3,
    online: true,
  },
  {
    id: 'c3',
    name: 'Vikram Reddy',
    role: 'Industry Mentor · Sahyadri Systems',
    avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=120',
    last: 'Let us review the GitHub API demo Friday',
    time: '3h',
    unread: 0,
    online: true,
  },
  {
    id: 'c4',
    name: 'Dr. S. Kulkarni',
    role: 'HOD · Computer Science & Eng.',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120',
    last: 'Stage I panel schedule published for Friday.',
    time: '1d',
    unread: 0,
    online: false,
  },
];

const INITIAL_THREADS: Record<string, ChatMsg[]> = {
  c1: [
    { id: 'm1', from: 'them', text: 'Good work on the Stage I report, diagrams, and IEEE survey paper.', time: '10:30 AM' },
    { id: 'm2', from: 'me', text: 'Thank you Sir. We also verified the RBAC test suite and session middleware.', time: '10:32 AM' },
    { id: 'm3', from: 'them', text: 'Synopsis & A3 poster look ready for tomorrow. Keep the speaker script handy.', time: '10:38 AM' },
  ],
  c2: [
    { id: 'm4', from: 'them', text: 'Tanvi: Updated the D-17 speaker notes and PPT slides.', time: '9:15 PM' },
    { id: 'm5', from: 'me', text: 'Niraj, is the 12-table MySQL ERD synced cleanly?', time: '9:18 PM' },
    { id: 'm6', from: 'them', text: 'Sahil pushed the invite link workflow for teammate & guide onboarding.', time: '9:24 PM' },
  ],
  c3: [
    { id: 'm7', from: 'them', text: 'Reviewed the K-Means candidate grouping workflow.', time: '2:10 PM' },
    { id: 'm8', from: 'them', text: 'Let us review the GitHub API demo Friday.', time: '2:14 PM' },
  ],
  c4: [
    { id: 'm9', from: 'them', text: 'Stage I review slots for Group D-17 are confirmed for 10:30 AM.', time: 'Yesterday' },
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
    (c) =>
      !search.trim() ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase())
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
            text: `Acknowledged ("${text.slice(0, 36)}${text.length > 36 ? '...' : ''}") — ${targetName.split(' ')[0]}.`,
            time: 'Just now',
          },
        ],
      }));
    }, 650);
  };

  return (
    <div className="space-y-4">
      <div className="border-b border-app-border pb-4">
        <h2 className="text-2xl font-semibold font-display tracking-tight">Messages</h2>
        <p className="text-app-muted text-sm mt-0.5">
          Direct threads with your faculty guide, project team, HOD, and industry mentor.
        </p>
      </div>

      <div className="bg-app-surface border border-app-border rounded-md overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-[290px_1fr] h-[590px]">
          {/* Conversations list */}
          <div className="border-b lg:border-b-0 lg:border-r border-app-border flex flex-col">
            <div className="p-3 border-b border-app-border">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter threads..."
                  className="w-full bg-app-surface-2 border border-app-border rounded-md pl-8 pr-3 py-1.5 text-xs text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary"
                />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto divide-y divide-app-border">
              {visibleConvs.map((c) => {
                const list = threads[c.id] ?? [];
                const lastTxt = list[list.length - 1]?.text ?? c.last;
                return (
                  <button
                    key={c.id}
                    onClick={() => setActiveId(c.id)}
                    className={`w-full flex items-center gap-3 p-3 text-left transition-colors ${
                      active.id === c.id ? 'bg-app-surface-2' : 'hover:bg-app-surface-2/50'
                    }`}
                  >
                    <img src={c.avatar} alt={c.name} className="h-9 w-9 rounded-full object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-app-text truncate">{c.name}</span>
                        <span className="font-mono text-[10px] text-app-subtle shrink-0">{c.time}</span>
                      </div>
                      <div className="text-[11px] text-app-muted truncate mt-0.5">{lastTxt}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Chat */}
          <div className="flex flex-col min-h-0">
            <div className="flex items-center gap-3 px-4 py-3 border-b border-app-border bg-app-surface">
              <img src={active.avatar} alt={active.name} className="h-8 w-8 rounded-full object-cover" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold text-app-text truncate">{active.name}</div>
                <div className="text-[11px] text-app-subtle">{active.role}</div>
              </div>
              <button
                onClick={() => setCallMode('audio')}
                title="Start Voice Call"
                className="h-8 w-8 rounded border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
              >
                <Phone size={14} />
              </button>
              <button
                onClick={() => setCallMode('video')}
                title="Start Video Sync"
                className="h-8 w-8 rounded border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
              >
                <Video size={14} />
              </button>
            </div>

            {callMode && (
              <div className="bg-emerald-700/10 border-b border-emerald-700/20 px-4 py-2 flex items-center justify-between text-xs">
                <span className="text-emerald-800 dark:text-emerald-400 font-medium">
                  {callMode === 'video' ? 'Video Sync' : 'Voice Call'} active with {active.name} (Stage I Prototype)
                </span>
                <button
                  onClick={() => setCallMode(null)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded bg-red-700 text-white text-[11px]"
                >
                  <PhoneOff size={11} /> End
                </button>
              </div>
            )}

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-app-bg/50">
              {msgs.map((m) => (
                <div key={m.id} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[75%] rounded-md px-3.5 py-2.5 text-[13px] leading-relaxed ${
                      m.from === 'me'
                        ? 'bg-brand-primary text-white dark:text-[#0F1114]'
                        : 'bg-app-surface border border-app-border text-app-text'
                    }`}
                  >
                    {m.attachment && (
                      <div className="flex items-center gap-1.5 text-xs bg-black/10 rounded px-2 py-1 mb-1.5">
                        <FileText size={12} /> {m.attachment}
                      </div>
                    )}
                    <div>{m.text}</div>
                    <div className={`font-mono text-[10px] mt-1 ${m.from === 'me' ? 'opacity-75' : 'text-app-subtle'}`}>
                      {m.time}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {attachment && (
              <div className="px-3 py-1.5 flex items-center justify-between text-xs text-emerald-800 dark:text-emerald-400 bg-app-surface-2 border-t border-app-border">
                <span className="flex items-center gap-1.5">
                  <FileText size={12} /> Attached: {attachment}
                </span>
                <button type="button" onClick={() => setAttachment(null)} className="text-red-700 text-[11px]">
                  Remove
                </button>
              </div>
            )}

            <form onSubmit={send} className="p-3 border-t border-app-border flex items-center gap-2 bg-app-surface">
              <button
                type="button"
                onClick={() => setAttachment('ProjectSphere_Synopsis_D17.docx')}
                title="Attach Sample Project Document"
                className="h-9 w-9 rounded-md border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"
              >
                <Paperclip size={15} />
              </button>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Message ${active.name}...`}
                className="flex-1 bg-app-surface-2 border border-app-border rounded-md px-3 py-2 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary"
              />
              <button
                type="submit"
                className="h-9 w-9 rounded-md bg-brand-primary hover:bg-brand-600 text-white dark:text-[#0F1114] flex items-center justify-center transition-colors"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
