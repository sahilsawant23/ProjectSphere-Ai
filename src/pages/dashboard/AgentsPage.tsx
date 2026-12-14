import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, X, Loader2, CheckCircle2, Cpu } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { AGENTS } from '@/data/roles';
import { agentIcon } from '@/lib/agentIcons';
import type { AgentDef } from '@/types';

export function AgentsPage() {
  const [active, setActive] = useState<AgentDef | null>(null);

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Cpu size={20} className="text-brand-primary" />
          <h2 className="text-2xl font-bold font-display tracking-tight">AI Agents</h2>
          <Badge color="emerald">8 active</Badge>
        </div>
        <p className="text-app-muted text-sm">A crew of specialized AI agents, each an expert in one phase of your project. Click any agent to run it.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AGENTS.map((agent, i) => {
          const Icon = agentIcon(agent.icon);
          return (
            <motion.button
              key={agent.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ y: -6 }}
              onClick={() => setActive(agent)}
              className="text-left bg-app-surface border border-app-border rounded-2xl p-5 shadow-soft group relative overflow-hidden"
            >
              <div className={`absolute -top-8 -right-8 h-24 w-24 rounded-full ${agentBg(agent.color)} blur-2xl opacity-50 group-hover:opacity-80 transition-opacity`} />
              <div className="relative">
                <div className={`h-12 w-12 rounded-2xl flex items-center justify-center mb-3 ${agentBg(agent.color)} group-hover:scale-110 transition-transform`}>
                  <Icon size={22} className={agentText(agent.color)} />
                </div>
                <h3 className="text-sm font-semibold text-app-text">{agent.name}</h3>
                <p className="text-[12px] text-brand-primary font-medium mt-0.5">{agent.role}</p>
                <p className="text-[12px] text-app-muted mt-2 leading-relaxed line-clamp-2">{agent.description}</p>
                <div className="flex flex-wrap gap-1 mt-3">
                  {agent.outputs.slice(0, 3).map((o) => <Badge key={o} color={agent.color}>{o}</Badge>)}
                  {agent.outputs.length > 3 && <Badge color="slate">+{agent.outputs.length - 3}</Badge>}
                </div>
                <div className="flex items-center gap-1 text-[12px] text-brand-primary mt-3 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Run agent <ArrowRight size={13} />
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Agent comparison strip */}
      <Card className="p-5" delay={0.3}>
        <h3 className="font-semibold font-display text-app-text mb-3 flex items-center gap-2"><Sparkles size={16} className="text-brand-accent" /> How agents collaborate</h3>
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {AGENTS.map((a, i) => (
            <div key={a.id} className="flex items-center gap-2 shrink-0">
              <div className={`px-3 py-2 rounded-xl border text-[12px] font-medium ${agentBorder(a.color)} ${agentText(a.color)}`}>{a.name.replace('AI ', '')}</div>
              {i < AGENTS.length - 1 && <ArrowRight size={14} className="text-app-subtle shrink-0" />}
            </div>
          ))}
        </div>
        <p className="text-[12px] text-app-subtle mt-2">Agents share context through your project's AI Brain, so each one builds on the last's output.</p>
      </Card>

      <AnimatePresence>
        {active && <AgentRunner agent={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </div>
  );
}

function AgentRunner({ agent, onClose }: { agent: AgentDef; onClose: () => void }) {
  const [phase, setPhase] = useState<'idle' | 'running' | 'done'>('idle');
  const [progress, setProgress] = useState(0);
  const Icon = agentIcon(agent.icon);

  const run = () => {
    setPhase('running');
    setProgress(0);
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(iv); setPhase('done'); return 100; }
        return p + 4;
      });
    }, 60);
  };

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
      <motion.div
        className="relative w-full max-w-lg glass-strong border border-app-border rounded-3xl shadow-float overflow-hidden"
        initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
        transition={{ type: 'spring', damping: 24, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={`h-1.5 ${agentBgSolid(agent.color)}`} />
        <div className="p-6">
          <div className="flex items-start gap-4 mb-5">
            <div className={`h-12 w-12 rounded-2xl flex items-center justify-center ${agentBg(agent.color)}`}>
              <Icon size={22} className={agentText(agent.color)} />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold font-display text-app-text">{agent.name}</h3>
              <p className="text-[12px] text-app-subtle">{agent.role}</p>
            </div>
            <button onClick={onClose} className="text-app-subtle hover:text-app-text"><X size={18} /></button>
          </div>

          <p className="text-sm text-app-muted leading-relaxed mb-4">{agent.description}</p>

          <div className="space-y-1.5 mb-5">
            {agent.outputs.map((o, i) => (
              <div key={o} className="flex items-center gap-2 text-[13px]">
                {phase === 'done' || progress > (i / agent.outputs.length) * 100 ? (
                  <CheckCircle2 size={15} className="text-emerald-500" />
                ) : phase === 'running' && progress > ((i - 0.5) / agent.outputs.length) * 100 ? (
                  <Loader2 size={15} className="text-brand-primary animate-spin" />
                ) : (
                  <div className="h-3.5 w-3.5 rounded-full border border-app-border" />
                )}
                <span className={phase === 'done' || progress > (i / agent.outputs.length) * 100 ? 'text-app-text' : 'text-app-subtle'}>{o}</span>
              </div>
            ))}
          </div>

          {phase === 'running' && (
            <div className="mb-4">
              <div className="h-2 bg-app-surface-2 rounded-full overflow-hidden">
                <motion.div className={`h-full ${agentBgSolid(agent.color)} rounded-full`} style={{ width: `${progress}%` }} />
              </div>
              <div className="text-[11px] text-app-subtle mt-1.5 text-right">{progress}%</div>
            </div>
          )}

          {phase === 'done' ? (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                <div className="flex items-center gap-2 text-sm font-medium text-emerald-500 mb-1"><CheckCircle2 size={15} /> Generation complete</div>
                <p className="text-[12px] text-app-muted">All outputs ready in your project workspace. The AI Brain has indexed them for future queries.</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setPhase('idle'); setProgress(0); }} className="flex-1 py-2.5 rounded-xl border border-app-border text-sm text-app-text hover:bg-app-surface-2 transition-colors">Run again</button>
                <button className="flex-1 py-2.5 rounded-xl gradient-primary text-white text-sm font-medium hover:opacity-90 transition-opacity">View outputs</button>
              </div>
            </div>
          ) : (
            <button
              onClick={run}
              disabled={phase === 'running'}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-medium text-white transition-opacity disabled:opacity-60 ${agentBgSolid(agent.color)}`}
            >
              {phase === 'running' ? <><Loader2 size={16} className="animate-spin" /> Generating...</> : <><Sparkles size={16} /> Run {agent.name}</>}
            </button>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function agentBg(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500/10', sky: 'bg-sky-500/10', amber: 'bg-amber-500/10', rose: 'bg-rose-500/10', violet: 'bg-violet-500/10', cyan: 'bg-cyan-500/10', indigo: 'bg-indigo-500/10', teal: 'bg-teal-500/10' };
  return m[c] ?? m.emerald;
}
function agentText(c: string) {
  const m: Record<string, string> = { emerald: 'text-emerald-500', sky: 'text-sky-500', amber: 'text-amber-500', rose: 'text-rose-500', violet: 'text-violet-500', cyan: 'text-cyan-500', indigo: 'text-indigo-500', teal: 'text-teal-500' };
  return m[c] ?? m.emerald;
}
function agentBgSolid(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500', sky: 'bg-sky-500', amber: 'bg-amber-500', rose: 'bg-rose-500', violet: 'bg-violet-500', cyan: 'bg-cyan-500', indigo: 'bg-indigo-500', teal: 'bg-teal-500' };
  return m[c] ?? m.emerald;
}
function agentBorder(c: string) {
  const m: Record<string, string> = { emerald: 'border-emerald-500/20', sky: 'border-sky-500/20', amber: 'border-amber-500/20', rose: 'border-rose-500/20', violet: 'border-violet-500/20', cyan: 'border-cyan-500/20', indigo: 'border-indigo-500/20', teal: 'border-teal-500/20' };
  return m[c] ?? m.emerald;
}
