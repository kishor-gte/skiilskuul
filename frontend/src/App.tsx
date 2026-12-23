import { useEffect, useState } from 'react';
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
    <div className="page-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <button type="button" className="brand" onClick={() => navigate('home')}>
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            SkillSkuul
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-btn ${page === 'home' ? 'active' : ''}`}
              onClick={() => navigate('home')}
            >
              Home
            </button>
            <a className="nav-btn" href="#status" onClick={() => navigate('home')}>
              Status
            </a>
            <button
              type="button"
              className={`nav-btn ${page.startsWith('register') ? 'active' : ''}`}
              onClick={() => navigate('register')}
            >
              Register
            </button>
            <button type="button" className="btn btn-primary" onClick={() => navigate('signin')}>
              Sign In
            </button>
          </nav>
        </div>
      </header>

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
            userName={sessionUser?.name ?? 'Student'}
            userEmail={sessionUser?.email ?? 'student@skillskuul.local'}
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

      <footer className="footer">
        SkillSkuul · Local Development Shell (<span className="mono">localhost:5173</span>)
      </footer>
    </div>
  );
}

export default App;
