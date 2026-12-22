import { useState } from 'react';
import { HomePage } from './pages/HomePage';
import { SignInPage } from './pages/SignInPage';
import './App.css';

type Page = 'home' | 'signin';

function App() {
  const [page, setPage] = useState<Page>('home');

  return (
    <div className="page-shell">
      <header className="navbar">
        <div className="navbar-inner">
          <button type="button" className="brand" onClick={() => setPage('home')}>
            <span className="brand-mark" aria-hidden="true">
              S
            </span>
            SkillSkuul
          </button>

          <nav className="nav-links" aria-label="Primary navigation">
            <button
              type="button"
              className={`nav-btn ${page === 'home' ? 'active' : ''}`}
              onClick={() => setPage('home')}
            >
              Home
            </button>
            <a className="nav-btn" href="#status" onClick={() => setPage('home')}>
              Status
            </a>
            <button type="button" className="btn btn-primary" onClick={() => setPage('signin')}>
              Sign In
            </button>
          </nav>
        </div>
      </header>

      <main className="main-content">
        {page === 'home' ? (
          <HomePage onNavigateSignIn={() => setPage('signin')} />
        ) : (
          <SignInPage onBackHome={() => setPage('home')} />
        )}
      </main>

      <footer className="footer">
        SkillSkuul · Local Development Shell (<span className="mono">localhost:5173</span>)
      </footer>
    </div>
  );
}

export default App;
