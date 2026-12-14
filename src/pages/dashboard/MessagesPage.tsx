import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Send, Paperclip, Phone, Video } from 'lucide-react';
import { Card } from '@/components/ui';

const CONVERSATIONS = [
  { id: 'c1', name: 'Dr. Priya Sharma', role: 'Faculty Guide', avatar: 'https://images.pexels.com/photos/5905989/pexels-photo-5905989.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Great progress on the RAG pipeline!', time: '2m', unread: 2, online: true },
  { id: 'c2', name: 'NeuralDoc Team', role: 'Group · 4 members', avatar: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Rohan: I pushed the auth fix', time: '1h', unread: 5, online: false },
  { id: 'c3', name: 'Vikram Reddy', role: 'Industry Mentor', avatar: 'https://images.pexels.com/photos/697509/pexels-photo-697509.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Let\'s review the deployment plan Friday', time: '3h', unread: 0, online: true },
  { id: 'c4', name: 'Sara Chen', role: 'Recruiter · Google', avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120', last: 'Impressed by your GitHub portfolio', time: '1d', unread: 1, online: false },
];

const SAMPLE_MSGS = [
  { id: 'm1', from: 'them', text: 'Hi Aarav! I reviewed your SRS draft — really solid work on the architecture section.', time: '10:30 AM' },
  { id: 'm2', from: 'me', text: 'Thank you Dr. Priya! I used the AI Project Architect to draft the initial structure, then refined it.', time: '10:32 AM' },
  { id: 'm3', from: 'them', text: 'That\'s smart. Can you add a failure-mode analysis section before Friday\'s review?', time: '10:35 AM' },
  { id: 'm4', from: 'me', text: 'Absolutely. I\'ll run the AI Risk Analysis agent and integrate it. Should have it by Thursday.', time: '10:36 AM' },
  { id: 'm5', from: 'them', text: 'Perfect. Great progress on the RAG pipeline by the way!', time: '10:38 AM' },
];

export function MessagesPage() {
  const [active, setActive] = useState(CONVERSATIONS[0]);
  const [msgs, setMsgs] = useState(SAMPLE_MSGS);
  const [input, setInput] = useState('');

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    setMsgs([...msgs, { id: `m${msgs.length + 1}`, from: 'me', text: input, time: 'now' }]);
    setInput('');
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold font-display tracking-tight">Messages</h2>
        <p className="text-app-muted text-sm">Chat with your guide, team, mentors, and recruiters</p>
      </div>

      <Card className="overflow-hidden" delay={0.1}>
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] h-[600px]">
          {/* Conversations list */}
          <div className="border-r border-app-border flex flex-col">
            <div className="p-3 border-b border-app-border">
              <div className="relative">
                <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                <input placeholder="Search conversations..." className="w-full bg-app-surface-2 border border-app-border rounded-lg pl-9 pr-3 py-2 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {CONVERSATIONS.map((c) => (
                <button key={c.id} onClick={() => setActive(c)}
                  className={`w-full flex items-center gap-3 p-3 border-b border-app-border text-left transition-colors ${active.id === c.id ? 'bg-brand-primary/5' : 'hover:bg-app-surface-2'}`}>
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
                      <span className="text-[12px] text-app-subtle truncate">{c.last}</span>
                      {c.unread > 0 && <span className="text-[10px] font-bold text-white bg-brand-primary rounded-full h-4 min-w-4 px-1 flex items-center justify-center shrink-0">{c.unread}</span>}
                    </div>
                  </div>
                </button>
              ))}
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
              <button className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"><Phone size={15} /></button>
              <button className="h-8 w-8 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"><Video size={15} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-app-subtle/30">
              {msgs.map((m) => (
                <motion.div key={m.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === 'me' ? 'gradient-primary text-white rounded-br-md' : 'bg-app-surface border border-app-border text-app-text rounded-bl-md'}`}>
                    {m.text}
                    <div className={`text-[10px] mt-1 ${m.from === 'me' ? 'text-white/60' : 'text-app-subtle'}`}>{m.time}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <form onSubmit={send} className="p-3 border-t border-app-border flex items-center gap-2">
              <button type="button" className="h-9 w-9 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text"><Paperclip size={16} /></button>
              <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type a message..." className="flex-1 bg-app-surface-2 border border-app-border rounded-xl px-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50" />
              <button type="submit" className="h-9 w-9 rounded-xl gradient-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity"><Send size={16} /></button>
            </form>
          </div>
        </div>
      </Card>
    </div>
  );
}
