interface StudentDashboardPageProps {
  userName: string;
  userEmail: string;
  onSignOut: () => void;
}

export function StudentDashboardPage({
  userName,
  userEmail,
  onSignOut,
}: StudentDashboardPageProps) {
  return (
    <div className="register-container">
      <div className="reg-form-card">
        <div className="reg-form-top">
          <div>
            <span className="role-badge" style={{ marginBottom: '0.5rem' }}>
              🎓 Student Dashboard
            </span>
            <h1 style={{ margin: '0.25rem 0 0', fontSize: '1.75rem' }}>
              Welcome, {userName || 'Student'}
            </h1>
            <p style={{ margin: '0.25rem 0 0', color: 'var(--muted)', fontSize: '0.92rem' }}>
              Signed in as <strong>{userEmail}</strong>
            </p>
          </div>
          <button type="button" className="btn btn-secondary" onClick={onSignOut}>
            Sign Out
          </button>
        </div>

        <div className="role-grid" style={{ marginBottom: 0 }}>
          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                🏆
              </div>
              <h2>Competitions</h2>
              <p>Explore upcoming academic &amp; creative competitions and track your entries.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                📚
              </div>
              <h2>Learning Hub</h2>
              <p>Access curated study resources, practice modules, and mentor guides.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                🤝
              </div>
              <h2>Clubs &amp; Events</h2>
              <p>Connect with student communities, join clubs, and RSVP to school events.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                ⭐
              </div>
              <h2>Talent Passport</h2>
              <p>Build your verified portfolio of achievements, certificates, and skills.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
