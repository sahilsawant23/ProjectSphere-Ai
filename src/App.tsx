import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { LandingPage } from '@/pages/LandingPage';
import { AboutPage } from '@/pages/AboutPage';
import { AuthPage } from '@/pages/AuthPage';
import { JoinInvitePage } from '@/pages/JoinInvitePage';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { OnboardingPage } from '@/features/onboarding/OnboardingPage';
import ExaminerPresentationPage from '@/pages/dashboard/ExaminerPresentationPage';
import { useAuth } from '@/store/auth';

function ProtectedOnboarding() {
  const { user, role, logEvent } = useAuth();
  useEffect(() => {
    if (!user || !role) {
      logEvent('ROUTE_BLOCKED', 'anonymous', 'anonymous', 'error', 'Blocked unauthenticated access to /onboarding');
    }
  }, [user, role, logEvent]);
  if (!user || !role) return <Navigate to="/auth" replace />;
  return <OnboardingPage />;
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
        <Route path="/app/*" element={<DashboardLayout />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
