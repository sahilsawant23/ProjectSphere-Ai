import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FolderOpen, UploadCloud, FileText, X, Sparkles, Loader2, CheckCircle2, FileCode, Tag, Wrench, ClipboardList } from 'lucide-react';
import { useOnboarding } from '../store';
import { DOC_TYPES, AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel } from '../components';
import type { DocItem } from '../types';

export function StepDocuments() {
  const { documents, addDocument, removeDocument, analyzeDocument } = useOnboarding();
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    files.forEach((file, i) => {
      const doc: DocItem = {
        id: `doc_${Date.now()}_${i}`,
        name: file.name,
        type: guessType(file.name),
        size: formatSize(file.size),
        version: 1,
        status: 'uploaded',
      };
      addDocument(doc);
    });
  };

  const handleBrowse = (type: string) => {
    const doc: DocItem = {
      id: `doc_${Date.now()}_${type}`,
      name: `${type}-v1.pdf`,
      type,
      size: '2.4 MB',
      version: 1,
      status: 'uploaded',
    };
    addDocument(doc);
  };

  return (
    <div>
      <StepHeader icon={<FolderOpen size={20} />} title="Document Management" subtitle="Upload your project documents — AI extracts summaries, keywords, and requirements." />
      <AISuggestionPanel items={AI_SUGGESTIONS.documents} />

      {/* Drop zone */}
      <div
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        className={`mt-6 rounded-2xl border-2 border-dashed p-8 text-center transition-all ${dragOver ? 'border-brand-primary bg-brand-primary/5' : 'border-app-border bg-app-surface-2'}`}
      >
        <motion.div animate={{ y: dragOver ? -4 : 0 }} className="h-14 w-14 rounded-2xl bg-brand-primary/10 flex items-center justify-center mx-auto mb-3">
          <UploadCloud size={26} className="text-brand-primary" />
        </motion.div>
        <h4 className="text-sm font-semibold text-app-text">Drag & drop files here</h4>
        <p className="text-[12px] text-app-subtle mt-1">PDF, DOCX, PPTX, ZIP — up to 50MB each</p>
        <button onClick={() => handleBrowse('synopsis')} className="mt-3 text-[12px] font-medium text-brand-primary border border-brand-primary/30 px-3 py-1.5 rounded-lg hover:bg-brand-primary/5 transition-colors">
          Browse files
        </button>
      </div>

      {/* Document type shortcuts */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-4">
        {DOC_TYPES.map((dt) => (
          <button
            key={dt.id}
            onClick={() => handleBrowse(dt.id)}
            className="rounded-xl border border-app-border bg-app-surface-2 p-2.5 text-center hover:border-brand-primary/30 transition-colors"
          >
            <FileText size={16} className="text-app-muted mx-auto mb-1" />
            <div className="text-[11px] font-medium text-app-text">{dt.label}</div>
            {dt.required && <div className="text-[9px] text-rose-500 mt-0.5">Required</div>}
          </button>
        ))}
      </div>

      {/* Uploaded documents */}
      <AnimatePresence>
        {documents.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
            <h4 className="text-[13px] font-semibold text-app-text mb-3">Uploaded Documents ({documents.length})</h4>
            <div className="space-y-3">
              {documents.map((doc) => (
                <DocRow key={doc.id} doc={doc} onRemove={() => removeDocument(doc.id)} onAnalyze={() => analyzeDocument(doc.id)} />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DocRow({ doc, onRemove, onAnalyze }: { doc: DocItem; onRemove: () => void; onAnalyze: () => void }) {
  return (
    <motion.div layout initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-xl bg-app-surface flex items-center justify-center shrink-0">
          <FileText size={18} className="text-app-muted" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-app-text truncate">{doc.name}</span>
            <span className="text-[10px] text-app-subtle bg-app-surface border border-app-border px-1.5 py-0.5 rounded">v{doc.version}</span>
          </div>
          <div className="text-[11px] text-app-subtle mt-0.5">{doc.size} · {doc.type}</div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {doc.status === 'uploaded' && (
            <button onClick={onAnalyze} className="text-[12px] font-medium text-brand-primary border border-brand-primary/30 px-2.5 py-1.5 rounded-lg hover:bg-brand-primary/5 transition-colors flex items-center gap-1.5">
              <Sparkles size={12} /> Analyze
            </button>
          )}
          {doc.status === 'analyzing' && <span className="flex items-center gap-1.5 text-[12px] text-app-subtle"><Loader2 size={13} className="animate-spin" /> Analyzing...</span>}
          {doc.status === 'analyzed' && <span className="flex items-center gap-1.5 text-[12px] text-emerald-500"><CheckCircle2 size={13} /> Analyzed</span>}
          <button onClick={onRemove} className="text-app-subtle hover:text-rose-500 transition-colors"><X size={16} /></button>
        </div>
      </div>

      {/* AI analysis result */}
      <AnimatePresence>
        {doc.status === 'analyzed' && doc.summary && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-3 pt-3 border-t border-app-border space-y-3">
              <div className="flex items-start gap-2">
                <FileCode size={14} className="text-brand-primary mt-0.5 shrink-0" />
                <div>
                  <div className="text-[11px] font-semibold text-app-text mb-1">Summary</div>
                  <p className="text-[12px] text-app-muted leading-relaxed">{doc.summary}</p>
                </div>
              </div>
              {doc.keywords && (
                <div className="flex items-start gap-2">
                  <Tag size={14} className="text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold text-app-text mb-1">Keywords</div>
                    <div className="flex flex-wrap gap-1">
                      {doc.keywords.map((k) => <span key={k} className="text-[10px] px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-500 border border-sky-500/20">{k}</span>)}
                    </div>
                  </div>
                </div>
              )}
              {doc.techStack && (
                <div className="flex items-start gap-2">
                  <Wrench size={14} className="text-amber-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold text-app-text mb-1">Tech Stack Detected</div>
                    <div className="flex flex-wrap gap-1">
                      {doc.techStack.map((t) => <span key={t} className="text-[10px] px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-500 border border-amber-500/20">{t}</span>)}
                    </div>
                  </div>
                </div>
              )}
              {doc.requirements && (
                <div className="flex items-start gap-2">
                  <ClipboardList size={14} className="text-violet-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-semibold text-app-text mb-1">Requirements Extracted</div>
                    <ul className="space-y-0.5">
                      {doc.requirements.map((r) => <li key={r} className="text-[12px] text-app-muted flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-violet-500" /> {r}</li>)}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function guessType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('synop')) return 'Synopsis';
  if (lower.includes('prop')) return 'Proposal';
  if (lower.includes('srs')) return 'SRS';
  if (lower.includes('pres') || lower.includes('ppt')) return 'Presentation';
  if (lower.includes('arch') || lower.includes('diag')) return 'Architecture';
  if (lower.includes('paper') || lower.includes('research')) return 'Research Papers';
  if (lower.endsWith('.zip')) return 'Archive';
  return 'Document';
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
