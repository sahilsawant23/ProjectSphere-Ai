import { motion, AnimatePresence } from 'framer-motion';
import { Github, Star, GitFork, GitCommit, Users, Activity, Link2, CheckCircle2, ExternalLink, GitBranch, Heart } from 'lucide-react';
import { useOnboarding } from '../store';
import { AI_SUGGESTIONS } from '../data';
import { StepHeader, AISuggestionPanel, TextField } from '../components';

export function StepGithub() {
  const { github, connectGithub, setGithubField } = useOnboarding();

  return (
    <div>
      <StepHeader icon={<Github size={20} />} title="GitHub Integration" subtitle="Connect your repository for live analytics, commit tracking, and AI code review." />
      <AISuggestionPanel items={AI_SUGGESTIONS.github} />

      {!github.connected ? (
        <div className="mt-6 space-y-5">
          {/* Connect button */}
          <div className="rounded-2xl border border-app-border bg-app-surface-2 p-8 text-center">
            <div className="h-16 w-16 rounded-2xl bg-app-surface flex items-center justify-center mx-auto mb-4 border border-app-border">
              <Github size={28} className="text-app-text" />
            </div>
            <h4 className="text-sm font-semibold text-app-text">Connect your GitHub repository</h4>
            <p className="text-[12px] text-app-subtle mt-1 max-w-sm mx-auto">Authenticate with GitHub to sync your repo, unlock live commit analytics, and enable AI code review.</p>
            <button
              onClick={connectGithub}
              className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-white bg-slate-900 dark:bg-slate-100 dark:text-slate-900 px-5 py-2.5 rounded-xl hover:opacity-90 transition-opacity"
            >
              <Github size={16} /> Connect GitHub
            </button>
          </div>

          {/* Links form */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <TextField label="Repository URL" value={github.url} onChange={(v) => setGithubField('url', v)} placeholder="https://github.com/user/repo" icon={<Github size={13} className="text-app-subtle" />} />
            <TextField label="Branch" value={github.branch} onChange={(v) => setGithubField('branch', v)} placeholder="main" icon={<GitBranch size={13} className="text-app-subtle" />} />
            <TextField label="Live Demo URL" value={github.liveDemoUrl} onChange={(v) => setGithubField('liveDemoUrl', v)} placeholder="https://your-demo.vercel.app" icon={<Link2 size={13} className="text-app-subtle" />} />
            <TextField label="Figma Link" value={github.figmaLink} onChange={(v) => setGithubField('figmaLink', v)} placeholder="https://figma.com/file/..." icon={<Link2 size={13} className="text-app-subtle" />} />
            <TextField label="Documentation Link" value={github.docsLink} onChange={(v) => setGithubField('docsLink', v)} placeholder="https://docs.your-project.dev" icon={<Link2 size={13} className="text-app-subtle" />} />
          </div>
        </div>
      ) : (
        <ConnectedRepo />
      )}
    </div>
  );
}

function ConnectedRepo() {
  const { github } = useOnboarding();

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-5">
      <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-3 flex items-center gap-2">
        <CheckCircle2 size={16} className="text-emerald-500" />
        <span className="text-[13px] font-medium text-emerald-600 dark:text-emerald-400">Repository connected successfully</span>
        <a href={github.url} target="_blank" rel="noreferrer" className="ml-auto text-[12px] text-app-muted hover:text-brand-primary flex items-center gap-1">
          View repo <ExternalLink size={12} />
        </a>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <RepoStat label="Stars" value={github.stars} icon={Star} color="amber" />
        <RepoStat label="Forks" value={github.forks} icon={GitFork} color="sky" />
        <RepoStat label="Commits" value={github.commits} icon={GitCommit} color="violet" />
        <RepoStat label="Contributors" value={github.contributors} icon={Users} color="emerald" />
      </div>

      {/* Languages */}
      <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
        <h4 className="text-[13px] font-semibold text-app-text mb-3">Languages</h4>
        <div className="flex h-2.5 rounded-full overflow-hidden mb-3">
          {github.languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ width: 0 }} animate={{ width: `${lang.pct}%` }} transition={{ duration: 0.8, delay: i * 0.1 }}
              className={langColor(lang.name)}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          {github.languages.map((lang) => (
            <span key={lang.name} className="flex items-center gap-1.5 text-[12px] text-app-muted">
              <span className={`h-2.5 w-2.5 rounded-full ${langColor(lang.name)}`} /> {lang.name} {lang.pct}%
            </span>
          ))}
        </div>
      </div>

      {/* Health + recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-[13px] font-semibold text-app-text flex items-center gap-2"><Heart size={14} className="text-rose-500" /> Repository Health</h4>
            <span className="text-lg font-bold font-display text-emerald-500">{github.health}%</span>
          </div>
          <div className="h-2.5 bg-app-surface rounded-full overflow-hidden mb-2">
            <motion.div className="h-full bg-emerald-500 rounded-full" initial={{ width: 0 }} animate={{ width: `${github.health}%` }} transition={{ duration: 1, ease: 'easeOut' }} />
          </div>
          <p className="text-[11px] text-app-subtle">Good commit frequency, active PRs, and comprehensive README. Add tests to reach 90+.</p>
        </div>

        <div className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
          <h4 className="text-[13px] font-semibold text-app-text mb-3 flex items-center gap-2"><Activity size={14} className="text-brand-primary" /> Recent Activity</h4>
          <div className="space-y-2.5">
            {github.recentActivity.map((a) => (
              <div key={a.id} className="flex items-center gap-2.5">
                <span className={`h-6 w-6 rounded-lg flex items-center justify-center shrink-0 ${activityBg(a.type)}`}>
                  {a.type === 'commit' ? <GitCommit size={12} /> : a.type === 'pr' ? <GitFork size={12} /> : <Activity size={12} />}
                </span>
                <span className="text-[12px] text-app-muted flex-1 min-w-0 truncate">{a.text}</span>
                <span className="text-[10px] text-app-subtle shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* External links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {[
          { label: 'Live Demo', url: github.liveDemoUrl },
          { label: 'Figma Design', url: github.figmaLink },
          { label: 'Documentation', url: github.docsLink },
        ].map((link) => link.url && (
          <a key={link.label} href={link.url} target="_blank" rel="noreferrer" className="rounded-xl border border-app-border bg-app-surface-2 p-3 flex items-center justify-between hover:border-brand-primary/30 transition-colors">
            <span className="text-[13px] font-medium text-app-text">{link.label}</span>
            <ExternalLink size={14} className="text-app-subtle" />
          </a>
        ))}
      </div>
    </motion.div>
  );
}

function RepoStat({ label, value, icon: Icon, color }: { label: string; value: number; icon: React.ElementType; color: string }) {
  const bg = { amber: 'bg-amber-500/10 text-amber-500', sky: 'bg-sky-500/10 text-sky-500', violet: 'bg-violet-500/10 text-violet-500', emerald: 'bg-emerald-500/10 text-emerald-500' };
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-app-border bg-app-surface-2 p-4">
      <div className={`h-9 w-9 rounded-xl flex items-center justify-center mb-2.5 ${bg[color as keyof typeof bg]}`}><Icon size={17} /></div>
      <div className="text-xl font-bold font-display text-app-text">{value}</div>
      <div className="text-[11px] text-app-subtle">{label}</div>
    </motion.div>
  );
}

function langColor(name: string) {
  const m: Record<string, string> = {
    Python: 'bg-sky-500', TypeScript: 'bg-blue-500', JavaScript: 'bg-amber-500',
    CSS: 'bg-violet-500', Docker: 'bg-sky-400', Go: 'bg-cyan-500', HTML: 'bg-orange-500',
  };
  return m[name] ?? 'bg-app-subtle';
}

function activityBg(type: string) {
  const m: Record<string, string> = { commit: 'bg-violet-500/10 text-violet-500', pr: 'bg-sky-500/10 text-sky-500', issue: 'bg-amber-500/10 text-amber-500' };
  return m[type] ?? 'bg-app-surface text-app-muted';
}
