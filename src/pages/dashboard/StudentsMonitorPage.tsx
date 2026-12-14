import { useState, useMemo } from 'react';
import {
  GraduationCap,
  AlertTriangle,
  CheckCircle2,
  Search,
  RefreshCw,
  BellRing,
  Sparkles,
  GitCommit,
  Eye,
  Send,
  X,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { Card, Badge } from '@/components/ui';

type RiskLevel = 'on_track' | 'moderate' | 'high';

interface MonitoredStudent {
  id: string;
  name: string;
  prn: string;
  groupId: string;
  projectTitle: string;
  roleInTeam: string;
  cgpa: number;
  progress: number;
  tasksDone: number;
  tasksTotal: number;
  commits: number;
  lastActive: string;
  risk: RiskLevel;
  riskReason: string;
  skills: string[];
  stageApproved: boolean;
  guideRemark: string;
}

const INITIAL_STUDENTS: MonitoredStudent[] = [
  {
    id: 's1',
    name: 'Tanvi Deore',
    prn: '230105131399',
    groupId: 'D-17',
    projectTitle: 'ProjectSphere AI',
    roleInTeam: 'Team Lead & Docs',
    cgpa: 8.9,
    progress: 92,
    tasksDone: 14,
    tasksTotal: 15,
    commits: 46,
    lastActive: '12 mins ago',
    risk: 'on_track',
    riskReason: 'All Stage I deliverables and SRS documentation on schedule',
    skills: ['React', 'Documentation', 'System Design', 'SQL'],
    stageApproved: true,
    guideRemark: 'Consistent milestone updates and survey paper completed.',
  },
  {
    id: 's2',
    name: 'Sahil Sawant',
    prn: '230105131390',
    groupId: 'D-17',
    projectTitle: 'ProjectSphere AI',
    roleInTeam: 'Architecture & Integration',
    cgpa: 8.7,
    progress: 90,
    tasksDone: 13,
    tasksTotal: 14,
    commits: 64,
    lastActive: '5 mins ago',
    risk: 'on_track',
    riskReason: 'Frontend prototype & Vercel deployment verified',
    skills: ['TypeScript', 'React', 'Node.js', 'REST APIs'],
    stageApproved: true,
    guideRemark: 'Strong architectural alignment across 4-layer stack.',
  },
  {
    id: 's3',
    name: 'Niraj Aher',
    prn: '230105131400',
    groupId: 'D-17',
    projectTitle: 'ProjectSphere AI',
    roleInTeam: 'Database & Backend',
    cgpa: 8.5,
    progress: 86,
    tasksDone: 12,
    tasksTotal: 14,
    commits: 39,
    lastActive: '28 mins ago',
    risk: 'on_track',
    riskReason: '12-table MySQL ERD & API specifications finalized',
    skills: ['MySQL', 'Express.js', 'Python', 'Schema Design'],
    stageApproved: true,
    guideRemark: 'Normalized schema cleanly mapped to ERD.',
  },
  {
    id: 's4',
    name: 'Pratap Jadhav',
    prn: '230105131413',
    groupId: 'D-17',
    projectTitle: 'ProjectSphere AI',
    roleInTeam: 'UI & QA Testing',
    cgpa: 8.4,
    progress: 88,
    tasksDone: 11,
    tasksTotal: 13,
    commits: 41,
    lastActive: '19 mins ago',
    risk: 'on_track',
    riskReason: 'Auth flow validation & dashboard components tested',
    skills: ['React', 'Tailwind CSS', 'Postman', 'Testing'],
    stageApproved: true,
    guideRemark: 'Responsive UI verified across roles.',
  },
  {
    id: 's5',
    name: 'Aarav Kulkarni',
    prn: '230105131421',
    groupId: 'D-12',
    projectTitle: 'MediScan AI Diagnostics',
    roleInTeam: 'ML Modeling',
    cgpa: 8.2,
    progress: 64,
    tasksDone: 7,
    tasksTotal: 12,
    commits: 18,
    lastActive: '3 days ago',
    risk: 'moderate',
    riskReason: 'Pending dataset preprocessing milestone (2 days overdue)',
    skills: ['Python', 'PyTorch', 'FastAPI'],
    stageApproved: false,
    guideRemark: 'Needs to upload baseline evaluation metrics.',
  },
  {
    id: 's6',
    name: 'Sneha Patil',
    prn: '230105131428',
    groupId: 'D-12',
    projectTitle: 'MediScan AI Diagnostics',
    roleInTeam: 'Frontend Portal',
    cgpa: 8.6,
    progress: 74,
    tasksDone: 9,
    tasksTotal: 12,
    commits: 27,
    lastActive: '4 hours ago',
    risk: 'on_track',
    riskReason: 'UI review passed with minor feedback',
    skills: ['React', 'Chart.js', 'Figma'],
    stageApproved: true,
    guideRemark: 'Good progress on DICOM preview UI.',
  },
  {
    id: 's7',
    name: 'Rohan Deshmukh',
    prn: '230105131445',
    groupId: 'D-08',
    projectTitle: 'SmartGrid Load Forecaster',
    roleInTeam: 'IoT & Backend',
    cgpa: 7.4,
    progress: 38,
    tasksDone: 4,
    tasksTotal: 12,
    commits: 6,
    lastActive: '9 days ago',
    risk: 'high',
    riskReason: 'No GitHub commits in 9 days; Stage I synopsis still pending',
    skills: ['Python', 'MQTT', 'Flask'],
    stageApproved: false,
    guideRemark: 'Immediate mentor check-in required before Stage I review.',
  },
  {
    id: 's8',
    name: 'Priya Joshi',
    prn: '230105131452',
    groupId: 'D-08',
    projectTitle: 'SmartGrid Load Forecaster',
    roleInTeam: 'Data Pipeline',
    cgpa: 7.8,
    progress: 52,
    tasksDone: 6,
    tasksTotal: 12,
    commits: 11,
    lastActive: '5 days ago',
    risk: 'high',
    riskReason: 'Blocked by missing sensor API keys & low sprint velocity',
    skills: ['Pandas', 'Scikit-learn', 'SQL'],
    stageApproved: false,
    guideRemark: 'Reassign blocker task or provide sample CSV dataset.',
  },
  {
    id: 's9',
    name: 'Karan Shinde',
    prn: '230105131467',
    groupId: 'D-19',
    projectTitle: 'FinGuard Fraud Engine',
    roleInTeam: 'Security & APIs',
    cgpa: 8.1,
    progress: 69,
    tasksDone: 8,
    tasksTotal: 12,
    commits: 22,
    lastActive: '2 days ago',
    risk: 'moderate',
    riskReason: 'SRS revision requested; API unit tests incomplete',
    skills: ['Node.js', 'PostgreSQL', 'JWT'],
    stageApproved: false,
    guideRemark: 'Complete Swagger API documentation this week.',
  },
];

interface AlertItem {
  id: string;
  studentName: string;
  groupId: string;
  severity: 'high' | 'moderate' | 'info';
  message: string;
  time: string;
  acknowledged: boolean;
}

const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'al1',
    studentName: 'Rohan Deshmukh',
    groupId: 'D-08',
    severity: 'high',
    message: 'Zero repository commits in 9 days; progress dropped 24% below cohort average.',
    time: '14 mins ago',
    acknowledged: false,
  },
  {
    id: 'al2',
    studentName: 'Priya Joshi',
    groupId: 'D-08',
    severity: 'high',
    message: 'Milestone "Live Sensor Ingestion" missed deadline by 4 days.',
    time: '1 hour ago',
    acknowledged: false,
  },
  {
    id: 'al3',
    studentName: 'Aarav Kulkarni',
    groupId: 'D-12',
    severity: 'moderate',
    message: 'Dataset normalization script awaiting PR review & mentor approval.',
    time: '3 hours ago',
    acknowledged: false,
  },
  {
    id: 'al4',
    studentName: 'Karan Shinde',
    groupId: 'D-19',
    severity: 'moderate',
    message: 'SRS Chapter 3 revision uploaded — pending guide sign-off.',
    time: '5 hours ago',
    acknowledged: false,
  },
];

export function StudentsMonitorPage() {
  const [students, setStudents] = useState<MonitoredStudent[]>(INITIAL_STUDENTS);
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [query, setQuery] = useState('');
  const [riskFilter, setRiskFilter] = useState<'all' | RiskLevel>('all');
  const [groupFilter, setGroupFilter] = useState<string>('all');
  const [selectedStudent, setSelectedStudent] = useState<MonitoredStudent | null>(null);
  const [remarkDraft, setRemarkDraft] = useState('');
  const [toast, setToast] = useState<string | null>(null);
  const [lastSynced, setLastSynced] = useState('Just now');
  const [scanning, setScanning] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const groups = useMemo(() => ['all', ...Array.from(new Set(students.map((s) => s.groupId)))], [students]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return students.filter((s) => {
      if (riskFilter !== 'all' && s.risk !== riskFilter) return false;
      if (groupFilter !== 'all' && s.groupId !== groupFilter) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.prn.includes(q) ||
        s.groupId.toLowerCase().includes(q) ||
        s.projectTitle.toLowerCase().includes(q)
      );
    });
  }, [students, query, riskFilter, groupFilter]);

  const counts = useMemo(() => {
    const onTrack = students.filter((s) => s.risk === 'on_track').length;
    const moderate = students.filter((s) => s.risk === 'moderate').length;
    const high = students.filter((s) => s.risk === 'high').length;
    const avg = Math.round(students.reduce((acc, s) => acc + s.progress, 0) / students.length);
    return { total: students.length, onTrack, moderate, high, avg };
  }, [students]);

  const handleSimulateSync = () => {
    setScanning(true);
    setTimeout(() => {
      setStudents((prev) =>
        prev.map((s) => {
          const bump = s.progress < 96 ? Math.floor(Math.random() * 4) + 1 : 0;
          const nextProg = Math.min(100, s.progress + bump);
          return {
            ...s,
            progress: nextProg,
            commits: s.commits + (bump > 0 ? 1 : 0),
            lastActive: bump > 0 ? 'Just now' : s.lastActive,
          };
        })
      );
      setLastSynced(new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
      setScanning(false);
      showToast('Synced live GitHub commits & Kanban task updates across all assigned students.');
    }, 450);
  };

  const handleNudge = (s: MonitoredStudent) => {
    setAlerts((prev) => [
      {
        id: `al_${Date.now()}`,
        studentName: s.name,
        groupId: s.groupId,
        severity: s.risk === 'high' ? 'high' : 'info',
        message: `Supervisor nudge sent to ${s.name} (${s.groupId}): Please update milestone & commit logs.`,
        time: 'Just now',
        acknowledged: false,
      },
      ...prev,
    ]);
    showToast(`Nudge notification sent to ${s.name} (${s.groupId}).`);
  };

  const handleApproveStage = (id: string) => {
    setStudents((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              stageApproved: true,
              risk: s.progress >= 70 ? 'on_track' : 'moderate',
              progress: Math.max(s.progress, 75),
              riskReason: 'Stage checkpoint reviewed and approved by supervisor',
            }
          : s
      )
    );
    const target = students.find((x) => x.id === id);
    if (selectedStudent?.id === id) {
      setSelectedStudent((prev) => (prev ? { ...prev, stageApproved: true, risk: 'on_track' } : null));
    }
    showToast(`Approved Stage I checkpoint for ${target?.name ?? 'student'}.`);
  };

  const handleSaveRemark = () => {
    if (!selectedStudent || !remarkDraft.trim()) return;
    setStudents((prev) => prev.map((s) => (s.id === selectedStudent.id ? { ...s, guideRemark: remarkDraft.trim() } : s)));
    setSelectedStudent((prev) => (prev ? { ...prev, guideRemark: remarkDraft.trim() } : null));
    setRemarkDraft('');
    showToast(`Saved supervisor evaluation remark for ${selectedStudent.name}.`);
  };

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, acknowledged: true } : a)));
    showToast('Risk alert marked as reviewed.');
  };

  return (
    <div className="space-y-6">
      {/* Header + Live Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold font-display text-app-text flex items-center gap-2">
            <GraduationCap className="text-brand-primary" size={24} /> Assigned Students Monitor
          </h2>
          <p className="text-sm text-app-muted mt-0.5">
            Track real-time sprint progress, GitHub commit velocity, and AI early risk alerts across your mentored cohorts.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-app-subtle flex items-center gap-1 mr-1">
            <Clock size={13} /> Synced: {lastSynced}
          </span>
          <button
            onClick={handleSimulateSync}
            disabled={scanning}
            className="flex items-center gap-1.5 text-xs font-medium px-3.5 py-2 rounded-xl gradient-primary text-white shadow-glow hover:opacity-90 transition-opacity disabled:opacity-60"
          >
            <RefreshCw size={14} className={scanning ? 'animate-spin' : ''} />
            {scanning ? 'Syncing Live...' : 'Sync Real-Time Progress'}
          </button>
        </div>
      </div>

      {toast && (
        <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-400 flex items-center gap-2">
          <CheckCircle2 size={15} /> {toast}
        </div>
      )}

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-xs text-app-muted">Total Assigned Students</div>
          <div className="text-2xl font-bold font-display text-app-text mt-1">{counts.total}</div>
          <div className="text-[11px] text-emerald-500 mt-0.5">Avg Cohort Progress: {counts.avg}%</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-app-muted">On Track</div>
          <div className="text-2xl font-bold font-display text-emerald-500 mt-1">{counts.onTrack}</div>
          <div className="text-[11px] text-app-subtle mt-0.5">Healthy commit & task cadence</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-app-muted">Moderate Risk Alerts</div>
          <div className="text-2xl font-bold font-display text-amber-500 mt-1">{counts.moderate}</div>
          <div className="text-[11px] text-app-subtle mt-0.5">Pending milestone or PR review</div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-app-muted">High Risk Alerts</div>
          <div className="text-2xl font-bold font-display text-rose-500 mt-1">{counts.high}</div>
          <div className="text-[11px] text-app-subtle mt-0.5">Requires supervisor intervention</div>
        </Card>
      </div>

      {/* Filter Toolbar */}
      <Card className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3" hover={false}>
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by student name, PRN, group ID, or project..."
            className="w-full bg-app-surface-2 border border-app-border rounded-xl pl-9 pr-3 py-2 text-xs text-app-text placeholder:text-app-subtle outline-none focus:border-brand-primary/50"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `All (${counts.total})` },
              { id: 'on_track', label: `On Track (${counts.onTrack})` },
              { id: 'moderate', label: `Moderate (${counts.moderate})` },
              { id: 'high', label: `High Risk (${counts.high})` },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              onClick={() => setRiskFilter(f.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                riskFilter === f.id
                  ? 'border-brand-primary bg-brand-primary/10 text-brand-primary'
                  : 'border-app-border bg-app-surface-2 text-app-muted hover:text-app-text'
              }`}
            >
              {f.label}
            </button>
          ))}
          <select
            value={groupFilter}
            onChange={(e) => setGroupFilter(e.target.value)}
            className="text-xs bg-app-surface-2 border border-app-border rounded-lg px-2.5 py-1.5 text-app-text outline-none"
          >
            {groups.map((g) => (
              <option key={g} value={g}>
                {g === 'all' ? 'All Groups' : `Group ${g}`}
              </option>
            ))}
          </select>
        </div>
      </Card>

      {/* Main Split: Students Table/Cards + Live Risk Alerts Feed */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 space-y-3">
          {filtered.length === 0 ? (
            <Card className="p-8 text-center text-sm text-app-muted">No matching students found for current filters.</Card>
          ) : (
            filtered.map((s) => (
              <Card key={s.id} className="p-4" hover={false}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-app-text text-sm">{s.name}</span>
                      <span className="text-[11px] font-mono text-app-subtle">PRN: {s.prn}</span>
                      <Badge color="sky">{s.groupId}</Badge>
                      {s.risk === 'on_track' && <Badge color="emerald">On Track</Badge>}
                      {s.risk === 'moderate' && <Badge color="amber">Moderate Risk</Badge>}
                      {s.risk === 'high' && (
                        <Badge color="rose">
                          <AlertTriangle size={11} /> High Risk
                        </Badge>
                      )}
                      {s.stageApproved && <Badge color="teal">Stage I Approved</Badge>}
                    </div>
                    <div className="text-xs text-app-muted">
                      <span className="font-medium text-app-text">{s.projectTitle}</span> • {s.roleInTeam} • CGPA {s.cgpa}
                    </div>
                    <div className="text-[11px] text-app-subtle">{s.riskReason}</div>
                  </div>

                  {/* Progress + Metrics */}
                  <div className="sm:w-52 shrink-0 space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-app-muted">Progress</span>
                      <span className="font-semibold text-app-text">{s.progress}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-app-surface-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${
                          s.risk === 'on_track' ? 'bg-emerald-500' : s.risk === 'moderate' ? 'bg-amber-500' : 'bg-rose-500'
                        }`}
                        style={{ width: `${s.progress}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-app-subtle">
                      <span>
                        Tasks {s.tasksDone}/{s.tasksTotal}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitCommit size={12} /> {s.commits} commits
                      </span>
                    </div>
                  </div>
                </div>

                {/* Clickable Action Buttons */}
                <div className="mt-3 pt-3 border-t border-app-border flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] text-app-subtle">Last active: {s.lastActive}</span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      onClick={() => {
                        setSelectedStudent(s);
                        setRemarkDraft(s.guideRemark);
                      }}
                      className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface-2 text-app-text hover:border-brand-primary/50 transition-colors"
                    >
                      <Eye size={13} /> Inspect Details
                    </button>
                    <button
                      onClick={() => handleNudge(s)}
                      className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg border border-amber-500/30 bg-amber-500/10 text-amber-500 hover:bg-amber-500/15 transition-colors"
                    >
                      <BellRing size={13} /> Send Alert / Nudge
                    </button>
                    {!s.stageApproved && (
                      <button
                        onClick={() => handleApproveStage(s.id)}
                        className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg gradient-primary text-white hover:opacity-90 transition-opacity"
                      >
                        <CheckCircle2 size={13} /> Approve Checkpoint
                      </button>
                    )}
                  </div>
                </div>
              </Card>
            ))
          )}
        </div>

        {/* Right Column: Live AI Risk Alerts Panel */}
        <Card className="p-5 h-fit space-y-4" hover={false}>
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-app-text flex items-center gap-2">
              <ShieldAlert size={18} className="text-rose-500" /> AI Risk Alerts Feed
            </h3>
            <Badge color="rose">{alerts.filter((a) => !a.acknowledged).length} Active</Badge>
          </div>
          <p className="text-xs text-app-muted">
            Automated alerts triggered from overdue Kanban milestones, commit inactivity, and delayed submissions.
          </p>

          <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
            {alerts.map((al) => (
              <div
                key={al.id}
                className={`p-3 rounded-xl border text-xs space-y-2 transition-opacity ${
                  al.acknowledged
                    ? 'border-app-border bg-app-surface-2 opacity-60'
                    : al.severity === 'high'
                    ? 'border-rose-500/30 bg-rose-500/5'
                    : al.severity === 'moderate'
                    ? 'border-amber-500/30 bg-amber-500/5'
                    : 'border-sky-500/30 bg-sky-500/5'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-app-text">
                    {al.studentName} <span className="text-app-subtle font-normal">({al.groupId})</span>
                  </span>
                  <span className="text-[10px] text-app-subtle">{al.time}</span>
                </div>
                <div className="text-app-muted leading-snug">{al.message}</div>
                {!al.acknowledged && (
                  <button
                    onClick={() => acknowledgeAlert(al.id)}
                    className="text-[11px] font-medium text-brand-primary hover:underline"
                  >
                    Mark as reviewed
                  </button>
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Student Detail & Supervisor Evaluation Modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-app-surface border border-app-border p-6 space-y-4 shadow-float">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold font-display text-app-text">{selectedStudent.name}</h3>
                <p className="text-xs text-app-muted">
                  PRN: {selectedStudent.prn} • Group {selectedStudent.groupId} • {selectedStudent.projectTitle}
                </p>
              </div>
              <button onClick={() => setSelectedStudent(null)} className="text-app-muted hover:text-app-text">
                <X size={18} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <div className="text-lg font-bold text-app-text">{selectedStudent.progress}%</div>
                <div className="text-[11px] text-app-subtle">Completion</div>
              </div>
              <div className="p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <div className="text-lg font-bold text-app-text">{selectedStudent.commits}</div>
                <div className="text-[11px] text-app-subtle">GitHub Commits</div>
              </div>
              <div className="p-2.5 rounded-xl bg-app-surface-2 border border-app-border">
                <div className="text-lg font-bold text-app-text">{selectedStudent.cgpa}</div>
                <div className="text-[11px] text-app-subtle">CGPA</div>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-app-muted mb-1.5">Verified Skills (Used in K-Means Matching)</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedStudent.skills.map((sk) => (
                  <Badge key={sk} color="sky">
                    {sk}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-app-muted block">Supervisor Remark / Evaluation Feedback</label>
              <textarea
                rows={3}
                value={remarkDraft}
                onChange={(e) => setRemarkDraft(e.target.value)}
                className="w-full bg-app-surface-2 border border-app-border rounded-xl p-3 text-xs text-app-text outline-none focus:border-brand-primary/50"
              />
            </div>

            <div className="flex flex-wrap justify-end gap-2 pt-1">
              <button
                onClick={() => handleNudge(selectedStudent)}
                className="flex items-center gap-1.5 text-xs px-3 py-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-amber-500"
              >
                <Sparkles size={13} /> Send Nudge
              </button>
              <button
                onClick={handleSaveRemark}
                className="flex items-center gap-1.5 text-xs px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
              >
                <Send size={13} /> Save Feedback
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
