import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { SignInPage } from './pages/SignInPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import { SuperAdminLoginPage } from './pages/SuperAdminLoginPage';
import { SuperAdminDashboardPage } from './pages/SuperAdminDashboardPage';
import './App.css';

type Page =
  | 'home'
  | 'signin'
  | 'register'
  | 'register-student'
  | 'register-teacher'
  | 'dashboard-student'
  | 'dashboard-teacher'
  | 'super-admin-login'
  | 'super-admin-dashboard';

interface AuthUserSession {
  name: string;
  email: string;
  role: 'STUDENT' | 'TEACHER';
}

function getPageFromPath(pathname: string): Page {
  if (pathname === '/dashboard/student/settings') return 'dashboard-student';
  if (pathname.startsWith('/dashboard/student/special-experiences')) return 'dashboard-student';
  if (pathname === '/dashboard/student/leaderboard') return 'dashboard-student';
  if (pathname === '/dashboard/student/events') return 'dashboard-student';
  if (pathname === '/dashboard/student/learning-hub') return 'dashboard-student';
  if (pathname === '/dashboard/student/talent-passport') return 'dashboard-student';
  if (pathname === '/dashboard/student/competition-arena') return 'dashboard-student';
  if (pathname === '/dashboard/student/communities') return 'dashboard-student';
  if (pathname === '/dashboard/student/messages') return 'dashboard-student';
  if (pathname === '/dashboard/student/explore') return 'dashboard-student';
  if (pathname === '/dashboard/student/social-feed') return 'dashboard-student';
  if (pathname === '/dashboard/student/myprofile') return 'dashboard-student';
  if (pathname === '/dashboard/student') return 'dashboard-student';
  if (pathname === '/super-admin/dashboard/Settings') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/role&permission-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/support-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/analytics&reports') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/payment-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/subscription-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/safety-security') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/report-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/notification-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/special-experiences') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/leaderboard-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/talent-passport-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/learning-hub-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/event-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/competition-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/community-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/social-feed-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/content-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/organiser-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/parent-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/school-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/teacher-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/student-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard/user-management') return 'super-admin-dashboard';
  if (pathname === '/super-admin/dashboard') return 'super-admin-dashboard';
  if (pathname === '/super-admin/login') return 'super-admin-login';
  if (pathname === '/dashboard/teacher') return 'dashboard-teacher';
  if (pathname === '/register/student') return 'register-student';
  if (pathname === '/register/teacher') return 'register-teacher';
  if (pathname === '/register') return 'register';
  if (pathname === '/signin') return 'signin';
  return 'home';
}

function getPathFromPage(page: Page): string {
  if (page === 'dashboard-student') return '/dashboard/student';
  if (page === 'super-admin-dashboard') return '/super-admin/dashboard';
  if (page === 'super-admin-login') return '/super-admin/login';
  if (page === 'dashboard-teacher') return '/dashboard/teacher';
  if (page === 'register-student') return '/register/student';
  if (page === 'register-teacher') return '/register/teacher';
  if (page === 'register') return '/register';
  if (page === 'signin') return '/signin';
  return '/';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromPath(window.location.pathname));
  const [superAdminSession, setSuperAdminSession] = useState<{
    username: string;
    role: 'SUPER_ADMIN';
  } | null>(() => {
    try {
      const raw =
        localStorage.getItem('skiilskuul_super_admin_session') ??
        sessionStorage.getItem('skiilskuul_super_admin_session');
      if (!raw) return null;
      const parsed = JSON.parse(raw) as { username?: string; role?: string };
      if (parsed.role === 'SUPER_ADMIN' && parsed.username) {
        return { username: parsed.username, role: 'SUPER_ADMIN' };
      }
      return null;
    } catch {
      return null;
    }
  });
  const [sessionUser, setSessionUser] = useState<AuthUserSession | null>(null);
  const [registeredUsers, setRegisteredUsers] = useState<
    Array<{ name: string; email: string; password: string; role: 'STUDENT' | 'TEACHER' }>
  >(() => {
    try {
      const saved = localStorage.getItem('skillskuul_registered_users');
      return saved ? (JSON.parse(saved) as Array<{ name: string; email: string; password: string; role: 'STUDENT' | 'TEACHER' }>) : [];
    } catch {
      return [];
    }
  });
  const [prefillLogin, setPrefillLogin] = useState<{
    name: string;
    email: string;
    password: string;
    role: 'STUDENT' | 'TEACHER';
  } | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      setPage(getPageFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigate(nextPage: Page) {
    const nextPath = getPathFromPage(nextPage);
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
    setPage(nextPage);
  }

  return (
    <div className="sk-app-shell">
      <main className="main-content">
        {page === 'home' && (
          <HomePage
            onNavigateSignIn={() => navigate('signin')}
            onNavigateRegister={() => navigate('register')}
          />
        )}
        {page === 'signin' && (
          <SignInPage
            prefillEmail={prefillLogin?.email ?? ''}
            prefillPassword={prefillLogin?.password ?? ''}
            registeredUsers={registeredUsers}
            onAuthSuccess={(user) => {
              setPrefillLogin(null);
              setSessionUser(user);
              navigate(user.role === 'TEACHER' ? 'dashboard-teacher' : 'dashboard-student');
            }}
            onNavigateRegister={() => navigate('register')}
          />
        )}
        {(page === 'register' ||
          page === 'register-student' ||
          page === 'register-teacher') && (
          <RegisterPage
            mode={
              page === 'register-student'
                ? 'STUDENT'
                : page === 'register-teacher'
                  ? 'TEACHER'
                  : 'SELECT'
            }
            onSelectRole={(role) =>
              navigate(role === 'STUDENT' ? 'register-student' : 'register-teacher')
            }
            onRegisterSuccess={(user) => {
              setRegisteredUsers((prev) => {
                const next = [...prev.filter((u) => u.email !== user.email), user];
                try {
                  localStorage.setItem('skillskuul_registered_users', JSON.stringify(next));
                } catch {
                  // ignore storage errors
                }
                return next;
              });
              setPrefillLogin(user);
              navigate('signin');
            }}
            onBackToSelect={() => navigate('register')}
            onBackHome={() => navigate('home')}
            onNavigateSignIn={() => navigate('signin')}
          />
        )}
        {page === 'dashboard-student' && (
          <StudentDashboardPage
            userName={sessionUser?.name ?? 'Aasif Khan'}
            userEmail={sessionUser?.email ?? 'aasif.khan@student.skiilskuul.com'}
            initialTab={
              window.location.pathname === '/dashboard/student/myprofile'
                ? 'My Profile'
                : window.location.pathname === '/dashboard/student/social-feed'
                  ? 'Social Feed'
                  : window.location.pathname === '/dashboard/student/explore'
                    ? 'Explore'
                    : window.location.pathname === '/dashboard/student/messages'
                      ? 'Messages'
                      : window.location.pathname === '/dashboard/student/communities'
                        ? 'Communities'
                        : window.location.pathname === '/dashboard/student/competition-arena'
                          ? 'Competition Arena'
                          : window.location.pathname === '/dashboard/student/talent-passport'
                            ? 'Talent Passport'
                            : window.location.pathname === '/dashboard/student/learning-hub'
                              ? 'Learning Hub'
                              : window.location.pathname === '/dashboard/student/events'
                                ? 'Events'
                                : window.location.pathname === '/dashboard/student/leaderboard'
                                  ? 'Leaderboard'
                                  : window.location.pathname.startsWith('/dashboard/student/special-experiences')
                                    ? 'Special Experiences'
                                    : window.location.pathname === '/dashboard/student/settings'
                                      ? 'Settings'
                                      : 'Home'
            }
            onSignOut={() => {
              setSessionUser(null);
              navigate('home');
            }}
          />
        )}
        {page === 'dashboard-teacher' && (
          <TeacherDashboardPage
            userName={sessionUser?.name ?? 'Teacher'}
            userEmail={sessionUser?.email ?? 'teacher@skillskuul.local'}
            onSignOut={() => {
              setSessionUser(null);
              navigate('home');
            }}
          />
        )}
        {page === 'super-admin-login' && (
          <SuperAdminLoginPage
            onLoginSuccess={(adminSession) => {
              setSuperAdminSession(adminSession);
              navigate('super-admin-dashboard');
            }}
          />
        )}
        {page === 'super-admin-dashboard' &&
          (superAdminSession?.role === 'SUPER_ADMIN' ? (
            <SuperAdminDashboardPage
              username={superAdminSession.username}
              initialNav={
                window.location.pathname === '/super-admin/dashboard/user-management'
                  ? 'User Management'
                  : window.location.pathname === '/super-admin/dashboard/student-management'
                    ? 'Student Management'
                    : window.location.pathname === '/super-admin/dashboard/teacher-management'
                      ? 'Teacher Management'
                      : window.location.pathname === '/super-admin/dashboard/school-management'
                        ? 'School Management'
                        : window.location.pathname === '/super-admin/dashboard/parent-management'
                          ? 'Parent Management'
                          : window.location.pathname === '/super-admin/dashboard/organiser-management'
                            ? 'Organiser Management'
                            : window.location.pathname === '/super-admin/dashboard/content-management'
                              ? 'Content Management'
                              : window.location.pathname ===
                                  '/super-admin/dashboard/social-feed-management'
                                ? 'Social Feed Management'
                                : window.location.pathname ===
                                    '/super-admin/dashboard/community-management'
                                  ? 'Community Management'
                                  : window.location.pathname ===
                                      '/super-admin/dashboard/competition-management'
                                    ? 'Competition Management'
                                    : window.location.pathname ===
                                        '/super-admin/dashboard/event-management'
                                      ? 'Event Management'
                                      : window.location.pathname ===
                                          '/super-admin/dashboard/learning-hub-management'
                                        ? 'Learning Hub Management'
                                        : window.location.pathname ===
                                            '/super-admin/dashboard/talent-passport-management'
                                          ? 'Talent Passport'
                                          : window.location.pathname ===
                                              '/super-admin/dashboard/leaderboard-management'
                                            ? 'Leaderboard Management'
                                            : window.location.pathname ===
                                                '/super-admin/dashboard/special-experiences'
                                              ? 'Special Experiences'
                                              : window.location.pathname ===
                                                  '/super-admin/dashboard/notification-management'
                                                ? 'Notification Management'
                                                : window.location.pathname ===
                                                    '/super-admin/dashboard/report-management'
                                                  ? 'Report Management'
                                                  : window.location.pathname ===
                                                      '/super-admin/dashboard/safety-security'
                                                    ? 'Safety & Security'
                                                    : window.location.pathname ===
                                                        '/super-admin/dashboard/subscription-management'
                                                      ? 'Subscription Management'
                                                      : window.location.pathname ===
                                                          '/super-admin/dashboard/payment-management'
                                                        ? 'Payment Management'
                                                        : window.location.pathname ===
                                                            '/super-admin/dashboard/analytics&reports'
                                                          ? 'Analytics & Reports'
                                                          : window.location.pathname ===
                                                              '/super-admin/dashboard/support-management'
                                                            ? 'Support Management'
                                                            : window.location.pathname ===
                                                                '/super-admin/dashboard/role&permission-management'
                                                              ? 'Role & Permission'
                                                              : window.location.pathname ===
                                                                  '/super-admin/dashboard/Settings'
                                                                ? 'Platform Settings'
                                                                : 'Dashboard'
              }
              onNavigatePath={(nextPath) => {
                if (window.location.pathname !== nextPath) {
                  window.history.pushState({}, '', nextPath);
                }
              }}
              onLogout={() => {
                localStorage.removeItem('skiilskuul_super_admin_session');
                sessionStorage.removeItem('skiilskuul_super_admin_session');
                setSuperAdminSession(null);
                navigate('super-admin-login');
              }}
            />
          ) : (
            <SuperAdminLoginPage
              onLoginSuccess={(adminSession) => {
                setSuperAdminSession(adminSession);
                navigate('super-admin-dashboard');
              }}
            />
          ))}
      </main>

      {page === 'home' && <Footer onNavigate={(next) => navigate(next)} />}
    </div>
  );
}

export default App;
