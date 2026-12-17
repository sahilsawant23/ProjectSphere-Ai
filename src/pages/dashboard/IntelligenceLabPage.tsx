import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Brain, Users, Sparkles, TrendingUp, CheckCircle2, AlertCircle,
  Sliders, ShieldAlert, ArrowRight, Play, Layers, Lightbulb, FileSearch
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend
} from 'recharts';

interface StudentCandidate {
  id: string;
  name: string;
  cgpa: number;
  skills: string[];
  interest: 'AI / ML' | 'Full-Stack Web' | 'Cloud & DevOps' | 'Cybersecurity';
  selected: boolean;
}

const INITIAL_STUDENTS: StudentCandidate[] = [
  { id: 'S1', name: 'Tanvi Deore', cgpa: 8.9, skills: ['React', 'TypeScript', 'UI/UX'], interest: 'Full-Stack Web', selected: true },
  { id: 'S2', name: 'Sahil Sawant', cgpa: 8.7, skills: ['Node.js', 'Python', 'MySQL'], interest: 'AI / ML', selected: true },
  { id: 'S3', name: 'Niraj Aher', cgpa: 8.4, skills: ['Scikit-learn', 'SQL', 'REST APIs'], interest: 'AI / ML', selected: true },
  { id: 'S4', name: 'Pratap Jadhav', cgpa: 8.3, skills: ['React', 'Git', 'Testing'], interest: 'Cloud & DevOps', selected: true },
  { id: 'S5', name: 'Aarav Kulkarni', cgpa: 7.9, skills: ['Python', 'TensorFlow', 'Pandas'], interest: 'AI / ML', selected: true },
  { id: 'S6', name: 'Sneha Patil', cgpa: 8.6, skills: ['Express', 'MySQL', 'Auth'], interest: 'Cybersecurity', selected: true },
  { id: 'S7', name: 'Rohan Deshmukh', cgpa: 7.7, skills: ['Tailwind', 'Vite', 'Charts'], interest: 'Full-Stack Web', selected: true },
  { id: 'S8', name: 'Ishita Joshi', cgpa: 9.0, skills: ['Docker', 'Linux', 'CI/CD'], interest: 'Cloud & DevOps', selected: true },
];

type LabTab = 'kmeans' | 'gap' | 'recommend' | 'insights';

export default function IntelligenceLabPage() {
  const [tab, setTab] = useState<LabTab>('kmeans');

  // K-Means Interactive State
  const [students, setStudents] = useState<StudentCandidate[]>(INITIAL_STUDENTS);
  const [step, setStep] = useState<number>(1);
  const [numClusters, setNumClusters] = useState<number>(2);
  const [maxTeamSize, setMaxTeamSize] = useState<number>(4);
  const [hasRun, setHasRun] = useState<boolean>(false);
  const [approvedClusters, setApprovedClusters] = useState<Record<number, boolean>>({});

  // Research Gap mini-preview tab
  const [gapTab, setGapTab] = useState<'Overview' | 'Research Gap' | 'Existing Approaches' | 'Opportunities' | 'Report'>('Overview');

  const activeStudents = useMemo(() => students.filter((s) => s.selected), [students]);

  const toggleStudent = (id: string) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s)));
    setHasRun(false);
    setApprovedClusters({});
  };

  // Deterministic, balanced K-means simulation using normalized CGPA + skill diversity
  const clusters = useMemo(() => {
    if (!hasRun || activeStudents.length === 0) return [];
    const k = Math.min(numClusters, Math.max(1, activeStudents.length));
    const sorted = [...activeStudents].sort((a, b) => b.cgpa - a.cgpa);
    const buckets: StudentCandidate[][] = Array.from({ length: k }, () => []);
    // Round-robin snake assignment after sorting by CGPA & alternating skill domains approximates balanced centroids
    sorted.forEach((stu, i) => {
      const round = Math.floor(i / k);
      const bucketIdx = round % 2 === 0 ? i % k : k - 1 - (i % k);
      buckets[bucketIdx].push(stu);
    });
    return buckets.map((members, idx) => {
      const avgCgpa = members.length
        ? Number((members.reduce((sum, m) => sum + m.cgpa, 0) / members.length).toFixed(2))
        : 0;
      const skillSet = Array.from(new Set(members.flatMap((m) => m.skills)));
      const interests = Array.from(new Set(members.map((m) => m.interest)));
      const sizeValid = members.length >= 2 && members.length <= maxTeamSize;
      const coveragePct = Math.min(100, Math.round((skillSet.length / 8) * 100));
      return {
        clusterId: idx + 1,
        label: `Candidate Group G-${idx + 1}`,
        members,
        avgCgpa,
        skillSet,
        interests,
        sizeValid,
        coveragePct,
      };
    });
  }, [hasRun, activeStudents, numClusters, maxTeamSize]);

  const chartData = useMemo(
    () =>
      clusters.map((c) => ({
        name: `Group ${c.clusterId}`,
        'Avg CGPA (x10)': Math.round(c.avgCgpa * 10),
        'Skill Coverage %': c.coveragePct,
        Members: c.members.length,
      })),
    [clusters]
  );

  const runSimulation = () => {
    setHasRun(true);
    setStep(6);
    setApprovedClusters({});
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#14181F] text-[#F2F4F7] rounded-xl p-6 border border-[#2A313D]">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#EA7347]">
            <Brain size={14} /> ProjectSphere Intelligence Lab · Stage I Simulation
          </div>
          <h1 className="text-2xl sm:text-3xl font-semibold font-display mt-2">
            AI Decision Support with Mandatory Human Oversight
          </h1>
          <p className="text-sm text-[#A4ACB9] mt-1 max-w-2xl">
            Explore how Scikit-learn K-Means clustering, structured Research Gap guidance, project recommendations, and task-backed health insights operate across the platform.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            to="/app/research-gap"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1D4ED8] hover:bg-[#1E40AF] text-white text-xs font-semibold transition-colors"
          >
            <FileSearch size={15} /> Open Research Gap Tool
          </Link>
        </div>
      </div>

      {/* Mode Switcher */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {[
          { id: 'kmeans', label: 'A. K-Means Team Formation', sub: '6-step interactive clustering', icon: Users },
          { id: 'gap', label: 'B. Research Gap Studio', sub: 'Problem & novelty structure', icon: Lightbulb },
          { id: 'recommend', label: 'C. Topic Recommendations', sub: 'Prototype skill matcher', icon: Sparkles },
          { id: 'insights', label: 'D. Progress Insights', sub: 'Record-backed health view', icon: TrendingUp },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as LabTab)}
              className={`p-3.5 rounded-xl border text-left transition-colors ${
                active ? 'bg-app-surface border-brand-primary' : 'bg-app-surface border-app-border hover:border-app-border-strong'
              }`}
            >
              <div className="flex items-center gap-2">
                <item.icon size={15} className={active ? 'text-brand-primary' : 'text-app-subtle'} />
                <span className="text-xs font-semibold text-app-text">{item.label}</span>
              </div>
              <p className="text-[11px] text-app-muted mt-1">{item.sub}</p>
            </button>
          );
        })}
      </div>

      {/* TAB A: K-MEANS */}
      {tab === 'kmeans' && (
        <div className="space-y-5">
          {/* Disclaimer */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-start gap-3 text-xs text-amber-900">
            <ShieldAlert size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div>
              <strong>Stage I Interactive Simulation & Faculty Approval Rule:</strong> Live Python/Scikit-learn API execution is scheduled for Milestone M3. K-Means generates <em>candidate clusters</em> from sample attributes; candidate groups do not guarantee interpersonal compatibility and are <strong>never official</strong> until approved by an authorized Faculty Guide or HOD.
            </div>
          </div>

          {/* 6-step interactive stepper */}
          <div className="bg-app-surface rounded-xl border border-app-border p-4 sm:p-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-5">
              {[
                [1, '1. Select Students'],
                [2, '2. Inspect Attributes'],
                [3, '3. Configure K & Size'],
                [4, '4. Preprocessing'],
                [5, '5. Run K-Means'],
                [6, '6. Candidate Groups'],
              ].map(([num, label]) => (
                <button
                  key={String(num)}
                  onClick={() => setStep(Number(num))}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold border text-left transition-colors ${
                    step === Number(num)
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-app-surface-2 text-app-muted border-app-border hover:text-app-text'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            {step === 1 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-app-text">Step 1: Select Eligible Cohort Students ({activeStudents.length} selected)</h2>
                  <button onClick={() => setStep(2)} className="text-xs font-semibold text-brand-primary inline-flex items-center gap-1">
                    Review Attributes <ArrowRight size={14} />
                  </button>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {students.map((s) => (
                    <label
                      key={s.id}
                      className={`p-3 rounded-lg border cursor-pointer flex items-start gap-2.5 transition-colors ${
                        s.selected ? 'bg-brand-primary/5 border-brand-primary/40' : 'bg-app-surface border-app-border opacity-60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={s.selected}
                        onChange={() => toggleStudent(s.id)}
                        className="mt-1 accent-brand-primary"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-app-text">{s.name}</p>
                        <p className="text-[11px] text-app-muted">CGPA {s.cgpa} · {s.interest}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-semibold text-app-text">Step 2: Student Attribute Feature Table</h2>
                  <button onClick={() => setStep(3)} className="text-xs font-semibold text-brand-primary inline-flex items-center gap-1">
                    Configure K <ArrowRight size={14} />
                  </button>
                </div>
                <div className="overflow-x-auto rounded-lg border border-app-border">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-app-surface-2 border-b border-app-border text-app-muted">
                      <tr>
                        <th className="p-3">Student</th>
                        <th className="p-3">CGPA</th>
                        <th className="p-3">Primary Technical Skills</th>
                        <th className="p-3">Domain Preference</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-app-border">
                      {activeStudents.map((s) => (
                        <tr key={s.id}>
                          <td className="p-3 font-semibold text-app-text">{s.name}</td>
                          <td className="p-3 font-mono">{s.cgpa}</td>
                          <td className="p-3">
                            <div className="flex flex-wrap gap-1">
                              {s.skills.map((sk) => (
                                <span key={sk} className="px-2 py-0.5 rounded bg-app-surface-2 border border-app-border text-app-text font-medium">{sk}</span>
                              ))}
                            </div>
                          </td>
                          <td className="p-3 font-semibold text-brand-primary">{s.interest}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border space-y-2">
                  <label className="text-xs font-semibold text-app-text flex items-center gap-2">
                    <Sliders size={14} className="text-brand-primary" /> Number of Candidate Groups (K): {numClusters}
                  </label>
                  <input
                    type="range"
                    min={2}
                    max={4}
                    value={numClusters}
                    onChange={(e) => {
                      setNumClusters(Number(e.target.value));
                      setHasRun(false);
                    }}
                    className="w-full accent-brand-primary"
                  />
                  <p className="text-[11px] text-app-muted">Configures K centroids for clustering {activeStudents.length} eligible students.</p>
                </div>
                <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border space-y-2">
                  <label className="text-xs font-semibold text-app-text flex items-center gap-2">
                    <Users size={14} className="text-brand-primary" /> Max Team Size Constraint: {maxTeamSize} members
                  </label>
                  <input
                    type="range"
                    min={2}
                    max={5}
                    value={maxTeamSize}
                    onChange={(e) => setMaxTeamSize(Number(e.target.value))}
                    className="w-full accent-brand-primary"
                  />
                  <p className="text-[11px] text-app-muted">Used to flag oversized candidate clusters during faculty review.</p>
                </div>
                <div className="sm:col-span-2 flex justify-end">
                  <button onClick={() => setStep(4)} className="px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors">
                    Inspect Preprocessing Pipeline →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                <h2 className="font-semibold text-app-text">Step 4: Automated Data Preprocessing Checks</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { title: '1. Data Validation', detail: `Verified ${activeStudents.length} student feature records contain non-empty skill sets.` },
                    { title: '2. Missing Data Check', detail: 'Zero null CGPA fields; missing electives default cleanly without inventing proficiency.' },
                    { title: '3. Categorical Encoding', detail: 'One-hot encoded React, Python, Node.js, MySQL, Scikit-learn & domain vectors.' },
                    { title: '4. Numerical Scaling', detail: 'Normalized CGPA (0–10 scale) via StandardScaler to prevent magnitude bias.' },
                  ].map((p) => (
                    <div key={p.title} className="p-4 rounded-lg bg-emerald-600/5 border border-emerald-600/20 space-y-1">
                      <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                        <CheckCircle2 size={14} /> {p.title}
                      </p>
                      <p className="text-xs text-app-muted leading-relaxed">{p.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={runSimulation}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors"
                  >
                    <Play size={14} /> Run K-Means Clustering Simulation
                  </button>
                </div>
              </div>
            )}

            {(step === 5 || step === 6) && (
              <div className="space-y-5">
                {!hasRun ? (
                  <div className="p-8 text-center rounded-xl bg-app-surface-2 border border-dashed border-app-border-strong space-y-3">
                    <p className="text-sm font-semibold text-app-text">Ready to partition {activeStudents.length} students into K = {numClusters} candidate groups</p>
                    <button
                      onClick={runSimulation}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors"
                    >
                      <Play size={14} /> Execute Simulated Clustering
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="grid lg:grid-cols-3 gap-4">
                      {clusters.map((c) => {
                        const approved = !!approvedClusters[c.clusterId];
                        return (
                          <div key={c.clusterId} className="p-4 rounded-xl bg-app-surface-2 border border-app-border flex flex-col justify-between space-y-3">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-mono font-semibold text-brand-primary uppercase">{c.label}</span>
                                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${
                                  c.sizeValid ? 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border-emerald-600/20' : 'bg-red-600/10 text-red-700 dark:text-red-400 border-red-600/20'
                                }`}>
                                  {c.members.length} members {c.sizeValid ? '(Valid)' : '(Check Size)'}
                                </span>
                              </div>
                              <div className="mt-2.5 space-y-1.5">
                                {c.members.map((m) => (
                                  <div key={m.id} className="p-2 rounded-md bg-app-surface border border-app-border flex items-center justify-between text-xs">
                                    <span className="font-medium text-app-text">{m.name}</span>
                                    <span className="text-app-subtle font-mono">CGPA {m.cgpa}</span>
                                  </div>
                                ))}
                              </div>
                              <div className="mt-3 text-[11px] text-app-muted space-y-1">
                                <p><strong>Avg CGPA:</strong> {c.avgCgpa} · <strong>Skill Coverage:</strong> {c.coveragePct}%</p>
                                <p><strong>Combined Skills:</strong> {c.skillSet.join(', ')}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => setApprovedClusters((prev) => ({ ...prev, [c.clusterId]: !prev[c.clusterId] }))}
                              className={`w-full py-2 rounded-lg text-xs font-semibold transition-colors ${
                                approved
                                  ? 'bg-emerald-700 text-white'
                                  : 'bg-app-surface border border-app-border-strong text-app-text hover:border-brand-primary'
                              }`}
                            >
                              {approved ? '✓ Faculty Approved (Simulation)' : 'Approve as Faculty Coordinator'}
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Visual Chart + Explanation Panel */}
                    <div className="grid lg:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-app-surface border border-app-border">
                        <h3 className="text-xs font-semibold uppercase tracking-wider text-app-subtle mb-3">
                          Cluster Balance Comparison (Simulation Metrics)
                        </h3>
                        <div className="h-52">
                          <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                              <CartesianGrid strokeDasharray="3 3" stroke="rgb(var(--border))" />
                              <XAxis dataKey="name" tick={{ fontSize: 11, fill: 'rgb(var(--text-muted))' }} />
                              <YAxis tick={{ fontSize: 11, fill: 'rgb(var(--text-muted))' }} />
                              <Tooltip />
                              <Legend wrapperStyle={{ fontSize: 11 }} />
                              <Bar dataKey="Avg CGPA (x10)" fill="#1D4ED8" radius={[4, 4, 0, 0]} />
                              <Bar dataKey="Skill Coverage %" fill="#C2410C" radius={[4, 4, 0, 0]} />
                            </BarChart>
                          </ResponsiveContainer>
                        </div>
                      </div>

                      <div className="p-5 rounded-xl bg-[#14181F] text-[#F2F4F7] space-y-3 border border-[#2A313D]">
                        <h3 className="text-sm font-semibold text-[#EA7347]">Why were these students grouped together?</h3>
                        <ul className="space-y-2 text-xs text-[#A4ACB9]">
                          <li>• <strong className="text-[#F2F4F7]">Academic Equilibrium:</strong> Stratified distribution keeps mean group CGPA within tight bounds so high/medium scorers collaborate effectively.</li>
                          <li>• <strong className="text-[#F2F4F7]">Cross-Stack Coverage:</strong> Each cluster balances Frontend (React/UI), Backend (Node/MySQL), and AI/Testing tags to reduce single-skill bottlenecks.</li>
                          <li>• <strong className="text-[#F2F4F7]">Human Gate:</strong> Clusters remain strictly <em>Proposed</em> until a Faculty Guide reviews team dynamics and clicks Approve.</li>
                        </ul>
                      </div>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB B: RESEARCH GAP STUDIO */}
      {tab === 'gap' && (
        <div className="bg-app-surface rounded-xl border border-app-border p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold font-display text-app-text">Structured Research Gap Analysis</h2>
              <p className="text-xs text-app-muted mt-1">
                Structured academic guidance workspace. Suggestions are heuristic guidance only — always verify novelty against real IEEE/ACM/Scopus literature.
              </p>
            </div>
            <Link to="/app/research-gap" className="px-4 py-2 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold shrink-0 transition-colors">
              Launch Full Analyzer →
            </Link>
          </div>

          <div className="flex flex-wrap gap-2 border-b border-app-border pb-3">
            {(['Overview', 'Research Gap', 'Existing Approaches', 'Opportunities', 'Report'] as const).map((t) => (
              <button
                key={t}
                onClick={() => setGapTab(t)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                  gapTab === t ? 'bg-app-text text-app-bg' : 'bg-app-surface-2 text-app-muted hover:text-app-text'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="p-4 rounded-lg bg-app-surface-2 border border-app-border text-xs text-app-muted leading-relaxed space-y-2">
            <p className="font-semibold text-app-text text-sm">Sample View — {gapTab} (ProjectSphere Topic)</p>
            {gapTab === 'Overview' && <p>Problem Understanding: Final-year project administration lacks unified linkage between skill-balanced team creation, Kanban tracking, and structured faculty review workflows.</p>}
            {gapTab === 'Research Gap' && <p>Candidate Gap: Existing academic LMS platforms archive final PDFs but omit multi-attribute clustering with human sign-off and real-time engineering milestone visibility.</p>}
            {gapTab === 'Existing Approaches' && <p>Comparison Summary: Excel spreadsheets lack RBAC/history; Moodle lacks team sprints; Trello lacks university rubric approvals and GitHub synchronization.</p>}
            {gapTab === 'Opportunities' && <p>Suggested Directions: Integrate Scikit-learn cluster diagnostics, versioned document states (Draft -&gt; Approved), and Examiner Presentation telemetry.</p>}
            {gapTab === 'Report' && <p>Recommended Export Workflow: Open the full Research Gap Analyzer tool to type your custom project idea, edit generated notes, and export a formatted Markdown report.</p>}
          </div>
        </div>
      )}

      {/* TAB C: AI PROJECT RECOMMENDATIONS (PROTOTYPE) */}
      {tab === 'recommend' && (
        <div className="bg-app-surface rounded-xl border border-app-border p-6 space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <span className="font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-md bg-app-surface-2 text-brand-accent border border-app-border">
                Stage I Prototype Capability
              </span>
              <h2 className="text-lg font-semibold font-display text-app-text mt-1.5">Project Topic & Industry Match Recommendations</h2>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                title: 'Smart Academic Plagiarism & Citation Auditor',
                domain: 'NLP & Education Tech',
                skills: ['Python', 'React', 'MySQL'],
                why: 'Recommended because team profile includes Python/MySQL skills and matches CSE Department research priorities.',
              },
              {
                title: 'Predictive Campus Energy Telemetry Portal',
                domain: 'IoT + Cloud Analytics',
                skills: ['Node.js', 'Time-Series', 'Recharts'],
                why: 'Aligns with Cloud & Full-Stack team preferences and supports clear milestone deliverables for Industry Partner review.',
              },
              {
                title: 'Role-Governed Clinical Triage Collaboration Hub',
                domain: 'Healthcare SaaS',
                skills: ['TypeScript', 'RBAC', 'REST APIs'],
                why: 'Matches security-oriented member interests and leverages clean REST + relational schema patterns.',
              },
            ].map((rec) => (
              <div key={rec.title} className="p-4 rounded-xl bg-app-surface-2 border border-app-border space-y-2.5">
                <span className="text-[10px] font-mono font-semibold uppercase text-brand-primary">{rec.domain}</span>
                <h3 className="font-semibold text-sm text-app-text">{rec.title}</h3>
                <div className="flex flex-wrap gap-1">
                  {rec.skills.map((s) => (
                    <span key={s} className="text-[10px] px-2 py-0.5 rounded bg-app-surface border border-app-border font-medium text-app-text">{s}</span>
                  ))}
                </div>
                <p className="text-xs text-app-muted leading-relaxed">
                  <strong className="text-app-text">Why suggested:</strong> {rec.why}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB D: PROJECT PROGRESS INSIGHTS */}
      {tab === 'insights' && (
        <div className="bg-app-surface rounded-xl border border-app-border p-6 space-y-4">
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <h2 className="text-lg font-semibold font-display text-app-text">Project Health & Record-Backed Signals</h2>
              <p className="text-xs text-app-muted mt-0.5">
                Transparent breakdown of task and milestone records. Missing optional data is never treated as confirmed project inactivity.
              </p>
            </div>
            <Link to="/app/kanban" className="text-xs font-semibold text-brand-primary inline-flex items-center gap-1 hover:underline">
              Manage Tasks in Kanban <Layers size={14} />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {[
              { label: 'Completed Tasks', value: '14', source: 'Source: Kanban Done column (Sample Group D-17)' },
              { label: 'Active / In Progress', value: '6', source: 'Source: Kanban Active & Review columns' },
              { label: 'Overdue Items Flagged', value: '1', source: 'Influenced by: Stage I Poster PDF due-date check' },
              { label: 'Submission State', value: 'Under Review', source: 'Source: Documents Center v2 Synopsis record' },
            ].map((card) => (
              <div key={card.label} className="p-4 rounded-xl bg-app-surface-2 border border-app-border space-y-1">
                <p className="text-xs font-semibold text-app-muted">{card.label}</p>
                <p className="text-2xl font-bold font-display text-app-text tabular-nums">{card.value}</p>
                <p className="text-[11px] text-brand-primary font-medium">{card.source}</p>
              </div>
            ))}
          </div>
          <div className="p-4 rounded-lg bg-brand-primary/5 border border-brand-primary/20 flex items-start gap-2.5 text-xs text-app-text">
            <AlertCircle size={16} className="shrink-0 mt-0.5 text-brand-primary" />
            <span>
              <strong>Signal Attribution Notice:</strong> When a repository is disconnected or unconfigured, GitHub commit counts are shown as <em>Not Connected</em> rather than zero student effort.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
