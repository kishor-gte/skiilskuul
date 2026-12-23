import { useState } from 'react';

interface NavbarProps {
  currentPage: 'home' | 'signin' | 'register';
  onNavigate: (page: 'home' | 'signin' | 'register') => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#hero' },
  { label: 'Explore', href: '#explore' },
  { label: 'Learning Hub', href: '#learning-hub' },
  { label: 'Competitions', href: '#competitions' },
  { label: 'Community', href: '#community' },
  { label: 'Leaderboard', href: '#leaderboard' },
];

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    if (currentPage !== 'home') {
      onNavigate('home');
      setTimeout(() => {
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sk-navbar">
      <div className="sk-container sk-navbar-inner">
        <button
          type="button"
          className="sk-brand"
          onClick={() => {
            setMobileOpen(false);
            onNavigate('home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="sk-brand-logo" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M12 2L20 6.5V17.5L12 22L4 17.5V6.5L12 2Z"
                fill="white"
                fillOpacity="0.2"
                stroke="white"
                strokeWidth="2"
                strokeLinejoin="round"
              />
              <path
                d="M9 12.5L11 14.5L15.5 9.5"
                stroke="white"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="sk-brand-text">
            Skiil<span>skuul</span>
          </span>
        </button>

        <nav className="sk-nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="sk-nav-link"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="sk-nav-actions">
          <button
            type="button"
            className="sk-btn sk-btn-ghost"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('signin');
            }}
          >
            Login
          </button>
          <button
            type="button"
            className="sk-btn sk-btn-primary"
            onClick={() => {
              setMobileOpen(false);
              onNavigate('register');
            }}
          >
            Join Now
          </button>
        </div>

        <button
          type="button"
          className="sk-mobile-toggle"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className={`sk-hamburger ${mobileOpen ? 'open' : ''}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="sk-mobile-menu">
          <nav className="sk-mobile-links" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="sk-mobile-link"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="sk-mobile-actions">
            <button
              type="button"
              className="sk-btn sk-btn-outline sk-btn-full"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('signin');
              }}
            >
              Login
            </button>
            <button
              type="button"
              className="sk-btn sk-btn-primary sk-btn-full"
              onClick={() => {
                setMobileOpen(false);
                onNavigate('register');
              }}
            >
              Join Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
