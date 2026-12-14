import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2, Circle, FileText, Users, GraduationCap, GitBranch, Route,
  BookOpen, Sparkles, Download, Save, Rocket, QrCode, Share2, FileCode,
  Linkedin, Github, Globe, FileDown, PartyPopper, ArrowRight,
} from 'lucide-react';
import { useOnboarding } from '../store';
import { StepHeader } from '../components';
import type { ReactNode } from 'react';

export function StepSubmit() {
  const { checklist, recomputeChecklist, submit, submitted, details, reset, documents, mentors, team, github, roadmap, research } = useOnboarding();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!submitted) recomputeChecklist();
  }, [submitted, recomputeChecklist, documents, mentors, team, github, roadmap, research]);

  const items: { key: keyof typeof checklist; label: string; icon: ReactNode }[] = [
    { key: 'documents', label: 'All documents uploaded', icon: <FileText size={15} /> },
    { key: 'guide', label: 'Guide selected', icon: <GraduationCap size={15} /> },
    { key: 'team', label: 'Team complete', icon: <Users size={15} /> },
    { key: 'repository', label: 'Repository connected', icon: <GitBranch size={15} /> },
    { key: 'timeline', label: 'Timeline generated', icon: <Route size={15} /> },
    { key: 'research', label: 'Research completed', icon: <BookOpen size={15} /> },
  ];

  const allDone = Object.values(checklist).every(Boolean);
  const doneCount = Object.values(checklist).filter(Boolean).length;

  const handleSubmit = () => {
    submit();
    setShowSuccess(true);
  };

  if (submitted || showSuccess) {
    return <SuccessScreen details={details} onReset={() => { reset(); setShowSuccess(false); }} />;
  }

  return (
    <div>
      <StepHeader icon={<CheckCircle2 size={20} />} title="Final Submission" subtitle="Review your checklist and submit — a full project workspace will be created automatically." />

      {/* Completion ring */}
      <div className="flex items-center gap-4 rounded-2xl border border-app-border bg-app-surface-2 p-5 mt-6">
        <div className="relative h-20 w-20 shrink-0">
          <svg className="h-20 w-20 -rotate-90" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(var(--border))" strokeWidth="6" />
            <motion.circle
              cx="40" cy="40" r="34" fill="none" stroke="url(#submitGrad)" strokeWidth="6" strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 34}
              initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
              animate={{ strokeDashoffset: 2 * Math.PI * 34 - (2 * Math.PI * 34 * doneCount / items.length) }}
              transition={{ duration: 1, ease: 'easeOut' }}
            />
            <defs>
              <linearGradient id="submitGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold font-display text-app-text">{doneCount}/{items.length}</span>
          </div>
        </div>
        <div>
          <h4 className="text-sm font-semibold text-app-text">{allDone ? 'Ready to submit!' : 'Complete remaining items'}</h4>
          <p className="text-[12px] text-app-subtle mt-0.5">
            {allDone ? 'All requirements met — your project workspace will be created on submission.' : `${items.length - doneCount} items remaining before you can submit.`}
          </p>
        </div>
      </div>

      {/* Checklist */}
      <div className="mt-5 space-y-2.5">
        {items.map((item, i) => {
          const done = checklist[item.key];
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.06 }}
              className={`flex items-center gap-3 rounded-xl border p-3.5 ${done ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-app-border bg-app-surface-2'}`}
            >
              {done ? <CheckCircle2 size={18} className="text-emerald-500 shrink-0" /> : <Circle size={18} className="text-app-subtle shrink-0" />}
              <span className={`text-[13px] ${done ? 'text-app-text' : 'text-app-muted'}`}>{item.label}</span>
              {done && <span className="ml-auto text-[11px] font-medium text-emerald-500">Done</span>}
            </motion.div>
          );
        })}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <button
          disabled={!allDone}
          onClick={handleSubmit}
          className="flex-1 inline-flex items-center justify-center gap-2 text-sm font-medium text-white gradient-primary px-5 py-3 rounded-xl shadow-glow hover:opacity-90 transition-opacity disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Rocket size={16} /> Submit & Create Workspace
        </button>
        <button className="inline-flex items-center justify-center gap-2 text-sm font-medium border border-app-border bg-app-surface text-app-text px-5 py-3 rounded-xl hover:bg-app-surface-2 transition-colors">
          <Save size={16} /> Save Draft
        </button>
        <button className="inline-flex items-center justify-center gap-2 text-sm font-medium border border-app-border bg-app-surface text-app-text px-5 py-3 rounded-xl hover:bg-app-surface-2 transition-colors">
          <Download size={16} /> Generate PDF Summary
        </button>
      </div>
    </div>
  );
}

function SuccessScreen({ details, onReset }: { details: { title: string; domain: string }; onReset: () => void }) {
  const workspaceFeatures = [
    'Dashboard', 'Kanban Board', 'Timeline', 'Calendar', 'Task Manager',
    'Document Library', 'Meeting Scheduler', 'Chat', 'Research Center',
    'GitHub Analytics', 'AI Assistant', 'Health Dashboard',
  ];

  const bonusFeatures: { label: string; icon: ReactNode; desc: string }[] = [
    { label: 'QR Code', icon: <QrCode size={16} />, desc: 'Shareable project QR' },
    { label: 'Public Portfolio', icon: <Globe size={16} />, desc: 'Recruiter-visible page' },
    { label: 'Share Link', icon: <Share2 size={16} />, desc: 'Send to anyone' },
    { label: 'Export PDF', icon: <FileDown size={16} />, desc: 'Full project report' },
    { label: 'Export PPT', icon: <FileText size={16} />, desc: 'Presentation deck' },
    { label: 'Resume Description', icon: <FileCode size={16} />, desc: 'Auto-generated bullet' },
    { label: 'LinkedIn Post', icon: <Linkedin size={16} />, desc: 'Project showcase post' },
    { label: 'GitHub README', icon: <Github size={16} />, desc: 'Auto-generated docs' },
  ];

  return (
    <div className="flex flex-col items-center text-center py-8">
      {/* Confetti burst */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', damping: 14, stiffness: 200 }}
        className="h-20 w-20 rounded-3xl gradient-primary flex items-center justify-center mb-5 shadow-glow"
      >
        <PartyPopper size={36} className="text-white" />
      </motion.div>

      <motion.h2 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-2xl font-bold font-display text-app-text">
        Project Submitted!
      </motion.h2>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-sm text-app-muted mt-2 max-w-md">
        Your project <span className="font-semibold text-app-text">{details.title || 'workspace'}</span> is now live. A complete project workspace has been created with all the tools you need.
      </motion.p>

      {/* Workspace created */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 w-full max-w-2xl rounded-2xl border border-brand-primary/20 bg-gradient-to-br from-brand-primary/5 to-brand-accent/5 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles size={15} className="text-brand-primary" />
          <h4 className="text-[13px] font-semibold text-app-text">Your workspace includes</h4>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {workspaceFeatures.map((f, i) => (
            <motion.div
              key={f}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.04 }}
              className="flex items-center gap-2 rounded-lg bg-app-surface border border-app-border px-3 py-2"
            >
              <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
              <span className="text-[12px] text-app-text">{f}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bonus features */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-5 w-full max-w-2xl">
        <h4 className="text-[13px] font-semibold text-app-text mb-3 text-left">Bonus — generate & share</h4>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {bonusFeatures.map((b, i) => (
            <motion.button
              key={b.label}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.05 }}
              whileHover={{ y: -3 }}
              className="rounded-xl border border-app-border bg-app-surface-2 p-3 text-left hover:border-brand-primary/30 transition-colors"
            >
              <div className="h-8 w-8 rounded-lg bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-2">{b.icon}</div>
              <div className="text-[12px] font-medium text-app-text">{b.label}</div>
              <div className="text-[10px] text-app-subtle mt-0.5">{b.desc}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="flex gap-3 mt-8">
        <button className="inline-flex items-center gap-2 text-sm font-medium text-white gradient-primary px-5 py-2.5 rounded-xl shadow-glow hover:opacity-90 transition-opacity">
          <Rocket size={16} /> Go to Workspace <ArrowRight size={14} />
        </button>
        <button onClick={onReset} className="inline-flex items-center gap-2 text-sm font-medium border border-app-border bg-app-surface text-app-text px-5 py-2.5 rounded-xl hover:bg-app-surface-2 transition-colors">
          Register Another Project
        </button>
      </motion.div>
    </div>
  );
}
