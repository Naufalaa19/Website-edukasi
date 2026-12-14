import { Outlet, Navigate, useLocation } from 'react-router';
import { ScrollToTop } from './ScrollToTop';
import { AuthProvider, useAuth } from '../lib/auth';
import Consent from '../pages/Consent';
import { getReturnPath, readGoogleReturnPath } from '../lib/loginReturn';

function Gate() {
  const { user, ready, hasPretest, isAdmin } = useAuth();
  const { pathname, search, hash, state } = useLocation();
  const next = getReturnPath(state?.next);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-teal-50">
        <div className="w-10 h-10 rounded-full border-4 border-teal-200 border-t-teal-600 animate-spin" />
      </div>
    );
  }
  if (!user) return pathname === '/login' ? <Outlet /> : <Navigate to="/login" replace state={{ next: next ?? (pathname === '/pretest' ? null : pathname + search + hash) }} />;
  if (!isAdmin && !user.consentAt) return <Consent />;
  if (pathname === '/login') {
    const destination = next ?? readGoogleReturnPath();
    return <Navigate to={isAdmin || hasPretest || destination === '/admin' ? destination ?? (isAdmin ? '/admin' : '/') : '/pretest'} state={{ next: destination }} replace />;
  }
  if (!isAdmin && !hasPretest && pathname !== '/pretest' && pathname !== '/admin') return <Navigate to="/pretest" replace state={{ next: pathname + search + hash }} />;
  return <Outlet />;
}

export function RootLayout() {
  return (
    <AuthProvider>
      <ScrollToTop />
      <Gate />
    </AuthProvider>
  );
}
