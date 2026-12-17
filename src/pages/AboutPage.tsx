import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Database,
  Cpu,
  Check,
  Lock,
} from 'lucide-react';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ThemeToggle } from '@/components/ThemeToggle';

const TIMELINE = [
  {
    stage: 'Stage I (Sem VII)',
    title: 'Problem Definition, IEEE Survey, SRS & UI Prototype',
    status: 'Completed',
    desc: 'Literature survey (2020–2026), 12-table MySQL ERD, UML/DFD architecture diagrams, and interactive React + TypeScript prototype.',
  },
  {
    stage: 'Milestone M2',
    title: 'Node.js / Express REST APIs & MySQL Persistence',
    status: 'Planned (Stage II)',
    desc: 'Production backend API endpoints, parameterized SQL queries, password hashing, and document storage.',
  },
  {
    stage: 'Milestone M3',
    title: 'Python Scikit-learn AI & GitHub REST Sync',
    status: 'Planned (Stage II)',
    desc: 'Live Python microservice for K-Means clustering, recommendation scoring, and authorized GitHub commit webhooks.',
  },
  {
    stage: 'Milestone M4',
    title: 'End-to-End Integration, Security Testing & Viva',
    status: 'Planned (Stage II)',
    desc: 'Unit, integration, RBAC authorization verification, and stakeholder evaluation.',
  },
];

const OBJECTIVES = [
  'Centralize academic project management across one role-based platform',
  'Support structured workspaces for Students, Guides, HODs, Admins & Industry',
  'Provide Scikit-learn K-Means candidate team suggestions with faculty approval',
  'Organize tasks, sprint milestones, and deadlines via Kanban boards',
  'Digitalize document submissions with version history & revision status',
  'Enable structured supervisor feedback and rubric-aligned evaluations',
  'Explore authorized GitHub REST API integration for commit visibility',
  'Connect student cohorts with industry problem statements & mentoring',
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-app text-app-text">
      <header className="sticky top-0 z-40 glass-strong border-b border-app-border">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <ProjectSphereLogo variant="navbar" />
          </Link>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              to="/presentation"
              className="hidden sm:inline-flex text-xs font-medium px-3 py-1.5 rounded-lg border border-app-border bg-app-surface hover:bg-app-surface-2 transition-colors"
            >
              Examiner Mode
            </Link>
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-brand-primary hover:bg-brand-600 px-3.5 py-2 rounded-lg transition-colors"
            >
              Launch Demo <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-14">
        {/* Editorial Intro */}
        <section className="border-b border-app-border pb-10 space-y-4">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-app-muted hover:text-app-text transition-colors"
          >
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
                Project Dossier · Group D-17 · Sandip University
              </div>
              <h1 className="text-3xl sm:text-5xl font-semibold font-display tracking-tight leading-[1.1]">
                About{' '}
                <span className="font-editorial italic font-normal text-brand-primary">ProjectSphere</span>
              </h1>
              <p className="text-app-muted text-base sm:text-[17px] leading-relaxed max-w-2xl">
                An academic project collaboration platform built for university departments, faculty mentors, and
                industry partners to unify team formation, milestone tracking, versioned document review, and viva evaluation.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-xl border border-app-border bg-app-surface p-4 text-xs space-y-1.5">
              <div className="font-semibold text-app-text">Stage I Implementation Scope</div>
              <div className="text-app-muted">School of Computer Sciences & Engineering (SOCSE)</div>
              <div className="font-mono text-[11px] text-brand-primary">Academic Year 2026 · Stage I Prototype</div>
            </div>
          </div>
        </section>

        {/* Objectives as structured 2-col ledger */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between flex-wrap gap-2">
            <h2 className="text-2xl font-semibold font-display">Project Objectives</h2>
            <span className="font-mono text-xs text-app-subtle">08 Core Deliverables</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-app-border rounded-xl bg-app-border overflow-hidden">
            {OBJECTIVES.map((obj, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 bg-app-surface text-sm text-app-text flex items-start gap-3"
              >
                <span className="font-mono text-xs font-semibold text-brand-accent mt-0.5 shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-[13px] text-app-muted leading-relaxed">{obj}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Role Architecture & Governance */}
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold font-display">Multi-Stakeholder Platform Governance</h2>

          <div className="rounded-xl border border-app-border bg-app-subtle p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-primary">
                Core Design Principle
              </div>
              <div className="text-xl font-semibold font-display text-app-text">
                Role-Verified Academic Collaboration
              </div>
              <p className="text-sm text-app-muted max-w-3xl">
                Every action across students, faculty guides, HODs, admins, industry partners, recruiters, and examiners is governed by server-side RBAC middleware.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { tag: 'RBAC', title: '7 Isolated Workspaces', desc: 'Dedicated routes & server middleware boundaries per authenticated role.' },
              { tag: 'AI', title: '8 Specialized Agents', desc: 'Structured decision support with transparent Demo Mode & permission gating.' },
              { tag: 'DATA', title: '12-Table MySQL Design', desc: 'Normalized relational schema with foreign keys & audit trails.' },
              { tag: 'ML', title: 'Human-Approved Clustering', desc: 'Scikit-learn K-Means suggestions require explicit faculty approval.' },
            ].map((m) => (
              <div key={m.title} className="rounded-xl border border-app-border bg-app-surface p-5 space-y-2">
                <div className="font-mono text-xs font-semibold text-brand-primary">{m.tag}</div>
                <div className="font-semibold text-base text-app-text">{m.title}</div>
                <div className="text-xs text-app-muted leading-relaxed">{m.desc}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Development Timeline */}
        <section className="space-y-5">
          <h2 className="text-2xl font-semibold font-display">Development Roadmap & Honest Status</h2>
          <div className="border border-app-border rounded-xl bg-app-surface divide-y divide-app-border overflow-hidden">
            {TIMELINE.map((t) => (
              <div key={t.stage} className="p-5 grid grid-cols-1 md:grid-cols-12 gap-3 items-start">
                <div className="md:col-span-3 flex items-center justify-between md:flex-col md:items-start gap-1.5">
                  <span className="font-mono text-xs font-semibold text-brand-primary">{t.stage}</span>
                  <span
                    className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
                      t.status === 'Completed'
                        ? 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border-emerald-600/20'
                        : 'bg-amber-600/10 text-amber-700 dark:text-amber-400 border-amber-600/20'
                    }`}
                  >
                    {t.status === 'Completed' && <Check size={11} />}
                    {t.status}
                  </span>
                </div>
                <div className="md:col-span-9 space-y-1">
                  <div className="font-semibold text-app-text">{t.title}</div>
                  <p className="text-xs text-app-muted leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Responsible AI */}
        <section className="rounded-xl border border-app-border bg-app-surface p-6 sm:p-8 space-y-4">
          <h2 className="text-xl font-semibold font-display flex items-center gap-2">
            <ShieldCheck className="text-emerald-700 dark:text-emerald-400" size={20} /> Security & Responsible AI Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-app-muted">
            <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border flex items-start gap-2.5">
              <Lock size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span>
                <strong className="text-app-text">Role-Based Access Control:</strong> Route & action separation across Student, Guide, HOD, Admin, and External roles.
              </span>
            </div>
            <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border flex items-start gap-2.5">
              <Database size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span>
                <strong className="text-app-text">Relational Integrity:</strong> Documented 12-table MySQL schema with parameterized query design & credential protection.
              </span>
            </div>
            <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border flex items-start gap-2.5">
              <Cpu size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span>
                <strong className="text-app-text">Human Oversight:</strong> K-Means team clusters are recommendations only; faculty review & approve official teams.
              </span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
