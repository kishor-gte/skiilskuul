import { useState } from 'react';
import { BookOpen, GraduationCap, Rocket, Sparkles } from 'lucide-react';
import heroImg from '../assets/hero.png';
import './HomePage.css';

interface HomePageProps {
  onNavigateSignIn: () => void;
  onNavigateRegister: () => void;
}

const TOP_TRACKS = [
  {
    num: '01',
    title: 'SKIILSKUUL',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '02',
    title: 'Explore',
    img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '03',
    title: 'My School',
    img: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '04',
    title: 'Community',
    img: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '05',
    title: 'Learning Hub',
    img: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '06',
    title: 'ExamZone',
    img: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '07',
    title: 'Competitions',
    img: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '08',
    title: 'Live Arena',
    img: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '09',
    title: 'Events',
    img: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '10',
    title: 'Challenges',
    img: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '11',
    title: 'TeacherConnect',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '12',
    title: 'Projects',
    img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '13',
    title: 'Opportunity Hub',
    img: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '14',
    title: 'Talent Passport',
    img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '15',
    title: 'Leaderboard',
    img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80',
  },
  {
    num: '16',
    title: 'Messages',
    img: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80',
  },
];

const CARD_SHAPES = [
  'shape-box',
  'shape-circle',
  'shape-rect',
  'shape-arch',
  'shape-square',
  'shape-pill',
  'shape-hex',
  'shape-diamond',
];

const SOCIAL_GALLERY = [
  {
    shape: 'is-square',
    img: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80',
  },
  {
    shape: 'is-circle',
    img: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80',
  },
  {
    shape: 'is-square',
    img: 'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=500&q=80',
  },
  {
    shape: 'is-circle',
    img: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80',
  },
  {
    shape: 'is-square',
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=500&q=80',
  },
  {
    shape: 'is-circle',
    img: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=500&q=80',
  },
];

const GONDOLA_COLORS = ['#FF66C4', '#FF451E', '#90D5FF', '#1E824C', '#FF8C1E'];
const BALLPIT_COLORS = ['#22B573', '#FFD23F', '#C77DFF', '#1E88E5', '#FF451E', '#FF80B5'];

export function HomePage({ onNavigateSignIn, onNavigateRegister }: HomePageProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="lg-page">
      {/* 1. Top Navigation Bar */}
      <header className="lg-topbar" style={{ flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
        <nav className="lg-nav-links" aria-label="Primary" style={{ flexWrap: 'nowrap', whiteSpace: 'nowrap' }}>
          <a href="#top" className="lg-nav-link">Home</a>
          <a href="#explore" className="lg-nav-link">Explore</a>
          <a href="#learning-hub" className="lg-nav-link">Learning Hub</a>
          <a href="#competitions" className="lg-nav-link">Competitions</a>
          <a href="#community" className="lg-nav-link">Community</a>
          <a href="#leaderboard" className="lg-nav-link">Leaderboard</a>
        </nav>
        <div className="lg-topbar-right" style={{ flexShrink: 0, whiteSpace: 'nowrap' }}>
          <button type="button" className="lg-login-link" onClick={onNavigateSignIn}>
            Login
          </button>
          <button
            type="button"
            className="lg-pill-purple"
            style={{ whiteSpace: 'nowrap' }}
            onClick={onNavigateRegister}
          >
            Join Now
          </button>
        </div>
      </header>

      {/* 2. Giant Colorful Wordmark */}
      <div className="lg-wordmark-wrap">
        <div className="lg-wordmark" aria-label="SkiilSkuul">
          <span className="lg-char" style={{ color: '#FF1E8A', animationDelay: '0s' }}>S</span>
          <span className="lg-char" style={{ color: '#FFD23F', animationDelay: '0.12s' }}>k</span>
          <span className="lg-char" style={{ color: '#7B2CBF', animationDelay: '0.24s' }}>i</span>
          <span className="lg-char" style={{ color: '#1E88E5', animationDelay: '0.36s' }}>i</span>
          <span className="lg-char" style={{ color: '#FF451E', animationDelay: '0.48s' }}>l</span>
          <span className="lg-badge-o" style={{ backgroundColor: '#22B573', animationDelay: '0.6s' }}>
            <GraduationCap size="0.52em" strokeWidth={2.5} />
          </span>
          <span className="lg-char" style={{ color: '#FF1E8A', animationDelay: '0.72s' }}>S</span>
          <span className="lg-char" style={{ color: '#FFD23F', animationDelay: '0.84s' }}>k</span>
          <span className="lg-badge-o" style={{ backgroundColor: '#1E88E5', animationDelay: '0.96s' }}>
            <Rocket size="0.48em" strokeWidth={2.5} />
          </span>
          <span className="lg-char" style={{ color: '#7B2CBF', animationDelay: '1.08s' }}>u</span>
          <span className="lg-char" style={{ color: '#FF451E', animationDelay: '1.2s' }}>l</span>
        </div>
      </div>

      {/* 3. Hero Banner Card */}
      <section className="lg-hero-container">
        <div className="lg-hero-card">
          <video
            className="lg-hero-bg-img"
            src="/videos/hackathon.mp4"
            autoPlay
            loop
            muted
            playsInline
            poster={heroImg}
          />
          <button type="button" className="lg-hero-cta-top" onClick={onNavigateRegister}>
            START LEARNING
          </button>
          <div className="lg-hero-content">
            <h1 className="lg-hero-title">
              LEARN REAL
              <br />
              SKILLS TODAY
            </h1>
            <p className="lg-hero-sub">
              Don&apos;t miss out on hands-on mentors, live projects, and 2027 skill passes.
            </p>
          </div>
        </div>
        <div className="lg-dashed-stripe" />
      </section>

      {/* 4. LET'S LEARN! + Floating Blue Duotone Cards */}
      <section className="lg-lets-section">
        <div className="lg-blueprint-card lg-bp-1">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80"
            alt="Students collaborating"
          />
        </div>
        <div className="lg-blueprint-card lg-bp-2">
          <img
            src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=500&q=80"
            alt="Mentor workshop"
          />
        </div>
        <div className="lg-blueprint-card lg-bp-3">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=500&q=80"
            alt="Coding session"
          />
        </div>
        <div className="lg-blueprint-card lg-bp-4">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=500&q=80"
            alt="Peer review"
          />
        </div>
        <div className="lg-blueprint-card lg-bp-5">
          <img
            src="https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=500&q=80"
            alt="Demo day"
          />
        </div>

        <h2 className="lg-lets-title">
          LET&apos;S
          <br />
          LEARN!
        </h2>
      </section>

      {/* 5. Orange-Red Wave + Circular Photo + Level Up */}
      <div className="lg-orange-wave-wrap">
        <svg
          className="lg-orange-wave-svg"
          viewBox="0 0 1440 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C360,-20 720,160 1080,120 C1260,100 1380,60 1440,50 L1440,160 L0,160 Z"
            fill="#FF451E"
          />
        </svg>

        <section className="lg-orange-section">
          <div className="lg-circle-photo">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80"
              alt="SkiilSkuul builders"
            />
          </div>
          <div className="lg-giant-peach-text" aria-label="Level Up">
            {['L', 'e', 'v', 'e', 'l', '\u00A0', 'U', 'p'].map((ch, idx) => (
              <span
                key={idx}
                className="lg-levelup-char"
                style={{ animationDelay: `${idx * 0.3}s` }}
              >
                {ch}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* 6. 50+ SKILLS Full-Width Dark Banner */}
      <section className="lg-skills-banner" id="explore">
        <img
          src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=80"
          alt="SkiilSkuul live summit"
          className="lg-skills-banner-bg"
        />
        <div className="lg-skills-glass-card">
          <h2>
            50+
            <br />
            SKILLS
          </h2>
          <p>
            From first-time coding sprints to industry-ready AI and product labs, SkiilSkuul has
            paths built for every learner.
          </p>
          <button type="button" className="lg-pill-pink-arrow" onClick={onNavigateRegister}>
            <span>Explore All Skills</span>
            <span className="lg-arrow-dot">→</span>
          </button>
        </div>
      </section>

      {/* 7. FAN FAVORITES / TOP TRACKS */}
      <section className="lg-favorites-section">
        <h3 className="lg-favorites-title">TOP TRACKS</h3>
        <div className="lg-polaroid-marquee">
          <div className="lg-polaroid-track">
            {[...TOP_TRACKS, ...TOP_TRACKS].map((track, idx) => (
              <div
                key={`${track.num}-${idx}`}
                className="lg-track-item"
                onClick={onNavigateRegister}
              >
                <div
                  className={`lg-polaroid-card ${CARD_SHAPES[idx % CARD_SHAPES.length]}`}
                  style={{ backgroundImage: `url(${track.img})` }}
                />
                <div className="lg-track-caption">
                  <span className="lg-card-num">{track.num}</span>
                  <span className="lg-card-title">{track.title}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Vertical Rainbow Ribbon Divider */}
      <div className="lg-ribbon-divider">
        <div className="lg-ribbon-bar" />
      </div>

      {/* 9. Sky-Blue Wavy Section: WANT TO JOIN A COHORT? + UPCOMING EVENTS */}
      <svg
        className="lg-sky-wave-svg"
        viewBox="0 0 1440 90"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
      >
        <path
          d="M0,45 Q120,0 240,45 T480,45 T720,45 T960,45 T1200,45 T1440,45 L1440,90 L0,90 Z"
          fill="#BFE9FF"
        />
      </svg>

      <section className="lg-sky-section">
        <div className="lg-sky-grid">
          <div className="lg-sky-left">
            <h2>
              READY FOR
              <br />
              BOARD EXAMS?
            </h2>
            <p>
              Access structured study materials, practice tests, and smart revision guides built to
              help you ace your board exams with confidence.
            </p>
            <button type="button" className="lg-pill-pink-arrow" onClick={onNavigateRegister}>
              <span>Explore Study Materials</span>
              <span className="lg-arrow-dot">→</span>
            </button>
          </div>

          <div className="lg-sky-photo-frame">
            <img
              src="/exam-prep.jpg"
              alt="Board exam preparation and study materials"
            />
          </div>
        </div>

        <h3 className="lg-events-heading">UPCOMING EVENTS</h3>
        <div className="lg-tickets-row">
          <div className="lg-ticket-card">
            <img
              src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80"
              alt="Design Jam & Critique"
            />
            <h4>Design Jam &amp; Critique</h4>
          </div>
          <div className="lg-ticket-card">
            <img
              src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80"
              alt="AI Builders Hackathon"
            />
            <h4>AI Builders Hackathon</h4>
          </div>
        </div>
      </section>

      {/* 10. Look Around + Gondola Line + Campus Map + Tilted Cards */}
      <section className="lg-look-section">
        <div className="lg-look-header">
          <h2 className="lg-look-title">
            Look
            <br />
            Around
          </h2>
        </div>
        <p className="lg-look-sub">Take a virtual campus tour</p>

        <div className="lg-gondola-line" aria-hidden="true">
          {Array.from({ length: 10 }).map((_, idx) => (
            <div key={idx} className="lg-gondola">
              <div className="lg-gondola-rod" />
              <div
                className="lg-gondola-cab"
                style={{ backgroundColor: GONDOLA_COLORS[idx % GONDOLA_COLORS.length] }}
              />
            </div>
          ))}
        </div>

        <div className="lg-campus-box">
          <div className="lg-campus-inner">
            <h3>
              READY TO SEE
              <br />
              THE CAMPUS?
            </h3>
            <div className="lg-lavender-btns">
              <button type="button" className="lg-pill-lavender" onClick={onNavigateRegister}>
                Find my Track
              </button>
              <button type="button" className="lg-pill-lavender" onClick={onNavigateSignIn}>
                Explore Mentors
              </button>
            </div>
          </div>
        </div>

        <div className="lg-tilted-cards">
          <div className="lg-tilted-yellow">
            <h4>The SkiilSkuul Story</h4>
            <p>
              Built for curious minds, SkiilSkuul turns passive watching into active building with
              real-world briefs, peer feedback, and verified skill portfolios.
            </p>
          </div>
          <div className="lg-tilted-green">
            <h4>Ready to Teach?</h4>
            <p>
              Share your craft with ambitious learners worldwide. Host live workshops, mentor
              learners, and grow your own SkiilSkuul studio.
            </p>
          </div>
        </div>
      </section>

      {/* 11. DON'T MISS A BEAT */}
      <section className="lg-social-section">
        <div className="lg-dashed-stripe" style={{ marginTop: 0 }} />
        <h3 className="lg-social-title">DON&apos;T MISS A BEAT</h3>
        <p className="lg-social-handle">@skiilskuul</p>
        <div className="lg-social-strip">
          {SOCIAL_GALLERY.map((item, idx) => (
            <div key={idx} className={`lg-social-item ${item.shape}`}>
              <img src={item.img} alt={`SkiilSkuul community ${idx + 1}`} />
            </div>
          ))}
        </div>
      </section>

      {/* 12. Blue Wave Footer with Ball-Pit Circles */}
      <div className="lg-footer-wrap">
        <div className="lg-ballpit-row" aria-hidden="true">
          <div className="lg-ball-cluster">
            {BALLPIT_COLORS.map((c, i) => (
              <span key={i} className="lg-ball" style={{ backgroundColor: c }} />
            ))}
          </div>
          <div className="lg-ball-cluster" style={{ justifyContent: 'flex-end' }}>
            {[...BALLPIT_COLORS].reverse().map((c, i) => (
              <span key={i} className="lg-ball" style={{ backgroundColor: c }} />
            ))}
          </div>
        </div>

        <svg
          className="lg-footer-wave-svg"
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0,90 C420,-10 1020,-10 1440,90 L1440,120 L0,120 Z"
            fill="#1E73E8"
          />
        </svg>

        <footer className="lg-footer">
          <div className="lg-footer-top">
            <div>
              <h3 className="lg-footer-serif">Get skills delivered to your inbox.</h3>
              <form className="lg-newsletter-pill" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder={subscribed ? 'Thanks for subscribing!' : 'Your Email Address'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit" className="lg-newsletter-btn" aria-label="Subscribe">
                  →
                </button>
              </form>
              <div style={{ display: 'flex', gap: '10px', fontSize: '12px', opacity: 0.9 }}>
                <BookOpen size={16} />
                <Sparkles size={16} />
                <span>FOLLOW US @SKIILSKUUL</span>
              </div>
            </div>

            <div className="lg-footer-cols">
              <div className="lg-footer-col">
                <h5>Explore</h5>
                <ul>
                  <li><a href="#explore">Skill Tracks</a></li>
                  <li><a href="#explore">Skill Labs</a></li>
                  <li><a href="#explore">Virtual Campus</a></li>
                  <li><a href="#explore">Mentors</a></li>
                </ul>
              </div>
              <div className="lg-footer-col">
                <h5>Info</h5>
                <ul>
                  <li><a href="#explore">2027 Calendar</a></li>
                  <li><a href="#explore">About SkiilSkuul</a></li>
                  <li><a href="#explore">FAQs</a></li>
                  <li><a href="#explore">Contact Us</a></li>
                </ul>
              </div>
              <div className="lg-footer-col">
                <h5>Join</h5>
                <ul>
                  <li>
                    <a
                      href="/register"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateRegister();
                      }}
                    >
                      Student Pass
                    </a>
                  </li>
                  <li>
                    <a
                      href="/signin"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigateSignIn();
                      }}
                    >
                      Sign In
                    </a>
                  </li>
                  <li><a href="#explore">Teach with Us</a></li>
                </ul>
              </div>
            </div>
          </div>

          <div className="lg-footer-cta-row">
            <button type="button" className="lg-dotted-cta" onClick={onNavigateRegister}>
              JOIN SKIILSKUUL NOW
            </button>
            <button
              type="button"
              className="lg-dotted-arrow"
              aria-label="Join SkiilSkuul"
              onClick={onNavigateRegister}
            >
              ↗
            </button>
          </div>

          <div className="lg-footer-bottom">
            <span>© SKIILSKUUL 2027. ALL RIGHTS RESERVED.</span>
            <span>TERMS &amp; CONDITIONS • PRIVACY POLICY</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
