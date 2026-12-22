import { useState, type FormEvent } from 'react';

interface RegisterPageProps {
  onBackHome: () => void;
  onNavigateSignIn: () => void;
}

export function RegisterPage({ onBackHome, onNavigateSignIn }: RegisterPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitted(true);
    setPassword('');
    setConfirmPassword('');
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h1>Register</h1>
        <p className="subtitle">Create your SkillSkuul account.</p>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {submitted ? (
          <div>
            <div className="alert alert-success" role="status">
              Registration details submitted for <strong>{email}</strong>.
            </div>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: '100%', marginBottom: '0.75rem' }}
              onClick={onNavigateSignIn}
            >
              Go to Sign In
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={onBackHome}
            >
              Back to Home
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="register-email">Email</label>
              <input
                id="register-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="register-password">Password</label>
              <input
                id="register-password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div className="field">
              <label htmlFor="register-confirm-password">Confirm Password</label>
              <input
                id="register-confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              Register
            </button>
          </form>
        )}

        <div style={{ marginTop: '1rem', textAlign: 'center' }}>
          <button type="button" className="nav-btn" onClick={onBackHome}>
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
