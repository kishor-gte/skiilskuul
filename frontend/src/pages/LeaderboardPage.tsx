import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Minus,
  RefreshCw,
  Search,
  Trophy,
} from 'lucide-react';

interface LeaderboardPageProps {
  userName: string;
}

type LbTab = 'School' | 'City' | 'National' | 'Competition';
type Period = 'Weekly' | 'Monthly' | 'All Time';

interface RankEntry {
  rank: number;
  name: string;
  classNum: string;
  school: string;
  city: string;
  points: number;
  achievements: number;
  delta: number;
  isYou?: boolean;
}

const SCHOOL_RANKS: RankEntry[] = [
  { rank: 1, name: 'Ananya Patel', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2840, achievements: 9, delta: 2 },
  { rank: 2, name: 'Aasif Khan', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2710, achievements: 8, delta: 3, isYou: true },
  { rank: 3, name: 'Rohan Verma', classNum: '11', school: 'Delhi Public School', city: 'Bengaluru', points: 2540, achievements: 7, delta: -1 },
  { rank: 4, name: 'Devansh Rao', classNum: '9', school: 'Delhi Public School', city: 'Bengaluru', points: 2340, achievements: 5, delta: 0 },
];

const CITY_RANKS: RankEntry[] = [
  { rank: 1, name: 'Ananya Patel', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2840, achievements: 9, delta: 1 },
  { rank: 2, name: 'Zoya Khan', classNum: '10', school: 'Bishop Cotton', city: 'Bengaluru', points: 2760, achievements: 8, delta: 2 },
  { rank: 3, name: 'Aasif Khan', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2710, achievements: 8, delta: 4, isYou: true },
  { rank: 4, name: 'Maya Lin', classNum: '10', school: 'National Public School', city: 'Bengaluru', points: 2610, achievements: 6, delta: -1 },
];

const NATIONAL_RANKS: RankEntry[] = [
  { rank: 1, name: 'Kabir Mehta', classNum: '11', school: 'NPS Mumbai', city: 'Mumbai', points: 3120, achievements: 11, delta: 1 },
  { rank: 2, name: 'Ananya Patel', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2840, achievements: 9, delta: 0 },
  { rank: 3, name: 'Ishaan Gupta', classNum: '12', school: 'Modern School', city: 'New Delhi', points: 2790, achievements: 9, delta: 2 },
  { rank: 4, name: 'Aasif Khan', classNum: '12', school: 'Delhi Public School', city: 'Bengaluru', points: 2710, achievements: 8, delta: 5, isYou: true },
];

const COMP_RESULTS: Record<string, { published: boolean; rows: Array<{ rank: number; name: string; school: string; score: string; status: string }> }> = {
  'National Quiz Battle': {
    published: true,
    rows: [
      { rank: 1, name: 'Aasif Khan', school: 'Delhi Public School', score: '96 / 100', status: 'Winner' },
      { rank: 2, name: 'Ananya Patel', school: 'Delhi Public School', score: '92 / 100', status: '1st Runner-up' },
      { rank: 3, name: 'Kabir Mehta', school: 'NPS Mumbai', score: '89 / 100', status: '2nd Runner-up' },
    ],
  },
  'Coding Championship 2026': {
    published: false,
    rows: [],
  },
};

export function LeaderboardPage({ userName }: LeaderboardPageProps) {
  const [activeTab, setActiveTab] = useState<LbTab>('School');
  const [period, setPeriod] = useState<Period>('Weekly');
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [selectedComp, setSelectedComp] = useState('National Quiz Battle');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const baseDataset =
    activeTab === 'School'
      ? SCHOOL_RANKS
      : activeTab === 'City'
        ? CITY_RANKS
        : NATIONAL_RANKS;

  const q = search.trim().toLowerCase();
  const filteredRows = baseDataset.filter((r) => {
    if (classFilter !== 'All' && r.classNum !== classFilter) return false;
    if (!q) return true;
    return (
      r.name.toLowerCase().includes(q) ||
      r.school.toLowerCase().includes(q) ||
      r.city.toLowerCase().includes(q)
    );
  });

  const topThree = baseDataset.slice(0, 3);
  const compData = COMP_RESULTS[selectedComp];

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Header */}
      <div className="sf-header">
        <div>
          <h1>Leaderboard</h1>
          <p>Celebrate your progress, compete with talented students and see where you stand.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-tabs-list">
            {(['Weekly', 'Monthly', 'All Time'] as Period[]).map((p) => (
              <button
                key={p}
                type="button"
                className={`sf-tab ${period === p ? 'active' : ''}`}
                onClick={() => setPeriod(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify(`Rankings refreshed (${period})`)}
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* 4 Performance Overview Cards */}
      <div className="ev-stats-grid">
        <div className="sd-stat-box"><strong>#4</strong><small>My Global Rank</small></div>
        <div className="sd-stat-box"><strong>#2</strong><small>My School Rank</small></div>
        <div className="sd-stat-box"><strong>2,710</strong><small>Total Points</small></div>
        <div className="sd-stat-box"><strong>+3 ↑</strong><small>Rank Progress ({period})</small></div>
      </div>

      {/* 4 Navigation Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['School', 'City', 'National', 'Competition'] as LbTab[]).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={activeTab === tab}
              className={`sf-tab ${activeTab === tab ? 'active' : ''}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
        <span style={{ fontSize: '0.82rem', color: '#5b7370' }}>
          Every achievement moves you one step higher.
        </span>
      </div>

      {/* Competition Tab */}
      {activeTab === 'Competition' ? (
        <section className="sd-panel">
          <div className="sd-panel-title">
            <span>Competition Rankings</span>
            <select
              value={selectedComp}
              onChange={(e) => setSelectedComp(e.target.value)}
              style={{ padding: '7px 12px', borderRadius: '10px', border: '1px solid #dce6e3' }}
            >
              <option value="National Quiz Battle">National Quiz Battle</option>
              <option value="Coding Championship 2026">Coding Championship 2026</option>
            </select>
          </div>

          {!compData?.published ? (
            <div className="ex-empty">
              <p>Results Not Published Yet for {selectedComp}.</p>
            </div>
          ) : (
            <div className="sd-stack">
              {compData.rows.map((r) => (
                <div key={r.rank} className="sd-list-row">
                  <div>
                    <strong>#{r.rank} {r.name}</strong>
                    <small>{r.school}</small>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className="sd-pill-gold">{r.status}</span>
                    <span className="sd-pill-teal">{r.score}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      ) : (
        <>
          {/* Top 3 Podium */}
          <section className="lb-podium" aria-label="Top Three Winners">
            {/* Rank 2 (Left) */}
            {topThree[1] && (
              <div className="lb-podium-card lb-silver">
                <span className="lb-medal">🥈 #2</span>
                <strong>{topThree[1].name}</strong>
                <small>{topThree[1].school}</small>
                <span className="sd-pill-teal">{topThree[1].points} pts</span>
              </div>
            )}
            {/* Rank 1 (Center Elevated) */}
            {topThree[0] && (
              <div className="lb-podium-card lb-gold">
                <span className="lb-medal">🥇 #1</span>
                <strong>{topThree[0].name}</strong>
                <small>{topThree[0].school}</small>
                <span className="sd-pill-gold">{topThree[0].points} pts</span>
              </div>
            )}
            {/* Rank 3 (Right) */}
            {topThree[2] && (
              <div className="lb-podium-card lb-bronze">
                <span className="lb-medal">🥉 #3</span>
                <strong>{topThree[2].name}</strong>
                <small>{topThree[2].school}</small>
                <span className="sd-pill-teal">{topThree[2].points} pts</span>
              </div>
            )}
          </section>

          {/* Search & Class Filter */}
          <div className="ex-filters-bar">
            <div className="sf-search-pill">
              <Search size={14} />
              <input
                type="search"
                placeholder="Search student, school, city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
              <option value="All">All Classes</option>
              <option value="9">Class 9</option>
              <option value="10">Class 10</option>
              <option value="11">Class 11</option>
              <option value="12">Class 12</option>
            </select>
          </div>

          {/* Complete Rankings Table */}
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span>{activeTab} Rankings ({period})</span>
              <span className="sd-pill-teal">{filteredRows.length} students</span>
            </div>
            <div className="sd-stack">
              {filteredRows.map((row) => (
                <div
                  key={row.name}
                  className={`sd-list-row ${row.isYou ? 'lb-you-row' : ''}`}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="sd-pill-teal">#{row.rank}</span>
                    <div>
                      <strong>
                        {row.isYou ? userName || row.name : row.name}{' '}
                        {row.isYou && <span className="sd-pill-gold">You</span>}
                      </strong>
                      <small>
                        Class {row.classNum} • {row.school} • {row.city}
                      </small>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '0.8rem', color: '#5b7370' }}>
                      <Award size={13} /> {row.achievements}
                    </span>
                    <strong style={{ color: '#0f3d3e' }}>{row.points} pts</strong>
                    {row.delta > 0 ? (
                      <span style={{ color: '#10b981', fontSize: '0.78rem', fontWeight: 700 }}>
                        <ArrowUp size={13} /> {row.delta}
                      </span>
                    ) : row.delta < 0 ? (
                      <span style={{ color: '#ef4444', fontSize: '0.78rem', fontWeight: 700 }}>
                        <ArrowDown size={13} /> {Math.abs(row.delta)}
                      </span>
                    ) : (
                      <span style={{ color: '#94a3b8', fontSize: '0.78rem' }}>
                        <Minus size={13} />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* How Rankings Work */}
      <section className="sd-panel">
        <div className="sd-panel-title">
          <span><Trophy size={16} /> How Rankings Work</span>
        </div>
        <p style={{ fontSize: '0.86rem', color: '#4d6664' }}>
          Points are awarded for verified competition placements, completed Learning Hub modules,
          verified Talent Passport projects, and approved event participation.
        </p>
      </section>
    </div>
  );
}
