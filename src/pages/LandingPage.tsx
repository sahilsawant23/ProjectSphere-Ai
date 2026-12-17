import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Menu,
  X,
  Users,
  GitBranch,
  KanbanSquare,
  ScanSearch,
  Database,
  ShieldCheck,
  Play,
  Presentation,
  ChevronRight,
  Lock,
  FileCheck2,
  Cpu,
} from 'lucide-react';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProductTourModal } from '@/components/ProductTourModal';
import { AgentWorkspaceModal } from '@/components/AgentWorkspaceModal';
import { AGENTS } from '@/data/roles';
import { agentIcon } from '@/lib/agentIcons';
import type { AgentDef } from '@/types';

const LIFECYCLE_STAGES = [
  {
    id: 1,
    title: 'Student Registration',
    role: 'Student & Admin',
    submitted: 'Institutional email, full name, PRN, and department credentials',
    output: 'Verified user record in USERS table with role-based session',
    next: 'Profile & Skill Configuration',
    desc: 'Students authenticate into their institutional workspace using role-verified credentials and server-derived permissions.',
  },
  {
    id: 2,
    title: 'Profile & Skill Configuration',
    role: 'Student',
    submitted: 'CGPA indicator, technical skills, domain interests, availability',
    output: 'Structured STUDENT_PROFILE feature vector for team matching',
    next: 'Project Proposal Submission',
    desc: 'Students maintain verified skill tags and academic attributes used exclusively for transparent, faculty-reviewed project grouping.',
  },
  {
    id: 3,
    title: 'Project Proposal Submission',
    role: 'Student / Team Lead',
    submitted: 'Title, domain, problem statement, objectives, abstract',
    output: 'Draft/Submitted record in PROJECTS table + Research Gap summary',
    next: 'AI-Assisted Team Formation',
    desc: 'Teams draft proposals inside the 10-step onboarding wizard and examine research gaps before formal faculty review.',
  },
  {
    id: 4,
    title: 'AI-Assisted Team Formation',
    role: 'Python K-Means + Faculty',
    submitted: 'Normalized GPA, encoded technical skills & interest profiles',
    output: 'Balanced candidate team clusters in RECOMMENDATIONS',
    next: 'Supervisor Allocation',
    desc: 'Scikit-learn K-Means proposes candidate teams to balance complementary competencies; faculty always review and approve.',
  },
  {
    id: 5,
    title: 'Supervisor Allocation',
    role: 'HOD / Faculty Guide',
    submitted: 'Guide domain specialization & supervision workload limits',
    output: 'Confirmed supervisor_id assignment & approved TEAMS mapping',
    next: 'Project Planning',
    desc: 'Guides accept teams directly or via shareable invitation links, balancing mentoring capacity across cohorts.',
  },
  {
    id: 6,
    title: 'Project Planning',
    role: 'Student Team & Guide',
    submitted: 'Sprint breakdown, deliverables & checkpoint target dates',
    output: 'Initialized MILESTONES roadmap aligned with Stage I & II calendar',
    next: 'Task & Milestone Tracking',
    desc: 'Teams convert objectives into structured sprints, Work Breakdown deliverables, and scheduled review checkpoints.',
  },
  {
    id: 7,
    title: 'Task & Milestone Tracking',
    role: 'Student Team & Guide',
    submitted: 'Kanban status moves, task completions & authorized GitHub commits',
    output: 'Updated TASKS, COMMITS & progress indicators for supervisors',
    next: 'Document Submission',
    desc: 'Boards track To Do, In Progress, In Review, and Done tasks alongside optional repository commit metadata.',
  },
  {
    id: 8,
    title: 'Document Submission',
    role: 'Student',
    submitted: 'Synopsis, SRS, SDD, Stage I Poster, Reports & Presentations',
    output: 'Versioned file metadata & status tracking in DOCUMENTS table',
    next: 'Supervisor Review & Feedback',
    desc: 'Students upload categorized artifacts with preserved version history rather than scattered email attachments.',
  },
  {
    id: 9,
    title: 'Supervisor Review & Feedback',
    role: 'Faculty Guide & HOD',
    submitted: 'Structured review comments, revision requests, or stage approvals',
    output: 'Timestamped FEEDBACK entries linked to specific submissions',
    next: 'Final Evaluation & Completion',
    desc: 'Supervisors inspect deliverables, flag early risk indicators, and record constructive revision cycles.',
  },
  {
    id: 10,
    title: 'Final Evaluation & Completion',
    role: 'External Examiner & HOD',
    submitted: 'Rubric evaluation scores, viva feedback & project archive approval',
    output: 'Completed project record & showcase summary',
    next: 'Academic Archive / Industry Showcase',
    desc: 'External examiners review the complete SRS, architecture, code demo, and viva through a clean evaluation workspace.',
  },
];

const ROLE_PERSPECTIVES = [
  {
    id: 'student',
    title: 'Student',
    route: '/student/dashboard',
    category: 'Principal Category · Implemented Prototype',
    summary:
      'Centralized workspace for skill profiles, K-Means team matching, shareable team invites, Kanban sprints, versioned submissions, and GitHub linking.',
    items: [
      'Profile completeness & verified skill tags',
      '10-step onboarding & invite links for teammates and guides',
      'Kanban task board & milestone progress',
      'Versioned document upload & supervisor feedback',
    ],
  },
  {
    id: 'faculty',
    title: 'Faculty Guide',
    route: '/guide/dashboard',
    category: 'Principal Category · Implemented Prototype',
    summary:
      'Consolidated mentoring workspace to monitor assigned student cohorts, catch early risk alerts, review proposals, and record timestamped remarks.',
    items: [
      'Assigned students monitor with live completion metrics',
      'Early risk alerts feed & instant nudge actions',
      'Pending synopsis & SRS approval queue',
      'Timestamped supervisor remarks & rubric notes',
    ],
  },
  {
    id: 'hod',
    title: 'HOD',
    route: '/hod/dashboard',
    category: 'Department Governance · Supervisor/Admin Scope',
    summary:
      'Department-wide project visibility, faculty workload balancing across cohorts, and formal approval of AI-generated candidate student groups.',
    items: [
      'Department cohort progress & Stage I readiness',
      'K-Means candidate team review & approval workflow',
      'Faculty guide capacity balancing controls',
      'Institutional department compliance summaries',
    ],
  },
  {
    id: 'admin',
    title: 'Administrator',
    route: '/admin/dashboard',
    category: 'Principal Category · Implemented Prototype',
    summary:
      'Platform governance across institutional accounts, 7 RBAC roles, department configurations, publication approvals, and live authentication audit logs.',
    items: [
      'User provisioning & strict role access management',
      'Live HS256 JWT & RBAC route enforcement monitor',
      'Department configuration & CSV summary export',
      'Authentication & security audit trail',
    ],
  },
  {
    id: 'industry',
    title: 'Industry Partner',
    route: '/industry/dashboard',
    category: 'Principal Category · Partner Workspace',
    summary:
      'Structured company portal to publish real-world problem statements, define required tech stacks, and mentor matched student teams.',
    items: [
      'Submit industry problem statements & domains',
      'Specify required skills, timeline & mentoring mode',
      'Match eligible student teams without exposing private records',
      'Review sprint progress & issue internship offers',
    ],
  },
  {
    id: 'recruiter',
    title: 'Recruiter',
    route: '/recruiter/dashboard',
    category: 'Talent Discovery · Public Showcase Scope',
    summary:
      'Showcase-oriented talent discovery workspace displaying approved project summaries, verified tech stacks, and publicly shareable student skills.',
    items: [
      'Filter approved capstone builders by technical skills',
      'Inspect public project summaries & innovation scores',
      'Shortlist candidates & schedule campus interviews',
      'Private academic grades remain strictly protected',
    ],
  },
  {
    id: 'examiner',
    title: 'External Examiner',
    route: '/examiner/dashboard',
    category: 'Evaluation Mode · Read-Only Review & Viva',
    summary:
      'Dedicated evaluation workspace and 18-section Examiner Presentation Mode covering problem statement, 4-layer architecture, 12-table ERD, and rubric scoring.',
    items: [
      'Full-screen 18-section Examiner Presentation Mode',
      'Interactive 4-layer system architecture & 12 MySQL tables',
      'K-Means equation walkthrough & milestone status check',
      'Interactive rubric evaluation & AI Viva simulator',
    ],
  },
];

const CORE_CAPABILITIES = [
  {
    num: '01',
    title: 'K-Means Team Formation',
    desc: 'Scikit-learn clustering groups students by normalized CGPA, skills, and domain interest—with mandatory faculty sign-off.',
  },
  {
    num: '02',
    title: '10-Stage Project Lifecycle',
    desc: 'One continuous record from student registration and synopsis proposal through SRS review and final external viva.',
  },
  {
    num: '03',
    title: 'Research Gap Analysis',
    desc: 'Decomposes problem statements against existing literature to surface scope limitations and novelty opportunities.',
  },
  {
    num: '04',
    title: 'Sprint & Kanban Control',
    desc: 'Task boards, priority filters, and milestone deadlines stay synchronized with faculty progress checks.',
  },
  {
    num: '05',
    title: 'Versioned Document Review',
    desc: 'Synopsis, SRS, SDD, and Stage I posters move cleanly from Draft to Approved with preserved revision history.',
  },
  {
    num: '06',
    title: 'Industry & Recruiter Portals',
    desc: 'Companies publish capstone problem statements and recruiters inspect consented showcases without exposing private grades.',
  },
];

export function LandingPage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentDef | null>(null);

  return (
    <div className="min-h-screen bg-app text-app-text overflow-x-clip">
      <Navbar onStartTour={() => setTourOpen(true)} />
      <HeroSection onStartTour={() => setTourOpen(true)} />
      <CapabilityLedger />
      <ProblemSolutionSection />
      <LifecycleSection />
      <RolesEcosystemSection />
      <AIAgentCommandCenterSection onSelectAgent={setSelectedAgent} />
      <IntelligenceAndExecutionSection />
      <TechAndSecuritySection />
      <ProductDemoSection onStartTour={() => setTourOpen(true)} />
      <FooterSection />
      <ProductTourModal open={tourOpen} onClose={() => setTourOpen(false)} />
      <AnimatePresence>
        {selectedAgent && (
          <AgentWorkspaceModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function Navbar({ onStartTour }: { onStartTour: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Capabilities', href: '#features' },
    { label: 'Lifecycle', href: '#how-it-works' },
    { label: 'Roles', href: '#roles' },
    { label: 'AI Agents', href: '#ai-command-center' },
    { label: 'Architecture', href: '#technology' },
  ];

  return (
    <header
      className={`sticky top-0 inset-x-0 z-50 transition-colors duration-200 border-b ${
        scrolled
          ? 'glass-strong border-app-border'
          : 'bg-app border-app-border/70'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="shrink-0 hover:opacity-85 transition-opacity"
          title="ProjectSphere Home"
        >
          <ProjectSphereLogo variant="navbar" />
        </Link>

        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="px-3 py-1.5 text-[13px] font-medium text-app-muted hover:text-app-text transition-colors rounded-md hover:bg-app-surface-2"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/about"
            className="px-3 py-1.5 text-[13px] font-medium text-app-muted hover:text-app-text transition-colors rounded-md hover:bg-app-surface-2"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={onStartTour}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-app-border text-app-text hover:bg-app-surface-2 transition-colors"
          >
            <Play size={12} /> Guided Tour
          </button>
          <Link
            to="/auth"
            className="hidden sm:inline-flex text-xs font-medium px-3 py-1.5 rounded-lg text-app-muted hover:text-app-text hover:bg-app-surface-2 transition-colors"
          >
            Sign In
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-brand-primary hover:bg-brand-600 px-3.5 py-2 rounded-lg transition-colors"
          >
            Open Workspace <ArrowRight size={13} />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-1.5 rounded-lg border border-app-border text-app-text hover:bg-app-surface-2"
            aria-label="Toggle Menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-app-border bg-app-surface px-4 py-3 space-y-1">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block px-3 py-2 text-sm text-app-text rounded-md hover:bg-app-surface-2"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm text-app-text rounded-md hover:bg-app-surface-2"
          >
            About
          </Link>
          <Link
            to="/presentation"
            onClick={() => setOpen(false)}
            className="block px-3 py-2 text-sm text-app-text rounded-md hover:bg-app-surface-2"
          >
            Examiner Presentation Mode
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              onStartTour();
            }}
            className="w-full text-left px-3 py-2 text-sm text-brand-primary font-medium rounded-md hover:bg-app-surface-2"
          >
            Take Guided Product Tour
          </button>
        </div>
      )}
    </header>
  );
}

function HeroSection({ onStartTour }: { onStartTour: () => void }) {
  return (
    <section id="home" className="relative bg-app border-b border-app-border overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left editorial column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-app-subtle">
              <span className="h-2 w-2 rounded-full bg-brand-accent" />
              <span>Sandip University · SOCSE Capstone System</span>
            </div>

            <h1 className="text-4xl sm:text-5xl xl:text-[3.5rem] font-semibold font-display leading-[1.08] tracking-tight text-app-text">
              Final-year engineering projects,{' '}
              <span className="font-editorial italic font-normal text-brand-primary">
                structured
              </span>{' '}
              from proposal to viva.
            </h1>

            <p className="text-app-muted text-base sm:text-[17px] leading-relaxed max-w-xl">
              ProjectSphere replaces scattered spreadsheets, email threads, and late deadline surprises with one
              role-governed workspace connecting students, faculty guides, HODs, examiners, and industry partners.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-white bg-brand-primary hover:bg-brand-600 transition-colors"
              >
                Explore Interactive Demo <ArrowRight size={15} />
              </Link>
              <Link
                to="/presentation"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-app-text bg-app-surface border border-app-border hover:border-app-border-strong transition-colors"
              >
                <Presentation size={15} className="text-brand-primary" /> Examiner Mode
              </Link>
              <button
                onClick={onStartTour}
                className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-app-muted hover:text-app-text transition-colors"
              >
                <Play size={14} className="text-brand-accent" /> Take Guided Tour
              </button>
            </div>

            {/* Specification strip */}
            <div className="pt-6 border-t border-app-border grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { val: '7 Roles', label: 'Server-enforced RBAC' },
                { val: '10 Stages', label: 'Registration to Viva' },
                { val: '12 Tables', label: 'Normalized MySQL ERD' },
                { val: '8 Agents', label: 'Permission-gated AI' },
              ].map((m) => (
                <div key={m.val}>
                  <div className="text-base font-bold font-display text-app-text tabular-nums">{m.val}</div>
                  <div className="text-xs text-app-subtle mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Live Academic Dossier Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-xl border border-app-border bg-app-surface shadow-soft overflow-hidden">
              {/* Top dossier header */}
              <div className="px-5 py-3.5 border-b border-app-border bg-app-surface-2 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-app-text text-app-bg">
                    GRP D-17
                  </span>
                  <span className="text-xs font-semibold text-app-text">Stage I Capstone Dossier</span>
                </div>
                <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <Check size={12} /> Synopsis Approved
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* Project Title */}
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-app-subtle">
                    Active Project Record
                  </div>
                  <div className="text-sm font-semibold text-app-text mt-1 leading-snug">
                    ProjectSphere: AI-Powered Final Year Project Collaboration Platform
                  </div>
                  <div className="text-xs text-app-muted mt-1">
                    Guide: Dr. P. R. Patil · Department of CSE
                  </div>
                </div>

                {/* Team & K-Means balance */}
                <div className="space-y-2.5 pt-3 border-t border-app-border">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-app-text">K-Means Candidate Cluster C1</span>
                    <span className="font-mono text-[11px] text-brand-primary">Faculty Signed Off</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {[
                      { name: 'Tanvi Deore', role: 'Lead & Docs', cgpa: '8.9' },
                      { name: 'Sahil Sawant', role: 'Architecture', cgpa: '8.7' },
                      { name: 'Niraj Aher', role: 'AI & Data', cgpa: '8.4' },
                      { name: 'Pratap Jadhav', role: 'Frontend & QA', cgpa: '8.3' },
                    ].map((st) => (
                      <div
                        key={st.name}
                        className="px-3 py-2 rounded-lg bg-app-surface-2 border border-app-border flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="font-medium text-app-text truncate">{st.name}</div>
                          <div className="text-[10px] text-app-subtle truncate">{st.role}</div>
                        </div>
                        <span className="font-mono text-[11px] text-app-muted shrink-0">{st.cgpa}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Document State Pipeline */}
                <div className="space-y-2 pt-3 border-t border-app-border">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-app-text">Deliverables & Review State</span>
                    <span className="font-mono text-[11px] text-app-subtle tabular-nums">88% Complete</span>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    {[
                      { doc: 'Synopsis_D17_v2.pdf', state: 'Approved', tone: 'text-emerald-700 dark:text-emerald-400' },
                      { doc: 'SRS_SDD_Architecture.pdf', state: 'Under Review', tone: 'text-brand-primary' },
                      { doc: 'Stage1_Poster_A3.pdf', state: 'Revision', tone: 'text-brand-accent' },
                    ].map((d) => (
                      <div
                        key={d.doc}
                        className="flex items-center justify-between py-1.5 px-2.5 rounded-md bg-app-surface-2"
                      >
                        <span className="font-mono text-[11px] text-app-text truncate">{d.doc}</span>
                        <span className={`text-[11px] font-semibold shrink-0 ${d.tone}`}>{d.state}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function CapabilityLedger() {
  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
      <div className="border border-app-border rounded-xl bg-app-border overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px">
          {CORE_CAPABILITIES.map((c) => (
            <div key={c.num} className="p-6 sm:p-7 bg-app-surface">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-semibold text-brand-accent">{c.num}</span>
                <span className="h-px flex-1 mx-3 bg-app-border" />
              </div>
              <h3 className="font-semibold text-base text-app-text">{c.title}</h3>
              <p className="text-[13px] text-app-muted mt-1.5 leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProblemSolutionSection() {
  const [view, setView] = useState<'before' | 'after'>('after');

  const rows =
    view === 'before'
      ? [
          {
            area: 'Team Allocation',
            detail: 'Manual Excel rosters formed by friend groups without skill or GPA balance.',
          },
          {
            area: 'Document Control',
            detail: 'Synopsis, SRS, and poster files scattered across emails and WhatsApp threads.',
          },
          {
            area: 'Sprint Tracking',
            detail: 'No weekly visibility; stalled teams surface only days before Stage I review.',
          },
          {
            area: 'Evaluation Audit',
            detail: 'Disconnected mark sheets with no linked submission history or guide remarks.',
          },
        ]
      : [
          {
            area: 'Team Allocation',
            detail: 'Scikit-learn K-Means proposes skill-balanced teams, approved formally by faculty.',
          },
          {
            area: 'Document Control',
            detail: 'Versioned state machine (Draft -> Submitted -> Under Review -> Approved).',
          },
          {
            area: 'Sprint Tracking',
            detail: 'Live Kanban boards, milestone schedules, and optional GitHub commit telemetry.',
          },
          {
            area: 'Evaluation Audit',
            detail: 'Timestamped supervisor remarks, examiner rubric scoring, and RBAC audit trails.',
          },
        ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-20 pt-4">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Operational Context
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-app-text leading-[1.15]">
            Why final-year coordination{' '}
            <span className="font-editorial italic font-normal">breaks down</span> in spreadsheets.
          </h2>
          <p className="text-sm text-app-muted leading-relaxed">
            Across engineering departments, hundreds of students, guides, and reviewers still coordinate eight-month
            projects across ad-hoc files. ProjectSphere consolidates those handoffs into one auditable academic record.
          </p>
          <div className="pt-2 space-y-2 text-xs text-app-muted">
            <div className="flex items-center gap-2">
              <span className="font-mono text-brand-primary font-semibold">01</span>
              <span>Eliminates duplicate data entry between guides, HODs, and examiners.</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-brand-primary font-semibold">02</span>
              <span>Keeps human faculty authority intact on every team and grade decision.</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-app-border bg-app-surface overflow-hidden">
          <div className="px-5 py-4 border-b border-app-border bg-app-surface-2 flex items-center justify-between flex-wrap gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-app-muted">
              Workflow Comparison
            </span>
            <div className="inline-flex rounded-lg bg-app-bg p-1 border border-app-border">
              <button
                onClick={() => setView('before')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  view === 'before'
                    ? 'bg-app-text text-app-bg'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                Before (Manual)
              </button>
              <button
                onClick={() => setView('after')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  view === 'after'
                    ? 'bg-brand-primary text-white'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                After (ProjectSphere)
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              className="divide-y divide-app-border"
            >
              {rows.map((r) => (
                <div key={r.area} className="px-5 py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                  <div className="sm:col-span-4 text-xs font-semibold text-app-text flex items-center gap-2">
                    <span
                      className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                        view === 'before' ? 'bg-brand-accent' : 'bg-emerald-600'
                      }`}
                    />
                    {r.area}
                  </div>
                  <div className="sm:col-span-8 text-[13px] text-app-muted leading-relaxed">{r.detail}</div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function LifecycleSection() {
  const [activeId, setActiveId] = useState(1);
  const current = LIFECYCLE_STAGES.find((s) => s.id === activeId) ?? LIFECYCLE_STAGES[0];

  return (
    <section id="how-it-works" className="bg-app-subtle border-y border-app-border py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
              10-Stage Academic Lifecycle
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-app-text mt-2">
              Every milestone from registration to final viva.
            </h2>
          </div>
          <p className="text-xs text-app-muted max-w-xs">
            Select a stage along the timeline below to inspect inputs, MySQL table writes, and handoffs.
          </p>
        </div>

        {/* Horizontal 10-stage timeline rail */}
        <div className="overflow-x-auto pb-2 scrollbar-none">
          <div className="grid grid-cols-5 lg:grid-cols-10 min-w-[680px] border border-app-border rounded-xl bg-app-surface divide-x divide-y lg:divide-y-0 divide-app-border overflow-hidden">
            {LIFECYCLE_STAGES.map((st) => {
              const active = st.id === activeId;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveId(st.id)}
                  className={`text-left p-3.5 transition-colors relative ${
                    active
                      ? 'bg-brand-primary text-white'
                      : 'hover:bg-app-surface-2 text-app-text'
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] font-semibold ${
                      active ? 'text-blue-100' : 'text-app-subtle'
                    }`}
                  >
                    {String(st.id).padStart(2, '0')}
                  </div>
                  <div className="text-xs font-semibold mt-1 leading-snug line-clamp-2">{st.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Stage Inspector */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-xl border border-app-border bg-app-surface overflow-hidden grid grid-cols-1 lg:grid-cols-12"
        >
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-3 lg:border-r border-b lg:border-b-0 border-app-border">
            <div className="flex items-center gap-2 text-xs">
              <span className="font-mono font-semibold text-brand-primary">
                STAGE {String(current.id).padStart(2, '0')} / 10
              </span>
              <span className="text-app-subtle">·</span>
              <span className="font-medium text-app-muted">{current.role}</span>
            </div>
            <h3 className="text-2xl font-semibold font-display text-app-text">{current.title}</h3>
            <p className="text-sm text-app-muted leading-relaxed">{current.desc}</p>
          </div>

          <div className="lg:col-span-6 divide-y divide-app-border text-xs">
            <div className="p-5 grid grid-cols-3 gap-3">
              <div className="font-semibold uppercase tracking-wider text-[10px] text-app-subtle">
                Inputs Submitted
              </div>
              <div className="col-span-2 text-app-text leading-relaxed">{current.submitted}</div>
            </div>
            <div className="p-5 grid grid-cols-3 gap-3">
              <div className="font-semibold uppercase tracking-wider text-[10px] text-app-subtle">
                System Output
              </div>
              <div className="col-span-2 text-app-text leading-relaxed">{current.output}</div>
            </div>
            <div className="p-5 grid grid-cols-3 gap-3 bg-app-surface-2">
              <div className="font-semibold uppercase tracking-wider text-[10px] text-brand-primary">
                Next Handoff
              </div>
              <div className="col-span-2 text-app-text font-semibold flex items-center gap-1.5">
                {current.next} <ChevronRight size={13} className="text-brand-primary" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RolesEcosystemSection() {
  const [active, setActive] = useState(ROLE_PERSPECTIVES[0].id);
  const current = ROLE_PERSPECTIVES.find((r) => r.id === active) ?? ROLE_PERSPECTIVES[0];

  return (
    <section id="roles" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Role-Partitioned Workspaces
          </span>
          <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight text-app-text mt-2">
            Seven academic & industry perspectives, strictly isolated on the server.
          </h2>
        </div>
        <Link
          to="/auth"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-app-text border border-app-border bg-app-surface hover:border-app-border-strong px-4 py-2.5 rounded-lg shrink-0 transition-colors"
        >
          Sign In With Role Account <ArrowRight size={13} />
        </Link>
      </div>

      {/* Left vertical rail + Right specification sheet */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-app-border rounded-xl bg-app-surface overflow-hidden">
        <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-app-border divide-y divide-app-border">
          {ROLE_PERSPECTIVES.map((r, i) => {
            const isSelected = r.id === active;
            return (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-colors ${
                  isSelected ? 'bg-app-surface-2' : 'hover:bg-app-surface-2/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-mono text-[11px] ${
                      isSelected ? 'text-brand-primary font-bold' : 'text-app-subtle'
                    }`}
                  >
                    0{i + 1}
                  </span>
                  <div className="min-w-0">
                    <div className={`text-sm font-semibold truncate ${isSelected ? 'text-app-text' : 'text-app-muted'}`}>
                      {r.title}
                    </div>
                    <div className="font-mono text-[11px] text-app-subtle truncate">{r.route}</div>
                  </div>
                </div>
                {isSelected && <span className="h-2 w-2 rounded-full bg-brand-primary shrink-0" />}
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-primary">
                {current.category}
              </span>
              <span className="font-mono text-xs px-2.5 py-0.5 rounded bg-app-surface-2 border border-app-border text-app-muted">
                Route: {current.route}
              </span>
            </div>
            <h3 className="text-2xl font-semibold font-display text-app-text">
              {current.title} Workspace
            </h3>
            <p className="text-sm text-app-muted leading-relaxed max-w-2xl">{current.summary}</p>
          </div>

          <div className="space-y-2.5 pt-4 border-t border-app-border">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-app-subtle">
              Authorized Workspace Capabilities
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {current.items.map((it) => (
                <div
                  key={it}
                  className="p-3.5 rounded-lg bg-app-surface-2 border border-app-border text-xs text-app-text flex items-start gap-2.5"
                >
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
                  <span className="leading-relaxed">{it}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AIAgentCommandCenterSection({ onSelectAgent }: { onSelectAgent: (a: AgentDef) => void }) {
  return (
    <section id="ai-command-center" className="bg-[#14181F] text-[#F2F4F7] py-20 border-y border-[#2A313D]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#EA7347]">
              Permission-Gated AI Assistance
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold font-display tracking-tight leading-[1.15]">
              Eight specialized agents scoped by academic role.
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-2">
            <p className="text-sm text-[#A4ACB9] leading-relaxed">
              Each agent assists a concrete phase of the capstone—from SRS blueprinting to viva rehearsal. Execution requires authenticated sign-in and server RBAC authorization.
            </p>
          </div>
        </div>

        {/* Structured 2-column architectural index */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-[#2A313D] rounded-xl overflow-hidden bg-[#2A313D]">
          {AGENTS.map((agent) => {
            const Icon = agentIcon(agent.icon);
            return (
              <button
                key={agent.id}
                onClick={() => onSelectAgent(agent)}
                className="group text-left p-6 bg-[#191E26] hover:bg-[#212731] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#EA7347]">{agent.number}</span>
                      <span className="text-[#3B4454]">/</span>
                      <Icon size={15} className="text-[#4F83FF]" />
                      <h3 className="font-semibold text-base text-[#F2F4F7]">{agent.name}</h3>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-[#747D8C] group-hover:text-[#F2F4F7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>
                  <p className="text-[13px] text-[#A4ACB9] leading-relaxed">{agent.description}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#2A313D]/80 text-[11px]">
                  <span className="text-[#747D8C] truncate">
                    {agent.capabilities.slice(0, 3).join(' · ')}
                  </span>
                  <span className="text-[#4F83FF] font-semibold shrink-0">Inspect</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function IntelligenceAndExecutionSection() {
  const labModules = [
    {
      icon: Users,
      title: 'K-Means Team Clustering Simulator',
      tag: 'Scikit-learn Pipeline',
      desc: 'Normalizes CGPA and one-hot encodes skills into K balanced candidate groups with an explicit faculty approval step.',
    },
    {
      icon: ScanSearch,
      title: 'Research Gap Analyzer',
      tag: 'Proposal Vetting',
      desc: 'Structures problem statements, existing literature limitations, and exportable gap summaries before synopsis lock.',
    },
    {
      icon: Cpu,
      title: 'Topic & Skill Matching',
      tag: 'Explainable Rationale',
      desc: 'Maps student interests and technical competencies to candidate capstone problem statements with transparent reasoning.',
    },
  ];

  return (
    <section id="ai-intelligence" className="mx-auto max-w-7xl px-4 sm:px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Intelligence Lab */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
              ProjectSphere Intelligence Lab
            </span>
            <h2 className="text-3xl font-semibold font-display tracking-tight text-app-text">
              Explainable decision support—never opaque automation.
            </h2>
            <p className="text-sm text-app-muted max-w-xl">
              Every clustering output and progress warning exposes the underlying features and requires human review.
            </p>
          </div>

          <div className="border border-app-border rounded-xl bg-app-surface divide-y divide-app-border">
            {labModules.map((m) => (
              <div key={m.title} className="p-5 flex items-start gap-4">
                <div className="h-9 w-9 rounded-lg bg-app-surface-2 border border-app-border text-brand-primary flex items-center justify-center shrink-0 mt-0.5">
                  <m.icon size={17} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="text-sm font-semibold text-app-text">{m.title}</h3>
                    <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-app-surface-2 border border-app-border text-app-subtle">
                      {m.tag}
                    </span>
                  </div>
                  <p className="text-[13px] text-app-muted mt-1 leading-relaxed">{m.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Execution & Document Control */}
        <div className="lg:col-span-5 rounded-xl border border-app-border bg-app-subtle p-6 sm:p-7 space-y-5">
          <div className="space-y-1.5">
            <span className="font-mono text-[11px] font-semibold text-brand-primary uppercase tracking-wider">
              Daily Execution Workspace
            </span>
            <h3 className="text-xl font-semibold font-display text-app-text">
              Kanban, Versioned Docs & GitHub Sync
            </h3>
          </div>

          <div className="space-y-3">
            {[
              {
                icon: KanbanSquare,
                title: '4-Column Sprint Board',
                desc: 'Backlog, In Progress, In Review, and Done columns with priority filters and Scrum sync.',
              },
              {
                icon: FileCheck2,
                title: '5-State Document Workflow',
                desc: 'Draft -> Submitted -> Under Review -> Revision Requested -> Approved with full version history.',
              },
              {
                icon: GitBranch,
                title: 'Authorized Repository Metadata',
                desc: 'Links approved GitHub repositories to surface recent commits without substituting holistic grading.',
              },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-lg bg-app-surface border border-app-border space-y-1">
                <div className="flex items-center gap-2 text-xs font-semibold text-app-text">
                  <item.icon size={15} className="text-brand-primary" />
                  {item.title}
                </div>
                <p className="text-xs text-app-muted leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-primary hover:underline"
          >
            Sign in to inspect Intelligence Lab <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function TechAndSecuritySection() {
  const layers = [
    {
      layer: 'L1 · Presentation',
      stack: 'React 18 · TypeScript · Vite · Tailwind CSS · Zustand · Recharts',
    },
    {
      layer: 'L2 · Application & RBAC',
      stack: 'Node.js · Express · REST APIs · HS256 JWT · Role Guard Middleware',
    },
    {
      layer: 'L3 · AI Processing',
      stack: 'Python · Scikit-learn K-Means · StandardScaler · Research Gap Engine',
    },
    {
      layer: 'L4 · Relational Data',
      stack: 'MySQL 8 · 12 Normalized Core Tables · Foreign Keys · Audit Logs',
    },
  ];

  return (
    <section id="technology" className="border-t border-app-border bg-app-subtle py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-5">
          <div>
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
              Four-Layer Engineering Stack
            </span>
            <h2 className="text-3xl font-semibold font-display tracking-tight text-app-text mt-2">
              Relational integrity backed by explicit API boundaries.
            </h2>
          </div>

          <div className="border border-app-border rounded-xl bg-app-surface divide-y divide-app-border overflow-hidden">
            {layers.map((l) => (
              <div key={l.layer} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 text-xs font-mono font-semibold text-brand-primary shrink-0">
                  <Database size={14} /> {l.layer}
                </div>
                <div className="text-xs text-app-muted sm:text-right">{l.stack}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-app-border bg-app-surface p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold text-sm">
            <ShieldCheck size={18} /> Security & Responsible AI Commitments
          </div>
          <p className="text-xs text-app-muted leading-relaxed">
            Built with verifiable access controls and strict separation between student, supervisor, and examiner views:
          </p>
          <ul className="space-y-2.5 text-xs text-app-text">
            {[
              'Server-derived RBAC across all 7 roles and API endpoints',
              'Salted Scrypt password hashing & signed HttpOnly/Bearer sessions',
              'Project documents scoped strictly to team members and guides',
              'Parameterized SQL query architecture across 12 MySQL tables',
              'Mandatory faculty sign-off on every AI-suggested student cluster',
            ].map((s) => (
              <li key={s} className="flex items-start gap-2.5 pt-2 border-t border-app-border first:border-t-0 first:pt-0">
                <Lock size={13} className="text-brand-primary mt-0.5 shrink-0" />
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function ProductDemoSection({ onStartTour }: { onStartTour: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-16">
      <div className="rounded-xl border border-app-border bg-app-surface p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Stage I Examination & Review
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold font-display text-app-text">
            Inspect the live prototype, 12-table ERD, and RBAC audit trail.
          </h2>
          <p className="text-sm text-app-muted">
            Launch the guided walkthrough, authenticate as any of the 7 seeded institutional roles, or open the 18-section Examiner Presentation Mode.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={onStartTour}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text text-xs font-semibold hover:border-app-border-strong transition-colors"
          >
            <Play size={13} /> Guided Tour
          </button>
          <Link
            to="/presentation"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-app-border bg-app-surface text-app-text text-xs font-semibold hover:border-app-border-strong transition-colors"
          >
            <Presentation size={14} className="text-brand-primary" /> Examiner Mode
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors"
          >
            Sign In to Demo <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="border-t border-app-border bg-app-surface">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <ProjectSphereLogo variant="footer" />
        <div className="flex flex-wrap items-center gap-6 text-xs text-app-muted">
          <a href="#features" className="hover:text-app-text transition-colors">Capabilities</a>
          <a href="#how-it-works" className="hover:text-app-text transition-colors">Lifecycle</a>
          <a href="#ai-command-center" className="hover:text-app-text transition-colors">AI Agents</a>
          <a href="#technology" className="hover:text-app-text transition-colors">Architecture</a>
          <Link to="/about" className="hover:text-app-text transition-colors">About</Link>
          <Link to="/presentation" className="hover:text-app-text transition-colors">Examiner Deck</Link>
          <Link to="/auth" className="font-semibold text-brand-primary hover:underline">Sign In</Link>
        </div>
      </div>
    </footer>
  );
}
