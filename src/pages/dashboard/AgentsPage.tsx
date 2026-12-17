import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Cpu, ShieldCheck, Lock, Clock } from 'lucide-react';
import { Card, Badge } from '@/components/ui';
import { AGENTS } from '@/data/roles';
import { agentIcon } from '@/lib/agentIcons';
import { useAuth } from '@/store/auth';
import { apiRequest } from '@/lib/apiClient';
import { AgentWorkspaceModal } from '@/components/AgentWorkspaceModal';
import type { AgentDef } from '@/types';

interface AgentRunSummary {
  id: string;
  agentId: string;
  executionMode: string;
  inputSummary: string;
  createdAt: string;
}

export function AgentsPage() {
  const { backendRole, role } = useAuth();
  const [active, setActive] = useState<AgentDef | null>(null);
  const [allowedIds, setAllowedIds] = useState<string[]>([]);
  const [serviceNote, setServiceNote] = useState('Checking backend agent matrix...');
  const [history, setHistory] = useState<AgentRunSummary[]>([]);

  const loadAgentMeta = () => {
    apiRequest<{ allowedAgents?: string[]; serviceNote?: string }>('/api/agents/status')
      .then((res) => {
        if (res.ok) {
          setAllowedIds(res.data.allowedAgents || []);
          setServiceNote(res.data.serviceNote || '');
        }
      })
      .catch(() => {});

    apiRequest<{ runs?: AgentRunSummary[] }>('/api/agents/history')
      .then((res) => {
        if (res.ok && Array.isArray(res.data.runs)) {
          setHistory(res.data.runs);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    loadAgentMeta();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Cpu size={20} className="text-brand-primary" />
            <h2 className="text-2xl font-bold font-display tracking-tight">ProjectSphere 8-Agent Workspace</h2>
            <Badge color="emerald">{allowedIds.length} Authorized</Badge>
          </div>
          <p className="text-app-muted text-sm">{serviceNote} • Role: <strong className="uppercase">{backendRole ?? role}</strong></p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {AGENTS.map((agent, i) => {
          const Icon = agentIcon(agent.icon);
          const permitted = allowedIds.includes(agent.id);
          return (
            <motion.button
              key={agent.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setActive(agent)}
              className={`text-left bg-app-surface border rounded-xl p-5 shadow-soft group relative overflow-hidden transition-colors ${
                permitted ? 'border-app-border hover:border-brand-primary/60' : 'border-app-border opacity-70'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${agentBg(agent.color)}`}>
                  <Icon size={19} className={agentText(agent.color)} />
                </div>
                {permitted ? (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20 inline-flex items-center gap-1">
                    <ShieldCheck size={11} /> Allowed
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-red-600/10 text-red-700 dark:text-red-400 border border-red-600/20 inline-flex items-center gap-1">
                    <Lock size={11} /> 403 Restricted
                  </span>
                )}
              </div>
              <div className="text-[10px] font-mono text-app-subtle">AGENT {agent.number}</div>
              <h3 className="text-sm font-semibold text-app-text mt-0.5">{agent.name}</h3>
              <p className="text-[12px] text-brand-primary font-medium mt-0.5">{agent.tagline}</p>
              <p className="text-[12px] text-app-muted mt-2 leading-relaxed line-clamp-2">{agent.description}</p>
              <div className="flex items-center gap-1 text-[12px] text-brand-primary mt-3 font-semibold">
                {permitted ? 'Open Workspace' : 'Inspect Policy'} <ArrowRight size={13} />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Protected Agent History */}
      <Card className="p-5 space-y-3" hover={false}>
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-app-text flex items-center gap-2">
            <Clock size={16} className="text-brand-primary" /> Protected Agent Execution History ({history.length})
          </h3>
          <span className="text-[11px] text-app-subtle">Scoped to authorized project & user</span>
        </div>
        {history.length === 0 ? (
          <p className="text-xs text-app-muted">No agent runs recorded in this server session yet. Click an authorized agent above to run it.</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-2.5">
            {history.map((r) => (
              <div key={r.id} className="p-3 rounded-xl bg-app-surface-2 border border-app-border text-xs flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-app-text uppercase">{r.agentId}</div>
                  <div className="text-app-muted truncate">{r.inputSummary}</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary shrink-0">
                  {r.executionMode}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>

      <AnimatePresence>
        {active && (
          <AgentWorkspaceModal
            agent={active}
            onClose={() => setActive(null)}
            onExecuted={loadAgentMeta}
          />
        )}
      </AnimatePresence>
    </div>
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
