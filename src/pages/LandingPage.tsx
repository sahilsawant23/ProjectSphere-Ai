import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Menu,
  X,
  Users,
  GitBranch,
  KanbanSquare,
  ScanSearch,
  MessageSquare,
  Briefcase,
  Cpu,
  Database,
  ShieldCheck,
  Sparkles,
  Play,
  Presentation,
  Layers,
  GraduationCap,
  ChevronRight,
  Lock,
  Eye,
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
    submitted: 'Institutional email, full name, and department credentials',
    output: 'Verified user record in USERS table with role-based session',
    next: 'Profile & Skill Configuration',
    desc: 'Students authenticate securely into their institutional workspace using role-verified credentials and optional 2FA OTP.',
  },
  {
    id: 2,
    title: 'Profile & Skill Configuration',
    role: 'Student',
    submitted: 'CGPA indicator, technical skills, domain interests, availability',
    output: 'Structured STUDENT_PROFILE feature vector for team matching',
    next: 'Project Proposal Submission',
    desc: 'Students maintain skills and academic profiles used exclusively for transparent, faculty-reviewed project grouping.',
  },
  {
    id: 3,
    title: 'Project Proposal Submission',
    role: 'Student / Team Lead',
    submitted: 'Title, domain, problem statement, objectives, abstract',
    output: 'Draft/Submitted record in PROJECTS table + Research Gap summary',
    next: 'AI-Assisted Team Formation',
    desc: 'Teams propose ideas inside the 10-step onboarding wizard and inspect research gaps before formal review.',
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
    desc: 'Teams convert objectives into structured sprints, Work Breakdown deliverables, and review schedules.',
  },
  {
    id: 7,
    title: 'Task & Milestone Tracking',
    role: 'Student Team & Guide',
    submitted: 'Kanban status moves, task completions & authorized GitHub commits',
    output: 'Updated TASKS, COMMITS & progress indicators for supervisors',
    next: 'Document Submission',
    desc: 'Boards track To Do, In Progress, In Review, and Completed tasks alongside optional repository commit metadata.',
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
    desc: 'Supervisors inspect deliverables, flag early risk indicators, and log constructive revision cycles.',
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
    category: 'Principal Category: Student (Implemented Prototype)',
    summary: 'Centralized workspace for profile skills, AI team matching, WhatsApp/link invites, Kanban sprints, document submissions, and GitHub linking.',
    items: ['Profile completeness & verified skill tags', '10-step onboarding & WhatsApp friend/guide invites', 'Kanban task board & milestone progress', 'Versioned document upload & supervisor feedback'],
  },
  {
    id: 'faculty',
    title: 'Faculty Guide',
    category: 'Principal Category: Supervisor (Implemented Prototype)',
    summary: 'Consolidated mentoring command center to monitor assigned student cohorts, catch early risk alerts, review proposals, and record feedback.',
    items: ['Assigned students monitor with real-time progress bars', 'Early risk alerts feed & instant nudge actions', 'Pending synopsis/SRS approval queue', 'Timestamped supervisor remarks & feedback'],
  },
  {
    id: 'hod',
    title: 'HOD',
    category: 'Extended Stage-I Perspective -> Supervisor/Admin Permissions (Prototype)',
    summary: 'Department-wide project status visibility, faculty workload balancing, and approval of AI-generated candidate student groups.',
    items: ['Department cohort progress & compliance readiness', 'K-Means candidate team review & approval workflow', 'Faculty guide capacity balancing controls', 'Institutional department summaries'],
  },
  {
    id: 'admin',
    title: 'Administrator',
    category: 'Principal Category: Administrator (Implemented Prototype)',
    summary: 'Platform governance across users, 7 RBAC roles, department configurations, institutional approvals, and live authentication audit logs.',
    items: ['User provisioning & role access management', 'Live HS256 JWT & RBAC route enforcement monitor', 'Department configuration & CSV summary export', 'Authentication & security audit trail'],
  },
  {
    id: 'industry',
    title: 'Industry Partner',
    category: 'Principal Category: Industry Partner (Prototype Workspace)',
    summary: 'Structured company portal to publish real-world problem statements, define required tech stacks, and mentor matched student teams.',
    items: ['Submit industry problem statements & domains', 'Specify required skills, timeline & mentoring mode', 'Match eligible student teams without exposing private records', 'Review sprint progress & issue internship offers'],
  },
  {
    id: 'recruiter',
    title: 'Recruiter',
    category: 'Extended Stage-I Perspective -> Public Showcase Prototype',
    summary: 'Showcase-oriented talent discovery workspace displaying approved project summaries, tech stacks, and publicly shareable student skills.',
    items: ['Filter approved capstone builders by technical skills', 'Inspect public project summaries & innovation scores', 'Shortlist candidates & schedule campus interviews', 'Private academic grades remain strictly protected'],
  },
  {
    id: 'examiner',
    title: 'External Examiner',
    category: 'Extended Stage-I Perspective -> Read-Only Review & Presentation Prototype',
    summary: 'Dedicated evaluation workspace and 18-section Examiner Presentation Mode covering problem statement, 4-layer architecture, 12-table ERD, and rubric scoring.',
    items: ['Full-screen 18-section Examiner Presentation Mode', 'Interactive 4-layer system architecture & 12 MySQL tables', 'K-Means equation walkthrough & milestone honesty check', 'Interactive rubric evaluation & AI Viva simulator (prototype)'],
  },
];

export function LandingPage() {
  const [tourOpen, setTourOpen] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState<AgentDef | null>(null);

  return (
    <div className="min-h-screen bg-app text-app-text overflow-x-hidden">
      <Navbar onStartTour={() => setTourOpen(true)} />
      <HeroSection onStartTour={() => setTourOpen(true)} />
      <CredibilityStrip />
      <ProblemSolutionSection />
      <LifecycleSection />
      <RolesEcosystemSection />
      <AIAgentCommandCenterSection onSelectAgent={setSelectedAgent} />
      <IntelligenceLabPreview />
      <ManagementShowcaseSection />
      <TechAndSecuritySection />
      <ProductDemoSection onStartTour={() => setTourOpen(true)} />
      <ProjectTeamSection />
      <InstitutionalFooterSection />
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
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Home', href: '#home' },
    { label: 'Features', href: '#features' },
    { label: 'AI Agents', href: '#ai-command-center' },
    { label: 'AI Intelligence', href: '#ai-intelligence' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Technology', href: '#technology' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-3">
        <div
          className={`rounded-2xl px-4 sm:px-5 h-16 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'glass-strong border border-app-border shadow-float text-app-text'
              : 'bg-[#080D1C]/65 backdrop-blur-md border border-white/10 text-white'
          }`}
        >
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="shrink-0 hover:opacity-90 transition-opacity"
            title="ProjectSphere Home"
          >
            <ProjectSphereLogo variant="navbar" theme={scrolled ? 'auto' : 'dark'} />
          </Link>

          <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                  scrolled ? 'text-app-muted hover:text-app-text hover:bg-app-surface-2' : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </a>
            ))}
            <Link
              to="/about"
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                scrolled ? 'text-app-muted hover:text-app-text hover:bg-app-surface-2' : 'text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              About
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={onStartTour}
              className={`hidden xl:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                scrolled ? 'border-app-border text-app-text hover:bg-app-surface-2' : 'border-white/20 text-white hover:bg-white/10'
              }`}
            >
              <Play size={12} /> Take Tour
            </button>
            <Link
              to="/presentation"
              className={`hidden md:inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                scrolled ? 'text-app-muted hover:text-app-text' : 'text-slate-200 hover:text-white'
              }`}
            >
              <Presentation size={13} /> Explore Demo
            </Link>
            <Link
              to="/auth"
              className={`hidden sm:inline-flex text-xs font-medium px-3 py-1.5 rounded-lg transition-colors ${
                scrolled ? 'text-app-text hover:bg-app-surface-2' : 'text-white hover:bg-white/10'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/auth"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-white gradient-primary px-3.5 py-2 rounded-xl shadow-glow hover:opacity-95 transition-opacity"
            >
              Get Started <ArrowRight size={13} />
            </Link>
            <button
              onClick={() => setOpen(!open)}
              className="lg:hidden p-1.5 rounded-lg hover:bg-white/10"
              aria-label="Toggle Menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden mt-2 rounded-2xl border border-app-border bg-app-surface text-app-text p-3 shadow-float space-y-1">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2 text-sm rounded-lg hover:bg-app-surface-2"
              >
                {l.label}
              </a>
            ))}
            <Link to="/about" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm rounded-lg hover:bg-app-surface-2">
              About
            </Link>
            <Link to="/presentation" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm rounded-lg hover:bg-app-surface-2">
              Examiner Presentation Mode
            </Link>
            <button
              onClick={() => {
                setOpen(false);
                onStartTour();
              }}
              className="w-full text-left px-3 py-2 text-sm text-brand-primary font-medium rounded-lg hover:bg-app-surface-2"
            >
              Take Interactive Product Tour
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

function HeroSection({ onStartTour }: { onStartTour: () => void }) {
  return (
    <section id="home" className="relative hero-dark-surface text-white pt-32 pb-20 lg:pt-36 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 grid-bg-dark opacity-70" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-[11px] font-semibold tracking-wider uppercase text-[#42DDF5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#42DDF5] animate-pulse" />
            AI-Powered Academic Project Ecosystem
          </div>

          <h1 className="text-4xl sm:text-5xl xl:text-[3.4rem] font-extrabold font-display leading-[1.08] tracking-tight">
            Transform Final Year Projects Into{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#3478F6] to-[#42DDF5] bg-clip-text text-transparent">
              Intelligent Collaborations.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl">
            ProjectSphere brings students, faculty, administrators, examiners, and industry partners together through one intelligent platform for
            project management, collaboration, AI-assisted team formation, milestone tracking, and academic evaluation.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Link
              to="/auth"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold text-white gradient-primary shadow-glow hover:opacity-95 transition-opacity"
            >
              Explore Interactive Demo <ArrowRight size={16} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-semibold text-white bg-white/10 border border-white/15 hover:bg-white/15 transition-colors"
            >
              Discover How It Works
            </a>
            <button
              onClick={onStartTour}
              className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-medium text-[#42DDF5] border border-[#42DDF5]/30 bg-[#42DDF5]/10 hover:bg-[#42DDF5]/15 transition-colors"
            >
              <Play size={14} /> Take a Product Tour
            </button>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span>Built for the next generation of academic collaboration.</span>
            <Link to="/presentation" className="text-[#42DDF5] hover:underline inline-flex items-center gap-1 font-medium">
              <Presentation size={13} /> Open Examiner Presentation Mode
            </Link>
          </div>
        </motion.div>

        {/* Right: Original Interactive Product Ecosystem Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-3xl border border-white/15 bg-[#101A33]/90 p-5 sm:p-6 shadow-float overflow-hidden">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/10 text-xs">
              <span className="font-semibold text-white flex items-center gap-2">
                <ProjectSphereLogo variant="compact" size={24} animated /> ProjectSphere Live Ecosystem
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#16A37B]/20 text-[#42DDF5] border border-[#42DDF5]/30 text-[10px] font-medium">
                Stage I Interactive Prototype
              </span>
            </div>

            {/* Central Orbital Hub + Product Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative">
              {/* Card 1: Student Profile & Skills */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#A78BFA] font-semibold flex items-center gap-1"><Users size={12} /> Student Profile</span>
                  <span className="text-emerald-400 font-medium">Ready</span>
                </div>
                <div className="text-xs font-semibold text-white">Team D-17 • CSE Final Year</div>
                <div className="flex flex-wrap gap-1">
                  {['React 18', 'TypeScript', 'MySQL', 'Python'].map((s) => (
                    <span key={s} className="text-[10px] px-2 py-0.5 rounded-md bg-white/10 text-slate-200">{s}</span>
                  ))}
                </div>
              </div>

              {/* Card 2: AI K-Means Team Formation */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-[#42DDF5] font-semibold flex items-center gap-1"><Cpu size={12} /> AI Team Formation</span>
                  <span className="text-amber-300 text-[10px]">Faculty Review</span>
                </div>
                <div className="text-xs font-semibold text-white">K-Means Cluster Candidate C1</div>
                <div className="text-[11px] text-slate-300">Balanced Frontend + DB + AI skills coverage</div>
              </div>

              {/* Center Orbital Bridge */}
              <div className="sm:col-span-2 flex items-center justify-center py-2">
                <div className="flex items-center gap-4 px-5 py-2.5 rounded-2xl bg-gradient-to-r from-[#635BFF]/20 via-[#3478F6]/20 to-[#42DDF5]/20 border border-[#42DDF5]/30">
                  <ProjectSphereLogo variant="compact" size={38} animated />
                  <div>
                    <div className="text-xs font-bold text-white">Central Project Lifecycle Sphere</div>
                    <div className="text-[11px] text-slate-300">Where Ideas Connect. Projects Evolve. Innovation Happens.</div>
                  </div>
                </div>
              </div>

              {/* Card 3: Milestone & Kanban Progress */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-emerald-400 font-semibold flex items-center gap-1"><KanbanSquare size={12} /> Milestone Progress</span>
                  <span className="text-white font-semibold">Stage I</span>
                </div>
                <div className="text-xs font-semibold text-white">SRS, 12-Table MySQL & UI Prototype</div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-4/5 gradient-primary rounded-full" />
                </div>
              </div>

              {/* Card 4: AI Gap + GitHub Activity */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-3.5 space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-sky-400 font-semibold flex items-center gap-1"><GitBranch size={12} /> GitHub & Gap Analysis</span>
                  <span className="text-slate-300 text-[10px]">Connected</span>
                </div>
                <div className="text-xs font-semibold text-white">ProjectSphere-Ai Repository</div>
                <div className="text-[11px] text-slate-300">Commit telemetry + literature gap insights</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CredibilityStrip() {
  const caps = [
    { icon: Users, title: 'AI-Assisted Team Formation', desc: 'K-Means clustering suggests skill-balanced candidate teams for faculty review.' },
    { icon: Layers, title: 'Project Lifecycle Management', desc: 'Registration through viva evaluation tracked in one unified workspace.' },
    { icon: ScanSearch, title: 'Intelligent Research Analysis', desc: 'Structured research-gap exploration for project proposals.' },
    { icon: KanbanSquare, title: 'Kanban-Based Collaboration', desc: 'Clear task boards, priorities, and milestone checkpoints.' },
    { icon: MessageSquare, title: 'Supervisor Feedback', desc: 'Versioned document workflows with timestamped guide comments.' },
    { icon: Briefcase, title: 'Industry Collaboration', desc: 'Dedicated portal for real-world problem statements and mentoring.' },
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 -mt-8 relative z-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {caps.map((c) => (
          <div key={c.title} className="rounded-2xl border border-app-border bg-app-surface p-5 shadow-soft hover:-translate-y-0.5 transition-transform">
            <div className="h-10 w-10 rounded-xl bg-brand-primary/10 text-brand-primary flex items-center justify-center mb-3">
              <c.icon size={20} />
            </div>
            <h3 className="font-bold text-sm text-app-text">{c.title}</h3>
            <p className="text-xs text-app-muted mt-1 leading-relaxed">{c.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProblemSolutionSection() {
  const [view, setView] = useState<'before' | 'after'>('after');

  const problems = [
    'Manual student team formation without skill balancing',
    'Scattered project proposals, slides & reports across folders',
    'Disconnected communication across emails & chat threads',
    'Limited supervisor visibility until final review dates',
    'Repetitive administrative tracking & compilation work',
    'Unstructured document revision and feedback history',
    'Limited structured interaction with industry mentors',
  ];

  const comparison = {
    before: {
      badge: 'Before ProjectSphere',
      title: 'Manual Spreadsheets, Disconnected Emails & Fragmented Files',
      points: [
        'Excel sheets for manual team allocation without skill balancing',
        'Project synopses & reports lost across emails and personal drives',
        'Chat apps used for task tracking with zero milestone accountability',
        'Supervisors discover stalled teams only near submission deadlines',
      ],
    },
    after: {
      badge: 'After ProjectSphere',
      title: 'Centralized Dashboards, Intelligent Teams & Structured Reviews',
      points: [
        'K-Means candidate grouping reviewed & approved by faculty guides',
        'Versioned document workflow (Draft -> Submitted -> Reviewed -> Approved)',
        'Live Kanban boards, milestone schedules & optional GitHub activity',
        'Role-tailored views for Students, Guides, HODs, Admins & Examiners',
      ],
    },
  }[view];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Problem & Solution</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-app-text">
            Academic Project Management Should Be Smarter.
          </h2>
          <p className="text-sm text-app-muted leading-relaxed">
            In many universities, final-year project coordination still depends on manual tools. ProjectSphere replaces fragmentation with one connected academic workflow.
          </p>
          <ul className="space-y-2 pt-2">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-2 text-xs text-app-muted">
                <CheckCircle2 size={14} className="text-brand-primary mt-0.5 shrink-0" /> {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-7 rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-soft space-y-5">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <span className="text-xs font-semibold text-app-muted uppercase tracking-wider">Interactive Workflow Comparison</span>
            <div className="inline-flex rounded-xl bg-app-surface-2 p-1 border border-app-border">
              <button
                onClick={() => setView('before')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  view === 'before' ? 'bg-rose-500 text-white' : 'text-app-muted hover:text-app-text'
                }`}
              >
                Before (Manual)
              </button>
              <button
                onClick={() => setView('after')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  view === 'after' ? 'gradient-primary text-white shadow-glow' : 'text-app-muted hover:text-app-text'
                }`}
              >
                After (ProjectSphere)
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className={`rounded-2xl border p-5 space-y-3 ${
                view === 'before' ? 'border-rose-500/25 bg-rose-500/5' : 'border-emerald-500/25 bg-emerald-500/5'
              }`}
            >
              <span className={`inline-block text-[11px] font-bold uppercase tracking-wider ${view === 'before' ? 'text-rose-500' : 'text-emerald-500'}`}>
                {comparison.badge}
              </span>
              <h3 className="text-lg font-bold font-display text-app-text">{comparison.title}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {comparison.points.map((pt) => (
                  <div key={pt} className="rounded-xl bg-app-surface border border-app-border p-3 text-xs text-app-muted">
                    {pt}
                  </div>
                ))}
              </div>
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
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        <div className="max-w-3xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Interactive Project Lifecycle</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-app-text mt-2">
            From Project Idea to Final Evaluation. One Connected Journey.
          </h2>
          <p className="text-sm text-app-muted mt-2">
            Select any of the 10 workflow stages below to inspect responsibilities, submitted data, outputs, and the next stage.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {LIFECYCLE_STAGES.map((st) => {
            const active = st.id === activeId;
            return (
              <button
                key={st.id}
                onClick={() => setActiveId(st.id)}
                className={`text-left p-3 rounded-2xl border transition-all ${
                  active
                    ? 'border-brand-primary bg-app-surface shadow-glow'
                    : 'border-app-border bg-app-surface/70 hover:border-app-border-strong'
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <span className={active ? 'text-brand-primary' : 'text-app-subtle'}>STAGE {String(st.id).padStart(2, '0')}</span>
                  {active && <span className="h-2 w-2 rounded-full bg-brand-primary animate-pulse" />}
                </div>
                <div className="text-xs font-semibold text-app-text mt-1 leading-snug">{st.title}</div>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Details */}
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-full">
              Stage {current.id} of 10 • {current.role}
            </span>
            <h3 className="text-2xl font-bold font-display text-app-text">{current.title}</h3>
            <p className="text-sm text-app-muted leading-relaxed">{current.desc}</p>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-app-surface-2 border border-app-border">
              <div className="text-[10px] font-bold uppercase text-app-subtle mb-1">Submitted Info</div>
              <div className="text-app-text">{current.submitted}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-app-surface-2 border border-app-border">
              <div className="text-[10px] font-bold uppercase text-app-subtle mb-1">Expected Output</div>
              <div className="text-app-text">{current.output}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-brand-primary/5 border border-brand-primary/20">
              <div className="text-[10px] font-bold uppercase text-brand-primary mb-1">Next Stage</div>
              <div className="text-app-text font-semibold flex items-center gap-1">
                {current.next} <ChevronRight size={13} />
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
    <section className="mx-auto max-w-7xl px-4 sm:px-6 py-20 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Role-Based Ecosystem</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight text-app-text mt-2">
            One Platform. Multiple Perspectives.
          </h2>
          <p className="text-sm text-app-muted mt-2">
            Four core institutional permission categories (Student, Supervisor, Administrator, Industry Partner) mapped seamlessly across all seven Stage-I user perspectives.
          </p>
        </div>
        <Link to="/auth" className="inline-flex items-center gap-1.5 text-xs font-semibold text-white gradient-primary px-4 py-2.5 rounded-xl shadow-glow shrink-0">
          Sign In With Account <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {ROLE_PERSPECTIVES.map((r) => (
          <button
            key={r.id}
            onClick={() => setActive(r.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
              active === r.id ? 'border-brand-primary gradient-primary text-white shadow-glow' : 'border-app-border bg-app-surface text-app-muted hover:text-app-text'
            }`}
          >
            {r.title}
          </button>
        ))}
      </div>

      <div className="rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 space-y-3">
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-brand-primary/10 text-brand-primary">{current.category}</span>
          <h3 className="text-2xl font-bold font-display text-app-text">{current.title} Workspace</h3>
          <p className="text-sm text-app-muted leading-relaxed">{current.summary}</p>
        </div>
        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {current.items.map((it) => (
            <div key={it} className="p-3.5 rounded-2xl bg-app-surface-2 border border-app-border text-xs text-app-text flex items-start gap-2">
              <CheckCircle2 size={14} className="text-emerald-500 mt-0.5 shrink-0" /> {it}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AIAgentCommandCenterSection({ onSelectAgent }: { onSelectAgent: (a: AgentDef) => void }) {
  return (
    <section id="ai-command-center" className="relative bg-[#080D1C] text-white py-24 overflow-hidden border-y border-white/10">
      <div className="absolute inset-0 grid-bg-dark opacity-70" />
      <div className="absolute top-12 left-1/4 h-80 w-80 rounded-full bg-[#3478F6]/20 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 h-80 w-80 rounded-full bg-[#A78BFA]/20 blur-[120px] pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] font-bold uppercase tracking-widest text-[#42DDF5]">
            MEET YOUR INTELLIGENT PROJECT TEAM
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight">
            8 Specialized AI Agents.{' '}
            <span className="bg-gradient-to-r from-[#A78BFA] via-[#3478F6] to-[#42DDF5] bg-clip-text text-transparent">
              One Complete Project Ecosystem.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            From the first project idea to research, development, documentation, and final viva preparation, ProjectSphere brings specialized AI agents together to assist every phase of the academic project lifecycle.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            <span className="px-3 py-1 rounded-full bg-[#635BFF]/20 border border-[#635BFF]/40 text-xs font-bold text-white">
              8 SPECIALIZED AGENTS
            </span>
            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-slate-300">
              Public Preview • Running any agent enforces sign-in & backend RBAC permissions
            </span>
          </div>
        </div>

        {/* Central Orbital AI Ecosystem Map */}
        <div className="rounded-3xl border border-white/15 bg-white/[0.03] backdrop-blur-sm p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1 w-full">
              {AGENTS.slice(0, 4).map((a) => {
                const Icon = agentIcon(a.icon);
                return (
                  <button
                    key={a.id}
                    onClick={() => onSelectAgent(a)}
                    className="p-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#42DDF5]/50 transition text-left"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#42DDF5]">
                      <span>{a.number}</span>
                      <Icon size={14} />
                    </div>
                    <div className="text-xs font-bold text-white mt-1.5 truncate">{a.name.replace('AI ', '')}</div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col items-center justify-center px-6 py-4 rounded-full border border-[#42DDF5]/35 bg-[#101A33] shadow-glow shrink-0">
              <ProjectSphereLogo variant="compact" size={44} theme="dark" animated />
              <span className="text-[10px] font-mono uppercase tracking-wider text-[#42DDF5] mt-1.5">AI Hub</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 flex-1 w-full">
              {AGENTS.slice(4, 8).map((a) => {
                const Icon = agentIcon(a.icon);
                return (
                  <button
                    key={a.id}
                    onClick={() => onSelectAgent(a)}
                    className="p-3 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-[#A78BFA]/50 transition text-left"
                  >
                    <div className="flex items-center justify-between text-[10px] font-mono text-[#A78BFA]">
                      <span>{a.number}</span>
                      <Icon size={14} />
                    </div>
                    <div className="text-xs font-bold text-white mt-1.5 truncate">{a.name.replace('AI ', '')}</div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 8 Interactive Glowing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {AGENTS.map((agent) => {
            const Icon = agentIcon(agent.icon);
            return (
              <motion.div
                key={agent.id}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/15 bg-[#101A33]/85 hover:border-[#42DDF5]/60 hover:bg-[#101A33] p-5 flex flex-col justify-between transition-all shadow-soft"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-[#635BFF]/30 to-[#42DDF5]/20 border border-white/15 flex items-center justify-center text-[#42DDF5] group-hover:scale-110 transition-transform">
                      <Icon size={21} />
                    </div>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-slate-200 border border-white/10">
                      Demo Ready • Auth
                    </span>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono text-[#A78BFA]">AGENT {agent.number}</div>
                    <h3 className="font-bold font-display text-base text-white mt-0.5">{agent.name}</h3>
                    <p className="text-xs font-medium text-[#42DDF5] mt-0.5">&ldquo;{agent.tagline}&rdquo;</p>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{agent.description}</p>
                  <div className="flex flex-wrap gap-1 pt-1">
                    {agent.capabilities.slice(0, 3).map((cap) => (
                      <span key={cap} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => onSelectAgent(agent)}
                  className="mt-5 w-full inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-[#635BFF] text-white text-xs font-bold border border-white/15 hover:border-transparent transition-all"
                >
                  Run Agent <ArrowRight size={13} />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ManagementShowcaseSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pt-16 space-y-6">
      <div className="rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-soft grid lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-5 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Project Management Workspace</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-app-text">
            Kanban Execution + Versioned Academic Submissions
          </h2>
          <p className="text-sm text-app-muted leading-relaxed">
            Teams manage sprints on a drag-and-drop Kanban board, monitor milestone checkpoints, submit versioned PDFs, and receive structured guide feedback inside role-restricted workspaces.
          </p>
        </div>
        <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3">
          {[
            { icon: KanbanSquare, title: 'Kanban Sync', desc: 'To Do, In Progress, In Review & Completed synced with AI Scrum Master.' },
            { icon: Layers, title: 'Document Lifecycle', desc: 'Draft -> Submitted -> Under Review -> Revision Requested -> Approved.' },
            { icon: GitBranch, title: 'GitHub Insights', desc: 'Authorized repo metadata surfaced cleanly without over-claiming.' },
          ].map((b) => (
            <div key={b.title} className="p-4 rounded-2xl bg-app-surface-2 border border-app-border space-y-2">
              <b.icon size={18} className="text-brand-primary" />
              <h3 className="text-xs font-bold text-app-text">{b.title}</h3>
              <p className="text-[11px] text-app-muted leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function IntelligenceLabPreview() {
  return (
    <section id="ai-intelligence" className="hero-dark-surface text-white py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#42DDF5]">ProjectSphere Intelligence Lab</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold font-display tracking-tight mt-2">
              Meaningful, Explainable AI Support Across the Lifecycle.
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Transparent K-Means candidate team clustering, structured Research Gap Analysis, topic recommendations, and task-based health indicators — with human faculty review preserved.
            </p>
          </div>
          <Link to="/auth" className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl bg-white text-[#080D1C] hover:bg-slate-100 transition-colors shrink-0">
            Open Intelligence Lab <Sparkles size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, title: 'K-Means Team Formation', tag: 'Interactive Simulator', desc: 'Step-by-step preprocessing, scaling, K-Means clustering, explanation panel, and faculty sign-off.' },
            { icon: ScanSearch, title: 'AI Research Gap Analyzer', tag: 'Idea Vetting', desc: 'Decomposes problem statements, limitations, research directions, keywords & exportable summaries.' },
            { icon: Sparkles, title: 'Project Recommendations', tag: 'Prototype', desc: 'Explains suggested topics using student skills, interests, and required project competencies.' },
            { icon: Eye, title: 'Project Progress Insights', tag: 'Health Signals', desc: 'Tracks completed, pending & overdue tasks alongside explicit source explanations.' },
          ].map((m) => (
            <div key={m.title} className="rounded-2xl border border-white/15 bg-white/5 p-5 space-y-3">
              <div className="flex items-center justify-between">
                <div className="h-10 w-10 rounded-xl bg-[#635BFF]/20 text-[#42DDF5] flex items-center justify-center">
                  <m.icon size={20} />
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white/10 text-slate-200">{m.tag}</span>
              </div>
              <h3 className="font-bold text-base">{m.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{m.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TechAndSecuritySection() {
  const stack = [
    { layer: 'Frontend', items: ['React.js 18', 'TypeScript', 'Vite', 'Tailwind CSS / Bootstrap', 'Zustand', 'Recharts'] },
    { layer: 'Backend & APIs', items: ['Node.js', 'Express.js', 'REST APIs (JSON/HTTPS)', 'RBAC Middleware', 'Input Validation'] },
    { layer: 'Primary Database', items: ['MySQL (Relational)', '12 Normalized Core Tables', 'Primary & Foreign Keys', 'Audit & Revision History'] },
    { layer: 'AI & Tooling', items: ['Python & Scikit-learn', 'K-Means Clustering', 'GitHub REST API', 'Git, VS Code & Postman'] },
  ];

  return (
    <section id="technology" className="mx-auto max-w-7xl px-4 sm:px-6 py-20 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Technology Stack Showcase</span>
          <h2 className="text-3xl font-extrabold font-display tracking-tight text-app-text">
            Clean Four-Layer Architecture Backed by MySQL & Python AI.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
            {stack.map((st) => (
              <div key={st.layer} className="rounded-2xl border border-app-border bg-app-surface p-4 shadow-soft space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-primary flex items-center gap-1.5">
                  <Database size={13} /> {st.layer}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {st.items.map((it) => (
                    <span key={it} className="text-[11px] px-2 py-0.5 rounded-md bg-app-surface-2 border border-app-border text-app-text">
                      {it}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl border border-app-border bg-app-surface p-6 shadow-soft space-y-4">
          <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
            <ShieldCheck size={18} /> Security & Responsible AI Design
          </div>
          <p className="text-xs text-app-muted leading-relaxed">
            Built with security-by-design practices aligned to academic data protection and human oversight:
          </p>
          <div className="space-y-2 text-xs text-app-text">
            {[
              'Role-Based Access Control across APIs & routes',
              'Password hashing & externalized credential configuration',
              'Protected document access restricted to project members & guides',
              'Input validation & parameterized SQL query patterns',
              'Human faculty approval required on all AI team clusters',
            ].map((s) => (
              <div key={s} className="flex items-start gap-2 p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <Lock size={13} className="text-brand-primary mt-0.5 shrink-0" /> {s}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProductDemoSection({ onStartTour }: { onStartTour: () => void }) {
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16">
      <div className="rounded-3xl hero-dark-surface text-white p-8 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
        <div className="space-y-2 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-[#42DDF5]">Live Evaluation & Demonstration</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
            Experience the Complete End-to-End Academic Lifecycle
          </h2>
          <p className="text-sm text-slate-300">
            Launch our guided interactive product walkthrough or open Examiner Presentation Mode to inspect all architecture layers, 12 MySQL tables, and K-Means workflows.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button onClick={onStartTour} className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#080D1C] text-xs font-bold hover:bg-slate-100">
            <Play size={14} /> Take Guided Tour
          </button>
          <Link to="/presentation" className="inline-flex items-center gap-2 px-5 py-3 rounded-xl gradient-primary text-white text-xs font-bold shadow-glow">
            <Presentation size={14} /> Examiner Presentation
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProjectTeamSection() {
  const members = [
    { name: 'Tanvi Deore', role: 'Research Coordination, SRS & Lifecycle Workflows' },
    { name: 'Sahil Sawant', role: 'System Architecture, Full-Stack RBAC & Deployment' },
    { name: 'Niraj Aher', role: 'Database Design & Backend Services' },
    { name: 'Pratap Jadhav', role: 'Interface Engineering & Verification' },
  ];
  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 pb-16 space-y-6">
      <div className="text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-wider text-brand-primary">Project Development Team</span>
        <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-app-text mt-1">Group D-17 Project Team</h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {members.map((m) => (
          <div key={m.name} className="rounded-2xl border border-app-border bg-app-surface p-5 shadow-soft text-center space-y-1.5">
            <div className="mx-auto h-11 w-11 rounded-full gradient-primary text-white font-bold text-sm flex items-center justify-center">
              {m.name.split(' ').map((n) => n[0]).join('')}
            </div>
            <h3 className="font-bold text-sm text-app-text">{m.name}</h3>
            <p className="text-xs text-app-muted">{m.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function InstitutionalFooterSection() {
  return (
    <footer className="bg-[#080D1C] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8 text-center space-y-2 mb-8">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#42DDF5]">
            <GraduationCap size={15} /> Sandip University, Nashik
          </div>
          <p className="text-sm font-semibold text-white">School of Computer Sciences &amp; Engineering</p>
          <p className="text-xs text-slate-300">Developed by B.Tech. CSE Scholars (2026–2027)</p>
          <div className="h-px max-w-md mx-auto bg-white/10 my-3" />
          <p className="text-xs text-slate-200">
            <strong>Team:</strong> Tanvi Deore, Sahil Sawant, Niraj Aher, Pratap Jadhav
          </p>
          <p className="text-xs text-slate-300">
            <strong>Guided by:</strong> Dr. P. R. Patil (Professor, SOCSE).
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
          <ProjectSphereLogo variant="footer" theme="dark" />
          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-400">
            <a href="#features" className="hover:text-white">Features</a>
            <a href="#ai-command-center" className="hover:text-white">AI Agents</a>
            <a href="#technology" className="hover:text-white">Architecture</a>
            <Link to="/auth" className="hover:text-white">Sign In</Link>
            <span>© 2026–2027 ProjectSphere</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
