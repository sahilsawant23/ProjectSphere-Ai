import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, ArrowLeft, ArrowRight, RotateCcw, Sparkles, CheckCircle2, UserCheck,
  FilePlus2, Cpu, Users, LayoutDashboard, KanbanSquare, Flag, FileText,
  GraduationCap, MessageSquare, ClipboardCheck, ExternalLink,
} from 'lucide-react';
import { useAuth } from '@/store/auth';
import { getDashboardBasePath } from '@/lib/rbac';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';

interface TourStep {
  num: number;
  role: 'Student' | 'AI Engine' | 'Faculty Guide' | 'Examiner';
  title: string;
  desc: string;
  samplePreview: { label: string; detail: string; status: string };
  targetPath: string;
  requiresAuth?: boolean;
  icon: React.ElementType;
}

const TOUR_STEPS: TourStep[] = [
  {
    num: 1,
    role: 'Student',
    title: 'Authenticate with Role-Enforced Credentials',
    desc: 'Every user signs in with verified credentials. The server derives your role and opens only your authorized workspace.',
    samplePreview: { label: 'Seeded Demo Account', detail: 'student@projectsphere.demo • Role: STUDENT', status: 'JWT Issued' },
    targetPath: '/auth',
    icon: UserCheck,
  },
  {
    num: 2,
    role: 'Student',
    title: 'Complete Academic & Skill Profile',
    desc: 'Students record technical skills, domain interests, and GPA attributes used strictly for faculty-reviewed team formation.',
    samplePreview: { label: 'Sample Profile Attributes', detail: 'Skills: React, TypeScript, MySQL, Python • Domain: AI/EdTech', status: '100% Complete' },
    targetPath: '/onboarding',
    requiresAuth: true,
    icon: Users,
  },
  {
    num: 3,
    role: 'Student',
    title: 'Submit a Project Proposal',
    desc: 'Enter title, abstract, problem statement, objectives, and visibility inside the guided Project Onboarding Wizard.',
    samplePreview: { label: 'Sample Proposal', detail: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform', status: 'Draft Ready' },
    targetPath: '/onboarding',
    requiresAuth: true,
    icon: FilePlus2,
  },
  {
    num: 4,
    role: 'AI Engine',
    title: 'Explore AI-Assisted Team Formation (K-Means)',
    desc: 'Scikit-learn K-Means clustering normalizes GPA, encodes skills/interests, and proposes candidate student teams for balanced coverage.',
    samplePreview: { label: 'K-Means Config (Simulation)', detail: 'K = 2 clusters • Scaled numeric features + skill one-hot encoding', status: 'Ready to Cluster' },
    targetPath: '/student/dashboard/intelligence',
    requiresAuth: true,
    icon: Cpu,
  },
  {
    num: 5,
    role: 'AI Engine',
    title: 'Inspect Candidate Team & Explanation',
    desc: 'Review why students were grouped together with skill distribution charts — faculty approval is always required before official allocation.',
    samplePreview: { label: 'Candidate Group G-1 (Sample)', detail: 'Frontend + Backend + AI/ML + Documentation balanced coverage', status: 'Awaiting Faculty Review' },
    targetPath: '/student/dashboard/intelligence',
    requiresAuth: true,
    icon: Sparkles,
  },
  {
    num: 6,
    role: 'Student',
    title: 'Enter Student Dashboard (/student/dashboard)',
    desc: 'Access student-scoped KPI cards, team info, upcoming deadlines, 8 authorized AI Agents, and Global Search (Ctrl+K).',
    samplePreview: { label: 'Operational Workspace', detail: 'Zero role switching • Own team & project only', status: 'RBAC Enforced' },
    targetPath: '/student/dashboard',
    requiresAuth: true,
    icon: LayoutDashboard,
  },
  {
    num: 7,
    role: 'Student',
    title: 'Manage Tasks on Kanban Board',
    desc: 'Move tasks across To Do, In Progress, In Review, and Completed columns synchronized with AI Scrum Master.',
    samplePreview: { label: 'Sample Task Card', detail: 'Build Express RBAC Middleware -> In Review', status: 'Synced' },
    targetPath: '/student/dashboard/kanban',
    requiresAuth: true,
    icon: KanbanSquare,
  },
  {
    num: 8,
    role: 'Student',
    title: 'Track Milestones & Deadlines',
    desc: 'Monitor Synopsis, SRS, Architecture Design, Prototype Implementation, and Final Viva checkpoints.',
    samplePreview: { label: 'Milestone M1: Stage I Design', detail: 'SRS, UML/DFD/ERD & React Prototype Deliverables', status: 'Completed' },
    targetPath: '/student/dashboard/calendar',
    requiresAuth: true,
    icon: Flag,
  },
  {
    num: 9,
    role: 'Student',
    title: 'Submit Versioned Project Documents',
    desc: 'Upload Synopsis, SRS, or Poster PDFs along the controlled Draft -> Submitted -> Under Review -> Approved workflow.',
    samplePreview: { label: 'Document: Stage1_Report_v2.pdf', detail: 'Version history preserved alongside previous drafts', status: 'Under Review' },
    targetPath: '/student/dashboard/documents',
    requiresAuth: true,
    icon: FileText,
  },
  {
    num: 10,
    role: 'Faculty Guide',
    title: 'Separate Faculty Guide Authentication',
    desc: 'Supervisors authenticate independently at /auth with guide@projectsphere.demo to inspect only assigned cohorts at /guide/dashboard.',
    samplePreview: { label: 'Separate Credential Login', detail: 'guide@projectsphere.demo -> /guide/dashboard', status: 'No Role Switcher' },
    targetPath: '/auth',
    icon: GraduationCap,
  },
  {
    num: 11,
    role: 'Faculty Guide',
    title: 'Review Submissions & Record Feedback',
    desc: 'Faculty Guides leave structured rubric scores and revision remarks linked directly to submission versions.',
    samplePreview: { label: 'Supervisor Feedback Log', detail: 'Score: 19/20 • Clear 4-layer architecture & RBAC boundary.', status: 'Approved' },
    targetPath: '/auth',
    icon: MessageSquare,
  },
  {
    num: 12,
    role: 'Examiner',
    title: 'Open Dedicated Examiner Presentation Mode',
    desc: 'External examiners inspect interactive 4-layer System Architecture, 12-table MySQL ERD, DFD, K-Means, and limitations.',
    samplePreview: { label: 'Examiner Mode (01–18 Slides)', detail: 'Interactive architecture + ERD + honest scope boundary', status: 'Ready for Viva' },
    targetPath: '/presentation',
    icon: ClipboardCheck,
  },
];

export function ProductTourModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();
  const { user, role } = useAuth();

  if (!open) return null;

  const step = TOUR_STEPS[idx];
  const Icon = step.icon;
  const pct = Math.round(((idx + 1) / TOUR_STEPS.length) * 100);

  const handleOpenLive = () => {
    onClose();
    if (step.requiresAuth && !user) {
      navigate('/auth');
      return;
    }
    if (step.targetPath.startsWith('/student/dashboard') && role && role !== 'student') {
      navigate(getDashboardBasePath(role));
      return;
    }
    navigate(step.targetPath);
  };

  return (
    <div className="fixed inset-0 z-[120] bg-[#14181F]/75 backdrop-blur-sm flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl rounded-xl border border-app-border bg-app-surface text-app-text shadow-float overflow-hidden"
      >
        <div className="px-6 py-4 bg-[#14181F] text-[#F2F4F7] flex items-center justify-between border-b border-[#2A313D]">
          <div className="flex items-center gap-3">
            <ProjectSphereLogo variant="compact" size={28} />
            <div>
              <div className="text-sm font-semibold font-display">Guided Product Tour</div>
              <div className="font-mono text-[11px] text-[#A4ACB9]">Step {String(idx + 1).padStart(2, '0')} of {TOUR_STEPS.length}</div>
            </div>
          </div>
          <button onClick={onClose} className="text-[#A4ACB9] hover:text-white p-1 rounded-md hover:bg-white/10 transition-colors" aria-label="Skip tour">
            <X size={18} />
          </button>
        </div>

        <div className="h-1 bg-app-surface-2">
          <div className="h-full bg-brand-primary transition-all duration-300" style={{ width: `${pct}%` }} />
        </div>

        <div className="p-6 sm:p-7 space-y-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={step.num}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-md bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                  <Icon size={14} /> Perspective: {step.role}
                </span>
                <span className="font-mono text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-app-surface-2 text-app-muted border border-app-border">
                  Read-Only Preview
                </span>
              </div>

              <div>
                <h3 className="text-xl font-semibold font-display text-app-text">
                  {String(step.num).padStart(2, '0')}. {step.title}
                </h3>
                <p className="text-sm text-app-muted mt-2 leading-relaxed">{step.desc}</p>
              </div>

              <div className="rounded-lg border border-app-border bg-app-surface-2 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-app-text">{step.samplePreview.label}</div>
                  <div className="text-xs text-app-muted mt-0.5">{step.samplePreview.detail}</div>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border border-emerald-600/20 shrink-0">
                  <CheckCircle2 size={12} /> {step.samplePreview.status}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-3 border-t border-app-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button onClick={() => setIdx(0)} className="flex items-center gap-1 text-xs px-3 py-2 rounded-lg border border-app-border text-app-muted hover:text-app-text">
                <RotateCcw size={13} /> Restart
              </button>
              <button onClick={onClose} className="text-xs px-3 py-2 text-app-subtle hover:text-app-text">
                Close
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIdx((i) => Math.max(0, i - 1))}
                disabled={idx === 0}
                className="flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-lg border border-app-border bg-app-surface-2 text-app-text disabled:opacity-40"
              >
                <ArrowLeft size={13} /> Previous
              </button>
              <button
                onClick={handleOpenLive}
                className="flex items-center gap-1 text-xs font-medium px-3.5 py-2 rounded-lg border border-brand-primary/30 bg-brand-primary/10 text-brand-primary"
              >
                {step.requiresAuth && !user ? 'Sign In to Open' : 'Open Screen'} <ExternalLink size={12} />
              </button>
              {idx < TOUR_STEPS.length - 1 ? (
                <button onClick={() => setIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))} className="flex items-center gap-1 text-xs font-semibold px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-600 text-white transition-colors">
                  Next <ArrowRight size={13} />
                </button>
              ) : (
                <button onClick={handleOpenLive} className="flex items-center gap-1 text-xs font-semibold px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-600 text-white transition-colors">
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
