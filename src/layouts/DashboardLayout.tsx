import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Search, Bell, Menu, X, LogOut, ChevronDown, Command, Plus, ShieldCheck } from 'lucide-react';
import { useAuth } from '@/store/auth';
import { useCommandPalette } from '@/store/command';
import { NAV_FOR_ROLE, iconFor } from '@/data/nav';
import { ROLES } from '@/data/roles';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CommandPalette } from '@/components/CommandPalette';
import { AIAssistantWidget } from '@/components/AIAssistantWidget';
import { Badge } from '@/components/ui';
import { OverviewPage } from '@/pages/dashboard/OverviewPage';
import { AgentsPage } from '@/pages/dashboard/AgentsPage';
import { KanbanPage } from '@/pages/dashboard/KanbanPage';
import { AnalyticsPage } from '@/pages/dashboard/AnalyticsPage';
import { CalendarPage } from '@/pages/dashboard/CalendarPage';
import { LeaderboardPage } from '@/pages/dashboard/LeaderboardPage';
import { MessagesPage } from '@/pages/dashboard/MessagesPage';
import { PlaceholderPage } from '@/pages/dashboard/PlaceholderPage';
import { ResearchGapPage } from '@/pages/dashboard/ResearchGapPage';
import { SecurityAuthPage } from '@/pages/dashboard/SecurityAuthPage';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import { notifications } from '@/data/dashboard';

export function DashboardLayout() {
  const { user, role, logout, switchRole } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [roleMenuOpen, setRoleMenuOpen] = useState(false);

  if (!user || !role) return <Navigate to="/auth" replace />;

  const nav = NAV_FOR_ROLE[role];
  const currentPath = location.pathname.replace('/app/', '') || 'overview';
  const activeNav = nav.find((n) => n.id === currentPath) || nav[0];

  const titles: Record<string, string> = {
    overview: 'Overview', projects: 'Projects', agents: 'AI Agents', kanban: 'Kanban Board',
    analytics: 'Analytics', calendar: 'Calendar', leaderboard: 'Leaderboard', github: 'GitHub',
    messages: 'Messages', students: 'Students', approvals: 'Approvals', departments: 'Departments',
    users: 'Users', logs: 'System Logs', talent: 'Talent Pool', interns: 'Interns', faculty: 'Faculty',
    reviews: 'Reviews', viva: 'AI Viva', settings: 'Settings',
    'research-gap': 'Research Gap Analyzer',
    onboarding: 'Project Registration',
  };

  return (
    <div className="min-h-screen bg-app text-app-text">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div className="fixed inset-0 bg-black/40 z-30 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>

      <aside className={`fixed top-0 left-0 z-40 h-screen w-64 bg-app-surface border-r border-app-border flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center gap-2.5 px-5 border-b border-app-border shrink-0">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center text-white shadow-glow"><Sparkles size={16} /></div>
          <span className="font-display font-bold text-[15px] tracking-tight">ProjectSphere <span className="gradient-text">AI</span></span>
          <button className="ml-auto lg:hidden text-app-muted" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        {/* Role selector */}
        <div className="p-3 relative">
          <button onClick={() => setRoleMenuOpen(!roleMenuOpen)} className="w-full flex items-center gap-2.5 p-2 rounded-xl bg-app-surface-2 border border-app-border hover:border-app-border-strong transition-colors">
            <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-lg object-cover" />
            <div className="flex-1 text-left min-w-0">
              <div className="text-sm font-medium text-app-text truncate">{user.name}</div>
              <div className="text-[11px] text-app-subtle truncate">{ROLES.find((r) => r.id === role)?.label}</div>
            </div>
            <ChevronDown size={15} className="text-app-subtle" />
          </button>
          <AnimatePresence>
            {roleMenuOpen && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute left-3 right-3 top-full mt-1 bg-app-surface border border-app-border rounded-xl shadow-float p-1.5 z-10">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-app-subtle px-2 py-1.5">Switch role (demo)</div>
                {ROLES.map((r) => (
                  <button key={r.id} onClick={() => { switchRole(r.id); setRoleMenuOpen(false); navigate('/app'); }}
                    className={`w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm transition-colors ${r.id === role ? 'bg-brand-primary/10 text-brand-primary' : 'text-app-muted hover:bg-app-surface-2 hover:text-app-text'}`}>
                    {r.label}
                  </button>
                ))}
                <div className="h-px bg-app-border my-1.5" />
                <button onClick={() => { logout(); navigate('/'); }} className="w-full flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-rose-500 hover:bg-rose-500/10 transition-colors">
                  <LogOut size={15} /> Sign out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2 scrollbar-none">
          {nav.map((item) => {
            const Icon = iconFor(item.icon);
            const active = currentPath === item.id;
            return (
              <button key={item.id} onClick={() => { navigate(`/app/${item.id === 'overview' ? '' : item.id}`); setSidebarOpen(false); }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5 ${active ? 'bg-brand-primary/10 text-brand-primary' : 'text-app-muted hover:bg-app-surface-2 hover:text-app-text'}`}>
                <Icon size={18} className={active ? 'text-brand-primary' : ''} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && <Badge color={active ? 'emerald' : 'slate'}>{item.badge}</Badge>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-app-border">
          <div className="rounded-xl bg-gradient-to-br from-brand-primary/10 to-brand-accent/10 border border-brand-primary/20 p-3.5">
            <div className="flex items-center gap-2 text-sm font-semibold text-app-text">
              <Sparkles size={15} className="text-brand-primary" /> AI Credits
            </div>
            <div className="text-[11px] text-app-subtle mt-1">8,420 / 10,000 used</div>
            <div className="h-1.5 bg-app-border rounded-full mt-2 overflow-hidden">
              <div className="h-full gradient-primary rounded-full" style={{ width: '84%' }} />
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="lg:pl-64">
        {/* Topbar */}
        <header className="sticky top-0 z-20 h-16 glass border-b border-app-border flex items-center gap-3 px-4 sm:px-6">
          <button className="lg:hidden text-app-muted" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="hidden sm:block">
            <h1 className="text-base font-semibold font-display text-app-text">{titles[currentPath] ?? activeNav.label}</h1>
          </div>
          <button onClick={() => useCommandPalette.getState().toggle()} className="ml-auto hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-app-surface-2 border border-app-border text-sm text-app-subtle hover:text-app-muted hover:border-app-border-strong transition-colors w-56">
            <Search size={15} /> Search... <kbd className="ml-auto flex items-center gap-0.5 text-[10px] border border-app-border rounded px-1 py-0.5"><Command size={10} />K</kbd>
          </button>
          <div className="sm:hidden ml-auto" />
          <button onClick={() => useCommandPalette.getState().toggle()} className="sm:hidden h-9 w-9 rounded-xl border border-app-border bg-app-surface flex items-center justify-center text-app-muted"><Search size={16} /></button>
          <button
            onClick={() => navigate('/app/logs')}
            title="Inspect Live JWT Session, RBAC Matrix & Auth Logs"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-500 text-xs font-medium hover:bg-emerald-500/15 transition-colors"
          >
            <ShieldCheck size={14} /> Auth / JWT
          </button>
          <ThemeToggle />
          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="h-9 w-9 rounded-xl border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text relative">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-app-surface" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-app-surface border border-app-border rounded-2xl shadow-float p-2 z-30">
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-sm font-semibold text-app-text">Notifications</span>
                    <Badge color="emerald">{notifications.length} new</Badge>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((n) => (
                      <div key={n.id} className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-app-surface-2 transition-colors">
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${notifColorBg(n.color)}`}>
                          {(() => { const Ic = iconFor(n.icon); return <Ic size={15} className={notifColorText(n.color)} />; })()}
                        </div>
                        <div className="min-w-0">
                          <div className="text-[13px] text-app-text leading-snug">{n.text}</div>
                          <div className="text-[11px] text-app-subtle mt-0.5">{n.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button className="h-9 w-9 rounded-xl gradient-primary text-white flex items-center justify-center shadow-glow hover:opacity-90 transition-opacity">
            <Plus size={16} />
          </button>
        </header>

        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          <Routes>
            <Route index element={<OverviewPage />} />
            <Route path="agents" element={<AgentsPage />} />
            <Route path="kanban" element={<KanbanPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="leaderboard" element={<LeaderboardPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="research-gap" element={<ResearchGapPage />} />
            <Route path="onboarding" element={<OnboardingPage />} />
            <Route path="github" element={<PlaceholderPage title="GitHub Integration" subtitle="Repository linking, commit analytics, PRs, branches, contribution graphs, and AI code review." icon="GitBranch" />} />
            <Route path="projects" element={<PlaceholderPage title="Projects" subtitle="All your projects with progress, milestones, and AI insights." icon="FolderKanban" />} />
            <Route path="students" element={<PlaceholderPage title="Students" subtitle="Monitor all assigned students with real-time progress and risk alerts." icon="GraduationCap" />} />
            <Route path="approvals" element={<PlaceholderPage title="Approvals" subtitle="Review and approve project proposals, synopses, and documents." icon="ClipboardList" />} />
            <Route path="departments" element={<PlaceholderPage title="Departments" subtitle="Manage departments, faculty allocation, and analytics." icon="Building2" />} />
            <Route path="users" element={<PlaceholderPage title="Users" subtitle="Manage all platform users, roles, and permissions." icon="Users" />} />
            <Route path="logs" element={<SecurityAuthPage />} />
            <Route path="talent" element={<PlaceholderPage title="Talent Pool" subtitle="Browse verified student profiles with innovation and skill scores." icon="GraduationCap" />} />
            <Route path="interns" element={<PlaceholderPage title="Interns" subtitle="Monitor interns, assign mentors, and track progress." icon="GraduationCap" />} />
            <Route path="faculty" element={<PlaceholderPage title="Faculty" subtitle="Faculty workload, performance, and project assignments." icon="Users" />} />
            <Route path="reviews" element={<PlaceholderPage title="Reviews" subtitle="Document reviews, evaluation panel, and feedback." icon="ClipboardList" />} />
            <Route path="viva" element={<PlaceholderPage title="AI Viva Examiner" subtitle="Voice-based adaptive viva with confidence and knowledge scoring." icon="Mic" />} />
            <Route path="settings" element={<PlaceholderPage title="Settings" subtitle="Profile, theme, notifications, privacy, language, and integrations." icon="Settings" />} />
            <Route path="*" element={<Navigate to="/app" replace />} />
          </Routes>
        </main>
      </div>

      <CommandPalette />
      <AIAssistantWidget />
    </div>
  );
}

function notifColorBg(c: string) {
  const m: Record<string, string> = { emerald: 'bg-emerald-500/10', amber: 'bg-amber-500/10', sky: 'bg-sky-500/10', violet: 'bg-violet-500/10' };
  return m[c] ?? 'bg-app-surface-2';
}
function notifColorText(c: string) {
  const m: Record<string, string> = { emerald: 'text-emerald-500', amber: 'text-amber-500', sky: 'text-sky-500', violet: 'text-violet-500' };
  return m[c] ?? 'text-app-muted';
}
