import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  UserCheck,
  FilePlus2,
  Cpu,
  Users,
  LayoutDashboard,
  KanbanSquare,
  Flag,
  FileText,
  GraduationCap,
  MessageSquare,
  ClipboardCheck,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/store/auth';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';

interface TourStep {
  num: number;
  role: 'Student' | 'AI Engine' | 'Faculty Guide' | 'Examiner';
  title: string;
  desc: string;
  samplePreview: { label: string; detail: string; status: string };
  targetPath: string;
  switchRoleTo?: 'student' | 'faculty' | 'examiner';
  icon: React.ElementType;
}

const TOUR_STEPS: TourStep[] = [
  {
    num: 1,
    role: 'Student',
    title: 'Enter as a Student via Role Auth',
    desc: 'Students sign in with institutional credentials, optional 2FA OTP verification, and an HS256 JWT session tailored to Student RBAC permissions.',
    samplePreview: { label: 'Sample Account: Aarav / Tanvi', detail: 'Role: Student • Dept: CSE Final Year', status: 'JWT Issued' },
    targetPath: '/auth',
    switchRoleTo: 'student',
    icon: UserCheck,
  },
  {
    num: 2,
    role: 'Student',
    title: 'Complete Academic & Skill Profile',
    desc: 'Students record technical skills, domain interests, and GPA attributes used strictly for faculty-reviewed team formation.',
    samplePreview: { label: 'Sample Profile Attributes', detail: 'Skills: React, TypeScript, MySQL, Python • Domain: AI/EdTech', status: '100% Complete' },
    targetPath: '/onboarding',
    switchRoleTo: 'student',
    icon: Users,
  },
  {
    num: 3,
    role: 'Student',
    title: 'Submit a Project Proposal',
    desc: 'Enter title, abstract, problem statement, objectives, and visibility inside the 10-step guided Project Onboarding Wizard.',
    samplePreview: { label: 'Sample Proposal', detail: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform', status: 'Draft Ready' },
    targetPath: '/onboarding',
    switchRoleTo: 'student',
    icon: FilePlus2,
  },
  {
    num: 4,
    role: 'AI Engine',
    title: 'Explore AI-Assisted Team Formation (K-Means)',
    desc: 'Scikit-learn K-Means clustering normalizes GPA, encodes skills/interests, and proposes candidate student teams for balanced coverage.',
    samplePreview: { label: 'K-Means Config (Simulation)', detail: 'K = 3 clusters • Scaled numeric features + skill one-hot encoding', status: 'Ready to Cluster' },
    targetPath: '/app/intelligence',
    switchRoleTo: 'student',
    icon: Cpu,
  },
  {
    num: 5,
    role: 'AI Engine',
    title: 'Inspect Candidate Team & Explanation',
    desc: 'Review why students were grouped together with skill distribution charts — faculty approval is always required before official allocation.',
    samplePreview: { label: 'Candidate Group C1 (Sample)', detail: 'Frontend + Backend + AI/ML + Documentation balanced coverage', status: 'Awaiting Faculty Review' },
    targetPath: '/app/intelligence',
    switchRoleTo: 'student',
    icon: Sparkles,
  },
  {
    num: 6,
    role: 'Student',
    title: 'Enter Project Workspace Dashboard',
    desc: 'Access role-specific KPI cards, progress trajectories, upcoming deadlines, quick actions, and Global Search (Ctrl+K).',
    samplePreview: { label: 'Operational Workspace', detail: 'Centralized team tasks, milestone checkpoints & notifications', status: 'Active' },
    targetPath: '/app',
    switchRoleTo: 'student',
    icon: LayoutDashboard,
  },
  {
    num: 7,
    role: 'Student',
    title: 'Move a Task on the Kanban Board',
    desc: 'Drag and drop or click Move across To Do, In Progress, In Review, and Completed columns with priority and assignee filtering.',
    samplePreview: { label: 'Sample Task Card', detail: 'Build Express RBAC Middleware -> Moved to In Review', status: 'Updated' },
    targetPath: '/app/kanban',
    switchRoleTo: 'student',
    icon: KanbanSquare,
  },
  {
    num: 8,
    role: 'Student',
    title: 'Track & Complete a Project Milestone',
    desc: 'Follow the project roadmap across Synopsis, SRS, Architecture Design, Prototype Implementation, and Final Viva checkpoints.',
    samplePreview: { label: 'Milestone M1: Stage I Design', detail: 'SRS, UML/DFD/ERD & React Prototype Deliverables', status: 'Milestone Logged' },
    targetPath: '/app/calendar',
    switchRoleTo: 'student',
    icon: Flag,
  },
  {
    num: 9,
    role: 'Student',
    title: 'Submit a Versioned Document',
    desc: 'Upload Synopsis, SRS, or Presentation PDFs through the controlled workflow: Draft -> Submitted -> Under Review -> Revision Requested -> Approved.',
    samplePreview: { label: 'Document: Stage1_Report_v2.pdf', detail: 'Versioned history preserved alongside previous drafts', status: 'Submitted' },
    targetPath: '/app/documents',
    switchRoleTo: 'student',
    icon: FileText,
  },
  {
    num: 10,
    role: 'Faculty Guide',
    title: 'Switch to Faculty Supervisor View',
    desc: 'Supervisors monitor all assigned student teams, inspect early risk indicators, review pending proposals, and approve checkpoints.',
    samplePreview: { label: 'Supervisor Perspective', detail: 'Assigned cohorts, pending approvals & GitHub activity links', status: 'Role Switched' },
    targetPath: '/app/students',
    switchRoleTo: 'faculty',
    icon: GraduationCap,
  },
  {
    num: 11,
    role: 'Faculty Guide',
    title: 'Review Submission & Record Feedback',
    desc: 'Guides inspect submitted documents, add structured comments, request revisions or approve, and log timestamped review history.',
    samplePreview: { label: 'Supervisor Feedback Log', detail: 'Clear 4-layer architecture & ERD alignment. Approved for Stage I.', status: 'Approved' },
    targetPath: '/app/documents',
    switchRoleTo: 'faculty',
    icon: MessageSquare,
  },
  {
    num: 12,
    role: 'Examiner',
    title: 'Open Dedicated Examiner Presentation & Review Mode',
    desc: 'External examiners get a clean read-only evaluation workspace plus an 18-section full-screen Examiner Presentation Mode covering Architecture, 12 MySQL Tables, and K-Means.',
    samplePreview: { label: 'Examiner Mode (01–18 Slides)', detail: 'Interactive 4-layer architecture + 12-table ERD + rubric review', status: 'Ready for Viva' },
    targetPath: '/presentation',
    switchRoleTo: 'examiner',
    icon: ClipboardCheck,
  },
];

export function ProductTourModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();
  const { switchRole, user } = useAuth();

  if (!open) return null;

  const step = TOUR_STEPS[idx];
  const Icon = step.icon;
  const pct = Math.round(((idx + 1) / TOUR_STEPS.length) * 100);

  const handleOpenLive = () => {
    if (step.switchRoleTo && user) {
      switchRole(step.switchRoleTo);
    }
    onClose();
    navigate(step.targetPath);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-[#080D1C]/80 backdrop-blur-md flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-2xl rounded-3xl border border-app-border bg-app-surface text-app-text shadow-float overflow-hidden"
      >
        {/* Top Bar */}
        <div className="px-6 py-4 bg-[#080D1C] text-white flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <ProjectSphereLogo variant="compact" size={28} animated />
            <div>
              <div className="text-sm font-bold font-display">Guided Interactive Product Tour</div>
              <div className="text-[11px] text-slate-300">Demonstration Sample Data • Step {idx + 1} of {TOUR_STEPS.length}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors" aria-label="Skip tour">
            <X size={18} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="h-1.5 bg-app-surface-2">
          <div className="h-full gradient-primary transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -14 }}
              transition={{ duration: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  <Icon size={14} /> Perspective: {step.role}
                </span>
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-500 border border-amber-500/20">
                  Sample Demonstration Data
                </span>
              </div>

              <div>
                <h3 className="text-xl font-bold font-display text-app-text">
                  {String(step.num).padStart(2, '0')}. {step.title}
                </h3>
                <p className="text-sm text-app-muted mt-2 leading-relaxed">{step.desc}</p>
              </div>

              <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-app-text">{step.samplePreview.label}</div>
                  <div className="text-xs text-app-muted mt-0.5">{step.samplePreview.detail}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 shrink-0">
                  <CheckCircle2 size={12} /> {step.samplePreview.status}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="pt-3 border-t border-app-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIdx(0)}
                className="flex items-center gap-1 text-xs px-3 py-2 rounded-xl border border-app-border text-app-muted hover:text-app-text"
              >
                <RotateCcw size={13} /> Restart
              </button>
              <button
                onClick={onClose}
                className="text-xs px-3 py-2 text-app-subtle hover:text-app-text"
              >
                Skip Tour
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx === 0}
                className="flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-xl border border-app-border bg-app-surface-2 text-app-text disabled:opacity-40"
              >
                <ArrowLeft size={13} /> Previous
              </button>
              <button
                onClick={handleOpenLive}
                className="flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-xl border border-brand-primary/30 bg-brand-primary/10 text-brand-primary"
              >
                Open Live Screen <ExternalLink size={12} />
              </button>
              {idx < TOUR_STEPS.length - 1 ? (
                <button
                  onClick={() => setIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
                  className="flex items-center gap-1 text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
                >
                  Next <ArrowRight size={13} />
                </button>
              ) : (
                <button
                  onClick={handleOpenLive}
                  className="flex items-center gap-1 text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
                >
                  Launch Examiner Mode <ArrowRight size={13} />
                </button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
