import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { SignInPage } from './pages/SignInPage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { TeacherDashboardPage } from './pages/TeacherDashboardPage';
import './App.css';

type Page =
  | 'home'
  | 'signin'
  | 'register'
  | 'register-student'
  | 'register-teacher'
  | 'dashboard-student'
  | 'dashboard-teacher';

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
  if (pathname === '/dashboard/teacher') return 'dashboard-teacher';
  if (pathname === '/register/student') return 'register-student';
  if (pathname === '/register/teacher') return 'register-teacher';
  if (pathname === '/register') return 'register';
  if (pathname === '/signin') return 'signin';
  return 'home';
}

function getPathFromPage(page: Page): string {
  if (page === 'dashboard-student') return '/dashboard/student';
  if (page === 'dashboard-teacher') return '/dashboard/teacher';
  if (page === 'register-student') return '/register/student';
  if (page === 'register-teacher') return '/register/teacher';
  if (page === 'register') return '/register';
  if (page === 'signin') return '/signin';
  return '/';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromPath(window.location.pathname));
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
      {page !== 'home' &&
        page !== 'dashboard-student' &&
        page !== 'dashboard-teacher' && (
          <Navbar currentPage="home" onNavigate={(next) => navigate(next)} />
        )}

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
      </main>

      {page !== 'home' &&
        page !== 'dashboard-student' &&
        page !== 'dashboard-teacher' && <Footer onNavigate={(next) => navigate(next)} />}
    </div>
  );
}

export default App;
