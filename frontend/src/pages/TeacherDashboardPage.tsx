interface TeacherDashboardPageProps {
  userName: string;
  userEmail: string;
  onSignOut: () => void;
}

export function TeacherDashboardPage({
  userName,
  userEmail,
  onSignOut,
}: TeacherDashboardPageProps) {
  return (
    <div className="register-container">
      <div className="reg-form-card">
        <div className="reg-form-top">
          <div>
            <span className="role-badge" style={{ marginBottom: '0.5rem' }}>
              📖 Teacher Dashboard
            </span>
            <h1 style={{ margin: '0.25rem 0 0', fontSize: '1.75rem' }}>
              Welcome, {userName || 'Teacher'}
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
                🎓
              </div>
              <h2>Manage Classes &amp; Students</h2>
              <p>View student rosters, track participation, and guide your classes.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                📖
              </div>
              <h2>Share Learning Resources</h2>
              <p>Publish study guides, assignments, and curated materials for students.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                🏆
              </div>
              <h2>Organise &amp; Mentor Competitions</h2>
              <p>Create school competitions, review submissions, and mentor participants.</p>
            </div>
          </div>

          <div className="role-card" style={{ cursor: 'default' }}>
            <div>
              <div className="role-icon" aria-hidden="true">
                📊
              </div>
              <h2>Track Progress &amp; Achievements</h2>
              <p>Monitor student milestones and endorse Talent Passport achievements.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
