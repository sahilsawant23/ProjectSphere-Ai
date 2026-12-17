import { useState } from 'react';
import {
  FileText, Upload, CheckCircle2, Clock, AlertCircle, MessageSquare,
  ShieldCheck, History, Lock, Plus
} from 'lucide-react';
import { useAuth } from '@/store/auth';

type DocStatus = 'Draft' | 'Submitted' | 'Under Review' | 'Revision Requested' | 'Approved';
type DocCategory = 'Synopsis' | 'SRS' | 'SDD' | 'Stage I Poster' | 'IEEE Survey';

interface DocVersion {
  version: string;
  uploadedAt: string;
  size: string;
  note: string;
}

interface ProjectDocument {
  id: string;
  title: string;
  category: DocCategory;
  status: DocStatus;
  version: string;
  updatedAt: string;
  uploadedBy: string;
  isPrivate: boolean;
  versions: DocVersion[];
  feedback: {
    reviewer: string;
    comment: string;
    score?: string;
    timestamp: string;
    studentResponse?: string;
  }[];
}

const INITIAL_DOCS: ProjectDocument[] = [
  {
    id: 'DOC-101',
    title: 'ProjectSphere_Synopsis_D17.pdf',
    category: 'Synopsis',
    status: 'Approved',
    version: 'v2',
    updatedAt: '2026-12-10 14:20',
    uploadedBy: 'Tanvi Deore',
    isPrivate: true,
    versions: [
      { version: 'v2', uploadedAt: '2026-12-10 14:20', size: '1.4 MB', note: 'Added 12-table MySQL ERD and Stage I milestones per guide review.' },
      { version: 'v1', uploadedAt: '2026-12-03 11:05', size: '1.1 MB', note: 'Initial synopsis draft.' },
    ],
    feedback: [
      {
        reviewer: 'Dr. P. R. Patil (Faculty Guide)',
        comment: 'Objectives and K-Means evaluation boundary are clearly stated. Approved for Stage I archive.',
        score: '19 / 20',
        timestamp: '2026-12-11 09:40',
        studentResponse: 'Thank you! Updated Stage I timeline aligned with the Stage I poster.',
      },
    ],
  },
  {
    id: 'DOC-102',
    title: 'ProjectSphere_SRS_SDD_Report.pdf',
    category: 'SRS',
    status: 'Under Review',
    version: 'v2',
    updatedAt: '2026-12-13 18:10',
    uploadedBy: 'Sahil Sawant',
    isPrivate: true,
    versions: [
      { version: 'v2', uploadedAt: '2026-12-13 18:10', size: '3.2 MB', note: 'Included corrected UML Class, Sequence, Activity & Component diagrams.' },
      { version: 'v1', uploadedAt: '2026-12-07 16:45', size: '2.8 MB', note: 'Baseline SRS draft.' },
    ],
    feedback: [
      {
        reviewer: 'Dr. P. R. Patil (Faculty Guide)',
        comment: 'Clean architecture layering. Checking DFD Level 1 naming consistency before approval.',
        timestamp: '2026-12-14 10:15',
      },
    ],
  },
  {
    id: 'DOC-103',
    title: 'D17_Stage1_Exhibition_Poster_A3.pdf',
    category: 'Stage I Poster',
    status: 'Revision Requested',
    version: 'v1',
    updatedAt: '2026-12-13 09:15',
    uploadedBy: 'Niraj Aher',
    isPrivate: false,
    versions: [
      { version: 'v1', uploadedAt: '2026-12-13 09:15', size: '4.6 MB', note: 'Initial A3 poster print export.' },
    ],
    feedback: [
      {
        reviewer: 'Dr. P. R. Patil (Faculty Guide)',
        comment: 'Increase font contrast inside System Architecture block for A3 print legibility.',
        timestamp: '2026-12-13 13:30',
      },
    ],
  },
  {
    id: 'DOC-104',
    title: 'IEEE_Literature_Survey_Draft.docx',
    category: 'IEEE Survey',
    status: 'Draft',
    version: 'v1',
    updatedAt: '2026-12-14 11:00',
    uploadedBy: 'Pratap Jadhav',
    isPrivate: true,
    versions: [
      { version: 'v1', uploadedAt: '2026-12-14 11:00', size: '890 KB', note: 'Draft comparative survey table.' },
    ],
    feedback: [],
  },
];

const STATUS_BADGE: Record<DocStatus, string> = {
  Draft: 'bg-app-surface-2 text-app-muted border-app-border',
  Submitted: 'bg-blue-600/10 text-blue-700 dark:text-blue-400 border-blue-600/20',
  'Under Review': 'bg-amber-600/10 text-amber-700 dark:text-amber-400 border-amber-600/20',
  'Revision Requested': 'bg-red-600/10 text-red-700 dark:text-red-400 border-red-600/20',
  Approved: 'bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 border-emerald-600/20',
};

const WORKFLOW_STEPS: DocStatus[] = ['Draft', 'Submitted', 'Under Review', 'Revision Requested', 'Approved'];

export default function DocumentsPage() {
  const { role, user } = useAuth();
  const [docs, setDocs] = useState<ProjectDocument[]>(INITIAL_DOCS);
  const [selectedId, setSelectedId] = useState<string>(INITIAL_DOCS[0].id);
  const [filterCat, setFilterCat] = useState<string>('All');
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<DocCategory>('SRS');
  const [newNote, setNewNote] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewScore, setReviewScore] = useState('');
  const [studentReply, setStudentReply] = useState('');

  const canReview = role === 'faculty' || role === 'hod' || role === 'admin' || role === 'examiner';
  const canApprove = role === 'faculty' || role === 'hod' || role === 'admin';
  const selected = docs.find((d) => d.id === selectedId) ?? docs[0];

  const filteredDocs = filterCat === 'All' ? docs : docs.filter((d) => d.category === filterCat);

  const handleUploadNew = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    const created: ProjectDocument = {
      id: `DOC-${105 + docs.length}`,
      title: newTitle.trim(),
      category: newCategory,
      status: 'Submitted',
      version: 'v1',
      updatedAt: now,
      uploadedBy: user?.name || 'Student Member',
      isPrivate: true,
      versions: [{ version: 'v1', uploadedAt: now, size: '1.2 MB', note: newNote.trim() || 'Uploaded via Stage I Portal' }],
      feedback: [],
    };
    setDocs((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setNewTitle('');
    setNewNote('');
  };

  const handleUploadRevision = (docId: string) => {
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setDocs((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        const nextVerNum = d.versions.length + 1;
        const nextVer = `v${nextVerNum}`;
        return {
          ...d,
          version: nextVer,
          status: 'Submitted',
          updatedAt: now,
          versions: [
            { version: nextVer, uploadedAt: now, size: '1.5 MB', note: `Revised submission ${nextVer} after review.` },
            ...d.versions,
          ],
        };
      })
    );
  };

  const transitionStatus = (docId: string, nextStatus: DocStatus) => {
    setDocs((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        if (d.status === 'Draft' && nextStatus === 'Submitted') return { ...d, status: 'Submitted' };
        if (!canReview && nextStatus !== 'Submitted') return d;
        if (nextStatus === 'Approved' && !canApprove) return d;
        return { ...d, status: nextStatus };
      })
    );
  };

  const handleAddFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    const now = new Date().toISOString().slice(0, 16).replace('T', ' ');
    setDocs((prev) =>
      prev.map((d) =>
        d.id === selected.id
          ? {
              ...d,
              feedback: [
                {
                  reviewer: `${user?.name || 'Faculty Reviewer'} (${(role ?? 'reviewer').toUpperCase()})`,
                  comment: reviewComment.trim(),
                  score: reviewScore.trim() || undefined,
                  timestamp: now,
                },
                ...d.feedback,
              ],
            }
          : d
      )
    );
    setReviewComment('');
    setReviewScore('');
  };

  const handleStudentReply = (docId: string, fbIdx: number) => {
    if (!studentReply.trim()) return;
    setDocs((prev) =>
      prev.map((d) => {
        if (d.id !== docId) return d;
        const nextFb = d.feedback.map((f, i) => (i === fbIdx ? { ...f, studentResponse: studentReply.trim() } : f));
        return { ...d, feedback: nextFb };
      })
    );
    setStudentReply('');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-app-surface rounded-xl border border-app-border p-5">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-accent">
            Stage I Prototype · Versioned Submission Workflow
          </span>
          <h1 className="text-xl sm:text-2xl font-semibold font-display text-app-text mt-0.5">
            Project Documents & Supervisor Feedback Center
          </h1>
          <p className="text-xs text-app-muted mt-1">
            Structured review path: Draft → Submitted → Under Review → Revision Requested → Approved (with full version history).
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-lg bg-app-surface-2 border border-app-border text-app-text shrink-0">
          <Lock size={14} className="text-emerald-600 dark:text-emerald-400" /> Role: <span className="uppercase font-mono text-brand-primary">{role}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left List + Upload */}
        <div className="lg:col-span-5 space-y-4">
          <form onSubmit={handleUploadNew} className="bg-app-surface rounded-xl border border-app-border p-4 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-app-subtle flex items-center gap-1.5">
              <Upload size={14} className="text-brand-primary" /> Submit New Project Document
            </h2>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Filename (e.g. D17_SRS_Final.pdf)"
              className="w-full rounded-lg border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text focus:outline-none focus:border-brand-primary"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as DocCategory)}
                className="rounded-lg border border-app-border px-2.5 py-2 text-xs bg-app-surface-2 text-app-text"
              >
                <option value="Synopsis">Synopsis</option>
                <option value="SRS">SRS</option>
                <option value="SDD">SDD</option>
                <option value="Stage I Poster">Stage I Poster</option>
                <option value="IEEE Survey">IEEE Survey</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold py-2 transition-colors"
              >
                <Plus size={14} /> Upload & Submit
              </button>
            </div>
            <input
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Version note (optional)..."
              className="w-full rounded-lg border border-app-border bg-app-surface-2 px-3 py-2 text-xs text-app-text focus:outline-none focus:border-brand-primary"
            />
          </form>

          <div className="bg-app-surface rounded-xl border border-app-border p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Synopsis', 'SRS', 'Stage I Poster', 'IEEE Survey'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCat(cat)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    filterCat === cat ? 'bg-app-text text-app-bg' : 'bg-app-surface-2 text-app-muted hover:text-app-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {filteredDocs.map((doc) => {
                const active = doc.id === selected.id;
                return (
                  <button
                    key={doc.id}
                    onClick={() => setSelectedId(doc.id)}
                    className={`w-full text-left p-3.5 rounded-lg border transition-colors ${
                      active ? 'bg-brand-primary/5 border-brand-primary' : 'bg-app-surface border-app-border hover:border-app-border-strong'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText size={16} className="text-brand-primary shrink-0" />
                        <span className="text-xs font-semibold text-app-text truncate">{doc.title}</span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-app-surface-2 text-app-muted shrink-0">
                        {doc.version}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="text-app-muted">{doc.category} · {doc.uploadedBy}</span>
                      <span className={`px-2 py-0.5 rounded-md border font-semibold ${STATUS_BADGE[doc.status]}`}>
                        {doc.status}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Detail + Workflow + Feedback */}
        <div className="lg:col-span-7 bg-app-surface rounded-xl border border-app-border p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-app-border pb-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-app-subtle">{selected.id}</span>
                <span className={`text-[11px] px-2.5 py-0.5 rounded-md border font-semibold ${STATUS_BADGE[selected.status]}`}>
                  {selected.status}
                </span>
                {selected.isPrivate && (
                  <span className="text-[11px] px-2 py-0.5 rounded-md bg-app-surface-2 border border-app-border text-app-muted inline-flex items-center gap-1">
                    <ShieldCheck size={12} /> Authorized Team & Reviewers Only
                  </span>
                )}
              </div>
              <h2 className="text-lg font-semibold font-display text-app-text mt-1">{selected.title}</h2>
              <p className="text-xs text-app-muted">
                Category: {selected.category} · Current Version: {selected.version} · Updated {selected.updatedAt}
              </p>
            </div>
            <button
              onClick={() => handleUploadRevision(selected.id)}
              className="px-3 py-1.5 rounded-lg bg-app-surface-2 border border-app-border hover:border-app-border-strong text-xs font-semibold text-app-text transition-colors"
            >
              + Upload Revision
            </button>
          </div>

          {/* Workflow State Strip */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-app-subtle mb-2">
              Document Lifecycle State {canReview ? '(Click permitted stage to transition)' : '(Student can submit Drafts)'}
            </p>
            <div className="flex flex-wrap gap-2">
              {WORKFLOW_STEPS.map((st) => {
                const isCurrent = selected.status === st;
                const permitted =
                  (selected.status === 'Draft' && st === 'Submitted') ||
                  (canReview && st !== 'Approved') ||
                  (canApprove && st === 'Approved');
                return (
                  <button
                    key={st}
                    disabled={!permitted}
                    onClick={() => transitionStatus(selected.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                      isCurrent
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : permitted
                        ? 'bg-app-surface border-app-border text-app-text hover:border-brand-primary'
                        : 'bg-app-surface-2 border-app-border text-app-subtle opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {st === 'Approved' && <CheckCircle2 size={12} className="inline mr-1" />}
                    {st === 'Revision Requested' && <AlertCircle size={12} className="inline mr-1" />}
                    {st === 'Under Review' && <Clock size={12} className="inline mr-1" />}
                    {st}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Version History */}
          <div className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-app-subtle flex items-center gap-1.5">
              <History size={14} /> Preserved Version History ({selected.versions.length})
            </h3>
            <div className="space-y-2">
              {selected.versions.map((v) => (
                <div key={v.version} className="p-3 rounded-lg bg-app-surface-2 border border-app-border flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-mono font-semibold text-brand-primary mr-2">{v.version}</span>
                    <span className="text-app-text font-medium">{v.note}</span>
                  </div>
                  <span className="text-[11px] font-mono text-app-subtle shrink-0">{v.size} · {v.uploadedAt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Structured Feedback */}
          <div className="space-y-3 border-t border-app-border pt-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-app-subtle flex items-center gap-1.5">
              <MessageSquare size={14} /> Structured Supervisor & Examiner Feedback ({selected.feedback.length})
            </h3>

            {canReview && (
              <form onSubmit={handleAddFeedback} className="p-3.5 rounded-lg bg-app-surface-2 border border-app-border space-y-2">
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={2}
                  placeholder="Write review feedback or requested revisions..."
                  className="w-full rounded-lg border border-app-border bg-app-surface px-3 py-2 text-xs text-app-text"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    value={reviewScore}
                    onChange={(e) => setReviewScore(e.target.value)}
                    placeholder="Optional score (e.g. 18 / 20)"
                    className="rounded-lg border border-app-border bg-app-surface px-3 py-1.5 text-xs text-app-text w-44"
                  />
                  <button type="submit" className="px-4 py-1.5 rounded-lg bg-brand-primary hover:bg-brand-600 text-white text-xs font-semibold transition-colors">
                    Post Review Feedback
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2.5">
              {selected.feedback.length === 0 ? (
                <p className="text-xs text-app-subtle italic">No supervisor comments recorded yet for this submission.</p>
              ) : (
                selected.feedback.map((fb, i) => (
                  <div key={i} className="p-3.5 rounded-lg bg-app-surface-2 border border-app-border space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-app-text">{fb.reviewer}</span>
                      <div className="flex items-center gap-2">
                        {fb.score && <span className="px-2 py-0.5 rounded bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 font-semibold">{fb.score}</span>}
                        <span className="text-[11px] font-mono text-app-subtle">{fb.timestamp}</span>
                      </div>
                    </div>
                    <p className="text-app-muted leading-relaxed">{fb.comment}</p>
                    {fb.studentResponse ? (
                      <div className="p-2.5 rounded-md bg-app-surface border border-app-border text-app-muted">
                        <strong className="text-brand-primary">Student Response:</strong> {fb.studentResponse}
                      </div>
                    ) : (
                      role === 'student' && (
                        <div className="flex gap-2 pt-1">
                          <input
                            value={studentReply}
                            onChange={(e) => setStudentReply(e.target.value)}
                            placeholder="Reply to supervisor note..."
                            className="flex-1 rounded-md border border-app-border bg-app-surface px-2.5 py-1 text-xs text-app-text"
                          />
                          <button
                            onClick={() => handleStudentReply(selected.id, i)}
                            className="px-3 py-1 rounded-md bg-app-text text-app-bg text-[11px] font-semibold"
                          >
                            Reply
                          </button>
                        </div>
                      )
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
