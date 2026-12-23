import { Suspense, lazy, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import './App.css';

const SignInPage = lazy(() =>
  import('./pages/SignInPage').then((m) => ({ default: m.SignInPage })),
);
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })),
);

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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="sk-app-shell">
      <Navbar currentPage={page} onNavigate={navigate} />

      <main className="sk-main">
        {page === 'home' && (
          <HomePage
            onNavigateSignIn={() => navigate('signin')}
            onNavigateRegister={() => navigate('register')}
          />
        )}
        {page === 'signin' && (
          <div className="sk-auth-wrapper">
            <Suspense fallback={<div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>}>
              <SignInPage onBackHome={() => navigate('home')} />
            </Suspense>
          </div>
        )}
        {page === 'register' && (
          <div className="sk-auth-wrapper">
            <Suspense fallback={<div style={{ textAlign: 'center', padding: '40px' }}>Loading...</div>}>
              <RegisterPage
                onBackHome={() => navigate('home')}
                onNavigateSignIn={() => navigate('signin')}
              />
            </Suspense>
          </div>
        )}
      </main>

      <Footer onNavigate={navigate} />
    </div>
  );
}

export default App;
