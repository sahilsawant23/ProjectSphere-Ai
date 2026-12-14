import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CornerDownLeft, ArrowUp, ArrowDown } from 'lucide-react';
import { useCommandPalette } from '@/store/command';
import { useNavigate } from 'react-router-dom';

interface CommandItem {
  id: string;
  label: string;
  group: string;
  hint?: string;
  path?: string;
  action?: string;
}

const COMMANDS: CommandItem[] = [
  { id: 'overview', label: 'Go to Overview', group: 'Navigation', path: '/app' },
  { id: 'agents', label: 'Open AI Agents', group: 'Navigation', path: '/app/agents' },
  { id: 'kanban', label: 'Open Kanban Board', group: 'Navigation', path: '/app/kanban' },
  { id: 'analytics', label: 'View Analytics', group: 'Navigation', path: '/app/analytics' },
  { id: 'calendar', label: 'Open Calendar', group: 'Navigation', path: '/app/calendar' },
  { id: 'leaderboard', label: 'Leaderboard', group: 'Navigation', path: '/app/leaderboard' },
  { id: 'research-gap', label: 'Research Gap Analyzer', group: 'AI Tools', path: '/app/research-gap' },
  { id: 'onboarding', label: 'Register New Project', group: 'AI Tools', path: '/app/onboarding' },
  { id: 'architect', label: 'Run AI Project Architect', group: 'AI Agents', action: 'architect' },
  { id: 'research', label: 'Run AI Research Agent', group: 'AI Agents', action: 'research' },
  { id: 'scrum', label: 'Run AI Scrum Master', group: 'AI Agents', action: 'scrum' },
  { id: 'reviewer', label: 'Run AI Code Reviewer', group: 'AI Agents', action: 'reviewer' },
  { id: 'docs', label: 'Generate Documentation', group: 'AI Agents', action: 'docs' },
  { id: 'ppt', label: 'Generate Presentation', group: 'AI Agents', action: 'ppt' },
  { id: 'viva', label: 'Start AI Viva Examiner', group: 'AI Agents', action: 'viva' },
  { id: 'coach', label: 'Consult AI Team Coach', group: 'AI Agents', action: 'coach' },
  { id: 'settings', label: 'Open Settings', group: 'Account', path: '/app/settings' },
  { id: 'home', label: 'Back to Landing', group: 'Account', path: '/' },
];

export function CommandPalette() {
  const { open, set } = useCommandPalette();
  const navigate = useNavigate();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        set(!open);
      }
      if (e.key === 'Escape') set(false);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, set]);

  return (
    <AnimatePresence>
      {open && (
        createPortal(
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[12vh] px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => set(false)}
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
            <motion.div
              className="relative w-full max-w-xl glass-strong border border-app-border rounded-2xl shadow-float overflow-hidden"
              initial={{ scale: 0.96, y: -10, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: -10, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 px-4 py-3.5 border-b border-app-border">
                <Search size={18} className="text-app-subtle" />
                <input
                  autoFocus
                  placeholder="Search or run a command..."
                  className="flex-1 bg-transparent outline-none text-app-text placeholder:text-app-subtle text-[15px]"
                />
                <kbd className="hidden sm:flex items-center gap-1 text-[11px] text-app-subtle border border-app-border rounded px-1.5 py-0.5">esc</kbd>
              </div>
              <div className="max-h-[52vh] overflow-y-auto p-2">
                {groupCommands(COMMANDS).map(([group, items]) => (
                  <div key={group} className="mb-2">
                    <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-app-subtle">{group}</div>
                    {items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          if (item.path) navigate(item.path);
                          set(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left hover:bg-app-surface-2 transition-colors group"
                      >
                        <Search size={15} className="text-app-subtle group-hover:text-brand-primary" />
                        <span className="flex-1 text-sm text-app-text">{item.label}</span>
                        {item.path && <CornerDownLeft size={14} className="text-app-subtle opacity-0 group-hover:opacity-100" />}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between px-4 py-2.5 border-t border-app-border text-[11px] text-app-subtle">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1"><ArrowUp size={12} /><ArrowDown size={12} /> navigate</span>
                  <span className="flex items-center gap-1"><CornerDownLeft size={12} /> select</span>
                </div>
                <span>ProjectSphere AI</span>
              </div>
            </motion.div>
          </motion.div>,
          document.body
        )
      )}
    </AnimatePresence>
  );
}

function groupCommands(items: CommandItem[]): [string, CommandItem[]][] {
  const groups: Record<string, CommandItem[]> = {};
  for (const it of items) {
    (groups[it.group] ??= []).push(it);
  }
  return Object.entries(groups);
}
