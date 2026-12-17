import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Presentation, ChevronLeft, ChevronRight, Maximize2, Minimize2, Printer,
  ArrowLeft, Layers, Database, Brain, CheckCircle2, Clock,
  AlertTriangle, Sparkles, GitBranch, Users, BookOpen, Cpu, Lock, FileCheck,
  Target, Lightbulb, Compass, Terminal, Rocket, Check
} from 'lucide-react';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { AGENTS } from '@/data/roles';
import { useAuth } from '@/store/auth';
import { getDashboardBasePath } from '@/lib/rbac';

interface SlideSection {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  tag: string;
}

const SECTIONS: SlideSection[] = [
  { id: 'overview', num: '01', title: 'Project Overview', subtitle: 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform', tag: 'Introduction' },
  { id: 'problem', num: '02', title: 'Problem Statement', subtitle: 'Fragmentation in academic project allocation, tracking & evaluation', tag: 'Problem' },
  { id: 'objectives', num: '03', title: 'Aim and Objectives', subtitle: 'Centralizing collaboration, AI team clustering & milestone governance', tag: 'Goals' },
  { id: 'existing', num: '04', title: 'Existing Systems', subtitle: 'Current manual spreadsheets, LMS dropboxes & generic tools', tag: 'Survey' },
  { id: 'gap', num: '05', title: 'Identified Research Gap', subtitle: 'Lack of skill-aware team clustering & unified evaluation workflows', tag: 'Gap Analysis' },
  { id: 'proposed', num: '06', title: 'Proposed System', subtitle: 'Integrated ecosystem uniting 7 academic & industry perspectives', tag: 'Solution' },
  { id: 'architecture', num: '07', title: 'System Architecture', subtitle: 'Interactive 4-layer architecture + GitHub REST integration', tag: 'Interactive' },
  { id: 'workflow', num: '08', title: 'System Workflow', subtitle: '10-stage journey from registration to final viva evaluation', tag: 'Lifecycle' },
  { id: 'modules', num: '09', title: 'Functional Modules', subtitle: 'Role-based workspaces, Kanban, documents, AI Lab & examiner mode', tag: 'Modules' },
  { id: 'database', num: '10', title: 'Database Design', subtitle: 'Interactive 12-table MySQL relational schema explorer', tag: 'Interactive' },
  { id: 'ai', num: '11', title: 'AI Methodology', subtitle: 'Interactive K-Means clustering pipeline & objective function', tag: 'Interactive' },
  { id: 'stack', num: '12', title: 'Technology Stack', subtitle: 'React 18, TypeScript, Node/Express, MySQL & Python Scikit-learn', tag: 'Stack' },
  { id: 'security', num: '13', title: 'Security Design', subtitle: 'RBAC middleware, credential hygiene, audit logs & human-in-the-loop AI', tag: 'Security' },
  { id: 'implementation', num: '14', title: 'Project Implementation', subtitle: 'Stage I deliverables completed vs M2–M4 roadmap', tag: 'Progress' },
  { id: 'testing', num: '15', title: 'Testing Evidence', subtitle: 'TypeScript typechecking, production Vite builds & RBAC route checks', tag: 'Verification' },
  { id: 'limitations', num: '16', title: 'Limitations', subtitle: 'Stage I client-side simulation scope & pending backend services', tag: 'Honest Scope' },
  { id: 'future', num: '17', title: 'Future Scope', subtitle: 'Full MySQL persistence, live FastAPI clustering & GitHub webhooks', tag: 'Roadmap' },
  { id: 'conclusion', num: '18', title: 'Conclusion', subtitle: 'Summary of Stage I outcomes & Stage II engineering readiness', tag: 'Wrap-Up' },
];

interface ArchLayer {
  id: string;
  layer: string;
  name: string;
  color: string;
  badgeBg: string;
  techs: string[];
  responsibilities: string[];
  interactions: string;
}

const ARCH_LAYERS: ArchLayer[] = [
  {
    id: 'l1',
    layer: 'Layer 1',
    name: 'Presentation Layer',
    color: '#635BFF',
    badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    techs: ['React.js 18', 'TypeScript', 'Vite 5', 'Tailwind CSS', 'Zustand', 'Recharts', 'Framer Motion'],
    responsibilities: [
      'Renders role-adaptive SaaS workspaces for Student, Faculty, HOD, Admin, Industry, Recruiter & Examiner',
      'Provides Kanban task board, Interactive Product Tour, Intelligence Lab UI & Examiner Presentation Mode',
      'Manages client state cleanly and enforces UX validation before API submission',
    ],
    interactions: 'Sends HTTPS/JSON REST requests with role/session tokens to Layer 2 (Application Layer).',
  },
  {
    id: 'l2',
    layer: 'Layer 2',
    name: 'Application Layer',
    color: '#3478F6',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    techs: ['Node.js', 'Express.js', 'REST APIs', 'RBAC Middleware', 'JWT / Session Auth'],
    responsibilities: [
      'Authenticates users and enforces server-side Role-Based Access Control on protected endpoints',
      'Handles project proposals, team approvals, Kanban mutations, document review states & audit logging',
      'Orchestrates requests between MySQL persistence and Python AI microservice',
    ],
    interactions: 'Queries Layer 4 (MySQL) via parameterized SQL, invokes Layer 3 (AI Processing) for clustering/analysis, and calls External GitHub REST API.',
  },
  {
    id: 'l3',
    layer: 'Layer 3',
    name: 'AI Processing Layer',
    color: '#42DDF5',
    badgeBg: 'bg-cyan-50 text-cyan-800 border-cyan-200',
    techs: ['Python', 'Scikit-learn', 'Pandas / NumPy', 'K-Means Clustering', 'Research Gap Module'],
    responsibilities: [
      'Validates student attribute vectors (CGPA, encoded skill tags, domain preferences)',
      'Applies StandardScaler / normalization and K-Means clustering into K candidate teams',
      'Generates structured research-gap prompts and problem-statement insights for faculty/student review',
    ],
    interactions: 'Receives feature matrices from Layer 2 and returns candidate clusters with explanations requiring faculty approval.',
  },
  {
    id: 'l4',
    layer: 'Layer 4',
    name: 'Data Layer',
    color: '#16A37B',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    techs: ['MySQL 8 (Relational DB)', '12 Normalized Tables', 'Foreign Key Constraints'],
    responsibilities: [
      'Stores persistent academic records across 12 core tables (USERS through RECOMMENDATIONS)',
      'Maintains referential integrity across teams, memberships, tasks, milestones, documents & feedback',
      'Stores synchronized GitHub repository links, commit summaries & AI team recommendations',
    ],
    interactions: 'Accessed exclusively by Layer 2 Application services through parameterized queries.',
  },
  {
    id: 'ext',
    layer: 'External',
    name: 'GitHub REST API & Document Storage',
    color: '#A78BFA',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
    techs: ['GitHub REST API v3', 'OAuth / Authorized Tokens', 'Protected File Storage'],
    responsibilities: [
      'Fetches authorized repository metadata, branches, recent commits & issue counts',
      'Hosts uploaded SRS, Synopsis, Poster & Survey PDFs restricted by project membership',
    ],
    interactions: 'Synchronized asynchronously via Layer 2 backend adapters (never exposed with raw secrets on frontend).',
  },
];

interface DbTable {
  name: string;
  pk: string;
  fks: string[];
  fields: string[];
  purpose: string;
  modules: string[];
}

const DB_TABLES: DbTable[] = [
  { name: 'USERS', pk: 'user_id', fks: [], fields: ['user_id', 'full_name', 'email', 'password_hash', 'role', 'status', 'created_at'], purpose: 'Stores all authenticated identities and RBAC role assignments across the platform.', modules: ['Auth', 'Admin', 'Security'] },
  { name: 'STUDENT_PROFILE', pk: 'profile_id', fks: ['user_id -> USERS'], fields: ['profile_id', 'user_id', 'prn_no', 'semester', 'cgpa', 'skills_json', 'domain_interest'], purpose: 'Captures academic score, verified technical skills, and domain interest vectors for clustering.', modules: ['Onboarding', 'Intelligence Lab'] },
  { name: 'PROJECTS', pk: 'project_id', fks: ['guide_id -> USERS', 'team_id -> TEAMS'], fields: ['project_id', 'title', 'abstract', 'domain', 'status', 'guide_id', 'academic_year'], purpose: 'Core entity tracking proposal metadata, problem statement, objectives, and approval state.', modules: ['Projects', 'HOD', 'Examiner'] },
  { name: 'TEAMS', pk: 'team_id', fks: ['project_id -> PROJECTS', 'approved_by -> USERS'], fields: ['team_id', 'group_code', 'invite_token', 'formation_mode', 'is_approved', 'created_at'], purpose: 'Represents an academic team (AI-suggested or invite-link formed) awaiting or holding faculty sign-off.', modules: ['Teams', 'Join Links'] },
  { name: 'TEAM_MEMBERS', pk: 'member_id', fks: ['team_id -> TEAMS', 'user_id -> USERS'], fields: ['member_id', 'team_id', 'user_id', 'member_role', 'joined_at'], purpose: 'Many-to-many junction linking students to their assigned team and leadership role.', modules: ['Team Formation', 'Student Dashboard'] },
  { name: 'TASKS', pk: 'task_id', fks: ['project_id -> PROJECTS', 'assignee_id -> USERS'], fields: ['task_id', 'project_id', 'title', 'status', 'priority', 'due_date', 'assignee_id'], purpose: 'Drives the Kanban board columns (To Do, In Progress, In Review, Completed).', modules: ['Kanban', 'Progress Insights'] },
  { name: 'MILESTONES', pk: 'milestone_id', fks: ['project_id -> PROJECTS'], fields: ['milestone_id', 'project_id', 'stage_name', 'target_date', 'completion_pct', 'state'], purpose: 'Tracks major Stage I & Stage II deliverables, deadlines, and completion indicators.', modules: ['Calendar', 'Examiner Plan'] },
  { name: 'DOCUMENTS', pk: 'doc_id', fks: ['project_id -> PROJECTS', 'uploaded_by -> USERS'], fields: ['doc_id', 'project_id', 'category', 'version', 'file_url', 'review_status', 'uploaded_at'], purpose: 'Manages versioned Synopsis, SRS, SDD, Posters, and review workflow states.', modules: ['Documents Center', 'Examiner'] },
  { name: 'FEEDBACK', pk: 'feedback_id', fks: ['doc_id -> DOCUMENTS', 'reviewer_id -> USERS'], fields: ['feedback_id', 'doc_id', 'reviewer_id', 'comments', 'rubric_score', 'reviewed_at'], purpose: 'Records structured faculty/examiner evaluations, revision notes, and scores.', modules: ['Documents Center', 'Faculty'] },
  { name: 'REPOSITORIES', pk: 'repo_id', fks: ['project_id -> PROJECTS'], fields: ['repo_id', 'project_id', 'repo_owner', 'repo_name', 'html_url', 'last_synced_at'], purpose: 'Links an approved GitHub repository to a project for synchronized engineering telemetry.', modules: ['GitHub Integration'] },
  { name: 'COMMITS', pk: 'commit_id', fks: ['repo_id -> REPOSITORIES'], fields: ['commit_id', 'repo_id', 'sha', 'author_login', 'message', 'committed_at'], purpose: 'Caches recent synchronized commit metadata without replacing holistic academic assessment.', modules: ['GitHub Integration', 'Analytics'] },
  { name: 'RECOMMENDATIONS', pk: 'rec_id', fks: ['student_id -> USERS', 'project_id -> PROJECTS'], fields: ['rec_id', 'student_id', 'cluster_label', 'match_rationale', 'approved_flag', 'created_at'], purpose: 'Logs AI K-Means candidate group assignments and domain recommendations for faculty sign-off.', modules: ['Intelligence Lab', 'Faculty'] },
];

const KMEANS_STEPS = [
  { step: 1, title: 'Collect Student Attributes', detail: 'Gather student CGPA, primary/secondary programming skills, and preferred domain (AI/ML, Web, Cloud, Security).' },
  { step: 2, title: 'Validate & Clean Records', detail: 'Verify required fields are present and handle missing profile attributes without fabricating scores.' },
  { step: 3, title: 'Encode & Normalize Features', detail: 'One-hot encode technical skills/interests and normalize CGPA using StandardScaler so no single scale dominates.' },
  { step: 4, title: 'Choose K & Size Constraints', detail: 'Faculty coordinator selects target cluster count K (e.g., 4 students per team for Final Year Project).' },
  { step: 5, title: 'Initialize K Centroids', detail: 'Select K initial cluster centroids using k-means++ initialization for stable convergence.' },
  { step: 6, title: 'Assign Students to Nearest Centroid', detail: 'Compute Euclidean distance ||x_i - mu_j||^2 between each normalized student vector and every centroid.' },
  { step: 7, title: 'Update Centroids Iteratively', detail: 'Recompute each cluster centroid mu_j as the mean feature vector of all students assigned to cluster C_j.' },
  { step: 8, title: 'Check Convergence Criterion', detail: 'Stop when assignments stabilize or WCSS inertia change falls below tolerance epsilon.' },
  { step: 9, title: 'Faculty Review & Approval', detail: 'Present candidate groups with transparent rationale; teams become official only after faculty sign-off.' },
];

export default function ExaminerPresentationPage() {
  const { user, role } = useAuth();
  const dashboardBase = user && role ? getDashboardBasePath(role) : '/auth';
  const [idx, setIdx] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [selectedLayerId, setSelectedLayerId] = useState<string>('l1');
  const [selectedTableName, setSelectedTableName] = useState<string>('PROJECTS');
  const [kmeansStep, setKmeansStep] = useState<number>(1);
  const [dfdLevel, setDfdLevel] = useState<'level0' | 'level1'>('level0');

  const current = SECTIONS[idx];
  const progress = Math.round(((idx + 1) / SECTIONS.length) * 100);

  const goPrev = useCallback(() => setIdx((i) => Math.max(0, i - 1)), []);
  const goNext = useCallback(() => setIdx((i) => Math.min(SECTIONS.length - 1, i + 1)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goNext, goPrev]);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      setIsFullscreen((v) => !v);
    }
  };

  const selectedLayer = ARCH_LAYERS.find((l) => l.id === selectedLayerId) ?? ARCH_LAYERS[0];
  const selectedTable = DB_TABLES.find((t) => t.name === selectedTableName) ?? DB_TABLES[0];

  const renderSlideBody = () => {
    switch (current.id) {
      case 'overview':
        return (
          <div className="grid lg:grid-cols-5 gap-6 items-center">
            <div className="lg:col-span-3 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700">
                Sandip University, Nashik • School of Computer Sciences & Engineering • B.Tech CSE 2026–2027
              </div>
              <h2 className="text-3xl font-extrabold text-[#172033] leading-tight">
                ProjectSphere: One Intelligent Ecosystem for Academic Final Year Projects
              </h2>
              <p className="text-slate-600 leading-relaxed">
                ProjectSphere centralizes project registration, AI-assisted candidate team clustering, role-based collaboration,
                Kanban task tracking, versioned document evaluation, and external viva presentation into one cohesive platform.
              </p>
              <div className="grid sm:grid-cols-2 gap-3 pt-2">
                {[
                  { label: 'Project Group', val: 'Group D-17 • B.Tech CSE (Sem VII)' },
                  { label: 'Project Guide', val: 'Dr. P. R. Patil (Professor, SOCSE)' },
                  { label: 'Team Members', val: 'Tanvi Deore, Sahil Sawant, Niraj Aher, Pratap Jadhav' },
                  { label: 'Current Delivery', val: 'Stage I Design, UI Prototype & Interactive Demo' },
                ].map((item) => (
                  <div key={item.label} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">{item.label}</p>
                    <p className="text-sm font-semibold text-[#172033] mt-0.5">{item.val}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 rounded-2xl bg-[#080D1C] text-white p-6 border border-slate-800 space-y-4">
              <ProjectSphereLogo variant="primary" theme="dark" showTagline animated />
              <div className="border-t border-white/10 pt-4 space-y-2 text-xs text-slate-300">
                <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#16A37B]" /> 7 Stage-I Role Perspectives Mapped</p>
                <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#42DDF5]" /> Scikit-learn K-Means Team Clustering Model</p>
                <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#635BFF]" /> 12-Table MySQL Normalized Schema</p>
                <p className="flex items-center gap-2"><CheckCircle2 size={14} className="text-[#A78BFA]" /> GitHub REST Sync & Structured Feedback</p>
              </div>
            </div>
          </div>
        );

      case 'problem':
        return (
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: 'Manual Team Formation Bias', desc: 'Students self-form unbalanced friend groups leaving skill gaps or isolated students without complementary strengths.' },
              { title: 'Scattered Project Artifacts', desc: 'Synopses, SRS PDFs, feedback notes, and code links live across WhatsApp chats, emails, and drives.' },
              { title: 'Zero Real-Time Progress Visibility', desc: 'Guides and HODs only discover overdue deliverables days before internal reviews.' },
              { title: 'Unstructured Viva & Document Review', desc: 'No single audit trail linking submitted document versions, faculty comments, and rubric readiness.' },
              { title: 'Disconnected Industry Exposure', desc: 'Industry problem statements and recruiter talent discovery lack a permission-safe academic portal.' },
              { title: 'High Administrative Overhead', desc: 'Manual team sheets, guide load balancing, and evaluation status compilation consume faculty hours.' },
            ].map((p, i) => (
              <div key={p.title} className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200/70 flex gap-3.5">
                <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center shrink-0">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="font-bold text-[#172033] text-sm">{p.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        );

      case 'objectives':
        return (
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-sm text-indigo-950 font-medium">
              <strong>Primary Aim:</strong> Design and deliver an intelligent, role-governed academic project management platform that pairs algorithmic decision support with mandatory faculty oversight.
            </div>
            <div className="grid sm:grid-cols-2 gap-3.5">
              {[
                'Centralize project registration, team setup, milestones, and evaluation into one unified portal.',
                'Provide role-tailored workspaces enforcing strict Role-Based Access Control (RBAC).',
                'Assist faculty coordinators via K-Means skill/CGPA clustering with mandatory human sign-off.',
                'Structure day-to-day execution through drag-and-drop Kanban boards and milestone timelines.',
                'Digitize Synopsis/SRS/SDD versioning with Draft-to-Approved workflow states.',
                'Integrate authorized GitHub repository telemetry alongside structured rubric feedback.',
                'Expose guided AI Research Gap analysis to strengthen problem statements before Stage I review.',
                'Offer industry partner problem posting and read-only Examiner Presentation evaluation.',
              ].map((obj, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <Target size={16} className="text-[#635BFF] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{obj}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'existing':
        return (
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                <tr>
                  <th className="p-3.5 font-bold">Existing Approach</th>
                  <th className="p-3.5 font-bold">Strengths</th>
                  <th className="p-3.5 font-bold">Key Limitations for Final Year Projects</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {[
                  ['Excel / Google Sheets', 'Simple tabular listing of groups and guides', 'No versioned submissions, no Kanban, no live student alerts or RBAC'],
                  ['Generic LMS (Moodle / Classroom)', 'Assignment dropboxes & announcements', 'Built for individual courses, lacks team clustering, milestone boards & GitHub sync'],
                  ['Trello / Jira + WhatsApp', 'Good task cards & quick chat', 'Unlinked from academic approvals, HOD oversight, SRS rubrics, and examiner views'],
                  ['GitHub Classroom alone', 'Strong code hosting & commit tracking', 'Non-technical mentors/HODs lack academic lifecycle, synopsis & viva workflows'],
                ].map((row) => (
                  <tr key={row[0]}>
                    <td className="p-3.5 font-bold text-[#172033]">{row[0]}</td>
                    <td className="p-3.5 text-slate-600">{row[1]}</td>
                    <td className="p-3.5 text-rose-700 font-medium">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'gap':
        return (
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Gap 1: No Skill-Balanced Team Intelligence',
                desc: 'Existing academic portals treat team formation as a static form entry. None integrate multi-attribute K-Means clustering with human faculty approval gates.',
              },
              {
                title: 'Gap 2: Disjointed Execution vs Evaluation',
                desc: 'Task tracking (Kanban/Git) happens separately from academic evaluation (documents, supervisor remarks, HOD allocation, external viva readiness).',
              },
              {
                title: 'Gap 3: Absence of Structured Problem Validation',
                desc: 'Students frequently pick generic topics without analyzing existing limitations or defining measurable objectives prior to Synopsis submission.',
              },
            ].map((g) => (
              <div key={g.title} className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-2">
                <Lightbulb size={20} className="text-amber-600" />
                <h3 className="font-bold text-[#172033] text-sm">{g.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'proposed':
        return (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { role: 'Student', desc: 'Profile setup, invite-link team creation, Kanban, milestones, doc upload & GitHub linking.' },
              { role: 'Faculty Guide', desc: 'Assigned teams overview, risk insights, candidate cluster approval & rubric feedback.' },
              { role: 'HOD', desc: 'Department project load balance, guide allocation, and final approval governance.' },
              { role: 'Administrator', desc: 'User onboarding, RBAC role directory, academic cycle settings & security audit log.' },
              { role: 'Industry Partner', desc: 'Publish real-world problem statements, define required tech stack & track interest (prototype).' },
              { role: 'Recruiter', desc: 'Browse approved project showcases & opt-in technical portfolios without private record leaks.' },
              { role: 'External Examiner', desc: 'Read-only viva workspace + 18-section Presentation Mode & evaluation rubric.' },
              { role: 'AI Engine', desc: 'Scikit-learn K-Means clustering + guided Research Gap prompt structuring.' },
            ].map((item) => (
              <div key={item.role} className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-[#635BFF] transition">
                <p className="text-xs font-bold text-[#635BFF] uppercase tracking-wider">{item.role}</p>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'architecture':
        return (
          <div className="grid lg:grid-cols-5 gap-5">
            <div className="lg:col-span-2 space-y-2.5">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1">Click a layer to inspect</p>
              {ARCH_LAYERS.map((l) => {
                const active = l.id === selectedLayer.id;
                return (
                  <button
                    key={l.id}
                    onClick={() => setSelectedLayerId(l.id)}
                    className={`w-full text-left p-3.5 rounded-xl border transition flex items-center justify-between ${
                      active ? 'bg-[#080D1C] text-white border-[#635BFF] shadow-md' : 'bg-white border-slate-200 hover:border-slate-300 text-[#172033]'
                    }`}
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider opacity-75">{l.layer}</span>
                      <p className="text-sm font-bold">{l.name}</p>
                    </div>
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: l.color }} />
                  </button>
                );
              })}
            </div>
            <div className="lg:col-span-3 p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${selectedLayer.badgeBg}`}>
                    {selectedLayer.layer}
                  </span>
                  <h3 className="text-lg font-extrabold text-[#172033] mt-1">{selectedLayer.name}</h3>
                </div>
                <Layers size={20} style={{ color: selectedLayer.color }} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Technologies</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLayer.techs.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-xs font-semibold text-slate-700">{t}</span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Core Responsibilities</p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  {selectedLayer.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check size={14} className="text-[#16A37B] shrink-0 mt-0.5" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-600">
                <strong className="text-[#172033]">Layer Interactions: </strong>{selectedLayer.interactions}
              </div>
            </div>
          </div>
        );

      case 'workflow':
        return (
          <div className="space-y-5">
            {/* Interactive DFD Level 0 / Level 1 Explorer */}
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#635BFF]">
                  Data Flow Diagram (DFD) &amp; System Workflow
                </span>
                <div className="flex gap-1.5">
                  <button
                    onClick={() => setDfdLevel('level0')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${dfdLevel === 'level0' ? 'bg-[#080D1C] text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                  >
                    DFD Level 0 (Context)
                  </button>
                  <button
                    onClick={() => setDfdLevel('level1')}
                    className={`px-3 py-1 rounded-lg text-xs font-bold ${dfdLevel === 'level1' ? 'bg-[#080D1C] text-white' : 'bg-white border border-slate-200 text-slate-600'}`}
                  >
                    DFD Level 1 (Processes)
                  </button>
                </div>
              </div>
              {dfdLevel === 'level0' ? (
                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-slate-200">
                    <strong className="text-[#172033]">External Entities</strong>
                    <p className="text-slate-600 mt-1">Student, Faculty Guide, HOD, Admin, Industry Partner, Recruiter, External Examiner, GitHub API.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#635BFF] text-white">
                    <strong>Process 0.0: ProjectSphere Core</strong>
                    <p className="text-indigo-100 mt-1">Authenticates JWT roles, coordinates K-Means proposals, tracks Kanban/Docs &amp; generates audit logs.</p>
                  </div>
                  <div className="p-3 rounded-xl bg-white border border-slate-200">
                    <strong className="text-[#172033]">Data Stores</strong>
                    <p className="text-slate-600 mt-1">12 MySQL tables (USERS..RECOMMENDATIONS), AUDIT_LOGS &amp; AGENT_RUNS.</p>
                  </div>
                </div>
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                  {[
                    ['1.0 Auth & RBAC', 'Validates credentials, issues signed JWT & derives role-scoped routes.'],
                    ['2.0 Team & K-Means', 'Normalizes profile attributes -> Candidate clusters -> Faculty approval.'],
                    ['3.0 Sprint & Docs', 'Kanban board mutations, versioned SRS uploads & guide review comments.'],
                    ['4.0 AI Agents & Audit', 'Role-gated execution across 8 agents + server audit log persistence.'],
                  ].map(([p, d]) => (
                    <div key={p} className="p-3 rounded-xl bg-white border border-slate-200">
                      <strong className="text-[#635BFF]">{p}</strong>
                      <p className="text-slate-600 mt-1">{d}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {[
                ['01', 'Registration', 'Student joins & verifies role'],
                ['02', 'Skill Profile', 'CGPA, tech stack & domain interests'],
                ['03', 'Proposal', 'Problem statement & objectives submitted'],
                ['04', 'AI Clustering', 'K-Means candidate team generation'],
                ['05', 'Guide Allocation', 'Faculty/HOD review & guide sign-off'],
                ['06', 'Planning', 'Milestones & WBS breakdown initialized'],
                ['07', 'Task Tracking', 'Kanban workflow & commit linking'],
                ['08', 'Doc Submission', 'Versioned Synopsis, SRS, SDD uploads'],
                ['09', 'Guide Review', 'Structured comments & revision loop'],
                ['10', 'Viva Evaluation', 'Examiner Mode & final assessment'],
              ].map(([n, title, desc]) => (
                <div key={n} className="p-3 rounded-xl bg-white border border-slate-200">
                  <span className="text-[11px] font-extrabold text-[#635BFF]">STAGE {n}</span>
                  <p className="font-bold text-xs text-[#172033] mt-0.5">{title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        );

      case 'modules':
        return (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {[
                { icon: Users, title: 'Strict Zero-Trust RBAC', desc: '7 role dashboards (/student.. /examiner), 403 route guards & zero public role switcher.' },
                { icon: Brain, title: 'Intelligence Lab', desc: 'K-Means clustering pipeline, Research Gap Analyzer & progress insights.' },
                { icon: Layers, title: 'Kanban & Milestones', desc: 'Drag-and-drop task columns synchronized with AI Scrum Master & deadlines.' },
                { icon: FileCheck, title: 'Document Center', desc: 'Draft -> Submitted -> Under Review -> Revision Requested -> Approved versioning.' },
                { icon: GitBranch, title: 'GitHub Repository Sync', desc: 'Authorized repo metadata & review linkage without fabricated telemetry.' },
                { icon: Presentation, title: 'Examiner Mode', desc: '18-section viva deck with clickable architecture, DFD, ERD & K-Means equation.' },
              ].map((m) => (
                <div key={m.title} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <div className="w-8 h-8 rounded-xl bg-indigo-100 text-[#635BFF] flex items-center justify-center">
                    <m.icon size={16} />
                  </div>
                  <h3 className="font-bold text-xs text-[#172033]">{m.title}</h3>
                  <p className="text-[11px] text-slate-600 leading-relaxed">{m.desc}</p>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-2xl bg-[#080D1C] text-white border border-slate-800">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#42DDF5] mb-2">
                8 Specialized AI Agent Ecosystem (Server Permission Matrix Enforced)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                {AGENTS.map((a) => (
                  <div key={a.id} className="p-2 rounded-lg bg-white/5 border border-white/10">
                    <span className="font-mono text-[10px] text-[#A78BFA] mr-1">{a.number}</span>
                    <span className="font-semibold text-[11px]">{a.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'database':
        return (
          <div className="grid lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                12 Core Documented MySQL Tables (Click any entity to inspect schema)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {DB_TABLES.map((t) => {
                  const active = t.name === selectedTable.name;
                  return (
                    <button
                      key={t.name}
                      onClick={() => setSelectedTableName(t.name)}
                      className={`p-3 rounded-xl border text-left transition ${
                        active ? 'bg-[#635BFF] text-white border-[#635BFF] shadow-sm' : 'bg-white border-slate-200 hover:border-indigo-300 text-[#172033]'
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <Database size={13} className={active ? 'text-cyan-200' : 'text-[#635BFF]'} />
                        <span className="text-xs font-extrabold truncate">{t.name}</span>
                      </div>
                      <p className={`text-[10px] mt-1 font-mono ${active ? 'text-indigo-100' : 'text-slate-400'}`}>
                        PK: {t.pk}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="lg:col-span-2 p-5 rounded-2xl bg-[#080D1C] text-white space-y-3.5 border border-slate-800">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold text-[#42DDF5] font-mono">{selectedTable.name}</h3>
                <span className="text-[11px] px-2 py-0.5 rounded bg-white/10 text-slate-200 font-mono">MySQL Table</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{selectedTable.purpose}</p>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Key Attributes</p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedTable.fields.map((f) => (
                    <span key={f} className={`text-[11px] font-mono px-2 py-0.5 rounded ${f === selectedTable.pk ? 'bg-indigo-600 text-white' : 'bg-white/10 text-slate-200'}`}>
                      {f === selectedTable.pk ? `🔑 ${f}` : f}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-1">Foreign Key Relations</p>
                {selectedTable.fks.length ? (
                  <ul className="text-xs font-mono text-emerald-300 space-y-0.5">
                    {selectedTable.fks.map((fk) => <li key={fk}>→ {fk}</li>)}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400">Root Identity Entity (no parent FK)</p>
                )}
              </div>
              <div className="pt-1 border-t border-white/10 flex flex-wrap gap-1.5">
                {selectedTable.modules.map((m) => (
                  <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-200">{m}</span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'ai': {
        const activeStep = KMEANS_STEPS.find((s) => s.step === kmeansStep) ?? KMEANS_STEPS[0];
        return (
          <div className="grid lg:grid-cols-5 gap-5">
            <div className="lg:col-span-3 space-y-3">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                9-Step Scikit-learn K-Means Clustering Pipeline (Interactive)
              </p>
              <div className="grid sm:grid-cols-3 gap-2">
                {KMEANS_STEPS.map((s) => (
                  <button
                    key={s.step}
                    onClick={() => setKmeansStep(s.step)}
                    className={`p-2.5 rounded-xl border text-left transition ${
                      s.step === kmeansStep ? 'bg-[#635BFF] text-white border-[#635BFF]' : 'bg-white border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    <p className={`text-[10px] font-bold ${s.step === kmeansStep ? 'text-cyan-200' : 'text-[#635BFF]'}`}>STEP {s.step}</p>
                    <p className="text-xs font-semibold leading-snug mt-0.5">{s.title}</p>
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                <p className="text-xs font-bold text-indigo-800">Step {activeStep.step}: {activeStep.title}</p>
                <p className="text-xs text-indigo-950 mt-1 leading-relaxed">{activeStep.detail}</p>
              </div>
            </div>
            <div className="lg:col-span-2 p-5 rounded-2xl bg-[#080D1C] text-white border border-slate-800 space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#42DDF5]">K-Means Objective Function (WCSS)</p>
                <div className="mt-2 p-3 rounded-xl bg-white/5 border border-white/10 font-mono text-sm text-center text-cyan-200">
                  J = Σ<sub>j=1..K</sub> Σ<sub>xᵢ ∈ Cⱼ</sub> || xᵢ - μⱼ ||²
                </div>
              </div>
              <div className="space-y-2 text-xs text-slate-300">
                <p><strong className="text-white font-mono">K</strong>: Number of project teams configured by faculty</p>
                <p><strong className="text-white font-mono">xᵢ</strong>: Scaled vector [CGPA, Skill encodings, Domain interest] for student i</p>
                <p><strong className="text-white font-mono">μⱼ</strong>: Mean centroid feature vector representing candidate team Cⱼ</p>
                <p><strong className="text-white font-mono">||xᵢ - μⱼ||²</strong>: Squared Euclidean distance minimizing intra-cluster dissimilarity</p>
              </div>
              <div className="p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-[11px] text-amber-200">
                <strong>Responsible AI Guardrail:</strong> Outputs are candidate recommendations only; final team confirmation requires authorized faculty approval.
              </div>
            </div>
          </div>
        );
      }

      case 'stack':
        return (
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { cat: 'Frontend', badge: 'Implemented in Live Demo', items: ['React.js 18', 'TypeScript', 'Vite 5', 'Tailwind CSS', 'Zustand', 'Recharts', 'Framer Motion'] },
              { cat: 'Backend API (Target M2)', badge: 'Documented Architecture', items: ['Node.js', 'Express.js', 'REST JSON APIs', 'RBAC Middleware', 'JWT Sessions'] },
              { cat: 'Relational Database (Target M2)', badge: 'Documented Schema (12 Tables)', items: ['MySQL 8', 'Normalized Foreign Keys', 'Parameterized Queries'] },
              { cat: 'AI Service & Dev Tools', badge: 'Stage I Prototype + Planned M3', items: ['Python', 'Scikit-learn (K-Means)', 'Git & GitHub REST API', 'VS Code', 'Postman'] },
            ].map((s) => (
              <div key={s.cat} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[#172033] flex items-center gap-2">
                    <Cpu size={16} className="text-[#635BFF]" /> {s.cat}
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">{s.badge}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {s.items.map((item) => (
                    <span key={item} className="px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-xs font-medium text-slate-700">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        );

      case 'security':
        return (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {[
              { title: 'Role-Based Access Control', desc: 'Distinct views & server middleware boundaries across Student, Faculty, HOD, Admin, Industry, Recruiter & Examiner.' },
              { title: 'Credential & Token Safety', desc: 'Environment-based secrets; no API keys or private credentials stored in frontend source.' },
              { title: 'Password Hashing (M2)', desc: 'Backend specification mandates bcrypt/salted hashing before persisting to USERS table.' },
              { title: 'Protected Document Access', desc: 'Private academic PDFs restricted to project team members, supervisor, HOD, and authorized examiner.' },
              { title: 'Audit Logging', desc: 'Records authentication events, role transitions, and document approval actions for traceability.' },
              { title: 'Human-Approved AI', desc: 'K-Means clusters and Research Gap outputs require explicit student/faculty validation before academic commitment.' },
            ].map((sec) => (
              <div key={sec.title} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                <Lock size={16} className="text-[#16A37B]" />
                <h3 className="font-bold text-sm text-[#172033]">{sec.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{sec.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'implementation':
        return (
          <div className="grid md:grid-cols-2 gap-4">
            {[
              {
                phase: 'Stage I — Completed',
                status: 'Completed',
                badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
                items: [
                  'Problem definition, IEEE Literature Survey & Research Gap identification',
                  'SRS specification, 12-table MySQL ERD, DFD 0/1, UML Class, Sequence, Activity & Component diagrams',
                  'Interactive React + TypeScript + Tailwind UI prototype deployed on Vercel',
                  'Custom SVG Orbital Logo, 7 role previews, Product Tour, Intelligence Lab & Examiner Mode',
                ],
              },
              {
                phase: 'M2 — Backend & MySQL Persistence',
                status: 'Planned (Stage II)',
                badge: 'bg-blue-50 text-blue-700 border-blue-200',
                items: [
                  'Deploy Express.js REST APIs with server-side RBAC middleware & bcrypt auth',
                  'Provision 12-table MySQL database with foreign key constraints',
                  'Connect Kanban, Document upload storage, and Rubric scoring to persistent DB',
                ],
              },
              {
                phase: 'M3 — Live AI & GitHub Sync',
                status: 'Planned (Stage II)',
                badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
                items: [
                  'Host Python Scikit-learn FastAPI endpoint for real-time K-Means clustering',
                  'Authorized GitHub OAuth / REST API webhook synchronization per repository',
                ],
              },
              {
                phase: 'M4 — Verification & Institutional Rollout',
                status: 'Planned (Stage II)',
                badge: 'bg-amber-50 text-amber-800 border-amber-200',
                items: [
                  'End-to-end integration tests, load testing & faculty pilot batch testing',
                  'Final viva deployment, Stage II project report & user manual delivery',
                ],
              },
            ].map((m) => (
              <div key={m.phase} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-bold text-sm text-[#172033]">{m.phase}</h3>
                  <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${m.badge}`}>{m.status}</span>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {m.items.map((it) => (
                    <li key={it} className="flex items-start gap-2">
                      {m.status === 'Completed' ? (
                        <CheckCircle2 size={14} className="text-[#16A37B] shrink-0 mt-0.5" />
                      ) : (
                        <Clock size={14} className="text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        );

      case 'testing':
        return (
          <div className="space-y-4">
            <div className="grid sm:grid-cols-3 gap-4">
              {[
                { label: 'TypeScript Static Check', cmd: 'npm run typecheck', desc: 'Validates strict TypeScript types across all pages, stores, and components.' },
                { label: 'Backend RBAC Test Suite', cmd: 'node --test tests/rbac.test.mjs', desc: 'Verifies 401/403 enforcement, student signup lock, ownership checks & agent matrix.' },
                { label: 'Vite Production Bundle', cmd: 'npm run build', desc: 'Verifies zero bundling/import errors and Vercel static asset + /api output.' },
              ].map((t) => (
                <div key={t.label} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <Terminal size={18} className="text-[#635BFF]" />
                  <h3 className="font-bold text-sm text-[#172033]">{t.label}</h3>
                  <code className="inline-block text-[11px] px-2 py-0.5 rounded bg-[#080D1C] text-cyan-300">{t.cmd}</code>
                  <p className="text-xs text-slate-600">{t.desc}</p>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-start gap-2.5">
              <AlertTriangle size={16} className="shrink-0 mt-0.5 text-amber-600" />
              <span>
                <strong>Testing Boundary (Stage I Honesty):</strong> Server-side integration tests against MySQL and Python K-Means APIs are scheduled for M2/M3 and are not falsely reported as live production test runs.
              </span>
            </div>
          </div>
        );

      case 'limitations':
        return (
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              ['Client-Side Prototype State', 'Current Stage I live site uses structured sample datasets and browser state for AI simulations and role workspaces.'],
              ['Pending Backend Services', 'Express REST APIs and live 12-table MySQL database transactions are architected for M2 Stage II implementation.'],
              ['Heuristic AI Simulation', 'K-Means team clustering and Research Gap analysis currently run interactive frontend logic rather than a live Python/Scikit-learn API.'],
              ['GitHub API Rate & Scope', 'Full live commit telemetry requires OAuth server tokens planned in M3 rather than exposing tokens client-side.'],
            ].map(([title, desc]) => (
              <div key={title} className="p-4 rounded-2xl bg-white border border-slate-200 space-y-1.5">
                <h3 className="font-bold text-sm text-[#172033]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        );

      case 'future':
        return (
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Database, title: 'M2 Full MySQL & Express Deployment', desc: 'Complete CRUD APIs for teams, milestones, versioned file uploads, rubric grading, and audit trails.' },
              { icon: Brain, title: 'Live Scikit-learn Microservice', desc: 'FastAPI container computing K-Means team clusters and silhouette quality scores on live cohorts.' },
              { icon: GitBranch, title: 'Real-Time GitHub App Webhooks', desc: 'Automatic commit, PR, and branch health summaries synced per verified project repository.' },
              { icon: Rocket, title: 'Institution-Wide Multi-Department Rollout', desc: 'Extend from B.Tech CSE cohorts to cross-disciplinary engineering departments and verified recruiter showcases.' },
            ].map((f) => (
              <div key={f.title} className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-200 space-y-2">
                <f.icon size={18} className="text-[#635BFF]" />
                <h3 className="font-bold text-sm text-[#172033]">{f.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        );

      case 'conclusion':
        return (
          <div className="space-y-5">
            <div className="p-6 rounded-2xl bg-[#080D1C] text-white border border-slate-800 space-y-3">
              <ProjectSphereLogo variant="navbar" theme="dark" />
              <h3 className="text-2xl font-extrabold leading-snug">
                Where Ideas Connect. Projects Evolve. Innovation Happens.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                ProjectSphere establishes a clean architectural blueprint and polished interactive SaaS foundation for academic final-year project management —
                unifying 7 stakeholder perspectives, transparent K-Means decision support, structured document review, and examiner-ready traceability for Stage II delivery.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to={user ? `${dashboardBase}/intelligence` : '/auth'} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#635BFF] text-white text-xs font-bold hover:bg-indigo-600 transition">
                <Sparkles size={14} /> Open Intelligence Lab
              </Link>
              <Link to={user ? `${dashboardBase}/documents` : '/auth'} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-[#172033] text-xs font-bold hover:bg-slate-50 transition">
                <FileCheck size={14} /> Open Document Center
              </Link>
              <Link to={dashboardBase} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition">
                <Compass size={14} /> {user ? 'Return to Dashboard' : 'Sign In to Dashboard'}
              </Link>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FC] text-[#172033] flex flex-col">
      {/* Top presentation control bar */}
      <header className="no-print sticky top-0 z-30 bg-[#080D1C] text-white border-b border-slate-800 px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to={dashboardBase}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold text-slate-200 transition shrink-0"
          >
            <ArrowLeft size={14} /> {user ? 'Dashboard' : 'Sign In'}
          </Link>
          <Link to="/" className="shrink-0 hover:opacity-90 transition-opacity" title="Go to Home Page">
            <ProjectSphereLogo variant="navbar" theme="dark" />
          </Link>
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-[11px] font-bold text-cyan-300 truncate">
            Examiner Presentation Mode
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-xs text-slate-300 font-semibold mr-2">
            Section {idx + 1} / {SECTIONS.length} ({progress}%)
          </span>
          <button
            onClick={goPrev}
            disabled={idx === 0}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/15 disabled:opacity-35 transition"
            title="Previous Section (Left Arrow)"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={goNext}
            disabled={idx === SECTIONS.length - 1}
            className="p-2 rounded-lg bg-[#635BFF] hover:bg-indigo-500 disabled:opacity-35 transition"
            title="Next Section (Right Arrow)"
          >
            <ChevronRight size={16} />
          </button>
          <button
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-xs font-semibold transition"
            title="Print-Friendly View"
          >
            <Printer size={14} /> Print
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg bg-white/10 hover:bg-white/15 transition"
            title="Toggle Fullscreen"
          >
            {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
          </button>
        </div>
      </header>

      {/* Progress bar */}
      <div className="no-print h-1 bg-slate-200">
        <div className="h-full bg-gradient-to-r from-[#635BFF] via-[#3478F6] to-[#42DDF5] transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {/* Main layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid lg:grid-cols-12 gap-6">
        {/* Section Rail */}
        <aside className="no-print lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-3 h-fit max-h-[calc(100vh-7rem)] overflow-y-auto">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 px-2.5 py-1.5">
            18 Viva Sections
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1 mt-1">
            {SECTIONS.map((s, sIdx) => {
              const active = sIdx === idx;
              return (
                <button
                  key={s.id}
                  onClick={() => setIdx(sIdx)}
                  className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-left text-xs transition ${
                    active ? 'bg-[#635BFF] text-white font-bold shadow-xs' : 'text-slate-600 hover:bg-slate-50 font-medium'
                  }`}
                >
                  <span className="truncate">
                    <span className={`font-mono mr-1.5 ${active ? 'text-cyan-200' : 'text-slate-400'}`}>{s.num}</span>
                    {s.title}
                  </span>
                  {s.tag === 'Interactive' && (
                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold shrink-0 ${active ? 'bg-white/20 text-white' : 'bg-indigo-50 text-[#635BFF]'}`}>
                      LIVE
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Active Slide Canvas */}
        <main className="lg:col-span-9 flex flex-col justify-between bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-8 min-h-[540px]">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-6">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-[#635BFF] text-xs font-extrabold font-mono">
                    SECTION {current.num}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{current.tag}</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172033] mt-1.5">{current.title}</h1>
                <p className="text-sm text-slate-500 mt-0.5">{current.subtitle}</p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
                <BookOpen size={14} /> Use ← / → arrow keys
              </div>
            </div>

            {renderSlideBody()}
          </div>

          <div className="no-print mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
            <button
              onClick={goPrev}
              disabled={idx === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-40 transition"
            >
              <ChevronLeft size={14} /> Previous
            </button>
            <div className="flex items-center gap-1">
              {SECTIONS.map((s, sIdx) => (
                <button
                  key={s.id}
                  onClick={() => setIdx(sIdx)}
                  aria-label={`Jump to ${s.title}`}
                  className={`h-1.5 rounded-full transition-all ${sIdx === idx ? 'w-6 bg-[#635BFF]' : 'w-1.5 bg-slate-200 hover:bg-slate-300'}`}
                />
              ))}
            </div>
            <button
              onClick={goNext}
              disabled={idx === SECTIONS.length - 1}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#635BFF] text-white text-xs font-bold hover:bg-indigo-600 disabled:opacity-40 transition"
            >
              Next <ChevronRight size={14} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
