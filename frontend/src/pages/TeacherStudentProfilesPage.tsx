import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  BarChart2,
  CheckCircle2,
  Download,
  LayoutGrid,
  List,
  RefreshCw,
  Search,
  Users,
} from 'lucide-react';

interface StudentRecord {
  id: string;
  name: string;
  username: string;
  classCode: string;
  grade: string;
  school: string;
  email: string;
  performance: number;
  attendance: number;
  assignmentsDone: number;
  achievements: number;
  status: 'Active' | 'Inactive';
}

const STUDENTS: StudentRecord[] = [
  { id: 'STU-101', name: 'Aasif Khan', username: '@aasifkhan', classCode: 'XII-A', grade: '12', school: 'Delhi Public School', email: 'aasif.khan@student.skiilskuul.com', performance: 94, attendance: 96, assignmentsDone: 14, achievements: 8, status: 'Active' },
  { id: 'STU-102', name: 'Ananya Patel', username: '@ananyapatel', classCode: 'XII-A', grade: '12', school: 'Delhi Public School', email: 'ananya.p@student.skiilskuul.com', performance: 95, attendance: 98, assignmentsDone: 15, achievements: 9, status: 'Active' },
  { id: 'STU-103', name: 'Kabir Mehta', username: '@kabirmehta', classCode: 'XI-A', grade: '11', school: 'Delhi Public School', email: 'kabir.m@student.skiilskuul.com', performance: 89, attendance: 91, assignmentsDone: 12, achievements: 6, status: 'Active' },
  { id: 'STU-104', name: 'Zoya Khan', username: '@zoyakhan', classCode: 'X-A', grade: '10', school: 'Delhi Public School', email: 'zoya.k@student.skiilskuul.com', performance: 91, attendance: 93, assignmentsDone: 13, achievements: 7, status: 'Active' },
  { id: 'STU-105', name: 'Devansh Rao', username: '@devanshrao', classCode: 'IX-B', grade: '9', school: 'Delhi Public School', email: 'devansh.r@student.skiilskuul.com', performance: 72, attendance: 82, assignmentsDone: 8, achievements: 3, status: 'Active' },
];

export function TeacherStudentProfilesPage() {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'high' | 'low'>('name');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const q = search.trim().toLowerCase();
  const filtered = STUDENTS.filter((s) => {
    if (gradeFilter !== 'All' && s.grade !== gradeFilter) return false;
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.username.toLowerCase().includes(q) ||
      s.id.toLowerCase().includes(q) ||
      s.classCode.toLowerCase().includes(q)
    );
  }).sort((a, b) => {
    if (sortBy === 'high') return b.performance - a.performance;
    if (sortBy === 'low') return a.performance - b.performance;
    return a.name.localeCompare(b.name);
  });

  const selected = STUDENTS.find((s) => s.id === selectedId) ?? null;

  if (selected) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setSelectedId(null)}
        >
          <ArrowLeft size={15} /> Back to Student Profiles
        </button>

        <section className="td-card">
          <div className="td-card-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <div className="sd-avatar" style={{ width: '56px', height: '56px', fontSize: '1.1rem' }}>
                {selected.name.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h1 style={{ fontSize: '1.4rem', color: '#0f3d3e' }}>{selected.name}</h1>
                <small style={{ color: '#5b7370' }}>
                  {selected.username} • {selected.classCode} • {selected.school}
                </small>
              </div>
            </div>
            <span className="sd-pill-teal">{selected.status}</span>
          </div>

          <div className="sd-kv-grid" style={{ marginTop: '12px' }}>
            <div><small>Student ID</small><strong>{selected.id}</strong></div>
            <div><small>Email</small><strong>{selected.email}</strong></div>
            <div><small>Overall Performance</small><strong>{selected.performance}%</strong></div>
            <div><small>Attendance</small><strong>{selected.attendance}%</strong></div>
            <div><small>Assignments Completed</small><strong>{selected.assignmentsDone}</strong></div>
            <div><small>Verified Achievements</small><strong>{selected.achievements}</strong></div>
          </div>
        </section>

        <div className="sd-profile-grid">
          <section className="td-card">
            <div className="td-card-head"><h2>Academic Overview</h2></div>
            <div className="sd-stack">
              <div>
                <div className="sd-skill-top"><strong>Physics</strong><span className="sd-pill-teal">92%</span></div>
                <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '92%' }} /></div>
              </div>
              <div>
                <div className="sd-skill-top"><strong>Mathematics</strong><span className="sd-pill-teal">89%</span></div>
                <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '89%' }} /></div>
              </div>
              <div>
                <div className="sd-skill-top"><strong>Computer Science</strong><span className="sd-pill-teal">95%</span></div>
                <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '95%' }} /></div>
              </div>
            </div>
          </section>

          <section className="td-card">
            <div className="td-card-head"><h2>Recent Activity Timeline</h2></div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Submitted Chapter 4 Assignment</strong><small>Physics • Today</small></div>
                <span className="sd-pill-teal">Reviewed</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Earned Coding Championship Badge</strong><small>Talent Passport • 2 days ago</small></div>
                <span className="sd-pill-gold">Verified</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Student Profiles</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Student Profiles</h1>
          <p>View your students, understand their learning journey and monitor individual progress.</p>
        </div>
        <div className="td-header-controls">
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => notify('Exported authorised student list (CSV).')}
          >
            <Download size={14} /> Export CSV
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify('Student profiles refreshed!')}
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* 4 Statistics Cards */}
      <div className="ev-stats-grid">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><Users size={19} color="#2563eb" /></div>
          <div><strong>182</strong><span>Total Students</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>176</strong><span>Active Students</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><AlertCircle size={19} color="#ea580c" /></div>
          <div><strong>6</strong><span>Needing Attention</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><BarChart2 size={19} color="#7c3aed" /></div>
          <div><strong>89%</strong><span>Average Performance</span></div>
        </article>
      </div>

      {/* Search, Filters & View Switcher */}
      <div className="ex-filters-bar" style={{ justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="sf-search-pill">
            <Search size={14} />
            <input
              type="search"
              placeholder="Search name, username, ID, class..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select value={gradeFilter} onChange={(e) => setGradeFilter(e.target.value)}>
            <option value="All">All Classes</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value as typeof sortBy)}>
            <option value="name">Sort: Name</option>
            <option value="high">Sort: Highest Performance</option>
            <option value="low">Sort: Lowest Performance</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            className={`sd-tag-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={14} /> Cards
          </button>
          <button
            type="button"
            className={`sd-tag-btn ${viewMode === 'table' ? 'active' : ''}`}
            onClick={() => setViewMode('table')}
          >
            <List size={14} /> Table
          </button>
        </div>
      </div>

      {/* Directory */}
      {filtered.length === 0 ? (
        <div className="td-card ex-empty">
          <p>No students match your search.</p>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => {
              setSearch('');
              setGradeFilter('All');
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="ex-cards-grid">
          {filtered.map((st) => (
            <article key={st.id} className="td-card">
              <div className="sd-project-top">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className="sd-avatar">{st.name.slice(0, 2).toUpperCase()}</span>
                  <div>
                    <strong style={{ color: '#0f3d3e' }}>{st.name}</strong>
                    <small style={{ display: 'block', color: '#5b7370' }}>
                      {st.username} • {st.classCode}
                    </small>
                  </div>
                </div>
                <span className="sd-pill-teal">{st.performance}%</span>
              </div>
              <small style={{ color: '#5b7370', display: 'block', margin: '10px 0' }}>
                {st.assignmentsDone} Assignments • <Award size={12} /> {st.achievements} Achievements
              </small>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => setSelectedId(st.id)}
              >
                View Profile
              </button>
            </article>
          ))}
        </div>
      ) : (
        <section className="td-card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #e4ebe8', color: '#5b7370' }}>
                <th style={{ padding: '10px 8px' }}>Student</th>
                <th style={{ padding: '10px 8px' }}>ID</th>
                <th style={{ padding: '10px 8px' }}>Class</th>
                <th style={{ padding: '10px 8px' }}>Performance</th>
                <th style={{ padding: '10px 8px' }}>Attendance</th>
                <th style={{ padding: '10px 8px' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((st) => (
                <tr key={st.id} style={{ borderBottom: '1px solid #f1f5f3' }}>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>{st.name}</td>
                  <td style={{ padding: '10px 8px' }}>{st.id}</td>
                  <td style={{ padding: '10px 8px' }}>{st.classCode}</td>
                  <td style={{ padding: '10px 8px' }}><span className="sd-pill-teal">{st.performance}%</span></td>
                  <td style={{ padding: '10px 8px' }}>{st.attendance}%</td>
                  <td style={{ padding: '10px 8px' }}>
                    <button type="button" className="sd-quick-btn" onClick={() => setSelectedId(st.id)}>
                      View Profile
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
