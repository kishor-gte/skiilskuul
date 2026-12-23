interface FooterProps {
  onNavigate: (page: 'home' | 'signin' | 'register') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollTo = (id: string) => {
    onNavigate('home');
    setTimeout(() => {
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <footer className="sk-footer">
      <div className="sk-container sk-footer-grid">
        <div className="sk-footer-brand">
          <div className="sk-brand sk-brand-light">
            <span className="sk-brand-logo" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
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
          </div>
          <p>
            A modern youth EdTech, competition, and community platform built for students in Classes
            9th–12th.
          </p>
          <div className="sk-social-links" aria-label="Social media">
            <a href="#footer" aria-label="Instagram" onClick={(e) => e.preventDefault()}>
              IG
            </a>
            <a href="#footer" aria-label="YouTube" onClick={(e) => e.preventDefault()}>
              YT
            </a>
            <a href="#footer" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}>
              IN
            </a>
            <a href="#footer" aria-label="Discord" onClick={(e) => e.preventDefault()}>
              DC
            </a>
          </div>
        </div>

        <div className="sk-footer-col">
          <h4>Quick Navigation</h4>
          <ul>
            <li>
              <a href="#hero" onClick={(e) => { e.preventDefault(); scrollTo('#hero'); }}>
                Home
              </a>
            </li>
            <li>
              <a href="#explore" onClick={(e) => { e.preventDefault(); scrollTo('#explore'); }}>
                Explore
              </a>
            </li>
            <li>
              <a href="#how-it-works" onClick={(e) => { e.preventDefault(); scrollTo('#how-it-works'); }}>
                How It Works
              </a>
            </li>
            <li>
              <a href="#why-skiilskuul" onClick={(e) => { e.preventDefault(); scrollTo('#why-skiilskuul'); }}>
                Why Skiilskuul
              </a>
            </li>
          </ul>
        </div>

        <div className="sk-footer-col">
          <h4>Platform Modules</h4>
          <ul>
            <li>
              <a href="#learning-hub" onClick={(e) => { e.preventDefault(); scrollTo('#learning-hub'); }}>
                Learning Hub
              </a>
            </li>
            <li>
              <a href="#competitions" onClick={(e) => { e.preventDefault(); scrollTo('#competitions'); }}>
                Competitions
              </a>
            </li>
            <li>
              <a href="#community" onClick={(e) => { e.preventDefault(); scrollTo('#community'); }}>
                Community
              </a>
            </li>
            <li>
              <a href="#leaderboard" onClick={(e) => { e.preventDefault(); scrollTo('#leaderboard'); }}>
                Leaderboard
              </a>
            </li>
          </ul>
        </div>

        <div className="sk-footer-col">
          <h4>Contact &amp; Legal</h4>
          <ul>
            <li>
              <a href="mailto:hello@skiilskuul.com">hello@skiilskuul.com</a>
            </li>
            <li>
              <a href="#privacy" onClick={(e) => e.preventDefault()}>
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#terms" onClick={(e) => e.preventDefault()}>
                Terms &amp; Conditions
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="sk-footer-bottom">
        <div className="sk-container sk-footer-bottom-inner">
          <span>© 2026 Skiilskuul. All rights reserved.</span>
          <span>Made for curious students everywhere.</span>
        </div>
      </div>
    </footer>
  );
}
