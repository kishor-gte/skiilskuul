import { useState } from 'react';
import {
  Activity,
  BarChart3,
  Building2,
  Download,
  FileSpreadsheet,
  GraduationCap,
  TrendingUp,
  Trophy,
  UserPlus,
  Users,
} from 'lucide-react';

const TABS = [
  'Overview',
  'User Growth',
  'User Engagement',
  'School Activity',
  'Competition Statistics',
  'Platform Activity',
  'Reports Centre',
] as const;

const SCHOOL_METRICS = [
  { name: 'Delhi Public School, Bengaluru', students: 1420, teachers: 86, competitions: 14, engagement: '92%' },
  { name: 'Greenwood Public School', students: 980, teachers: 62, competitions: 11, engagement: '89%' },
  { name: 'Kendriya Vidyalaya Hebbal', students: 1120, teachers: 54, competitions: 9, engagement: '85%' },
];

export function SuperAdminAnalyticsReportsContent() {
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [academicYear, setAcademicYear] = useState('2026–27');

  const handleExportCsv = (reportName = 'overall-platform-analytics') => {
    const rows = [
      ['School', 'Students', 'Teachers', 'Competitions', 'Engagement'],
      ...SCHOOL_METRICS.map((s) => [
        s.name,
        String(s.students),
        String(s.teachers),
        String(s.competitions),
        s.engagement,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skiilskuul-${reportName}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Analytics &amp; Reports</span>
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
            Analytics &amp; Reports
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Monitor platform growth, user engagement, school performance and competition activity.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.83rem' }}
          >
            <option value="Today">Today</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Last 90 Days">Last 90 Days</option>
            <option value="This Year">This Year</option>
          </select>
          <select
            value={academicYear}
            onChange={(e) => setAcademicYear(e.target.value)}
            style={{ padding: '8px 12px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.83rem' }}
          >
            <option value="2026–27">AY 2026–27</option>
            <option value="2025–26">AY 2025–26</option>
          </select>
          <button
            type="button"
            onClick={() => handleExportCsv()}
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
            <Download size={15} />
            Export Report
          </button>
        </div>
      </div>

      {/* 8 Overview Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Registered Users', value: '12,480', delta: '+8.4%', bg: '#ecfdf5', color: '#10b981', icon: Users },
          { label: 'Active Users', value: '9,840', delta: '+6.2%', bg: '#eff6ff', color: '#3b82f6', icon: Activity },
          { label: 'New Registrations', value: '1,120', delta: '+11.5%', bg: '#f5f3ff', color: '#8b5cf6', icon: UserPlus },
          { label: 'Total Schools', value: '54', delta: '+12.5%', bg: '#fff7ed', color: '#f59e0b', icon: Building2 },
          { label: 'Active Schools', value: '48', delta: '+9.0%', bg: '#f0fdfa', color: '#14b8a6', icon: GraduationCap },
          { label: 'Total Competitions', value: '128', delta: '+18.7%', bg: '#fdf2f8', color: '#ec4899', icon: Trophy },
          { label: 'Competition Participants', value: '8,160', delta: '+14.1%', bg: '#eff6ff', color: '#2563eb', icon: BarChart3 },
          { label: 'Platform Engagement', value: '88.4%', delta: '+3.2%', bg: '#ecfdf5', color: '#059669', icon: TrendingUp },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              style={{
                background: card.bg,
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                <span style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
                  {card.value}
                </span>
                <span style={{ fontSize: '0.74rem', fontWeight: 700, color: '#16a34a' }}>
                  ↑ {card.delta}
                </span>
              </div>
            </div>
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

      {activeTab === 'Reports Centre' ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '12px',
          }}
        >
          {[
            'User Growth Report',
            'User Engagement Report',
            'School Activity Report',
            'Competition Statistics Report',
            'Platform Activity Report',
            'Overall Platform Performance Report',
          ].map((rep) => (
            <div
              key={rep}
              style={{
                background: '#ffffff',
                borderRadius: '12px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ fontWeight: 700, fontSize: '0.92rem', marginBottom: '6px' }}>{rep}</div>
              <div style={{ fontSize: '0.78rem', color: '#64748b', marginBottom: '12px' }}>
                Period: {dateRange} • AY {academicYear}
              </div>
              <button
                type="button"
                onClick={() => handleExportCsv(rep.toLowerCase().replace(/\s+/g, '-'))}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <FileSpreadsheet size={14} />
                Export CSV
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 12px', fontSize: '1.02rem', fontWeight: 700 }}>
            {activeTab} ({dateRange} • AY {academicYear})
          </h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
                  <th style={{ padding: '10px 12px' }}>School Name</th>
                  <th style={{ padding: '10px 8px' }}>Students</th>
                  <th style={{ padding: '10px 8px' }}>Teachers</th>
                  <th style={{ padding: '10px 8px' }}>Competitions</th>
                  <th style={{ padding: '10px 12px' }}>Engagement</th>
                </tr>
              </thead>
              <tbody>
                {SCHOOL_METRICS.map((s) => (
                  <tr key={s.name} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>{s.name}</td>
                    <td style={{ padding: '10px 8px' }}>{s.students}</td>
                    <td style={{ padding: '10px 8px' }}>{s.teachers}</td>
                    <td style={{ padding: '10px 8px' }}>{s.competitions}</td>
                    <td style={{ padding: '10px 12px', fontWeight: 700, color: '#059669' }}>
                      {s.engagement}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
