import { useState } from 'react';
import { Eye, EyeOff, Lock, ShieldCheck, User } from 'lucide-react';

interface SuperAdminLoginPageProps {
  onLoginSuccess: (adminSession: { username: string; role: 'SUPER_ADMIN' }) => void;
}

export function SuperAdminLoginPage({ onLoginSuccess }: SuperAdminLoginPageProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!username.trim() || !password) {
      setError('Please enter both username and password.');
      return;
    }

    setLoading(true);
    try {
      const apiBase =
        (import.meta.env.VITE_API_BASE_URL as string | undefined) ?? 'http://localhost:4001/api/v1';
      const normalizedEmail =
        username.trim().toLowerCase() === 'admin'
          ? 'admin@skiilskuul.edu'
          : username.trim();
      const response = await fetch(`${apiBase}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail, password }),
      });

      if (!response.ok) {
        setError('Invalid credentials or unauthorized account.');
        return;
      }

      const payload = (await response.json()) as {
        data?: { user?: { role?: string; email?: string; username?: string }; accessToken?: string };
        user?: { role?: string; email?: string; username?: string };
        accessToken?: string;
      };

      const user = payload.data?.user ?? payload.user;
      const accessToken = payload.data?.accessToken ?? payload.accessToken ?? '';
      const isSuperAdmin =
        user?.role === 'SUPER_ADMIN' || user?.email === 'admin@skiilskuul.edu';

      if (!isSuperAdmin) {
        setError('Access denied: SUPER_ADMIN role is required.');
        return;
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(
        'skiilskuul_super_admin_session',
        JSON.stringify({
          username: user?.username ?? username.trim(),
          role: 'SUPER_ADMIN',
          token: accessToken,
        })
      );

      onLoginSuccess({
        username: user?.username ?? username.trim(),
        role: 'SUPER_ADMIN',
      });
    } catch {
      setError('Unable to reach authentication server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0b2f30 0%, #0f3d3e 55%, #115e59 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '24px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '420px',
          background: '#ffffff',
          borderRadius: '18px',
          padding: '32px 28px',
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.25)',
        }}
      >
        {/* Logo & Badge */}
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              background: '#e6f7f5',
              color: '#0f766e',
              padding: '6px 12px',
              borderRadius: '999px',
              fontSize: '0.78rem',
              fontWeight: 700,
              marginBottom: '12px',
            }}
          >
            <ShieldCheck size={15} />
            Skiilskuul Super Admin
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: '1.45rem',
              fontWeight: 800,
              color: '#0f172a',
            }}
          >
            Welcome Back, Super Admin
          </h1>
          <p style={{ margin: '6px 0 0', fontSize: '0.86rem', color: '#64748b' }}>
            Sign in to access the platform control center.
          </p>
        </div>

        {error && (
          <div
            role="alert"
            style={{
              background: '#fef2f2',
              border: '1px solid #fecaca',
              color: '#b91c1c',
              borderRadius: '10px',
              padding: '10px 12px',
              fontSize: '0.84rem',
              marginBottom: '16px',
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
            Username
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '9px 12px',
                marginTop: '6px',
              }}
            >
              <User size={16} color="#64748b" />
              <input
                type="text"
                placeholder="Enter admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="username"
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '0.9rem',
                  background: 'transparent',
                }}
              />
            </div>
          </label>

          <label style={{ fontSize: '0.84rem', fontWeight: 600, color: '#1e293b' }}>
            Password
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                border: '1px solid #cbd5e1',
                borderRadius: '10px',
                padding: '9px 12px',
                marginTop: '6px',
              }}
            >
              <Lock size={16} color="#64748b" />
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                style={{
                  border: 'none',
                  outline: 'none',
                  width: '100%',
                  fontSize: '0.9rem',
                  background: 'transparent',
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                style={{
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                  color: '#64748b',
                  padding: 0,
                  display: 'flex',
                }}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontSize: '0.82rem',
            }}
          >
            <label style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#475569' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember Me
            </label>
            <button
              type="button"
              onClick={() =>
                setError('Please contact system infrastructure administrator to reset Super Admin credentials.')
              }
              style={{
                border: 'none',
                background: 'transparent',
                color: '#0f766e',
                fontWeight: 600,
                cursor: 'pointer',
                padding: 0,
              }}
            >
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: '4px',
              width: '100%',
              padding: '11px 16px',
              borderRadius: '10px',
              border: 'none',
              background: '#10b981',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '0.94rem',
              cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.75 : 1,
            }}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}
