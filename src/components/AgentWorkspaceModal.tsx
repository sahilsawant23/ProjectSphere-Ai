import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  X, Sparkles, Loader2, CheckCircle2, AlertTriangle, Lock, Download,
  Play, Mic, Printer, ShieldAlert, KanbanSquare
} from 'lucide-react';
import type { AgentDef } from '@/types';
import { useAuth } from '@/store/auth';
import { apiRequest } from '@/lib/apiClient';
import { agentIcon } from '@/lib/agentIcons';
import { getDashboardBasePath } from '@/lib/rbac';
import { kanbanColumns } from '@/data/dashboard';
import type { KanbanColumn } from '@/types';

type ExecStatus = 'Ready' | 'Initializing' | 'Processing' | 'Completed' | 'Failed' | 'Service Unavailable';

const KANBAN_KEY = 'ps-kanban-board';

export function AgentWorkspaceModal({
  agent,
  onClose,
  onExecuted,
}: {
  agent: AgentDef;
  onClose: () => void;
  onExecuted?: () => void;
}) {
  const { user, role, backendRole } = useAuth();
  const navigate = useNavigate();
  const Icon = agentIcon(agent.icon);

  const [status, setStatus] = useState<ExecStatus>('Ready');
  const [allowedForRole, setAllowedForRole] = useState<boolean>(true);
  const [serviceInfo, setServiceInfo] = useState<string>('Checking service...');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [output, setOutput] = useState<Record<string, unknown> | null>(null);

  // Structured agent inputs
  const [title, setTitle] = useState('ProjectSphere: AI-Powered Final Year Project Collaboration Platform');
  const [domain, setDomain] = useState('Academic Project Management & Applied AI');
  const [problem, setProblem] = useState('Manual team allocation, fragmented submissions, and lack of transparent review traceability.');
  const [technologies, setTechnologies] = useState('React 18, TypeScript, Node.js, Express.js, MySQL 8, Python Scikit-learn');
  const [repoUrl, setRepoUrl] = useState('https://github.com/sahilsawant23/ProjectSphere-Ai');
  const [docType, setDocType] = useState('Software Requirements Specification (SRS)');
  const [difficulty, setDifficulty] = useState('Intermediate');

  // Interactive tabs / edits / viva practice state
  const [activeTab, setActiveTab] = useState<string>('Problem Statement');
  const [editableNotes, setEditableNotes] = useState<string>('');
  const [vivaAnswer, setVivaAnswer] = useState<string>('');
  const [vivaFeedback, setVivaFeedback] = useState<string | null>(null);
  const [kanbanSynced, setKanbanSynced] = useState<boolean>(false);

  useEffect(() => {
    if (!user) return;
    apiRequest<{ executionMode?: string; allowedAgents?: string[]; serviceNote?: string }>('/api/agents/status')
      .then((res) => {
        if (res.ok) {
          const allowed = Array.isArray(res.data.allowedAgents) ? res.data.allowedAgents.includes(agent.id) : false;
          setAllowedForRole(allowed);
          setServiceInfo(res.data.serviceNote || 'Service ready');
        } else {
          setServiceInfo('Unable to verify service status');
        }
      })
      .catch(() => setStatus('Service Unavailable'));
  }, [user, agent.id]);

  const handleRunAgent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setErrorMsg(null);
    setKanbanSynced(false);
    setVivaFeedback(null);
    setStatus('Initializing');

    try {
      setStatus('Processing');
      const res = await apiRequest<{ output?: Record<string, unknown>; error?: string }>(`/api/agents/${agent.id}`, {
        method: 'POST',
        body: { title, domain, problem, technologies, repoUrl, docType, difficulty },
      });

      if (!res.ok) {
        setStatus('Failed');
        setErrorMsg(res.data?.error || `Execution denied (HTTP ${res.status}).`);
        return;
      }

      const out = res.data.output || {};
      setOutput(out);
      setEditableNotes(JSON.stringify(out, null, 2));
      setStatus('Completed');
      if (onExecuted) onExecuted();
    } catch {
      setStatus('Service Unavailable');
      setErrorMsg('Backend agent gateway could not be reached.');
    }
  };

  const handleSyncKanban = () => {
    const sprintPlan = (output?.sprintPlan as { suggestedTasks?: Array<{ title: string; priority: 'high' | 'medium' | 'low' }> }) || {};
    const suggested = sprintPlan.suggestedTasks || [];
    if (!suggested.length) return;
    try {
      const saved = localStorage.getItem(KANBAN_KEY);
      const cols: KanbanColumn[] = saved ? (JSON.parse(saved) as KanbanColumn[]) : kanbanColumns;
      const todoCol = cols.find((c) => c.id === 'todo') || cols[0];
      suggested.forEach((task, i) => {
        todoCol.cards.unshift({
          id: `scrum_${Date.now()}_${i}`,
          title: task.title,
          description: `Added from AI Scrum Master Sprint Plan (${title})`,
          priority: task.priority || 'medium',
          assignees: [user?.name?.split(' ')[0] || 'Team'],
          tags: ['AI Scrum Master'],
          progress: 0,
          due: 'Sprint 1',
          comments: 0,
        });
      });
      localStorage.setItem(KANBAN_KEY, JSON.stringify(cols));
      setKanbanSynced(true);
    } catch {
      // ignore storage errors
    }
  };

  const handleExport = (ext: 'md' | 'doc') => {
    const content = editableNotes || JSON.stringify(output, null, 2);
    const mime = ext === 'doc' ? 'application/msword;charset=utf-8' : 'text/markdown;charset=utf-8';
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `projectsphere-${agent.id}-output.${ext}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSpeechInput = () => {
    const W = window as unknown as {
      SpeechRecognition?: new () => { lang: string; onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; start: () => void };
      webkitSpeechRecognition?: new () => { lang: string; onresult: (ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; start: () => void };
    };
    const Rec = W.SpeechRecognition || W.webkitSpeechRecognition;
    if (!Rec) {
      setVivaFeedback('Browser Web Speech API is unavailable here — type your viva response in the box above.');
      return;
    }
    const rec = new Rec();
    rec.lang = 'en-US';
    rec.onresult = (ev) => {
      const txt = ev.results?.[0]?.[0]?.transcript;
      if (txt) setVivaAnswer((prev) => `${prev ? `${prev} ` : ''}${txt}`);
    };
    rec.start();
  };

  const evaluateVivaPractice = () => {
    const words = vivaAnswer.trim().split(/\s+/).filter(Boolean).length;
    if (words < 8) {
      setVivaFeedback('Practice Guidance: Expand your explanation to mention backend middleware enforcement, RBAC role verification, and database structure.');
      return;
    }
    setVivaFeedback(
      `Practice Check (${words} words): Good structured technical reasoning. Mention exact 401/403 status codes and human-approved K-Means clustering during your oral viva. Disclaimer: Educational practice assessment ONLY — not official university marks.`
    );
  };

  const statusColor =
    status === 'Completed'
      ? 'bg-emerald-500/15 text-emerald-500 border-emerald-500/30'
      : status === 'Processing' || status === 'Initializing'
      ? 'bg-sky-500/15 text-sky-500 border-sky-500/30'
      : status === 'Failed' || status === 'Service Unavailable'
      ? 'bg-rose-500/15 text-rose-500 border-rose-500/30'
      : 'bg-slate-500/10 text-slate-400 border-slate-500/20';

  return (
    <motion.div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-app-surface border border-app-border rounded-xl shadow-float"
        initial={{ scale: 0.98, y: 12 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.98, y: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-[#14181F] text-[#F2F4F7] px-6 py-4 border-b border-[#2A313D] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-9 w-9 rounded-lg bg-[#212731] border border-[#3B4454] text-[#4F83FF] flex items-center justify-center shrink-0">
              <Icon size={18} />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-[#EA7347]">AGENT {agent.number}</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${statusColor}`}>{status}</span>
              </div>
              <h3 className="font-semibold font-display text-base truncate">{agent.name}</h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-md text-[#A4ACB9] hover:text-white hover:bg-white/10">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-5 text-app-text">
          <p className="text-sm text-app-muted">{agent.description}</p>

          {/* Capabilities */}
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-app-subtle mb-2">Documented Capabilities</div>
            <div className="flex flex-wrap gap-1.5">
              {agent.capabilities.map((c) => (
                <span key={c} className="text-[11px] px-2.5 py-1 rounded-lg bg-app-surface-2 border border-app-border text-app-muted">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Auth & Permission Gate */}
          {!user ? (
            <div className="p-5 rounded-2xl border border-amber-500/30 bg-amber-500/10 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm text-amber-500">
                <Lock size={16} /> Authentication Required to Execute AI Agents
              </div>
              <p className="text-xs text-app-muted leading-relaxed">
                Public visitors can inspect all 8 ProjectSphere agent capabilities here. Signing in is required to verify your RBAC role and run an agent on your authorized workspace.
              </p>
              <button
                onClick={() => {
                  onClose();
                  navigate('/auth');
                }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl gradient-primary text-white text-xs font-bold shadow-glow"
              >
                Sign In to Run {agent.name}
              </button>
            </div>
          ) : !allowedForRole ? (
            <div className="p-5 rounded-2xl border border-rose-500/35 bg-rose-500/10 space-y-2">
              <div className="flex items-center gap-2 font-bold text-sm text-rose-500">
                <ShieldAlert size={16} /> 403 Permission Restricted for Role {backendRole ?? role?.toUpperCase()}
              </div>
              <p className="text-xs text-app-muted">
                Per the ProjectSphere backend RBAC matrix, your authenticated role cannot execute <strong>{agent.name}</strong>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRunAgent} className="space-y-4">
              <div className="p-3 rounded-xl bg-app-surface-2 border border-app-border flex items-center justify-between gap-2 text-xs">
                <span className="text-app-muted">{serviceInfo}</span>
                <span className="font-mono text-[11px] text-brand-primary font-semibold">Role: {backendRole}</span>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <label className="text-xs space-y-1">
                  <span className="font-semibold text-app-muted">Project Title / Topic</span>
                  <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text" />
                </label>
                <label className="text-xs space-y-1">
                  <span className="font-semibold text-app-muted">Domain</span>
                  <input value={domain} onChange={(e) => setDomain(e.target.value)} required className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text" />
                </label>
              </div>

              <label className="block text-xs space-y-1">
                <span className="font-semibold text-app-muted">Problem Description / Objectives</span>
                <textarea rows={2} value={problem} onChange={(e) => setProblem(e.target.value)} required className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text" />
              </label>

              <div className="grid sm:grid-cols-2 gap-3">
                {agent.id === 'reviewer' ? (
                  <label className="text-xs space-y-1 sm:col-span-2">
                    <span className="font-semibold text-app-muted">GitHub Repository or Pull Request URL</span>
                    <input value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text" />
                  </label>
                ) : agent.id === 'docs' ? (
                  <label className="text-xs space-y-1 sm:col-span-2">
                    <span className="font-semibold text-app-muted">Document Type</span>
                    <select value={docType} onChange={(e) => setDocType(e.target.value)} className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text">
                      <option>Project Synopsis</option>
                      <option>Software Requirements Specification (SRS)</option>
                      <option>Software Design Document (SDD)</option>
                      <option>Test Cases & QA Plan</option>
                      <option>IEEE Paper Draft</option>
                    </select>
                  </label>
                ) : agent.id === 'viva' ? (
                  <label className="text-xs space-y-1 sm:col-span-2">
                    <span className="font-semibold text-app-muted">Viva Difficulty Level</span>
                    <select value={difficulty} onChange={(e) => setDifficulty(e.target.value)} className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text">
                      <option>Basic</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                      <option>External Examiner Simulation</option>
                    </select>
                  </label>
                ) : (
                  <label className="text-xs space-y-1 sm:col-span-2">
                    <span className="font-semibold text-app-muted">Technology Stack</span>
                    <input value={technologies} onChange={(e) => setTechnologies(e.target.value)} className="w-full rounded-xl border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text" />
                  </label>
                )}
              </div>

              {errorMsg && (
                <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs text-rose-500 flex items-center gap-2">
                  <AlertTriangle size={15} /> {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'Initializing' || status === 'Processing'}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gradient-primary text-white text-xs font-bold shadow-glow disabled:opacity-60"
              >
                {status === 'Initializing' || status === 'Processing' ? (
                  <><Loader2 size={15} className="animate-spin" /> {status} on Server...</>
                ) : (
                  <><Play size={15} /> Run {agent.name}</>
                )}
              </button>
            </form>
          )}

          {/* Output Panel */}
          {output && status === 'Completed' && (
            <div className="border-t border-app-border pt-4 space-y-4">
              <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-amber-500 flex items-start gap-2">
                <AlertTriangle size={15} className="shrink-0 mt-0.5" />
                <div>
                  <strong>{String(output.providerLabel || 'Transparent Demo Mode')}: </strong>
                  <span>{String(output.disclaimer || '')}</span>
                </div>
              </div>

              {/* Architect tabbed view */}
              {agent.id === 'architect' && Boolean(output.tabs) && (
                <div className="space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {Object.keys(output.tabs as Record<string, unknown>).map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => setActiveTab(k)}
                        className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border ${
                          activeTab === k ? 'bg-brand-primary text-white border-brand-primary' : 'bg-app-surface-2 border-app-border text-app-muted'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                  </div>
                  <pre className="p-3.5 rounded-xl bg-app-surface-2 border border-app-border text-xs text-app-text whitespace-pre-wrap font-sans leading-relaxed">
                    {JSON.stringify((output.tabs as Record<string, unknown>)[activeTab], null, 2)}
                  </pre>
                </div>
              )}

              {/* Scrum Master direct Kanban sync */}
              {agent.id === 'scrum' && (
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSyncKanban}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                  >
                    <KanbanSquare size={14} /> {kanbanSynced ? 'Tasks Synced to Kanban!' : 'Add Suggested Tasks to Kanban'}
                  </button>
                  {kanbanSynced && (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate(`${getDashboardBasePath(role)}/kanban`);
                      }}
                      className="text-xs font-semibold text-brand-primary hover:underline"
                    >
                      Open Kanban Board →
                    </button>
                  )}
                </div>
              )}

              {/* Viva Interactive Practice */}
              {agent.id === 'viva' && (
                <div className="space-y-3 p-4 rounded-2xl bg-app-surface-2 border border-app-border">
                  <div className="text-xs font-bold text-app-text flex items-center justify-between">
                    <span>Interactive Practice Answer Check</span>
                    <button type="button" onClick={handleSpeechInput} className="inline-flex items-center gap-1 text-[11px] text-brand-primary font-semibold">
                      <Mic size={13} /> Voice Answer (if supported)
                    </button>
                  </div>
                  <textarea
                    rows={3}
                    value={vivaAnswer}
                    onChange={(e) => setVivaAnswer(e.target.value)}
                    placeholder="Type or speak your answer to one of the examiner viva questions above..."
                    className="w-full rounded-xl border border-app-border bg-app-surface px-3 py-2 text-xs text-app-text"
                  />
                  <button type="button" onClick={evaluateVivaPractice} className="px-4 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors">
                    Check Practice Response
                  </button>
                  {vivaFeedback && <p className="text-xs text-emerald-500 font-medium">{vivaFeedback}</p>}
                </div>
              )}

              {/* Editable & Exportable Structured Output */}
              <div className="space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold text-app-subtle flex items-center gap-1.5">
                    <CheckCircle2 size={14} className="text-emerald-500" /> Editable Agent Output
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button type="button" onClick={() => handleExport('md')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-app-border text-[11px] font-semibold hover:bg-app-surface-2">
                      <Download size={12} /> Export .MD
                    </button>
                    <button type="button" onClick={() => handleExport('doc')} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-app-border text-[11px] font-semibold hover:bg-app-surface-2">
                      <Download size={12} /> Export .DOC
                    </button>
                    <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-app-border text-[11px] font-semibold hover:bg-app-surface-2">
                      <Printer size={12} /> Print PDF
                    </button>
                  </div>
                </div>
                <textarea
                  rows={8}
                  value={editableNotes}
                  onChange={(e) => setEditableNotes(e.target.value)}
                  className="w-full rounded-xl border border-app-border bg-app-surface-2 p-3 font-mono text-[11px] text-app-text leading-relaxed"
                />
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
