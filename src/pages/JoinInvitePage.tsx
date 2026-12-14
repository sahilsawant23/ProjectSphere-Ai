import { useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Users,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  UserPlus,
  Mail,
  Hash,
  Briefcase,
  ShieldCheck,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';
import { useOnboarding } from '@/features/onboarding/store';
import { useAuth } from '@/store/auth';
import { FACULTY } from '@/features/onboarding/data';
import { saveInviteJoin, getInviteRoster } from '@/lib/inviteLinks';

export function JoinInvitePage() {
  const { code = 'D17-PS26' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialMode = searchParams.get('role') === 'guide' ? 'guide' : 'member';
  const groupName = searchParams.get('group') || 'Group D-17';
  const projectTitle = searchParams.get('project') || 'ProjectSphere: AI-Powered Final Year Project Collaboration Platform';

  const [joinType, setJoinType] = useState<'member' | 'guide' | 'coGuide'>(initialMode);
  const [name, setName] = useState(initialMode === 'guide' ? 'Dr. P. R. Patil' : '');
  const [email, setEmail] = useState(initialMode === 'guide' ? 'purushottam.patil@sandipuniversity.edu.in' : '');
  const [extra, setExtra] = useState(initialMode === 'guide' ? 'Professor, SOCSE • AI & Software Engineering' : '');
  const [teamRole, setTeamRole] = useState(initialMode === 'guide' ? 'Project Guide' : 'Full-Stack Developer');
  const [joined, setJoined] = useState(false);
  const [roster, setRoster] = useState(() => getInviteRoster().filter((r) => r.code === code));

  const { addMember, setMentor, setStep } = useOnboarding();
  const { login, logEvent } = useAuth();

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim() || `${cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@sandipuniversity.edu.in`;

    if (joinType === 'member') {
      addMember({
        id: `inv_${Date.now()}`,
        name: cleanName,
        avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200',
        role: teamRole,
        contribution: 25,
        isLeader: false,
      });
      login('student');
      logEvent('SIGNUP', cleanEmail, 'student', 'success', `Joined ${groupName} (${code}) as ${teamRole} via invite link`);
    } else {
      const mentorObj = {
        ...FACULTY[0],
        id: `guide_${Date.now()}`,
        name: cleanName,
        designation: extra.trim() || 'Professor, School of Computer Sciences & Engineering',
        specialization: extra.trim() || 'Artificial Intelligence & Software Engineering',
      };
      setMentor(joinType === 'coGuide' ? 'coGuide' : 'guide', mentorObj);
      login('faculty');
      logEvent('LOGIN_SUCCESS', cleanEmail, 'faculty', 'success', `Joined ${groupName} (${code}) as ${joinType === 'coGuide' ? 'Co-Guide' : 'Project Guide'} via invite link`);
    }

    const updated = saveInviteJoin({
      id: `j_${Date.now()}`,
      code,
      joinRole: joinType,
      name: cleanName,
      email: cleanEmail,
      prnOrDesignation: extra.trim() || (joinType === 'member' ? '2301051314XX' : 'Professor, SOCSE'),
      teamRole: joinType === 'member' ? teamRole : joinType === 'coGuide' ? 'Co-Guide' : 'Project Guide',
      joinedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });
    setRoster(updated.filter((r) => r.code === code));
    setJoined(true);
  };

  return (
    <div className="min-h-screen bg-app text-app-text flex flex-col">
      <header className="border-b border-app-border px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center text-white shadow-glow">
            <Sparkles size={18} />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            ProjectSphere <span className="gradient-text">AI</span>
          </span>
        </Link>
        <ThemeToggle />
      </header>

      <main className="flex-1 flex items-center justify-center p-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-xl rounded-3xl border border-app-border bg-app-surface p-6 sm:p-8 shadow-float space-y-6"
        >
          <div className="flex items-start justify-between gap-3 flex-wrap">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                <ShieldCheck size={12} /> Verified Group Invitation • {code}
              </span>
              <h1 className="text-2xl font-bold font-display mt-3">
                {joinType === 'member' ? `Join ${groupName} as Team Member` : `Join ${groupName} as Faculty Guide`}
              </h1>
              <p className="text-sm text-app-muted mt-1">{projectTitle}</p>
            </div>
          </div>

          {/* Toggle Member vs Guide link mode */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'member', label: 'Join as Student', icon: Users },
                { id: 'guide', label: 'Join as Guide', icon: GraduationCap },
                { id: 'coGuide', label: 'Join as Co-Guide', icon: Briefcase },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => {
                  setJoinType(opt.id);
                  setJoined(false);
                  if (opt.id === 'member') {
                    setName('');
                    setEmail('');
                    setExtra('');
                    setTeamRole('Full-Stack Developer');
                  } else {
                    setName('Dr. P. R. Patil');
                    setEmail('purushottam.patil@sandipuniversity.edu.in');
                    setExtra('Professor, SOCSE');
                    setTeamRole(opt.id === 'coGuide' ? 'Co-Guide' : 'Project Guide');
                  }
                }}
                className={`p-2.5 rounded-xl border text-xs font-medium flex items-center justify-center gap-1.5 transition-colors ${
                  joinType === opt.id ? 'border-brand-primary bg-brand-primary/10 text-brand-primary' : 'border-app-border bg-app-surface-2 text-app-muted'
                }`}
              >
                <opt.icon size={14} /> {opt.label}
              </button>
            ))}
          </div>

          {!joined ? (
            <form onSubmit={handleJoin} className="space-y-3.5">
              <div>
                <label className="text-xs font-medium text-app-muted mb-1 block">
                  {joinType === 'member' ? 'Your Full Name' : 'Faculty Guide Full Name'}
                </label>
                <div className="relative">
                  <UserPlus size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={joinType === 'member' ? 'e.g. Sahil Sawant' : 'e.g. Dr. P. R. Patil'}
                    className="w-full bg-app-surface-2 border border-app-border rounded-xl pl-9 pr-3 py-2.5 text-sm text-app-text outline-none focus:border-brand-primary/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-app-muted mb-1 block">Email Address</label>
                  <div className="relative">
                    <Mail size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@sandipuniversity.edu.in"
                      className="w-full bg-app-surface-2 border border-app-border rounded-xl pl-9 pr-3 py-2.5 text-sm text-app-text outline-none focus:border-brand-primary/50"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-app-muted mb-1 block">
                    {joinType === 'member' ? 'PRN / Roll Number' : 'Designation / Department'}
                  </label>
                  <div className="relative">
                    <Hash size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-app-subtle" />
                    <input
                      value={extra}
                      onChange={(e) => setExtra(e.target.value)}
                      placeholder={joinType === 'member' ? 'e.g. 230105131390' : 'Professor, CSE'}
                      className="w-full bg-app-surface-2 border border-app-border rounded-xl pl-9 pr-3 py-2.5 text-sm text-app-text outline-none focus:border-brand-primary/50"
                    />
                  </div>
                </div>
              </div>

              {joinType === 'member' && (
                <div>
                  <label className="text-xs font-medium text-app-muted mb-1 block">Role in Project Team</label>
                  <select
                    value={teamRole}
                    onChange={(e) => setTeamRole(e.target.value)}
                    className="w-full bg-app-surface-2 border border-app-border rounded-xl px-3 py-2.5 text-sm text-app-text outline-none"
                  >
                    <option>Full-Stack Developer</option>
                    <option>AI / ML Engineer</option>
                    <option>Database & API Lead</option>
                    <option>UI/UX & QA Testing</option>
                    <option>Documentation & Research</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 gradient-primary text-white py-3 rounded-xl font-medium shadow-glow hover:opacity-90 transition-opacity"
              >
                {joinType === 'member' ? `Join ${groupName} Now` : `Accept & Join as ${joinType === 'coGuide' ? 'Co-Guide' : 'Project Guide'}`}
                <ArrowRight size={16} />
              </button>
            </form>
          ) : (
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-4">
              <div className="flex items-center gap-2.5 text-emerald-400 font-semibold">
                <CheckCircle2 size={20} />
                Successfully joined {groupName} ({code}) as {joinType === 'member' ? teamRole : joinType === 'coGuide' ? 'Co-Guide' : 'Project Guide'}!
              </div>
              <p className="text-xs text-app-muted">
                Your membership has been added to the team roster and your workspace session is ready.
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setStep(joinType === 'member' ? 1 : 2);
                    navigate('/onboarding');
                  }}
                  className="text-xs font-medium px-4 py-2 rounded-xl gradient-primary text-white shadow-glow"
                >
                  Open Group Onboarding View
                </button>
                <button
                  onClick={() => navigate(joinType === 'member' ? '/app/projects' : '/app/students')}
                  className="text-xs font-medium px-4 py-2 rounded-xl border border-app-border bg-app-surface text-app-text"
                >
                  {joinType === 'member' ? 'Go to Student Dashboard' : 'Go to Faculty Guide Monitor'}
                </button>
              </div>
            </div>
          )}

          {roster.length > 0 && (
            <div className="pt-3 border-t border-app-border space-y-2">
              <div className="text-xs font-semibold text-app-muted">Recently Joined via {code} Link</div>
              <div className="space-y-1.5">
                {roster.slice(0, 4).map((r) => (
                  <div key={r.id} className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-app-surface-2 border border-app-border">
                    <span>
                      <strong className="text-app-text">{r.name}</strong>{' '}
                      <span className="text-app-subtle">({r.teamRole})</span>
                    </span>
                    <span className="text-[11px] text-emerald-500">{r.joinedAt}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}
