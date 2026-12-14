import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';
import { LandingPage } from '@/pages/LandingPage';
import { AboutPage } from '@/pages/AboutPage';
import { AuthPage } from '@/pages/AuthPage';
import { JoinInvitePage } from '@/pages/JoinInvitePage';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import ExaminerPresentationPage from '@/pages/dashboard/ExaminerPresentationPage';
import { useAuth } from '@/store/auth';
import { getDashboardBasePath } from '@/lib/rbac';

function ProtectedOnboarding() {
  const { user, role, hydrated, logEvent } = useAuth();
  useEffect(() => {
    if (hydrated && (!user || !role)) {
      logEvent('ROUTE_BLOCKED', 'anonymous', 'anonymous', 'error', 'Blocked unauthenticated access to /onboarding');
    }
  }, [hydrated, user, role, logEvent]);

  if (!hydrated) {
    return (
      <div className="min-h-screen bg-app flex items-center justify-center text-sm text-app-muted">
        Verifying authenticated session...
      </div>
    );
  }
  if (!user || !role) return <Navigate to="/auth" replace />;
  return <OnboardingPage />;
}

function LegacyAppRedirect() {
  const { user, role, hydrated } = useAuth();
  const location = useLocation();
  if (!hydrated) return null;
  if (!user || !role) return <Navigate to="/auth" replace />;
  const subPath = location.pathname.replace(/^\/app\/?/, '');
  const base = getDashboardBasePath(role);
  return <Navigate to={subPath ? `${base}/${subPath}` : base} replace />;
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/presentation" element={<ExaminerPresentationPage />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/join" element={<JoinInvitePage />} />
        <Route path="/join/:code" element={<JoinInvitePage />} />
        <Route path="/onboarding" element={<ProtectedOnboarding />} />

        {/* Strictly role-partitioned dashboard routes */}
        <Route path="/student/dashboard/*" element={<DashboardLayout routeSegment="student" />} />
        <Route path="/guide/dashboard/*" element={<DashboardLayout routeSegment="guide" />} />
        <Route path="/hod/dashboard/*" element={<DashboardLayout routeSegment="hod" />} />
        <Route path="/admin/dashboard/*" element={<DashboardLayout routeSegment="admin" />} />
        <Route path="/industry/dashboard/*" element={<DashboardLayout routeSegment="industry" />} />
        <Route path="/recruiter/dashboard/*" element={<DashboardLayout routeSegment="recruiter" />} />
        <Route path="/examiner/dashboard/*" element={<DashboardLayout routeSegment="examiner" />} />

        {/* Legacy /app redirects safely into authenticated user's own role dashboard */}
        <Route path="/app/*" element={<LegacyAppRedirect />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const hydrateSession = useAuth((s) => s.hydrateSession);

  useEffect(() => {
    hydrateSession();
  }, [hydrateSession]);

  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
