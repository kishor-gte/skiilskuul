import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Eye,
  Lock,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserX,
  X,
} from 'lucide-react';

interface SecurityEventRecord {
  id: string;
  eventType: string;
  user: string;
  role: string;
  ip: string;
  device: string;
  date: string;
  severity: 'Critical' | 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Resolved' | 'Monitoring';
}

const INITIAL_EVENTS: SecurityEventRecord[] = [
  {
    id: 'SEC-901',
    eventType: 'Repeated Failed Logins',
    user: 'rohan_v (STU-2003)',
    role: 'Student',
    ip: '192.168.1.**',
    device: 'Chrome / Windows',
    date: 'Dec 23, 2026',
    severity: 'High',
    status: 'Active',
  },
  {
    id: 'SEC-902',
    eventType: 'Admin Login',
    user: 'Aasif Khan (admin)',
    role: 'SUPER_ADMIN',
    ip: '10.0.0.**',
    device: 'Chrome / Windows',
    date: 'Dec 23, 2026',
    severity: 'Low',
    status: 'Resolved',
  },
  {
    id: 'SEC-903',
    eventType: 'Account Suspended',
    user: 'rajesh_nair (TCH-3004)',
    role: 'Teacher',
    ip: '172.16.0.**',
    device: 'System Policy',
    date: 'Dec 22, 2026',
    severity: 'Medium',
    status: 'Monitoring',
  },
];

const TABS = [
  'Overview',
  'Privacy Controls',
  'Blocked Users',
  'Account Suspensions',
  'Security Logs',
  'Login Monitoring',
  'Security Alerts',
  'Access Control',
  'Safety Settings',
] as const;

export function SuperAdminSafetySecurityContent() {
  const [events, setEvents] = useState<SecurityEventRecord[]>(INITIAL_EVENTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [drawerEvent, setDrawerEvent] = useState<SecurityEventRecord | null>(null);

  const stats = useMemo(() => {
    return {
      totalEvents: events.length,
      blockedUsers: 2,
      suspendedAccounts: 3,
      failedLogins: 14,
      activeAlerts: events.filter((e) => e.status === 'Active').length,
      privacyPending: 1,
    };
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchesSev = severityFilter === 'All' || e.severity === severityFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        e.id.toLowerCase().includes(q) ||
        e.eventType.toLowerCase().includes(q) ||
        e.user.toLowerCase().includes(q);
      return matchesSev && matchesSearch;
    });
  }, [events, severityFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Event ID', 'Event Type', 'User', 'Role', 'IP', 'Device', 'Date', 'Severity', 'Status'],
      ...filteredEvents.map((e) => [
        e.id,
        e.eventType,
        e.user,
        e.role,
        e.ip,
        e.device,
        e.date,
        e.severity,
        e.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-security-report.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleResolveEvent = (id: string) => {
    setEvents((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: 'Resolved' } : e))
    );
    setDrawerEvent(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Safety &amp; Security</span>
      </div>

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
            Safety &amp; Security
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Monitor platform security, protect student privacy, manage blocked users and
            suspensions, and review security activities.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setActiveTab('Security Alerts')}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <ShieldAlert size={15} />
            Review Security Alerts ({stats.activeAlerts})
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Download size={15} />
            Export Security Report
          </button>
        </div>
      </div>

      {/* 6 Pastel Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Security Events', value: stats.totalEvents, bg: '#eff6ff', color: '#3b82f6', icon: ShieldCheck, tab: 'Security Logs' as const },
          { label: 'Active Blocked Users', value: stats.blockedUsers, bg: '#fef2f2', color: '#dc2626', icon: UserX, tab: 'Blocked Users' as const },
          { label: 'Suspended Accounts', value: stats.suspendedAccounts, bg: '#fff7ed', color: '#f59e0b', icon: Lock, tab: 'Account Suspensions' as const },
          { label: 'Failed Login Attempts', value: stats.failedLogins, bg: '#fefce8', color: '#ca8a04', icon: AlertTriangle, tab: 'Login Monitoring' as const },
          { label: 'Active Security Alerts', value: stats.activeAlerts, bg: '#fef2f2', color: '#dc2626', icon: ShieldAlert, tab: 'Security Alerts' as const },
          { label: 'Privacy Requests Pending', value: stats.privacyPending, bg: '#f5f3ff', color: '#8b5cf6', icon: CheckCircle2, tab: 'Privacy Controls' as const },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setActiveTab(card.tab)}
              style={{
                background: card.bg,
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                {card.value}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          background: '#ffffff',
          padding: '8px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: active ? 700 : 500,
                background: active ? '#10b981' : 'transparent',
                color: active ? '#ffffff' : '#475569',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* Search & Filters */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '9px',
            padding: '7px 12px',
            flex: 1,
            minWidth: '240px',
          }}
        >
          <Search size={15} color="#64748b" />
          <input
            type="text"
            placeholder="Search security events by ID, type or user..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>

        <select
          value={severityFilter}
          onChange={(e) => setSeverityFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Severities</option>
          <option value="Critical">Critical</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Security Events Table */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflowX: 'auto',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
              <th style={{ padding: '10px 12px' }}>Event ID</th>
              <th style={{ padding: '10px 8px' }}>Event Type</th>
              <th style={{ padding: '10px 8px' }}>User</th>
              <th style={{ padding: '10px 8px' }}>IP Address</th>
              <th style={{ padding: '10px 8px' }}>Device</th>
              <th style={{ padding: '10px 8px' }}>Date</th>
              <th style={{ padding: '10px 8px' }}>Severity</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.map((e) => (
              <tr key={e.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{e.id}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{e.eventType}</td>
                <td style={{ padding: '10px 8px' }}>{e.user}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{e.ip}</td>
                <td style={{ padding: '10px 8px' }}>{e.device}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{e.date}</td>
                <td style={{ padding: '10px 8px' }}>{e.severity}</td>
                <td style={{ padding: '10px 8px' }}>{e.status}</td>
                <td style={{ padding: '10px 12px' }}>
                  <button
                    type="button"
                    onClick={() => setDrawerEvent(e)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={13} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Event Details Drawer */}
      {drawerEvent && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              height: '100%',
              padding: '22px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                Security Event Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerEvent(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerEvent.id} • {drawerEvent.eventType}
              </div>
              <div><strong>User:</strong> {drawerEvent.user} ({drawerEvent.role})</div>
              <div><strong>IP / Device:</strong> {drawerEvent.ip} • {drawerEvent.device}</div>
              <div><strong>Severity:</strong> {drawerEvent.severity} • Status: {drawerEvent.status}</div>
            </div>

            {drawerEvent.status !== 'Resolved' && (
              <button
                type="button"
                onClick={() => handleResolveEvent(drawerEvent.id)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Mark Resolved
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
