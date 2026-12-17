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
  Draft: 'bg-slate-100 text-slate-700 border-slate-200',
  Submitted: 'bg-blue-50 text-blue-700 border-blue-200',
  'Under Review': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Revision Requested': 'bg-amber-50 text-amber-800 border-amber-200',
  Approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white rounded-2xl border border-slate-200 p-5">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#635BFF]">
            Stage I Prototype • Versioned Submission Workflow
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#172033] mt-0.5">
            Project Documents & Supervisor Feedback Center
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Structured review path: Draft → Submitted → Under Review → Revision Requested → Approved (with full version history).
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700">
          <Lock size={14} className="text-[#16A37B]" /> Role: <span className="uppercase font-bold text-[#635BFF]">{role}</span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Left List + Upload */}
        <div className="lg:col-span-5 space-y-4">
          <form onSubmit={handleUploadNew} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Upload size={14} className="text-[#635BFF]" /> Submit New Project Document (Demo State)
            </h2>
            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Filename (e.g. D17_SRS_Final.pdf)"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#635BFF]/30"
            />
            <div className="grid grid-cols-2 gap-2">
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value as DocCategory)}
                className="rounded-xl border border-slate-200 px-2.5 py-2 text-xs bg-white"
              >
                <option value="Synopsis">Synopsis</option>
                <option value="SRS">SRS</option>
                <option value="SDD">SDD</option>
                <option value="Stage I Poster">Stage I Poster</option>
                <option value="IEEE Survey">IEEE Survey</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#635BFF] hover:bg-indigo-600 text-white text-xs font-bold py-2 transition"
              >
                <Plus size={14} /> Upload & Submit
              </button>
            </div>
            <input
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Version note (optional)..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs"
            />
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {['All', 'Synopsis', 'SRS', 'Stage I Poster', 'IEEE Survey'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCat(cat)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                    filterCat === cat ? 'bg-[#080D1C] text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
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
                    className={`w-full text-left p-3.5 rounded-xl border transition ${
                      active ? 'bg-indigo-50/70 border-[#635BFF]' : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <FileText size={16} className="text-[#635BFF] shrink-0" />
                        <span className="text-xs font-bold text-[#172033] truncate">{doc.title}</span>
                      </div>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                        {doc.version}
                      </span>
                    </div>
                    <div className="mt-2 flex items-center justify-between text-[11px]">
                      <span className="text-slate-500">{doc.category} • {doc.uploadedBy}</span>
                      <span className={`px-2 py-0.5 rounded-full border font-bold ${STATUS_BADGE[doc.status]}`}>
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
        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-mono text-slate-400">{selected.id}</span>
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full border font-bold ${STATUS_BADGE[selected.status]}`}>
                  {selected.status}
                </span>
                {selected.isPrivate && (
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 inline-flex items-center gap-1">
                    <ShieldCheck size={12} /> Authorized Team & Reviewers Only
                  </span>
                )}
              </div>
              <h2 className="text-lg font-extrabold text-[#172033] mt-1">{selected.title}</h2>
              <p className="text-xs text-slate-500">
                Category: {selected.category} • Current Version: {selected.version} • Updated {selected.updatedAt}
              </p>
            </div>
            <button
              onClick={() => handleUploadRevision(selected.id)}
              className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-[#172033] transition"
            >
              + Upload Revision
            </button>
          </div>

          {/* Workflow State Strip */}
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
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
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      isCurrent
                        ? 'bg-[#635BFF] text-white border-[#635BFF]'
                        : permitted
                        ? 'bg-white border-slate-200 text-slate-700 hover:border-[#635BFF]'
                        : 'bg-slate-50 border-slate-100 text-slate-300 cursor-not-allowed'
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
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <History size={14} /> Preserved Version History ({selected.versions.length})
            </h3>
            <div className="space-y-2">
              {selected.versions.map((v) => (
                <div key={v.version} className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                  <div>
                    <span className="font-mono font-bold text-[#635BFF] mr-2">{v.version}</span>
                    <span className="text-slate-700 font-medium">{v.note}</span>
                  </div>
                  <span className="text-[11px] text-slate-400 shrink-0">{v.size} • {v.uploadedAt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Structured Feedback */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <MessageSquare size={14} /> Structured Supervisor & Examiner Feedback ({selected.feedback.length})
            </h3>

            {canReview && (
              <form onSubmit={handleAddFeedback} className="p-3.5 rounded-xl bg-indigo-50/50 border border-indigo-200 space-y-2">
                <textarea
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  rows={2}
                  placeholder="Write review feedback or requested revisions..."
                  className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <input
                    value={reviewScore}
                    onChange={(e) => setReviewScore(e.target.value)}
                    placeholder="Optional score (e.g. 18 / 20)"
                    className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs w-44"
                  />
                  <button type="submit" className="px-4 py-1.5 rounded-xl bg-[#635BFF] text-white text-xs font-bold">
                    Post Review Feedback
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-2.5">
              {selected.feedback.length === 0 ? (
                <p className="text-xs text-slate-400 italic">No supervisor comments recorded yet for this submission.</p>
              ) : (
                selected.feedback.map((fb, i) => (
                  <div key={i} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-[#172033]">{fb.reviewer}</span>
                      <div className="flex items-center gap-2">
                        {fb.score && <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-bold">{fb.score}</span>}
                        <span className="text-[11px] text-slate-400">{fb.timestamp}</span>
                      </div>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{fb.comment}</p>
                    {fb.studentResponse ? (
                      <div className="p-2.5 rounded-lg bg-white border border-slate-200 text-slate-600">
                        <strong className="text-[#635BFF]">Student Response:</strong> {fb.studentResponse}
                      </div>
                    ) : (
                      role === 'student' && (
                        <div className="flex gap-2 pt-1">
                          <input
                            value={studentReply}
                            onChange={(e) => setStudentReply(e.target.value)}
                            placeholder="Reply to supervisor note..."
                            className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs"
                          />
                          <button
                            onClick={() => handleStudentReply(selected.id, i)}
                            className="px-3 py-1 rounded-lg bg-[#080D1C] text-white text-[11px] font-bold"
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
