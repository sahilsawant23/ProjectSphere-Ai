import { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquareText, X, Send, Compass } from 'lucide-react';
import { useAuth } from '@/store/auth';

interface Msg { role: 'user' | 'ai'; text: string; }

const SUGGESTIONS = [
  'What are my pending tasks?',
  'Summarize today\u2019s meeting.',
  'Draft my weekly progress note.',
  'What risks should I watch?',
];

const AI_REPLIES: Record<string, string> = {
  pending:
    'You have 3 pending tasks: 1) Build RAG pipeline with vector DB (due Jul 28, 65% done), 2) Design dashboard analytics module (due Jul 30, 40%), 3) Set up CI/CD on Vercel (due Aug 2).',
  meeting:
    'Guide sync with Dr. P. R. Patil covered: approved Synopsis v2 with minor revisions, suggested adding failure-mode notes, and scheduled the architecture review for Friday.',
  weekly:
    'Weekly progress summary: Progress +11% (88% overall) · 47 commits across 9 PRs · 2 tasks completed, 3 active · 1 schedule risk flagged on the RAG milestone.',
  risk:
    '2 active risks: 1) MEDIUM — RAG pipeline deadline (Jul 28) is tight; recommend pairing on the retrieval module today. 2) LOW — SDD diagrams need naming alignment with DFD Level 1.',
};

function reply(q: string): string {
  const t = q.toLowerCase();
  if (t.includes('pending') || t.includes('task')) return AI_REPLIES.pending;
  if (t.includes('meeting') || t.includes('summar')) return AI_REPLIES.meeting;
  if (t.includes('weekly') || t.includes('report') || t.includes('draft')) return AI_REPLIES.weekly;
  if (t.includes('risk')) return AI_REPLIES.risk;
  return 'I can help summarize pending tasks, recent guide sync notes, weekly progress drafts, or active sprint risks. Select a prompt below or type a question.';
}

export function AIAssistantWidget() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'there';
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    {
      role: 'ai',
      text: `Hi ${firstName}. Ask about your pending sprint tasks, supervisor sync notes, weekly progress summary, or project risks.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [msgs, typing, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMsgs((m) => [...m, { role: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { role: 'ai', text: reply(text) }]);
    }, 650);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-40 h-11 px-4 rounded-lg bg-[#14181F] dark:bg-brand-primary text-white border border-app-border-strong shadow-float flex items-center gap-2 text-xs font-semibold hover:opacity-95 transition-opacity"
        aria-label="Open ProjectSphere Assistant"
      >
        <MessageSquareText size={16} />
        <span>Project Assistant</span>
      </button>

      <AnimatePresence>
        {open &&
          createPortal(
            <motion.div
              className="fixed bottom-6 right-6 z-50 w-[calc(100vw-3rem)] sm:w-[390px] h-[540px] max-h-[80vh] bg-app-surface border border-app-border rounded-xl shadow-float flex flex-col overflow-hidden"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 16, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-app-border bg-app-surface-2">
                <div className="h-8 w-8 rounded-lg bg-brand-primary text-white flex items-center justify-center shrink-0">
                  <Compass size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-app-text">ProjectSphere Assistant</div>
                  <div className="text-[11px] text-app-subtle">Stage I Workspace Helper</div>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-app-subtle hover:text-app-text transition-colors p-1 rounded-md"
                  aria-label="Close assistant"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-none">
                {msgs.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[85%] rounded-lg px-3.5 py-2.5 text-[13px] leading-relaxed ${
                        m.role === 'user'
                          ? 'bg-brand-primary text-white'
                          : 'bg-app-surface-2 border border-app-border text-app-text'
                      }`}
                    >
                      {m.text}
                    </div>
                  </div>
                ))}
                {typing && (
                  <div className="flex justify-start">
                    <div className="bg-app-surface-2 border border-app-border rounded-lg px-3.5 py-2.5 text-xs text-app-subtle">
                      Drafting response...
                    </div>
                  </div>
                )}
                <div ref={endRef} />
              </div>

              {/* Suggestions */}
              {msgs.length <= 1 && (
                <div className="px-4 pb-2.5 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => send(s)}
                      className="text-[11px] px-2.5 py-1.5 rounded-md bg-app-surface-2 text-app-muted hover:text-app-text hover:border-app-border-strong border border-app-border transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="p-3 border-t border-app-border bg-app-surface">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    send(input);
                  }}
                  className="flex items-center gap-2"
                >
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about tasks, meetings, or risks..."
                    className="flex-1 bg-app-surface-2 border border-app-border rounded-lg px-3 py-2 text-sm text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary"
                  />
                  <button
                    type="submit"
                    className="h-9 w-9 rounded-lg bg-brand-primary hover:bg-brand-600 text-white flex items-center justify-center transition-colors shrink-0"
                    aria-label="Send message"
                  >
                    <Send size={15} />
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
