import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Users,
  Target,
  ShieldCheck,
  Database,
  Cpu,
  CheckCircle2,
  Clock,
  Lock,
} from 'lucide-react';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ThemeToggle } from '@/components/ThemeToggle';

const TEAM_MEMBERS = [
  { name: 'Tanvi Deore', role: 'Research Coordination, SRS & Documentation', focus: 'IEEE Survey & Lifecycle Workflows' },
  { name: 'Sahil Sawant', role: 'System Architecture & Full-Stack Integration', focus: '4-Layer Architecture, React UI & Deployment' },
  { name: 'Niraj Aher', role: 'Database Design & Backend APIs', focus: '12-Table MySQL Schema & Express Services' },
  { name: 'Pratap Jadhav', role: 'Interface Development & Testing', focus: 'Dashboards, Validation & Test Cases' },
];

const TIMELINE = [
  { stage: 'Stage I (Sem VII)', title: 'Problem Definition, IEEE Survey, SRS & UI Prototype', status: 'Completed', desc: 'Literature survey (2020–2026), 12-table MySQL ERD, UML/DFD architecture diagrams, and interactive React + TypeScript prototype.' },
  { stage: 'Milestone M2', title: 'Node.js / Express REST APIs & MySQL Persistence', status: 'Planned (Stage II)', desc: 'Production backend API endpoints, parameterized SQL queries, password hashing, and document storage.' },
  { stage: 'Milestone M3', title: 'Python Scikit-learn AI & GitHub REST Sync', status: 'Planned (Stage II)', desc: 'Live Python microservice for K-Means clustering, recommendation scoring, and authorized GitHub commit webhooks.' },
  { stage: 'Milestone M4', title: 'End-to-End Integration, Security Testing & Viva', status: 'Planned (Stage II)', desc: 'Unit, integration, RBAC authorization verification, and stakeholder evaluation.' },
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
            <Link to="/presentation" className="hidden sm:inline-flex text-xs font-medium px-3 py-1.5 rounded-lg border border-app-border hover:bg-app-surface-2">
              Examiner Mode
            </Link>
            <Link to="/auth" className="inline-flex items-center gap-1.5 text-xs font-medium text-white gradient-primary px-3.5 py-2 rounded-xl shadow-glow">
              Launch Demo <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-12 space-y-14">
        {/* Hero intro */}
        <section className="rounded-3xl hero-dark-surface text-white p-8 sm:p-12 border border-white/10 space-y-4">
          <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-white">
            <ArrowLeft size={14} /> Back to Home
          </Link>
          <h1 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight">About ProjectSphere</h1>
          <p className="text-slate-300 max-w-3xl text-base sm:text-lg leading-relaxed">
            <strong>ProjectSphere: AI-Powered Final Year Project Collaboration Platform</strong> is a B.Tech. Computer Science and Engineering project at{' '}
            <strong>Sandip University, Nashik</strong> (School of Computer Sciences and Engineering, Academic Year 2026–2027), designed to unify academic
            project management, AI-assisted team formation, milestone tracking, document review, and industry collaboration.
          </p>
          <p className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
            Where Ideas Connect. Projects Evolve. Innovation Happens.
          </p>
        </section>

        {/* Objectives */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-display flex items-center gap-2">
            <Target className="text-brand-primary" size={22} /> Project Objectives
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              'Centralize academic project management across one role-based platform',
              'Support structured workspaces for Students, Guides, HODs, Admins & Industry',
              'Provide Scikit-learn K-Means candidate team suggestions with faculty approval',
              'Organize tasks, sprint milestones, and deadlines via Kanban boards',
              'Digitalize document submissions with version history & revision status',
              'Enable structured supervisor feedback and rubric-aligned evaluations',
              'Explore authorized GitHub REST API integration for commit visibility',
              'Connect student cohorts with industry problem statements & mentoring',
            ].map((obj, idx) => (
              <div key={idx} className="rounded-2xl border border-app-border bg-app-surface p-4 text-sm text-app-muted flex items-start gap-2.5 shadow-soft">
                <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                <span>{obj}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Team & Guide */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-display flex items-center gap-2">
            <Users className="text-brand-primary" size={22} /> Project Team & Guidance
          </h2>

          <div className="rounded-2xl border border-brand-primary/25 bg-brand-primary/5 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="h-14 w-14 rounded-2xl gradient-primary text-white flex items-center justify-center shrink-0">
                <GraduationCap size={26} />
              </div>
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Project Guide</div>
                <div className="text-xl font-bold font-display text-app-text">Dr. P. R. Patil</div>
                <div className="text-sm text-app-muted">Professor, School of Computer Sciences and Engineering • Sandip University, Nashik</div>
              </div>
            </div>
            <span className="text-xs font-medium px-3 py-1.5 rounded-full bg-app-surface border border-app-border text-app-muted shrink-0">
              Academic Year 2026–2027
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM_MEMBERS.map((m) => (
              <div key={m.name} className="rounded-2xl border border-app-border bg-app-surface p-5 shadow-soft space-y-2">
                <div className="h-10 w-10 rounded-xl bg-brand-primary/10 text-brand-primary font-bold flex items-center justify-center">
                  {m.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="font-bold text-base text-app-text">{m.name}</div>
                <div className="text-xs font-medium text-brand-primary">{m.role}</div>
                <div className="text-xs text-app-muted">{m.focus}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Development Timeline */}
        <section className="space-y-5">
          <h2 className="text-2xl font-bold font-display flex items-center gap-2">
            <Clock className="text-brand-primary" size={22} /> Development Roadmap & Honest Status
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {TIMELINE.map((t) => (
              <div key={t.stage} className="rounded-2xl border border-app-border bg-app-surface p-5 shadow-soft space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-primary">{t.stage}</span>
                  <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full ${t.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-amber-500/10 text-amber-500'}`}>
                    {t.status}
                  </span>
                </div>
                <div className="font-bold text-app-text">{t.title}</div>
                <p className="text-xs text-app-muted leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Security & Responsible AI */}
        <section className="rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-soft space-y-4">
          <h2 className="text-xl font-bold font-display flex items-center gap-2">
            <ShieldCheck className="text-emerald-500" size={21} /> Security & Responsible AI Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs text-app-muted">
            <div className="p-3.5 rounded-xl bg-app-surface-2 border border-app-border flex items-start gap-2">
              <Lock size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span><strong>Role-Based Access Control:</strong> Route & action separation across Student, Guide, HOD, Admin, and External roles.</span>
            </div>
            <div className="p-3.5 rounded-xl bg-app-surface-2 border border-app-border flex items-start gap-2">
              <Database size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span><strong>Relational Integrity:</strong> Documented 12-table MySQL schema with parameterized query design & credential protection.</span>
            </div>
            <div className="p-3.5 rounded-xl bg-app-surface-2 border border-app-border flex items-start gap-2">
              <Cpu size={14} className="text-brand-primary mt-0.5 shrink-0" />
              <span><strong>Human Oversight:</strong> K-Means team clusters are recommendations only; faculty review & approve official teams.</span>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
