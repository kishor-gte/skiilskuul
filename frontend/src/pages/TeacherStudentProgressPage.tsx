import { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  BarChart2,
  CheckCircle2,
  ClipboardCheck,
  Download,
  HelpCircle,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';
import type { TeacherTab } from '../components/TeacherSidebar';

interface TeacherStudentProgressPageProps {
  onNavigateTab: (tab: TeacherTab) => void;
}

interface ProgressRow {
  id: string;
  name: string;
  classCode: string;
  assignmentsPct: number;
  quizAvg: number;
  activity: string;
  competitions: number;
  overall: number;
  status: 'Performing' | 'Improving' | 'Needs Attention';
}

const STUDENT_PROGRESS: ProgressRow[] = [
  { id: 'STU-101', name: 'Aasif Khan', classCode: 'XII-A', assignmentsPct: 95, quizAvg: 94, activity: '18 lessons • Active today', competitions: 3, overall: 94, status: 'Performing' },
  { id: 'STU-102', name: 'Ananya Patel', classCode: 'XII-A', assignmentsPct: 98, quizAvg: 95, activity: '21 lessons • Active today', competitions: 4, overall: 96, status: 'Performing' },
  { id: 'STU-103', name: 'Kabir Mehta', classCode: 'XI-A', assignmentsPct: 88, quizAvg: 89, activity: '14 lessons • 2 days ago', competitions: 2, overall: 89, status: 'Improving' },
  { id: 'STU-104', name: 'Zoya Khan', classCode: 'X-A', assignmentsPct: 90, quizAvg: 91, activity: '16 lessons • Yesterday', competitions: 2, overall: 91, status: 'Performing' },
  { id: 'STU-105', name: 'Devansh Rao', classCode: 'IX-B', assignmentsPct: 62, quizAvg: 68, activity: '5 lessons • 6 days ago', competitions: 0, overall: 65, status: 'Needs Attention' },
];

const CLASS_SUMMARIES = [
  { code: 'XI-A', subject: 'Physics', students: 42, avg: 92, assignRate: 90 },
  { code: 'XII-A', subject: 'Computer Science', students: 36, avg: 90, assignRate: 94 },
  { code: 'IX-B', subject: 'Science', students: 32, avg: 84, assignRate: 78 },
];

export function TeacherStudentProgressPage({ onNavigateTab }: TeacherStudentProgressPageProps) {
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const q = search.trim().toLowerCase();
  const filtered = STUDENT_PROGRESS.filter((s) => {
    if (classFilter !== 'All' && s.classCode !== classFilter) return false;
    if (statusFilter !== 'All' && s.status !== statusFilter) return false;
    if (!q) return true;
    return s.name.toLowerCase().includes(q) || s.classCode.toLowerCase().includes(q);
  });

  const detail = STUDENT_PROGRESS.find((s) => s.id === detailId) ?? null;

  if (detail) {
    return (
      <div className="cm-page">
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setDetailId(null)}
        >
          <ArrowLeft size={15} /> Back to Student Progress
        </button>

        <section className="td-card">
          <div className="td-card-head">
            <div>
              <span className="sd-pill-teal">{detail.classCode} • {detail.id}</span>
              <h1 style={{ fontSize: '1.4rem', color: '#0f3d3e', marginTop: '6px' }}>{detail.name}</h1>
              <small style={{ color: '#5b7370' }}>{detail.activity}</small>
            </div>
            <span className={detail.status === 'Needs Attention' ? 'sd-pill-gold' : 'sd-pill-teal'}>
              {detail.status} ({detail.overall}%)
            </span>
          </div>

          <div className="sd-kv-grid" style={{ marginTop: '12px' }}>
            <div><small>Assignments Completed</small><strong>{detail.assignmentsPct}%</strong></div>
            <div><small>Quiz Average</small><strong>{detail.quizAvg}%</strong></div>
            <div><small>Competitions Joined</small><strong>{detail.competitions}</strong></div>
            <div><small>Overall Progress</small><strong>{detail.overall}%</strong></div>
          </div>
        </section>

        <section className="td-card">
          <div className="td-card-head"><h2>Subject-Wise Performance</h2></div>
          <div className="sd-stack">
            <div>
              <div className="sd-skill-top"><strong>Physics</strong><span className="sd-pill-teal">92%</span></div>
              <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '92%' }} /></div>
            </div>
            <div>
              <div className="sd-skill-top"><strong>Mathematics</strong><span className="sd-pill-teal">88%</span></div>
              <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '88%' }} /></div>
            </div>
            <div>
              <div className="sd-skill-top"><strong>Computer Science</strong><span className="sd-pill-teal">95%</span></div>
              <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: '95%' }} /></div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Student Progress</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Student Progress</h1>
          <p>Monitor student learning, academic performance and classroom engagement.</p>
        </div>
        <div className="td-header-controls">
          <select
            className="td-year-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
          >
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Last 3 Months">Last 3 Months</option>
            <option value="This Academic Year">This Academic Year</option>
          </select>
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => onNavigateTab('Student Profiles')}
          >
            View Student Profiles
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify(`Exported Student Progress Report (${dateRange})`)}
          >
            <Download size={14} /> Export Report
          </button>
        </div>
      </div>

      {/* 6 Summary Cards */}
      <div className="ca-stats-row">
        <div className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><Users size={18} color="#2563eb" /></div>
          <div><strong>182</strong><span>Total Students</span></div>
        </div>
        <div className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><TrendingUp size={18} color="#0f766e" /></div>
          <div><strong>89%</strong><span>Avg Performance</span></div>
        </div>
        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon"><ClipboardCheck size={18} color="#059669" /></div>
          <div><strong>86%</strong><span>Assignments</span></div>
        </div>
        <div className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><HelpCircle size={18} color="#7c3aed" /></div>
          <div><strong>88%</strong><span>Quiz Average</span></div>
        </div>
        <div className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><BarChart2 size={18} color="#0f766e" /></div>
          <div><strong>91%</strong><span>Engagement</span></div>
        </div>
        <div className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><AlertCircle size={18} color="#ea580c" /></div>
          <div><strong>6</strong><span>Need Attention</span></div>
        </div>
      </div>

      {/* Class Performance */}
      <section className="td-card">
        <div className="td-card-head"><h2>Class Performance</h2></div>
        <div className="lb-podium" style={{ alignItems: 'stretch' }}>
          {CLASS_SUMMARIES.map((c) => (
            <article key={c.code} className="ex-card">
              <div className="sd-project-top">
                <span className="td-class-badge">{c.code}</span>
                <span className="sd-pill-teal">{c.avg}% Avg</span>
              </div>
              <strong style={{ display: 'block', margin: '6px 0 2px', color: '#0f3d3e' }}>{c.subject}</strong>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '8px' }}>
                {c.students} Students • Assignment Completion: {c.assignRate}%
              </small>
              <div className="sd-skill-bar"><div className="sd-skill-fill" style={{ width: `${c.avg}%` }} /></div>
            </article>
          ))}
        </div>
      </section>

      {/* Filters */}
      <div className="ex-filters-bar">
        <div className="sf-search-pill">
          <Search size={14} />
          <input
            type="search"
            placeholder="Search student or class..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
          <option value="All">All Classes</option>
          <option value="XII-A">XII-A</option>
          <option value="XI-A">XI-A</option>
          <option value="X-A">X-A</option>
          <option value="IX-B">IX-B</option>
        </select>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All Statuses</option>
          <option value="Performing">Performing</option>
          <option value="Improving">Improving</option>
          <option value="Needs Attention">Needs Attention</option>
        </select>
      </div>

      {/* Individual Student Progress Table */}
      <section className="td-card" style={{ overflowX: 'auto' }}>
        <div className="td-card-head">
          <h2>Individual Student Progress</h2>
          <span className="sd-pill-teal">{filtered.length} students</span>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
          <thead>
            <tr style={{ textAlign: 'left', borderBottom: '1px solid #e4ebe8', color: '#5b7370' }}>
              <th style={{ padding: '10px 8px' }}>Student</th>
              <th style={{ padding: '10px 8px' }}>Class</th>
              <th style={{ padding: '10px 8px' }}>Assignments</th>
              <th style={{ padding: '10px 8px' }}>Quiz Avg</th>
              <th style={{ padding: '10px 8px' }}>Overall</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 8px' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f3' }}>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{s.name}</td>
                <td style={{ padding: '10px 8px' }}>{s.classCode}</td>
                <td style={{ padding: '10px 8px' }}>{s.assignmentsPct}%</td>
                <td style={{ padding: '10px 8px' }}>{s.quizAvg}%</td>
                <td style={{ padding: '10px 8px', fontWeight: 700 }}>{s.overall}%</td>
                <td style={{ padding: '10px 8px' }}>
                  <span className={s.status === 'Needs Attention' ? 'sd-pill-gold' : 'sd-pill-teal'}>
                    {s.status === 'Performing' && <CheckCircle2 size={11} />} {s.status}
                  </span>
                </td>
                <td style={{ padding: '10px 8px' }}>
                  <button type="button" className="sd-quick-btn" onClick={() => setDetailId(s.id)}>
                    View Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
