import { useState, type FormEvent } from 'react';

const API_BASE_URL = 'http://localhost:4001/api/v1';

interface LoginResponse {
  success: boolean;
  data?: {
    accessToken: string;
    user: {
      id: string;
      email: string;
      status: string;
    };
  };
  error?: {
    message: string;
  };
}

interface RegisteredUser {
  name: string;
  email: string;
  password: string;
  role: 'STUDENT' | 'TEACHER';
}

interface SignInPageProps {
  prefillEmail?: string;
  prefillPassword?: string;
  registeredUsers?: RegisteredUser[];
  onAuthSuccess: (user: { name: string; email: string; role: 'STUDENT' | 'TEACHER' }) => void;
  onNavigateRegister: () => void;
}

interface PopupState {
  type: 'error' | 'success';
  title: string;
  message: string;
}

export function SignInPage({
  prefillEmail = '',
  prefillPassword = '',
  registeredUsers = [],
  onAuthSuccess,
  onNavigateRegister,
}: SignInPageProps) {
  const [identifier, setIdentifier] = useState(prefillEmail);
  const [password, setPassword] = useState(prefillPassword);
  const [matchedUser, setMatchedUser] = useState<RegisteredUser | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState<PopupState | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedIdentifier = identifier.trim();
    if (!trimmedIdentifier) {
      setPopup({
        type: 'error',
        title: 'Email or Username Required',
        message: 'Please enter your email address or username.',
      });
      return;
    }

    if (password.length < 6) {
      setPopup({
        type: 'error',
        title: 'Invalid Password',
        message: 'Please enter a valid password (at least 6 characters).',
      });
      return;
    }

    const localMatch = registeredUsers.find(
      (u) => u.email.toLowerCase() === trimmedIdentifier.toLowerCase() && u.password === password,
    );
    if (localMatch) {
      setMatchedUser(localMatch);
      setPopup({
        type: 'success',
        title: 'Welcome Back!',
        message: `Signed in as ${localMatch.email} (${localMatch.role}).`,
      });
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email: trimmedIdentifier, password }),
      });

      const payload = (await response.json()) as LoginResponse;

      if (!response.ok || !payload.success || !payload.data) {
        setPopup({
          type: 'error',
          title: 'Sign In Failed',
          message: payload.error?.message ?? 'Invalid credentials. Please check and try again.',
        });
        return;
      }

      setPassword('');
      setPopup({
        type: 'success',
        title: 'Welcome Back!',
        message: `Signed in as ${payload.data.user.email} (${payload.data.user.status}).`,
      });
    } catch {
      setPopup({
        type: 'error',
        title: 'Connection Error',
        message:
          'Unable to reach the authentication API. Verify the backend is running and CORS allows http://localhost:5173.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-wrapper">
      {popup && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="signin-modal-title"
          onClick={() => setPopup(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className={`modal-icon ${popup.type}`} aria-hidden="true">
              {popup.type === 'success' ? '✓' : '!'}
            </div>
            <h3 id="signin-modal-title">{popup.title}</h3>
            <p>{popup.message}</p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              {popup.type === 'success' ? (
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => {
                    setPopup(null);
                    onAuthSuccess({
                      name: matchedUser?.name || identifier.trim().split('@')[0] || 'Student',
                      email: matchedUser?.email || identifier.trim(),
                      role: matchedUser?.role || 'STUDENT',
                    });
                  }}
                >
                  Go to Dashboard →
                </button>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => setPopup(null)}>
                  OK, Got it
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div className="auth-icon-badge" aria-hidden="true">
            🎓
          </div>
          <h1 style={{ margin: '0 0 0.35rem', fontSize: '1.6rem' }}>Sign In to Skiilskuul</h1>
          <p className="subtitle" style={{ margin: 0 }}>
            Access your account and continue your journey
          </p>
        </div>

        <button
          type="button"
          className="btn-social"
          style={{ width: '100%' }}
          onClick={() =>
            setPopup({
              type: 'error',
              title: 'Google Sign-In',
              message: 'Google OAuth is not configured yet. Please sign in with your email.',
            })
          }
        >
          <span aria-hidden="true">G</span> Continue with Google
        </button>

        <div className="divider-row">or sign in with email</div>

        <form onSubmit={(e) => void handleSubmit(e)}>
          <div className="field">
            <label htmlFor="signin-identifier">Email or Username *</label>
            <div className="input-with-icon">
              <span className="input-icon-left" aria-hidden="true">
                ✉️
              </span>
              <input
                id="signin-identifier"
                type="text"
                autoComplete="username"
                placeholder="Enter your email or username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="signin-password">Password *</label>
            <div className="input-with-icon">
              <span className="input-icon-left" aria-hidden="true">
                🔒
              </span>
              <input
                id="signin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="input-icon-right"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="auth-options-row">
            <label className="checkbox-row" style={{ margin: 0 }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              className="nav-btn"
              style={{ color: 'var(--primary)', fontWeight: 600, padding: 0 }}
              onClick={() =>
                setPopup({
                  type: 'success',
                  title: 'Password Reset',
                  message:
                    'Enter your registered email on the reset screen or contact your school administrator for password recovery.',
                })
              }
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            className="btn-cocoa"
            style={{ width: '100%' }}
            disabled={submitting}
          >
            {submitting ? 'Signing In…' : 'Sign In →'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.92rem' }}>
          Don&apos;t have an account?{' '}
          <button
            type="button"
            className="nav-btn"
            style={{ color: 'var(--primary)', fontWeight: 700, padding: 0 }}
            onClick={onNavigateRegister}
          >
            Register Now
          </button>
        </div>
      </div>
    </div>
  );
}
