import { useState } from 'react';
import {
  ArrowLeft,
  BarChart2,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Megaphone,
  RefreshCw,
  Search,
  Users,
} from 'lucide-react';
import type { TeacherTab } from '../components/TeacherSidebar';

interface TeacherMyClassesPageProps {
  onNavigateTab: (tab: TeacherTab) => void;
}

interface ClassItem {
  id: string;
  code: string;
  grade: string;
  subject: string;
  students: number;
  performance: number;
  attendance: number;
  status: 'Active' | 'Inactive';
  year: string;
  lastActivity: string;
}

const ASSIGNED_CLASSES: ClassItem[] = [
  { id: 'xi-a', code: 'XI-A', grade: '11', subject: 'Physics', students: 42, performance: 92, attendance: 95, status: 'Active', year: '2026-27', lastActivity: 'Today, 10:15 AM' },
  { id: 'xi-b', code: 'XI-B', grade: '11', subject: 'Physics', students: 38, performance: 88, attendance: 91, status: 'Active', year: '2026-27', lastActivity: 'Yesterday' },
  { id: 'xii-a', code: 'XII-A', grade: '12', subject: 'Computer Science', students: 36, performance: 90, attendance: 94, status: 'Active', year: '2026-27', lastActivity: 'Today, 9:30 AM' },
  { id: 'x-a', code: 'X-A', grade: '10', subject: 'Mathematics', students: 34, performance: 86, attendance: 89, status: 'Active', year: '2026-27', lastActivity: '2 days ago' },
  { id: 'ix-b', code: 'IX-B', grade: '9', subject: 'Science', students: 32, performance: 89, attendance: 92, status: 'Active', year: '2026-27', lastActivity: 'Yesterday' },
];

const CLASS_STUDENTS = [
  { id: 'STU-101', name: 'Aasif Khan', attendance: '96%', perf: '94%', status: 'Active' },
  { id: 'STU-102', name: 'Ananya Patel', attendance: '98%', perf: '95%', status: 'Active' },
  { id: 'STU-103', name: 'Kabir Mehta', attendance: '91%', perf: '89%', status: 'Active' },
  { id: 'STU-104', name: 'Zoya Khan', attendance: '93%', perf: '91%', status: 'Active' },
];

export function TeacherMyClassesPage({ onNavigateTab }: TeacherMyClassesPageProps) {
  const [search, setSearch] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [sortBy, setSortBy] = useState<'name' | 'students' | 'perf'>('name');
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'Students' | 'Assignments' | 'Announcements' | 'Content'>('Students');
  const [studentSearch, setStudentSearch] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  const q = search.trim().toLowerCase();
  const filteredClasses = ASSIGNED_CLASSES.filter((c) => {
    if (gradeFilter !== 'All' && c.grade !== gradeFilter) return false;
    if (!q) return true;
    return c.code.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q);
  }).sort((a, b) => {
    if (sortBy === 'students') return b.students - a.students;
    if (sortBy === 'perf') return b.performance - a.performance;
    return a.code.localeCompare(b.code);
  });

  const selectedClass = ASSIGNED_CLASSES.find((c) => c.id === selectedClassId) ?? null;

  if (selectedClass) {
    const filteredStudents = CLASS_STUDENTS.filter(
      (s) => !studentSearch.trim() || s.name.toLowerCase().includes(studentSearch.toLowerCase()),
    );

    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setSelectedClassId(null)}
        >
          <ArrowLeft size={15} /> Back to My Classes
        </button>

        <section className="td-card">
          <div className="td-card-head">
            <div>
              <span className="sd-pill-teal">{selectedClass.code} • {selectedClass.year}</span>
              <h1 style={{ fontSize: '1.45rem', color: '#0f3d3e', marginTop: '6px' }}>
                {selectedClass.code} — {selectedClass.subject}
              </h1>
              <small style={{ color: '#5b7370' }}>
                {selectedClass.students} Enrolled Students • Attendance: {selectedClass.attendance}% •
                Last Activity: {selectedClass.lastActivity}
              </small>
            </div>
            <span className="sd-pill-teal">{selectedClass.performance}% Avg Performance</span>
          </div>

          <div className="sf-tabs-list" style={{ marginBottom: '14px' }}>
            {(['Students', 'Assignments', 'Announcements', 'Content'] as const).map((t) => (
              <button
                key={t}
                type="button"
                className={`sf-tab ${detailTab === t ? 'active' : ''}`}
                onClick={() => setDetailTab(t)}
              >
                {t}
              </button>
            ))}
          </div>

          {detailTab === 'Students' && (
            <div className="sd-stack">
              <div className="sf-search-pill" style={{ alignSelf: 'flex-start' }}>
                <Search size={14} />
                <input
                  type="search"
                  placeholder="Search students..."
                  value={studentSearch}
                  onChange={(e) => setStudentSearch(e.target.value)}
                />
              </div>
              {filteredStudents.map((st) => (
                <div key={st.id} className="sd-list-row">
                  <div>
                    <strong>{st.name}</strong>
                    <small>{st.id} • Attendance: {st.attendance} • Performance: {st.perf}</small>
                  </div>
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => onNavigateTab('Student Profiles')}
                  >
                    View Profile
                  </button>
                </div>
              ))}
            </div>
          )}

          {detailTab === 'Assignments' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Chapter 4 Problem Set</strong><small>Due Dec 28 • 34/42 Submitted</small></div>
                <button type="button" className="sd-btn-teal" onClick={() => onNavigateTab('Assignments')}>
                  Review
                </button>
              </div>
            </div>
          )}

          {detailTab === 'Announcements' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Winter Science Exhibition</strong><small>Published 2h ago</small></div>
                <button type="button" className="sd-quick-btn" onClick={() => onNavigateTab('Announcements')}>
                  Manage
                </button>
              </div>
            </div>
          )}

          {detailTab === 'Content' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Laws of Motion — Video &amp; Notes</strong><small>Shared with {selectedClass.code}</small></div>
                <button type="button" className="sd-quick-btn" onClick={() => onNavigateTab('Learning Content')}>
                  Open
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>My Classes</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>My Classes</h1>
          <p>Manage your assigned classes, explore students and monitor classroom activity.</p>
        </div>
        <button
          type="button"
          className="sd-btn-teal"
          onClick={() => notify('Classes refreshed!')}
        >
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* 4 Statistics Cards */}
      <div className="ev-stats-grid">
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><BookOpen size={19} color="#0f766e" /></div>
          <div><strong>{ASSIGNED_CLASSES.length}</strong><span>Assigned Classes</span></div>
        </article>
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><Users size={19} color="#2563eb" /></div>
          <div><strong>182</strong><span>Total Students</span></div>
        </article>
        <article className="td-stat-card td-stat-mint">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#059669" /></div>
          <div><strong>{ASSIGNED_CLASSES.length}</strong><span>Active Classes</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><BarChart2 size={19} color="#7c3aed" /></div>
          <div><strong>89%</strong><span>Avg Performance</span></div>
        </article>
      </div>

      {/* Search & Filters */}
      <div className="ex-filters-bar">
        <div className="sf-search-pill">
          <Search size={14} />
          <input
            type="search"
            placeholder="Search by class, section, or subject..."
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
          <option value="name">Sort: Class Name</option>
          <option value="students">Sort: Students</option>
          <option value="perf">Sort: Highest Performance</option>
        </select>
        {(search || gradeFilter !== 'All') && (
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => {
              setSearch('');
              setGradeFilter('All');
            }}
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Assigned Classes Grid */}
      <div className="ex-cards-grid">
        {filteredClasses.map((cls) => (
          <article key={cls.id} className="td-card">
            <div className="sd-project-top">
              <span className="td-class-badge">{cls.code}</span>
              <span className="sd-pill-teal">{cls.status}</span>
            </div>
            <h3 style={{ fontSize: '1.08rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
              {cls.subject}
            </h3>
            <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
              {cls.students} Students • Performance: {cls.performance}% • Attendance: {cls.attendance}%
            </small>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => setSelectedClassId(cls.id)}
              >
                View Class
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => {
                  setSelectedClassId(cls.id);
                  setDetailTab('Students');
                }}
              >
                Students
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => onNavigateTab('Assignments')}
              >
                <ClipboardList size={13} /> Assignments
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => onNavigateTab('Announcements')}
              >
                <Megaphone size={13} /> Announce
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
