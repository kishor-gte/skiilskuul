import { useCallback, useEffect, useState } from 'react';

const API_BASE_URL = 'http://localhost:4001/api/v1';

interface HealthPayload {
  success: boolean;
  data: {
    status: 'ok' | 'degraded';
    service: string;
    uptimeSeconds: number;
    database: 'connected' | 'disconnected' | 'not_configured';
  };
}

type CheckState = 'checking' | 'ok' | 'error';

interface HomePageProps {
  onNavigateSignIn: () => void;
}

export function HomePage({ onNavigateSignIn }: HomePageProps) {
  const [state, setState] = useState<CheckState>('checking');
  const [summary, setSummary] = useState<string>('Checking API connectivity...');

  const fetchHealth = useCallback(async (): Promise<{ state: CheckState; summary: string }> => {
    try {
      const res = await fetch(`${API_BASE_URL}/health`);
      if (!res.ok) {
        return { state: 'error', summary: `API responded with HTTP ${res.status}.` };
      }
      const payload = (await res.json()) as HealthPayload;
      return {
        state: payload.data.status === 'ok' ? 'ok' : 'error',
        summary: `Service: ${payload.data.service} · Database: ${payload.data.database} · Uptime: ${payload.data.uptimeSeconds}s`,
      };
    } catch {
      return {
        state: 'error',
        summary:
          'Could not reach http://localhost:4001/api/v1/health. Ensure the backend is running and CORS_ORIGINS includes http://localhost:5173.',
      };
    }
  }, []);

  const handleRefresh = useCallback(async () => {
    setState('checking');
    setSummary('Checking API connectivity...');
    const result = await fetchHealth();
    setState(result.state);
    setSummary(result.summary);
  }, [fetchHealth]);

  useEffect(() => {
    let active = true;
    void fetchHealth().then((result) => {
      if (!active) {
        return;
      }
      setState(result.state);
      setSummary(result.summary);
    });
    return () => {
      active = false;
    };
  }, [fetchHealth]);

  return (
    <>
      <section className="hero">
        <span className="badge">SkillSkuul Platform</span>
        <h1>Welcome to SkillSkuul</h1>
        <p>
          Your modular, security-first application shell is live and connected to the NestJS +
          PostgreSQL backend foundation.
        </p>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={onNavigateSignIn}>
            Sign In
          </button>
          <a
            className="btn btn-secondary"
            href="http://localhost:4001/api/docs"
            target="_blank"
            rel="noreferrer"
          >
            API Documentation
          </a>
        </div>
      </section>

      <section className="grid" aria-label="Platform highlights">
        <article className="card">
          <h3>Modular Backend API</h3>
          <p>
            Powered by NestJS 11 and strict TypeScript with versioned REST endpoints under{' '}
            <span className="mono">/api/v1</span>.
          </p>
        </article>
        <article className="card">
          <h3>PostgreSQL &amp; Prisma 6</h3>
          <p>
            Backed by PostgreSQL with type-safe Prisma migrations, readiness probes, and isolated
            test databases.
          </p>
        </article>
        <article className="card">
          <h3>Hardened Authentication</h3>
          <p>
            Argon2id password hashing, short-lived JWT access tokens, and rotating{' '}
            <span className="mono">HttpOnly</span> refresh cookies.
          </p>
        </article>
        <article className="card">
          <h3>Operational Readiness</h3>
          <p>
            Request ID tracing, structured HTTP logging, strict validation, rate limiting, and
            standardized error envelopes.
          </p>
        </article>
      </section>

      <section id="status" className="status-panel" aria-label="Backend health status">
        <div className="status-info">
          <h2>Backend API Status</h2>
          <p>{summary}</p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className={`status-pill ${state}`}>
            <span className="status-dot" />
            {state === 'ok' ? 'Connected' : state === 'checking' ? 'Checking' : 'Offline / CORS'}
          </span>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => void handleRefresh()}
            disabled={state === 'checking'}
          >
            Refresh
          </button>
        </div>
      </section>
    </>
  );
}
