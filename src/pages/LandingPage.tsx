import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Play,
  Presentation,
  Maximize2,
  Lock,
} from 'lucide-react';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { ProductTourModal } from '@/components/ProductTourModal';
import { AgentWorkspaceModal } from '@/components/AgentWorkspaceModal';
import { AGENTS } from '@/data/roles';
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
    title: 'Skill Profile',
    role: 'Student',
    submitted: 'CGPA indicator, technical skills, domain interests, availability',
    output: 'Structured STUDENT_PROFILE feature vector for team matching',
    next: 'Project Proposal Submission',
    desc: 'Students maintain verified skill tags and academic attributes used exclusively for transparent, faculty-reviewed project grouping.',
  },
  {
    id: 3,
    title: 'Proposal Draft',
    role: 'Student / Team Lead',
    submitted: 'Title, domain, problem statement, objectives, abstract',
    output: 'Draft/Submitted record in PROJECTS table + Research Gap summary',
    next: 'AI-Assisted Team Formation',
    desc: 'Teams draft proposals inside the 10-step onboarding wizard and examine research gaps before formal faculty review.',
  },
  {
    id: 4,
    title: 'Team Clustering',
    role: 'Python K-Means + Faculty',
    submitted: 'Normalized GPA, encoded technical skills & interest profiles',
    output: 'Balanced candidate team clusters in RECOMMENDATIONS',
    next: 'Supervisor Allocation',
    desc: 'Scikit-learn K-Means proposes candidate teams to balance complementary competencies; faculty always review and approve.',
  },
  {
    id: 5,
    title: 'Guide Allocation',
    role: 'HOD / Faculty Guide',
    submitted: 'Guide domain specialization & supervision workload limits',
    output: 'Confirmed supervisor_id assignment & approved TEAMS mapping',
    next: 'Project Planning',
    desc: 'Guides accept teams directly or via shareable invitation links, balancing mentoring capacity across cohorts.',
  },
  {
    id: 6,
    title: 'Sprint Planning',
    role: 'Student Team & Guide',
    submitted: 'Sprint breakdown, deliverables & checkpoint target dates',
    output: 'Initialized MILESTONES roadmap aligned with Stage I & II calendar',
    next: 'Task & Milestone Tracking',
    desc: 'Teams convert objectives into structured sprints, Work Breakdown deliverables, and scheduled review checkpoints.',
  },
  {
    id: 7,
    title: 'Task Execution',
    role: 'Student Team & Guide',
    submitted: 'Kanban status moves, task completions & authorized GitHub commits',
    output: 'Updated TASKS, COMMITS & progress indicators for supervisors',
    next: 'Document Submission',
    desc: 'Boards track Backlog, In Progress, In Review, and Done tasks alongside optional repository commit metadata.',
  },
  {
    id: 8,
    title: 'Document Upload',
    role: 'Student',
    submitted: 'Synopsis, SRS, SDD, Stage I Poster, Reports & Presentations',
    output: 'Versioned file metadata & status tracking in DOCUMENTS table',
    next: 'Supervisor Review & Feedback',
    desc: 'Students upload categorized artifacts with preserved version history rather than scattered email attachments.',
  },
  {
    id: 9,
    title: 'Faculty Review',
    role: 'Faculty Guide & HOD',
    submitted: 'Structured review comments, revision requests, or stage approvals',
    output: 'Timestamped FEEDBACK entries linked to specific submissions',
    next: 'Final Evaluation & Completion',
    desc: 'Supervisors inspect deliverables, flag early risk indicators, and record constructive revision cycles.',
  },
  {
    id: 10,
    title: 'Viva Evaluation',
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
      'Workspace for skill profiles, K-Means team matching, shareable team invites, Kanban sprints, versioned submissions, and GitHub repository linking.',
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
      'Mentoring workspace to monitor assigned student cohorts, catch early risk alerts, review proposals, and record timestamped remarks.',
    items: [
      'Assigned students monitor with completion tracking',
      'Early risk alerts feed & direct nudge actions',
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
      'Company portal to publish real-world problem statements, define required tech stacks, and mentor matched student teams.',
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
      'Showcase-oriented talent discovery displaying approved project summaries, verified tech stacks, and publicly shareable student skills.',
    items: [
      'Filter approved capstone builders by technical skills',
      'Inspect public project summaries & deliverables',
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

export function LandingPage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentDef | null>(null);
  const [diagramModal, setDiagramModal] = useState<{ src: string; caption: string } | null>(null);

  return (
    <div className="min-h-screen bg-app text-app-text overflow-x-clip">
      <Navbar onStartTour={() => setTourOpen(true)} />
      <HeroSection
        onStartTour={() => setTourOpen(true)}
        onInspectDiagram={() =>
          setDiagramModal({
            src: '/diagrams/architecture.png',
            caption: 'Figure 4.1 — Four-layer system architecture (Presentation, Node/Express RBAC, Python AI, MySQL 8).',
          })
        }
      />
      <ProblemSolutionSection />
      <LifecycleSection />
      <RolesEcosystemSection />
      <AIAgentCommandCenterSection onSelectAgent={setSelectedAgent} />
      <EngineeringArtifactsSection onInspect={setDiagramModal} />
      <ProductDemoSection onStartTour={() => setTourOpen(true)} />
      <FooterSection />

      <ProductTourModal open={tourOpen} onClose={() => setTourOpen(false)} />
      <AnimatePresence>
        {selectedAgent && (
          <AgentWorkspaceModal agent={selectedAgent} onClose={() => setSelectedAgent(null)} />
        )}
      </AnimatePresence>

      {diagramModal && (
        <div
          className="fixed inset-0 z-[130] bg-black/75 flex items-center justify-center p-4"
          onClick={() => setDiagramModal(null)}
        >
          <div
            className="max-w-5xl w-full bg-app-surface border border-app-border rounded-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-app-border flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-app-text">{diagramModal.caption}</span>
              <button
                onClick={() => setDiagramModal(null)}
                className="p-1 text-app-muted hover:text-app-text"
                aria-label="Close diagram preview"
              >
                <X size={16} />
              </button>
            </div>
            <div className="bg-white p-4">
              <img src={diagramModal.src} alt={diagramModal.caption} className="w-full h-auto max-h-[78vh] object-contain mx-auto" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Navbar({ onStartTour }: { onStartTour: () => void }) {
  const [open, setOpen] = useState(false);

  const links = [
    { label: 'Workflow', href: '#how-it-works' },
    { label: 'Roles', href: '#roles' },
    { label: 'Agents', href: '#ai-command-center' },
    { label: 'Architecture', href: '#architecture' },
  ];

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-app/95 backdrop-blur-sm border-b border-app-border">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="shrink-0 hover:opacity-85 transition-opacity"
          title="ProjectSphere Home"
        >
          <ProjectSphereLogo variant="navbar" />
        </Link>

        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[13px] font-medium text-app-muted hover:text-app-text transition-colors"
            >
              {l.label}
            </a>
          ))}
          <Link
            to="/about"
            className="text-[13px] font-medium text-app-muted hover:text-app-text transition-colors"
          >
            About
          </Link>
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <button
            onClick={onStartTour}
            className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 text-app-muted hover:text-app-text transition-colors"
          >
            <Play size={11} /> Tour
          </button>
          <Link
            to="/presentation"
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 text-app-muted hover:text-app-text transition-colors"
          >
            Examiner Mode
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white dark:text-[#0F1114] bg-brand-primary hover:bg-brand-600 px-3.5 py-2 rounded-md transition-colors"
          >
            Sign In <ArrowRight size={13} />
          </Link>
          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden p-1.5 rounded-md border border-app-border text-app-text"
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
              className="block px-2 py-2 text-sm text-app-text"
            >
              {l.label}
            </a>
          ))}
          <Link to="/about" onClick={() => setOpen(false)} className="block px-2 py-2 text-sm text-app-text">
            About
          </Link>
          <Link to="/presentation" onClick={() => setOpen(false)} className="block px-2 py-2 text-sm text-app-text">
            Examiner Presentation Mode
          </Link>
          <button
            onClick={() => {
              setOpen(false);
              onStartTour();
            }}
            className="w-full text-left px-2 py-2 text-sm text-brand-primary font-medium"
          >
            Take Guided Tour
          </button>
        </div>
      )}
    </header>
  );
}

function HeroSection({
  onStartTour,
  onInspectDiagram,
}: {
  onStartTour: () => void;
  onInspectDiagram: () => void;
}) {
  return (
    <section id="home" className="mx-auto max-w-6xl px-4 sm:px-6 pt-14 pb-20 lg:pt-20 lg:pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
        <div className="lg:col-span-6 space-y-6">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
            Sandip University · SOCSE · Group D-17 · Stage I
          </div>

          <h1 className="font-editorial text-4xl sm:text-[2.95rem] font-normal leading-[1.1] tracking-[-0.02em] text-app-text">
            One academic record for final-year engineering projects, from team formation to viva.
          </h1>

          <p className="text-app-muted text-base leading-[1.65] max-w-lg">
            ProjectSphere brings students, faculty guides, HODs, administrators, industry partners, and external examiners
            onto a single role-governed platform—replacing scattered spreadsheets, email attachments, and unverified status sheets.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-semibold text-white dark:text-[#0F1114] bg-brand-primary hover:bg-brand-600 transition-colors"
            >
              Open Demo Workspace <ArrowRight size={14} />
            </Link>
            <Link
              to="/presentation"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md text-xs font-medium text-app-text border border-app-border-strong hover:bg-app-surface-2 transition-colors"
            >
              <Presentation size={14} /> Examiner Presentation
            </Link>
            <button
              onClick={onStartTour}
              className="inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-medium text-app-muted hover:text-app-text transition-colors"
            >
              <Play size={12} /> Guided Tour
            </button>
          </div>

          <dl className="pt-6 border-t border-app-border grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
            <div>
              <dt className="font-mono text-app-subtle">RBAC Roles</dt>
              <dd className="text-sm font-semibold text-app-text mt-0.5 tabular-nums">7 isolated</dd>
            </div>
            <div>
              <dt className="font-mono text-app-subtle">Lifecycle</dt>
              <dd className="text-sm font-semibold text-app-text mt-0.5 tabular-nums">10 stages</dd>
            </div>
            <div>
              <dt className="font-mono text-app-subtle">Database</dt>
              <dd className="text-sm font-semibold text-app-text mt-0.5 tabular-nums">12 tables</dd>
            </div>
            <div>
              <dt className="font-mono text-app-subtle">AI Scope</dt>
              <dd className="text-sm font-semibold text-app-text mt-0.5 tabular-nums">8 agents</dd>
            </div>
          </dl>
        </div>

        {/* Right: Authentic System Architecture Plate */}
        <div className="lg:col-span-6">
          <figure className="border border-app-border bg-app-surface rounded-md overflow-hidden">
            <div className="px-4 py-2.5 border-b border-app-border bg-app-surface-2 flex items-center justify-between text-[11px]">
              <span className="font-mono text-app-muted">FIG. 4.1 — FOUR-LAYER ARCHITECTURE</span>
              <button
                onClick={onInspectDiagram}
                className="inline-flex items-center gap-1 text-brand-primary hover:underline font-medium"
              >
                <Maximize2 size={11} /> Inspect full diagram
              </button>
            </div>
            <button
              type="button"
              onClick={onInspectDiagram}
              className="block w-full bg-white p-3 text-left cursor-zoom-in"
              title="Enlarge Figure 4.1"
            >
              <img
                src="/diagrams/architecture.png"
                alt="Figure 4.1 System Architecture of ProjectSphere showing Presentation, Application, AI Processing, and Database layers"
                className="w-full h-auto object-contain"
              />
            </button>
            <figcaption className="px-4 py-2.5 border-t border-app-border text-[11px] text-app-muted leading-relaxed">
              Layered separation across React/TypeScript UI, Node/Express RBAC middleware, Python Scikit-learn clustering, and 12-table MySQL storage.
            </figcaption>
          </figure>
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
          { area: 'Team Allocation', detail: 'Manual spreadsheets formed by friend groups without skill or GPA balance.' },
          { area: 'Document Control', detail: 'Synopsis, SRS, and poster files scattered across emails and messaging threads.' },
          { area: 'Sprint Tracking', detail: 'No weekly visibility; stalled teams surface only days before Stage I review.' },
          { area: 'Evaluation Audit', detail: 'Disconnected mark sheets with no linked submission history or guide remarks.' },
        ]
      : [
          { area: 'Team Allocation', detail: 'Scikit-learn K-Means proposes skill-balanced candidate teams, approved formally by faculty.' },
          { area: 'Document Control', detail: 'Versioned state machine (Draft -> Submitted -> Under Review -> Approved).' },
          { area: 'Sprint Tracking', detail: 'Live Kanban boards, milestone schedules, and optional GitHub commit telemetry.' },
          { area: 'Evaluation Audit', detail: 'Timestamped supervisor remarks, examiner rubric scoring, and RBAC audit trails.' },
        ];

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-20 border-t border-app-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
            Operational Context
          </div>
          <h2 className="font-editorial text-3xl font-normal text-app-text leading-[1.15]">
            Why final-year coordination breaks down in spreadsheets.
          </h2>
          <p className="text-sm text-app-muted leading-relaxed">
            Across engineering departments, hundreds of students, faculty guides, and examiners still coordinate eight-month
            projects across ad-hoc files. ProjectSphere keeps human academic judgment intact while eliminating manual handoffs.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="flex items-center justify-between pb-3 border-b border-app-border-strong">
            <span className="text-xs font-semibold text-app-text">Workflow Comparison</span>
            <div className="flex items-center gap-4 text-xs">
              <button
                onClick={() => setView('before')}
                className={`pb-0.5 transition-colors ${
                  view === 'before'
                    ? 'text-brand-accent font-semibold border-b-2 border-brand-accent'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                Manual Spreadsheets
              </button>
              <button
                onClick={() => setView('after')}
                className={`pb-0.5 transition-colors ${
                  view === 'after'
                    ? 'text-brand-primary font-semibold border-b-2 border-brand-primary'
                    : 'text-app-muted hover:text-app-text'
                }`}
              >
                ProjectSphere Workflow
              </button>
            </div>
          </div>

          <div className="divide-y divide-app-border">
            {rows.map((r) => (
              <div key={r.area} className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline">
                <div className="sm:col-span-4 text-xs font-semibold text-app-text">{r.area}</div>
                <div className="sm:col-span-8 text-[13px] text-app-muted leading-relaxed">{r.detail}</div>
              </div>
            ))}
          </div>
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
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-xl">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
              10-Stage Academic Lifecycle
            </div>
            <h2 className="font-editorial text-3xl font-normal text-app-text mt-2">
              Every milestone from registration to final viva.
            </h2>
          </div>
          <p className="text-xs text-app-muted max-w-xs">
            Select a stage along the index to inspect submitted inputs, database records, and next handoff.
          </p>
        </div>

        {/* Unboxed horizontal step index */}
        <div className="overflow-x-auto scrollbar-none border-b border-app-border">
          <div className="flex min-w-[740px] gap-6">
            {LIFECYCLE_STAGES.map((st) => {
              const active = st.id === activeId;
              return (
                <button
                  key={st.id}
                  onClick={() => setActiveId(st.id)}
                  className={`pb-3 text-left transition-colors border-b-2 -mb-px shrink-0 ${
                    active
                      ? 'border-brand-primary text-app-text'
                      : 'border-transparent text-app-muted hover:text-app-text'
                  }`}
                >
                  <div className={`font-mono text-[10px] ${active ? 'text-brand-primary font-semibold' : 'text-app-subtle'}`}>
                    {String(st.id).padStart(2, '0')}
                  </div>
                  <div className={`text-xs mt-0.5 ${active ? 'font-semibold' : 'font-medium'}`}>{st.title}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Unboxed 2-column stage readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-2.5">
            <div className="font-mono text-xs text-brand-primary">
              Stage {String(current.id).padStart(2, '0')} / 10 · {current.role}
            </div>
            <h3 className="text-2xl font-semibold font-display text-app-text">{current.title}</h3>
            <p className="text-sm text-app-muted leading-relaxed max-w-lg">{current.desc}</p>
          </div>

          <dl className="lg:col-span-6 divide-y divide-app-border border-t border-b border-app-border text-xs">
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="font-mono text-[11px] text-app-subtle">Inputs</dt>
              <dd className="col-span-2 text-app-text leading-relaxed">{current.submitted}</dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="font-mono text-[11px] text-app-subtle">Record</dt>
              <dd className="col-span-2 text-app-text leading-relaxed">{current.output}</dd>
            </div>
            <div className="py-3.5 grid grid-cols-3 gap-4">
              <dt className="font-mono text-[11px] text-brand-primary">Next Handoff</dt>
              <dd className="col-span-2 text-app-text font-semibold">{current.next}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}

function RolesEcosystemSection() {
  const [active, setActive] = useState(ROLE_PERSPECTIVES[0].id);
  const current = ROLE_PERSPECTIVES.find((r) => r.id === active) ?? ROLE_PERSPECTIVES[0];

  return (
    <section id="roles" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-app-border pb-6">
        <div className="max-w-xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
            Role-Partitioned Access
          </div>
          <h2 className="font-editorial text-3xl font-normal text-app-text mt-2">
            Seven institutional perspectives, enforced by server RBAC.
          </h2>
        </div>
        <Link
          to="/auth"
          className="text-xs font-semibold text-brand-primary hover:underline inline-flex items-center gap-1 shrink-0"
        >
          Authenticate with role credentials <ArrowRight size={13} />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 divide-y divide-app-border border-t border-b border-app-border">
          {ROLE_PERSPECTIVES.map((r, i) => {
            const isSelected = r.id === active;
            return (
              <button
                key={r.id}
                onClick={() => setActive(r.id)}
                className={`w-full text-left py-3 px-1 flex items-center justify-between gap-3 transition-colors ${
                  isSelected ? 'text-app-text' : 'text-app-muted hover:text-app-text'
                }`}
              >
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className={`font-mono text-[11px] ${isSelected ? 'text-brand-primary font-semibold' : 'text-app-subtle'}`}>
                    0{i + 1}
                  </span>
                  <span className={`text-sm ${isSelected ? 'font-semibold' : 'font-medium'}`}>{r.title}</span>
                </div>
                <span className="font-mono text-[11px] text-app-subtle truncate">{r.route}</span>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="font-mono text-[11px] text-brand-primary">{current.category}</span>
              <span className="font-mono text-xs text-app-subtle">Route: {current.route}</span>
            </div>
            <h3 className="text-2xl font-semibold font-display text-app-text">{current.title} Workspace</h3>
            <p className="text-sm text-app-muted leading-relaxed max-w-2xl">{current.summary}</p>
          </div>

          <div className="pt-4 border-t border-app-border">
            <div className="font-mono text-[11px] uppercase tracking-wider text-app-subtle mb-3">
              Permitted Scope
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2.5 text-[13px] text-app-text">
              {current.items.map((it) => (
                <li key={it} className="flex items-start gap-2 leading-relaxed">
                  <span className="text-brand-primary font-mono text-xs mt-0.5">—</span>
                  <span>{it}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function AIAgentCommandCenterSection({ onSelectAgent }: { onSelectAgent: (a: AgentDef) => void }) {
  return (
    <section id="ai-command-center" className="bg-[#14171C] text-[#F0F1F3] py-20 border-y border-[#2C313A]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#E07A55]">
              Permission-Gated Assistance
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl font-normal leading-[1.15]">
              Eight specialized agents scoped by user role.
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-[#A1A7B1] leading-relaxed">
            Each agent operates in transparent Stage I Demo Mode and enforces server RBAC permissions before execution. Select any row to inspect inputs and outputs.
          </p>
        </div>

        {/* Engineering Table instead of 8 SaaS cards */}
        <div className="border-t border-b border-[#2C313A] divide-y divide-[#2C313A]">
          {AGENTS.map((agent) => (
            <button
              key={agent.id}
              onClick={() => onSelectAgent(agent)}
              className="w-full text-left py-4 px-2 hover:bg-[#1D2129] transition-colors grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-baseline group"
            >
              <div className="md:col-span-1 font-mono text-xs text-[#E07A55]">{agent.number}</div>
              <div className="md:col-span-3 font-semibold text-sm text-[#F0F1F3]">{agent.name}</div>
              <div className="md:col-span-6 text-[13px] text-[#A1A7B1] leading-relaxed">{agent.description}</div>
              <div className="md:col-span-2 md:text-right text-xs font-medium text-[#7DA2D6] inline-flex md:justify-end items-center gap-1">
                <span>Inspect</span>
                <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

function EngineeringArtifactsSection({
  onInspect,
}: {
  onInspect: (d: { src: string; caption: string }) => void;
}) {
  return (
    <section id="architecture" className="mx-auto max-w-6xl px-4 sm:px-6 py-20 space-y-12 border-b border-app-border">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
        <div className="lg:col-span-7 space-y-2">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
            System Design & Data Model
          </div>
          <h2 className="font-editorial text-3xl font-normal text-app-text">
            Documented relational schema and work breakdown.
          </h2>
        </div>
        <p className="lg:col-span-5 text-sm text-app-muted leading-relaxed">
          Actual Stage I engineering diagrams stored in the repository—covering 12 normalized MySQL tables, foreign-key constraints, and milestone WBS deliverables.
        </p>
      </div>

      {/* Real ER Diagram + WBS Plates */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <figure className="lg:col-span-7 border border-app-border rounded-md bg-app-surface overflow-hidden">
          <div className="px-4 py-2.5 border-b border-app-border bg-app-surface-2 flex items-center justify-between text-[11px]">
            <span className="font-mono text-app-muted">ENTITY-RELATIONSHIP DIAGRAM · 12 CORE TABLES</span>
            <button
              onClick={() =>
                onInspect({
                  src: '/diagrams/erd.png',
                  caption: 'ProjectSphere Entity-Relationship Diagram (Users, Student Profile, Teams, Projects, Tasks, Documents, Feedback, Repositories, Recommendations).',
                })
              }
              className="text-brand-primary hover:underline font-medium inline-flex items-center gap-1"
            >
              <Maximize2 size={11} /> Enlarge
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              onInspect({
                src: '/diagrams/erd.png',
                caption: 'ProjectSphere Entity-Relationship Diagram (Users, Student Profile, Teams, Projects, Tasks, Documents, Feedback, Repositories, Recommendations).',
              })
            }
            className="block w-full bg-white p-3 cursor-zoom-in"
          >
            <img src="/diagrams/erd.png" alt="ProjectSphere Entity-Relationship Diagram" className="w-full h-64 object-contain" />
          </button>
        </figure>

        <figure className="lg:col-span-5 border border-app-border rounded-md bg-app-surface overflow-hidden">
          <div className="px-4 py-2.5 border-b border-app-border bg-app-surface-2 flex items-center justify-between text-[11px]">
            <span className="font-mono text-app-muted">FIG. 6.1 — WORK BREAKDOWN STRUCTURE</span>
            <button
              onClick={() =>
                onInspect({
                  src: '/diagrams/wbs.png',
                  caption: 'Figure 6.1 — ProjectSphere Work Breakdown Structure across 7 engineering workstreams.',
                })
              }
              className="text-brand-primary hover:underline font-medium inline-flex items-center gap-1"
            >
              <Maximize2 size={11} /> Enlarge
            </button>
          </div>
          <button
            type="button"
            onClick={() =>
              onInspect({
                src: '/diagrams/wbs.png',
                caption: 'Figure 6.1 — ProjectSphere Work Breakdown Structure across 7 engineering workstreams.',
              })
            }
            className="block w-full bg-white p-3 cursor-zoom-in"
          >
            <img src="/diagrams/wbs.png" alt="Figure 6.1 Work Breakdown Structure" className="w-full h-64 object-contain" />
          </button>
        </figure>
      </div>

      {/* Unboxed Technical Invariants */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-app-text">Four-Layer Stack</h3>
          <dl className="divide-y divide-app-border border-t border-b border-app-border text-xs">
            {[
              ['L1 · Presentation', 'React 18, TypeScript, Vite, Tailwind CSS, Zustand, Recharts'],
              ['L2 · Application', 'Node.js, Express, REST APIs, HS256 JWT, RBAC middleware'],
              ['L3 · AI Processing', 'Python, Scikit-learn K-Means, StandardScaler, Research Gap'],
              ['L4 · Data Layer', 'MySQL 8 relational schema (12 tables), audit & revision history'],
            ].map(([k, v]) => (
              <div key={k} className="py-2.5 flex justify-between gap-4">
                <dt className="font-mono text-brand-primary shrink-0">{k}</dt>
                <dd className="text-app-muted text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-app-text flex items-center gap-1.5">
            <Lock size={14} className="text-brand-primary" /> Security & Human Oversight
          </h3>
          <ul className="divide-y divide-app-border border-t border-b border-app-border text-xs text-app-muted">
            {[
              'Server-derived RBAC across all 7 roles; public signup locked to STUDENT.',
              'Salted Scrypt password hashing and signed session verification.',
              'Project documents scoped strictly to team members and assigned guides.',
              'K-Means candidate teams remain proposals until faculty sign-off.',
            ].map((item) => (
              <li key={item} className="py-2.5 leading-relaxed">
                {item}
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
    <section className="mx-auto max-w-6xl px-4 sm:px-6 py-16">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="text-[11px] font-mono uppercase tracking-[0.12em] text-brand-accent">
            Stage I Examination Scope
          </div>
          <h2 className="font-editorial text-2xl sm:text-3xl font-normal text-app-text">
            Inspect the live prototype, 18-section Examiner Deck, and RBAC test matrix.
          </h2>
          <p className="text-xs text-app-muted leading-relaxed">
            Sign in with any of the 7 seeded examination accounts, walk through the guided product tour, or open Examiner Presentation Mode.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={onStartTour}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-app-border-strong text-app-text text-xs font-medium hover:bg-app-surface-2 transition-colors"
          >
            <Play size={12} /> Guided Tour
          </button>
          <Link
            to="/presentation"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-app-border-strong text-app-text text-xs font-medium hover:bg-app-surface-2 transition-colors"
          >
            <Presentation size={13} /> Examiner Mode
          </Link>
          <Link
            to="/auth"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-brand-primary hover:bg-brand-600 text-white dark:text-[#0F1114] text-xs font-semibold transition-colors"
          >
            Sign In to Demo <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function FooterSection() {
  return (
    <footer className="border-t border-app-border bg-app-subtle">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <ProjectSphereLogo variant="footer" />
        <div className="flex flex-wrap items-center gap-5 text-xs text-app-muted">
          <a href="#how-it-works" className="hover:text-app-text transition-colors">Lifecycle</a>
          <a href="#roles" className="hover:text-app-text transition-colors">Roles</a>
          <a href="#ai-command-center" className="hover:text-app-text transition-colors">Agents</a>
          <a href="#architecture" className="hover:text-app-text transition-colors">Architecture</a>
          <Link to="/about" className="hover:text-app-text transition-colors">About</Link>
          <Link to="/presentation" className="hover:text-app-text transition-colors">Examiner Deck</Link>
          <Link to="/auth" className="font-semibold text-brand-primary hover:underline">Sign In</Link>
        </div>
      </div>
    </footer>
  );
}
