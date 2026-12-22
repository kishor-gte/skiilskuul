import { useEffect, useState } from 'react';
import { HomePage } from './pages/HomePage';
import { RegisterPage } from './pages/RegisterPage';
import { SignInPage } from './pages/SignInPage';
import './App.css';

type Page = 'home' | 'signin' | 'register';

function getPageFromPath(pathname: string): Page {
  if (pathname === '/register') return 'register';
  if (pathname === '/signin') return 'signin';
  return 'home';
}

function getPathFromPage(page: Page): string {
  if (page === 'register') return '/register';
  if (page === 'signin') return '/signin';
  return '/';
}

function App() {
  const [page, setPage] = useState<Page>(() => getPageFromPath(window.location.pathname));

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
              className={`nav-btn ${page === 'register' ? 'active' : ''}`}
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
        {page === 'home' && <HomePage onNavigateSignIn={() => navigate('signin')} />}
        {page === 'signin' && <SignInPage onBackHome={() => navigate('home')} />}
        {page === 'register' && (
          <RegisterPage
            onBackHome={() => navigate('home')}
            onNavigateSignIn={() => navigate('signin')}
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
