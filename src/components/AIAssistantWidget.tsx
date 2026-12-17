import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, Brain } from 'lucide-react';

interface Msg { role: 'user' | 'ai'; text: string; }

const SUGGESTIONS = [
  'What are my pending tasks?',
  'Summarize today\u2019s meeting.',
  'Generate my weekly report.',
  'What risks should I watch?',
];

const AI_REPLIES: Record<string, string> = {
  'pending': 'You have 3 pending tasks: 1) Build RAG pipeline with vector DB (due Jul 28, 65% done), 2) Design dashboard analytics module (due Jul 30, 40%), 3) Set up CI/CD on Vercel (due Aug 2). The RAG task is your highest priority \u2014 I estimate 6 hours of work remaining.',
  'meeting': 'Today\u2019s guide sync with Dr. Priya covered: approved your SRS draft with minor revisions, suggested adding a failure-mode section, and moved the deployment plan review to next week. Action items: revise SRS by Thursday, prepare architecture diagram for Friday\u2019s sprint planning.',
  'weekly': 'Weekly report drafted: \u2022 Progress +11% (now 88%) \u2022 47 commits across 9 PRs \u2022 2 tasks completed, 3 in progress \u2022 Innovation score up to 91 \u2022 1 risk flagged (RAG deadline). Want me to email this to Dr. Priya?',
  'risk': '2 active risks: 1) MEDIUM \u2014 RAG pipeline deadline (Jul 28) is tight; recommend pair-programming with Rohan today. 2) LOW \u2014 documentation lagging behind code; the AI Documentation Agent can auto-generate the SDD from your commits.',
};

function reply(q: string): string {
  const t = q.toLowerCase();
  if (t.includes('pending') || t.includes('task')) return AI_REPLIES.pending;
  if (t.includes('meeting') || t.includes('summar')) return AI_REPLIES.meeting;
  if (t.includes('weekly') || t.includes('report')) return AI_REPLIES.weekly;
  if (t.includes('risk')) return AI_REPLIES.risk;
  return 'I\u2019m your project\u2019s AI Brain. I can answer questions about tasks, meetings, reports, research, code, and risks. Try asking \u201cWhat are my pending tasks?\u201d or \u201cSummarize today\u2019s meeting.\u201d';
}

export function AIAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { role: 'ai', text: 'Hi Aarav! I\u2019m your project\u2019s AI Brain. I remember your docs, meetings, code, and tasks. What can I help with?' },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, typing, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: 'ai', text: reply(text) }]);
    }, 900);
  };

  return (
    <>
      {/* Launcher */}
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 h-14 w-14 rounded-2xl gradient-primary text-white shadow-glow flex items-center justify-center"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        aria-label="Open AI assistant"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', damping: 18, stiffness: 260, delay: 0.4 }}
      >
        <motion.span
          animate={{ rotate: [0, 12, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Sparkles size={24} />
        </motion.span>
        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white/30 animate-pulse" />
      </motion.button>

      <AnimatePresence>
        {open && createPortal(
          <motion.div
            className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[400px] h-[560px] max-h-[80vh] glass-strong border border-app-border rounded-3xl shadow-float flex flex-col overflow-hidden"
            initial={{ scale: 0.9, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 30, opacity: 0 }}
            transition={{ type: 'spring', damping: 24, stiffness: 300 }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-app-border">
              <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center text-white">
                <Brain size={18} />
              </div>
              <div className="flex-1">
                <div className="text-sm font-semibold text-app-text">AI Brain</div>
                <div className="text-[11px] text-app-subtle flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Connected to NeuralDoc AI
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-app-subtle hover:text-app-text transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-none">
              {msgs.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'gradient-primary text-white rounded-br-md'
                      : 'bg-app-surface-2 text-app-text rounded-bl-md'
                  }`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-app-surface-2 rounded-2xl rounded-bl-md px-4 py-3 flex gap-1">
                    {[0, 1, 2].map((d) => (
                      <motion.span key={d} className="h-1.5 w-1.5 rounded-full bg-app-subtle"
                        animate={{ y: [0, -4, 0] }} transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.15 }} />
                    ))}
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Suggestions */}
            {msgs.length <= 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button key={s} onClick={() => send(s)}
                    className="text-[12px] px-2.5 py-1.5 rounded-lg bg-app-surface-2 text-app-muted hover:text-brand-primary hover:border-brand-primary/30 border border-app-border transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="p-3 border-t border-app-border">
              <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex items-center gap-2">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask your project brain anything..."
                  className="flex-1 bg-app-surface-2 border border-app-border rounded-xl px-3.5 py-2.5 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50"
                />
                <button type="submit" className="h-10 w-10 rounded-xl gradient-primary text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                  <Send size={16} />
                </button>
              </form>
            </div>
          </motion.div>,
          document.body
        )}
      </AnimatePresence>
    </>
  );
}
