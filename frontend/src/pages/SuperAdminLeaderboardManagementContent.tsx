import { useMemo, useState } from 'react';
import {
  Award,
  BarChart3,
  Building2,
  Clock,
  Download,
  Eye,
  Medal,
  Plus,
  Search,
  Settings,
  Trophy,
  Users,
  X,
} from 'lucide-react';

interface RankedStudent {
  rank: number;
  id: string;
  name: string;
  school: string;
  state: string;
  grade: string;
  points: number;
  badges: number;
  prevRank: number;
}

const INITIAL_RANKINGS: RankedStudent[] = [
  {
    rank: 1,
    id: 'STU-2004',
    name: 'Ananya Iyer',
    school: 'Greenwood Public School',
    state: 'Karnataka',
    grade: 'Class 12',
    points: 4820,
    badges: 12,
    prevRank: 2,
  },
  {
    rank: 2,
    id: 'STU-2001',
    name: 'Aarav Sharma',
    school: 'Delhi Public School, Bengaluru',
    state: 'Karnataka',
    grade: 'Class 11',
    points: 4690,
    badges: 10,
    prevRank: 1,
  },
  {
    rank: 3,
    id: 'STU-2002',
    name: 'Diya Patel',
    school: 'Greenwood Public School',
    state: 'Karnataka',
    grade: 'Class 12',
    points: 4410,
    badges: 9,
    prevRank: 4,
  },
  {
    rank: 4,
    id: 'STU-2005',
    name: 'Kabir Nair',
    school: 'Delhi Public School, Bengaluru',
    state: 'Karnataka',
    grade: 'Class 10',
    points: 3980,
    badges: 7,
    prevRank: 5,
  },
];

const TABS = [
  'Overview',
  'Student Rankings',
  'School Leaderboard',
  'National Leaderboard',
  'Points Management',
  'Badge Management',
  'Ranking Rules',
  'Ranking History',
] as const;

export function SuperAdminLeaderboardManagementContent() {
  const [students, setStudents] = useState<RankedStudent[]>(INITIAL_RANKINGS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [drawerStudent, setDrawerStudent] = useState<RankedStudent | null>(null);
  const [showAdjustModal, setShowAdjustModal] = useState(false);

  // Manual points adjustment
  const [adjStudentId, setAdjStudentId] = useState('STU-2001');
  const [adjPoints, setAdjPoints] = useState('50');
  const [adjReason, setAdjReason] = useState('');

  const [historyLogs, setHistoryLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'lblog-1',
      text: 'Recalculated National & School Leaderboards for December 2026',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
  ]);

  const stats = useMemo(() => {
    const totalPoints = students.reduce((acc, s) => acc + s.points, 0);
    return {
      rankedStudents: students.length,
      totalPoints,
      activeBadges: 18,
      activeLeaderboards: 4,
      pendingReviews: 3,
      schools: new Set(students.map((s) => s.school)).size,
    };
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students
      .filter((s) => {
        const matchesGrade = gradeFilter === 'All' || s.grade === gradeFilter;
        const q = searchQuery.trim().toLowerCase();
        const matchesSearch =
          !q ||
          s.name.toLowerCase().includes(q) ||
          s.id.toLowerCase().includes(q) ||
          s.school.toLowerCase().includes(q);
        return matchesGrade && matchesSearch;
      })
      .sort((a, b) => b.points - a.points);
  }, [students, gradeFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Rank', 'Student ID', 'Name', 'School', 'Class', 'Points', 'Badges', 'Previous Rank'],
      ...filteredStudents.map((s, idx) => [
        String(idx + 1),
        s.id,
        s.name,
        s.school,
        s.grade,
        String(s.points),
        String(s.badges),
        String(s.prevRank),
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-leaderboard-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAdjustPoints = () => {
    const delta = Number(adjPoints);
    if (!adjReason.trim() || Number.isNaN(delta) || delta === 0) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === adjStudentId ? { ...s, points: Math.max(0, s.points + delta) } : s
      )
    );
    setHistoryLogs((prev) => [
      {
        id: `lblog-${Date.now()}`,
        text: `Adjusted ${delta > 0 ? '+' : ''}${delta} pts for ${adjStudentId}: ${adjReason.trim()}`,
        actor: 'Aasif Khan',
        time: 'Just now',
      },
      ...prev,
    ]);
    setAdjReason('');
    setShowAdjustModal(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Leaderboard Management</span>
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
            Leaderboard Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage student points, badges, rankings and school-level and national-level
            leaderboards.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowAdjustModal(true)}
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
            <Plus size={15} />
            Adjust Points
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('Ranking Rules')}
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
            <Settings size={15} />
            Ranking Rules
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
            Export Rankings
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
          { label: 'Total Ranked Students', value: stats.rankedStudents, bg: '#eff6ff', color: '#3b82f6', icon: Users, tab: 'Student Rankings' as const },
          { label: 'Total Points Awarded', value: stats.totalPoints.toLocaleString(), bg: '#ecfdf5', color: '#10b981', icon: Trophy, tab: 'Points Management' as const },
          { label: 'Active Badges', value: stats.activeBadges, bg: '#f5f3ff', color: '#8b5cf6', icon: Medal, tab: 'Badge Management' as const },
          { label: 'Active Leaderboards', value: stats.activeLeaderboards, bg: '#f0fdfa', color: '#14b8a6', icon: BarChart3, tab: 'National Leaderboard' as const },
          { label: 'Pending Point Reviews', value: stats.pendingReviews, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Points Management' as const },
          { label: 'Participating Schools', value: stats.schools, bg: '#fff7ed', color: '#f59e0b', icon: Building2, tab: 'School Leaderboard' as const },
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

      {activeTab === 'Ranking History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Ranking &amp; Points Audit History
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {historyLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>{log.text}</span>
                <span style={{ color: '#64748b' }}>
                  {log.actor} • {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : activeTab === 'Ranking Rules' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            fontSize: '0.84rem',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700 }}>
            Configured Ranking &amp; Tie-Breaking Rules
          </h2>
          <ul style={{ margin: 0, paddingLeft: '18px', color: '#475569' }}>
            <li>School Leaderboard Aggregation: Total Eligible Student Points</li>
            <li>Tie-breaker 1: Higher verified achievement points</li>
            <li>Tie-breaker 2: Higher competition performance points</li>
            <li>Tie-breaker 3: Earlier date of reaching the score</li>
          </ul>
        </div>
      ) : (
        <>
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
                placeholder="Search by student name, ID or school..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Classes</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setGradeFilter('All');
              }}
              style={{
                padding: '7px 12px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Clear Filters
            </button>
          </div>

          {/* Rankings Table */}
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
                  <th style={{ padding: '10px 12px' }}>Rank</th>
                  <th style={{ padding: '10px 8px' }}>Student</th>
                  <th style={{ padding: '10px 8px' }}>Student ID</th>
                  <th style={{ padding: '10px 8px' }}>School</th>
                  <th style={{ padding: '10px 8px' }}>Class</th>
                  <th style={{ padding: '10px 8px' }}>Total Points</th>
                  <th style={{ padding: '10px 8px' }}>Badges</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((s, index) => (
                  <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 800, color: '#0f766e' }}>
                      #{index + 1}
                    </td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{s.name}</td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{s.id}</td>
                    <td style={{ padding: '10px 8px' }}>{s.school}</td>
                    <td style={{ padding: '10px 8px' }}>{s.grade}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 700 }}>{s.points.toLocaleString()}</td>
                    <td style={{ padding: '10px 8px' }}>{s.badges}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <button
                        type="button"
                        onClick={() => setDrawerStudent(s)}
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
        </>
      )}

      {/* Student Ranking Drawer */}
      {drawerStudent && (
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
                Student Ranking Breakdown
              </h3>
              <button
                type="button"
                onClick={() => setDrawerStudent(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerStudent.name}
              </div>
              <div>{drawerStudent.id} • {drawerStudent.school} ({drawerStudent.grade})</div>
              <div style={{ marginTop: '6px' }}>
                <Award size={14} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                <strong>{drawerStudent.points.toLocaleString()} pts</strong> • {drawerStudent.badges} badges
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Manual Points Adjustment Modal */}
      {showAdjustModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              Manual Points Adjustment
            </h3>
            <select
              value={adjStudentId}
              onChange={(e) => setAdjStudentId(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name} ({s.id})
                </option>
              ))}
            </select>
            <input
              type="number"
              placeholder="Points (+ or -)"
              value={adjPoints}
              onChange={(e) => setAdjPoints(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <textarea
              rows={3}
              placeholder="Enter required reason for points adjustment..."
              value={adjReason}
              onChange={(e) => setAdjReason(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowAdjustModal(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={!adjReason.trim()}
                onClick={handleAdjustPoints}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Apply Adjustment
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
