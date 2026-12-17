import { Routes, Route, useNavigate, Navigate, useLocation, Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Bell, Menu, X, LogOut, Command, Plus, ShieldCheck, Presentation, Compass, ShieldAlert,
} from 'lucide-react';
import { useAuth } from '@/store/auth';
import { useCommandPalette } from '@/store/command';
import { NAV_FOR_ROLE, iconFor } from '@/data/nav';
import { ROLES } from '@/data/roles';
import { apiRequest } from '@/lib/apiClient';
import { getApiScopeSlug, getDashboardBasePath, ROUTE_SEGMENT_TO_ROLE } from '@/lib/rbac';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CommandPalette } from '@/components/CommandPalette';
import { AIAssistantWidget } from '@/components/AIAssistantWidget';
import { ProjectSphereLogo } from '@/components/ProjectSphereLogo';
import { ProductTourModal } from '@/components/ProductTourModal';
import { Badge } from '@/components/ui';
import { OverviewPage } from '@/pages/dashboard/OverviewPage';
import { AgentsPage } from '@/pages/dashboard/AgentsPage';
import { KanbanPage } from '@/pages/dashboard/KanbanPage';
import { AnalyticsPage } from '@/pages/dashboard/AnalyticsPage';
import { CalendarPage } from '@/pages/dashboard/CalendarPage';
import { LeaderboardPage } from '@/pages/dashboard/LeaderboardPage';
import { MessagesPage } from '@/pages/dashboard/MessagesPage';
import { ResearchGapPage } from '@/pages/dashboard/ResearchGapPage';
import { SecurityAuthPage } from '@/pages/dashboard/SecurityAuthPage';
import { StudentsMonitorPage } from '@/pages/dashboard/StudentsMonitorPage';
import IntelligenceLabPage from '@/pages/dashboard/IntelligenceLabPage';
import DocumentsPage from '@/pages/dashboard/DocumentsPage';
import {
  ProjectsPage,
  ApprovalsPage,
  GitHubIntegrationPage,
  ExaminerReviewsPage,
  AIVivaPage,
  UsersAdminPage,
  DepartmentsPage,
  FacultyWorkloadPage,
  TalentPoolPage,
  InternsPage,
  SettingsPage,
} from '@/pages/dashboard/RoleModulesPages';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import { notifications } from '@/data/dashboard';

export function DashboardLayout({ routeSegment }: { routeSegment?: string }) {
  const { user, role, backendRole, hydrated, logout, accessDeniedMessage, clearAccessDenied, triggerAccessDenied } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [tourOpen, setTourOpen] = useState(false);

  const expectedRoleForRoute = routeSegment ? ROUTE_SEGMENT_TO_ROLE[routeSegment] : undefined;
  const userBasePath = getDashboardBasePath(role);

  useEffect(() => {
    if (!hydrated || !user || !role) return;

    // Strict RBAC route check + live backend 403 verification when a user hits an unauthorized role dashboard URL
    if (expectedRoleForRoute && expectedRoleForRoute !== role) {
      const targetScope = routeSegment || 'unknown';
      apiRequest(`/api/roles/${targetScope}`).finally(() => {
        triggerAccessDenied(
          `403 Forbidden: Your account (${backendRole ?? role.toUpperCase()}) is not permitted to access /${targetScope}/dashboard. Redirected to ${userBasePath}.`,
          location.pathname
        );
        navigate(userBasePath, { replace: true });
      });
    } else {
      // Verify current dashboard scope against backend RBAC
      apiRequest(`/api/roles/${getApiScopeSlug(role)}`).catch(() => {});
    }
  }, [hydrated, user, role, backendRole, expectedRoleForRoute, routeSegment, userBasePath, location.pathname, navigate, triggerAccessDenied]);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-app flex items-center justify-center text-sm text-app-muted">
        Verifying authenticated session with ProjectSphere server...
      </div>
    );
  }

  if (!user || !role) return <Navigate to="/auth" replace />;

  if (expectedRoleForRoute && expectedRoleForRoute !== role) {
    return null;
  }

  const nav = NAV_FOR_ROLE[role];
  const allowedNavIds = new Set(nav.map((n) => n.id));
  const escapedBase = userBasePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const currentPath = location.pathname.replace(new RegExp(`^${escapedBase}/?`), '') || 'overview';
  const activeNav = nav.find((n) => n.id === currentPath) || nav[0];

  const titles: Record<string, string> = {
    overview: 'Overview', projects: 'Projects', agents: 'AI Agents', kanban: 'Kanban Board',
    analytics: 'Analytics', calendar: 'Calendar', leaderboard: 'Leaderboard', github: 'GitHub',
    messages: 'Messages', students: 'Students', approvals: 'Approvals', departments: 'Departments',
    users: 'Users & RBAC', logs: 'Security & Audit Logs', talent: 'Talent Pool', interns: 'Interns', faculty: 'Faculty',
    reviews: 'Reviews', viva: 'AI Viva', settings: 'Settings',
    'research-gap': 'Research Gap Analyzer',
    onboarding: 'Project Registration',
    intelligence: 'Intelligence Lab',
    documents: 'Documents & Feedback',
    presentation: 'Examiner Presentation Mode',
  };

  const handleLogout = async () => {
    await logout();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-screen bg-app text-app-text">
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div className="fixed inset-0 bg-black/40 z-30 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>

      <aside className={`fixed top-0 left-0 z-40 h-screen w-64 bg-app-surface border-r border-app-border flex flex-col transition-transform lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="h-16 flex items-center gap-2.5 px-4 border-b border-app-border shrink-0">
          <Link to="/" title="Back to Home Page" className="flex items-center hover:opacity-90 transition-opacity min-w-0">
            <ProjectSphereLogo variant="dashboard" animated />
          </Link>
          <button className="ml-auto lg:hidden text-app-muted" onClick={() => setSidebarOpen(false)}><X size={18} /></button>
        </div>

        {/* Verified Authenticated Identity Card (Zero Role Switcher) */}
        <div className="p-3 border-b border-app-border">
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-app-surface-2 border border-app-border">
            <img src={user.avatar} alt={user.name} className="h-8 w-8 rounded-md object-cover shrink-0" />
            <div className="flex-1 text-left min-w-0">
              <div className="text-sm font-medium text-app-text truncate">{user.name}</div>
              <div className="text-[11px] text-brand-primary font-semibold truncate">
                {ROLES.find((r) => r.id === role)?.label} · Verified
              </div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-2.5 scrollbar-none space-y-0.5">
          {nav.map((item) => {
            const Icon = iconFor(item.icon);
            const active = currentPath === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'presentation') {
                    navigate('/presentation');
                  } else {
                    navigate(item.id === 'overview' ? userBasePath : `${userBasePath}/${item.id}`);
                  }
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors ${
                  active
                    ? 'bg-app-surface-2 text-app-text border border-app-border font-semibold'
                    : 'text-app-muted hover:bg-app-surface-2/60 hover:text-app-text border border-transparent'
                }`}
              >
                <Icon size={16} className={active ? 'text-brand-primary' : ''} />
                <span className="flex-1 text-left">{item.label}</span>
                {item.badge && <Badge color={active ? 'sky' : 'slate'}>{item.badge}</Badge>}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-app-border space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-app-border bg-app-surface-2 text-app-muted text-xs font-semibold hover:text-red-600 hover:border-red-600/30 transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 h-16 glass border-b border-app-border flex items-center gap-3 px-4 sm:px-6">
          <button className="lg:hidden text-app-muted" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <Link to="/" className="lg:hidden flex items-center shrink-0" title="Go to Home Page">
            <ProjectSphereLogo variant="navbar" animated />
          </Link>
          <div className="hidden lg:block">
            <div className="text-[10px] uppercase tracking-wider text-app-subtle font-semibold">
              <Link to="/" className="hover:text-brand-primary transition-colors">ProjectSphere</Link> /{' '}
              <span className="uppercase text-brand-primary">{backendRole ?? role}</span>
            </div>
            <h1 className="text-base font-semibold font-display text-app-text leading-tight">{titles[currentPath] ?? activeNav.label}</h1>
          </div>

          <button onClick={() => useCommandPalette.getState().toggle()} className="ml-auto hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-app-surface-2 border border-app-border text-sm text-app-subtle hover:text-app-muted hover:border-app-border-strong transition-colors w-44 xl:w-56">
            <Search size={15} /> Search... <kbd className="ml-auto flex items-center gap-0.5 text-[10px] border border-app-border rounded px-1 py-0.5"><Command size={10} />K</kbd>
          </button>
          <div className="sm:hidden ml-auto" />
          <button onClick={() => useCommandPalette.getState().toggle()} className="sm:hidden h-9 w-9 rounded-xl border border-app-border bg-app-surface flex items-center justify-center text-app-muted"><Search size={16} /></button>
          <button
            onClick={() => setTourOpen(true)}
            title="Take Guided Product Tour"
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface text-app-text text-xs font-medium hover:bg-app-surface-2 transition-colors"
          >
            <Compass size={14} className="text-brand-primary" /> Tour
          </button>
          <button
            onClick={() => navigate('/presentation')}
            title="Open Examiner Presentation Mode"
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-app-border bg-app-surface text-app-text text-xs font-medium hover:border-brand-primary/50 transition-colors"
          >
            <Presentation size={14} className="text-brand-primary" /> Examiner Mode
          </button>
          {allowedNavIds.has('logs') && (
            <button
              onClick={() => navigate(`${userBasePath}/logs`)}
              title="Inspect Server RBAC & Audit Logs"
              className="hidden xl:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-emerald-600/30 bg-emerald-600/10 text-emerald-700 dark:text-emerald-400 text-xs font-medium hover:bg-emerald-600/15 transition-colors"
            >
              <ShieldCheck size={14} /> RBAC Audit
            </button>
          )}
          <ThemeToggle />
          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="h-9 w-9 rounded-lg border border-app-border bg-app-surface flex items-center justify-center text-app-muted hover:text-app-text relative">
              <Bell size={16} />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-brand-accent ring-2 ring-app-surface" />
            </button>
            <AnimatePresence>
              {notifOpen && (
                <motion.div initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}
                  className="absolute right-0 top-full mt-2 w-80 bg-app-surface border border-app-border rounded-xl shadow-float p-2 z-30">
                  <div className="flex items-center justify-between px-3 py-2">
                    <span className="text-sm font-semibold text-app-text">Notifications</span>
                    <Badge color="sky">{notifications.length} new</Badge>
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
          {role === 'student' && (
            <button
              onClick={() => navigate(`${userBasePath}/onboarding`)}
              title="Register New Project"
              className="h-9 w-9 rounded-lg bg-brand-primary hover:bg-brand-600 text-white flex items-center justify-center transition-colors"
            >
              <Plus size={16} />
            </button>
          )}
        </header>

        <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-5">
          {accessDeniedMessage && (
            <div className="rounded-2xl border border-rose-500/35 bg-rose-500/10 p-4 flex items-start justify-between gap-3 text-xs text-rose-500">
              <div className="flex items-start gap-2.5">
                <ShieldAlert size={18} className="shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold">Access Denied — Strict RBAC Enforcement</div>
                  <div className="mt-0.5">{accessDeniedMessage}</div>
                </div>
              </div>
              <button onClick={clearAccessDenied} className="p-1 hover:bg-rose-500/10 rounded-lg shrink-0">
                <X size={14} />
              </button>
            </div>
          )}

          <Routes>
            <Route index element={<OverviewPage />} />
            {allowedNavIds.has('agents') && <Route path="agents" element={<AgentsPage />} />}
            {allowedNavIds.has('kanban') && <Route path="kanban" element={<KanbanPage />} />}
            {allowedNavIds.has('analytics') && <Route path="analytics" element={<AnalyticsPage />} />}
            {allowedNavIds.has('calendar') && <Route path="calendar" element={<CalendarPage />} />}
            {allowedNavIds.has('leaderboard') && <Route path="leaderboard" element={<LeaderboardPage />} />}
            {allowedNavIds.has('messages') && <Route path="messages" element={<MessagesPage />} />}
            {allowedNavIds.has('research-gap') && <Route path="research-gap" element={<ResearchGapPage />} />}
            {allowedNavIds.has('intelligence') && <Route path="intelligence" element={<IntelligenceLabPage />} />}
            {allowedNavIds.has('documents') && <Route path="documents" element={<DocumentsPage />} />}
            {allowedNavIds.has('presentation') && <Route path="presentation" element={<Navigate to="/presentation" replace />} />}
            {allowedNavIds.has('onboarding') && <Route path="onboarding" element={<OnboardingPage />} />}
            {allowedNavIds.has('github') && <Route path="github" element={<GitHubIntegrationPage />} />}
            {allowedNavIds.has('projects') && <Route path="projects" element={<ProjectsPage />} />}
            {allowedNavIds.has('students') && <Route path="students" element={<StudentsMonitorPage />} />}
            {allowedNavIds.has('approvals') && <Route path="approvals" element={<ApprovalsPage />} />}
            {allowedNavIds.has('departments') && <Route path="departments" element={<DepartmentsPage />} />}
            {allowedNavIds.has('users') && <Route path="users" element={<UsersAdminPage />} />}
            {allowedNavIds.has('logs') && <Route path="logs" element={<SecurityAuthPage />} />}
            {allowedNavIds.has('talent') && <Route path="talent" element={<TalentPoolPage />} />}
            {allowedNavIds.has('interns') && <Route path="interns" element={<InternsPage />} />}
            {allowedNavIds.has('faculty') && <Route path="faculty" element={<FacultyWorkloadPage />} />}
            {allowedNavIds.has('reviews') && <Route path="reviews" element={<ExaminerReviewsPage />} />}
            {allowedNavIds.has('viva') && <Route path="viva" element={<AIVivaPage />} />}
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to={userBasePath} replace />} />
          </Routes>
        </main>
      </div>

      <CommandPalette />
      <AIAssistantWidget />
      <ProductTourModal open={tourOpen} onClose={() => setTourOpen(false)} />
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
