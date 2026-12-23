import { useMemo, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Award,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Plus,
  Search,
  TrendingUp,
  Users,
} from 'lucide-react';

type ReportCategory =
  | 'Overview'
  | 'Class Performance'
  | 'Student Activity'
  | 'Assignment Reports'
  | 'Quiz Reports'
  | 'Learning Engagement'
  | 'Competition Reports';

type DateRangeOption =
  | 'Last 7 Days'
  | 'Last 30 Days'
  | 'Last 3 Months'
  | 'This Academic Year';

interface ClassReportRow {
  id: string;
  name: string;
  subject: string;
  students: number;
  avgScore: number;
  assignmentCompletion: number;
  quizAvg: number;
  trend: string;
}

interface StudentActivityRow {
  id: string;
  name: string;
  className: string;
  lastActive: string;
  contentAccessed: number;
  videosWatched: number;
  assignmentsCompleted: number;
  quizzesAttempted: number;
  competitionsJoined: number;
  status: 'Active' | 'Moderately Active' | 'Low Activity';
}

const CLASS_REPORTS: ClassReportRow[] = [
  {
    id: 'XI-A',
    name: 'XI-A',
    subject: 'Physics',
    students: 42,
    avgScore: 89,
    assignmentCompletion: 92,
    quizAvg: 87,
    trend: '+4.2%',
  },
  {
    id: 'XI-B',
    name: 'XI-B',
    subject: 'Physics',
    students: 38,
    avgScore: 84,
    assignmentCompletion: 86,
    quizAvg: 82,
    trend: '+2.1%',
  },
  {
    id: 'XII-A',
    name: 'XII-A',
    subject: 'Computer Science',
    students: 36,
    avgScore: 91,
    assignmentCompletion: 94,
    quizAvg: 90,
    trend: '+5.0%',
  },
  {
    id: 'X-A',
    name: 'X-A',
    subject: 'Mathematics',
    students: 34,
    avgScore: 82,
    assignmentCompletion: 81,
    quizAvg: 80,
    trend: '-1.3%',
  },
  {
    id: 'IX-B',
    name: 'IX-B',
    subject: 'Science',
    students: 32,
    avgScore: 86,
    assignmentCompletion: 88,
    quizAvg: 85,
    trend: '+3.0%',
  },
];

const STUDENT_ACTIVITY: StudentActivityRow[] = [
  {
    id: 's-1',
    name: 'Aarav Sharma',
    className: 'XI-A',
    lastActive: 'Today, 10:15 AM',
    contentAccessed: 18,
    videosWatched: 11,
    assignmentsCompleted: 9,
    quizzesAttempted: 6,
    competitionsJoined: 2,
    status: 'Active',
  },
  {
    id: 's-2',
    name: 'Diya Patel',
    className: 'XII-A',
    lastActive: 'Today, 9:40 AM',
    contentAccessed: 22,
    videosWatched: 14,
    assignmentsCompleted: 10,
    quizzesAttempted: 7,
    competitionsJoined: 3,
    status: 'Active',
  },
  {
    id: 's-3',
    name: 'Rohan Verma',
    className: 'XI-B',
    lastActive: '2 days ago',
    contentAccessed: 9,
    videosWatched: 5,
    assignmentsCompleted: 6,
    quizzesAttempted: 4,
    competitionsJoined: 1,
    status: 'Moderately Active',
  },
  {
    id: 's-4',
    name: 'Meera Krishnan',
    className: 'IX-B',
    lastActive: '6 days ago',
    contentAccessed: 4,
    videosWatched: 2,
    assignmentsCompleted: 3,
    quizzesAttempted: 2,
    competitionsJoined: 0,
    status: 'Low Activity',
  },
];

const CATEGORIES: ReportCategory[] = [
  'Overview',
  'Class Performance',
  'Student Activity',
  'Assignment Reports',
  'Quiz Reports',
  'Learning Engagement',
  'Competition Reports',
];

export function TeacherReportsPage() {
  const [activeCategory, setActiveCategory] = useState<ReportCategory>('Overview');
  const [dateRange, setDateRange] = useState<DateRangeOption>('Last 30 Days');
  const [classFilter, setClassFilter] = useState<string>('All Classes');
  const [studentSearch, setStudentSearch] = useState('');

  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Custom report generator modal
  const [showGenerator, setShowGenerator] = useState(false);
  const [reportType, setReportType] = useState('Class Performance');
  const [exportFormat, setExportFormat] = useState<'CSV' | 'PDF'>('CSV');
  const [showPreview, setShowPreview] = useState(false);

  const filteredClasses = useMemo(() => {
    if (classFilter === 'All Classes') return CLASS_REPORTS;
    return CLASS_REPORTS.filter((c) => c.name === classFilter);
  }, [classFilter]);

  const filteredStudents = useMemo(() => {
    return STUDENT_ACTIVITY.filter((s) => {
      const matchesClass = classFilter === 'All Classes' || s.className === classFilter;
      const q = studentSearch.trim().toLowerCase();
      const matchesSearch =
        !q || s.name.toLowerCase().includes(q) || s.className.toLowerCase().includes(q);
      return matchesClass && matchesSearch;
    });
  }, [classFilter, studentSearch]);

  const summary = useMemo(() => {
    const totalStudents = filteredClasses.reduce((acc, c) => acc + c.students, 0);
    const avgPerf = Math.round(
      filteredClasses.reduce((acc, c) => acc + c.avgScore, 0) /
        Math.max(1, filteredClasses.length)
    );
    const assignmentComp = Math.round(
      filteredClasses.reduce((acc, c) => acc + c.assignmentCompletion, 0) /
        Math.max(1, filteredClasses.length)
    );
    const quizAvg = Math.round(
      filteredClasses.reduce((acc, c) => acc + c.quizAvg, 0) /
        Math.max(1, filteredClasses.length)
    );
    const activeStudents = Math.round(totalStudents * 0.89);
    return {
      totalStudents,
      avgPerf,
      assignmentComp,
      quizAvg,
      engagement: 88,
      activeStudents,
    };
  }, [filteredClasses]);

  const selectedClass = useMemo(
    () => CLASS_REPORTS.find((c) => c.id === selectedClassId) ?? null,
    [selectedClassId]
  );

  const selectedStudent = useMemo(
    () => STUDENT_ACTIVITY.find((s) => s.id === selectedStudentId) ?? null,
    [selectedStudentId]
  );

  const handleExportCsv = () => {
    const rows = [
      ['Class', 'Subject', 'Students', 'Average Score', 'Assignment Completion', 'Quiz Avg', 'Trend'],
      ...filteredClasses.map((c) => [
        c.name,
        c.subject,
        String(c.students),
        `${c.avgScore}%`,
        `${c.assignmentCompletion}%`,
        `${c.quizAvg}%`,
        c.trend,
      ]),
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skiilskuul-report-${dateRange.toLowerCase().replace(/\s+/g, '-')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="cm-page">
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Reports</span>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1 className="td-page-title">Reports &amp; Analytics</h1>
          <p className="td-page-sub">
            Understand class performance, student activity and learning outcomes through detailed
            reports.
          </p>
        </div>
        <div className="td-header-controls">
          <select
            className="td-select"
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as DateRangeOption)}
            aria-label="Select date range"
          >
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Last 3 Months">Last 3 Months</option>
            <option value="This Academic Year">This Academic Year</option>
          </select>

          <select
            className="td-select"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            aria-label="Filter by class"
          >
            <option value="All Classes">All Classes</option>
            {CLASS_REPORTS.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name} ({c.subject})
              </option>
            ))}
          </select>

          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => {
              setShowPreview(false);
              setShowGenerator(true);
            }}
          >
            <Plus size={15} />
            Generate Report
          </button>

          <button
            type="button"
            className="sd-quick-btn"
            style={{ width: 'auto', padding: '8px 14px' }}
            onClick={handleExportCsv}
          >
            <Download size={15} />
            Export Report
          </button>
        </div>
      </div>

      {/* 6 Summary Stat Cards */}
      <div
        className="td-stats-row"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}
      >
        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon">
            <Users size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.totalStudents}</div>
            <div className="td-stat-label">Total Students</div>
            <div className="td-stat-sub">Across assigned classes</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-teal">
          <div className="td-stat-icon">
            <TrendingUp size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.avgPerf}%</div>
            <div className="td-stat-label">Avg Class Performance</div>
            <div className="td-stat-sub">+2.6% vs previous period</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-blue">
          <div className="td-stat-icon">
            <ClipboardCheck size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.assignmentComp}%</div>
            <div className="td-stat-label">Assignment Completion</div>
            <div className="td-stat-sub">On-time &amp; evaluated</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-peach">
          <div className="td-stat-icon">
            <HelpCircle size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.quizAvg}%</div>
            <div className="td-stat-label">Average Quiz Score</div>
            <div className="td-stat-sub">Across evaluated quizzes</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-lavender">
          <div className="td-stat-icon">
            <Activity size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.engagement}%</div>
            <div className="td-stat-label">Learning Engagement</div>
            <div className="td-stat-sub">{dateRange}</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="td-stat-val">{summary.activeStudents}</div>
            <div className="td-stat-label">Active Students</div>
            <div className="td-stat-sub">Recorded activity</div>
          </div>
        </div>
      </div>

      {/* Drill-down: Class Details */}
      {selectedClass ? (
        <div className="td-card" style={{ padding: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => setSelectedClassId(null)}
            >
              <ArrowLeft size={15} />
              Back to Reports
            </button>
            <span className="sd-pill-teal">{selectedClass.trend} trend</span>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 700 }}>
            {selectedClass.name} — {selectedClass.subject} Report
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '14px' }}>
            {selectedClass.students} enrolled students • Average Score: {selectedClass.avgScore}% •
            Assignment Completion: {selectedClass.assignmentCompletion}% • Quiz Average:{' '}
            {selectedClass.quizAvg}%
          </p>
        </div>
      ) : selectedStudent ? (
        /* Drill-down: Individual Student Report */
        <div className="td-card" style={{ padding: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => setSelectedStudentId(null)}
            >
              <ArrowLeft size={15} />
              Back to Student Activity
            </button>
            <button type="button" className="sd-btn-teal" onClick={handleExportCsv}>
              <Download size={14} />
              Export Student Report
            </button>
          </div>
          <h2 style={{ margin: '0 0 6px', fontSize: '1.15rem', fontWeight: 700 }}>
            {selectedStudent.name} ({selectedStudent.className})
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '14px' }}>
            Reporting Period: {dateRange} • Last Active: {selectedStudent.lastActive} • Status:{' '}
            <strong>{selectedStudent.status}</strong>
          </p>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
              gap: '12px',
            }}
          >
            <div className="sd-list-row">
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Content Accessed</div>
                <strong>{selectedStudent.contentAccessed} items</strong>
              </div>
            </div>
            <div className="sd-list-row">
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Videos Watched</div>
                <strong>{selectedStudent.videosWatched} lessons</strong>
              </div>
            </div>
            <div className="sd-list-row">
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Assignments Completed</div>
                <strong>{selectedStudent.assignmentsCompleted}</strong>
              </div>
            </div>
            <div className="sd-list-row">
              <div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Quizzes Attempted</div>
                <strong>{selectedStudent.quizzesAttempted}</strong>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Main Reports View */
        <>
          <div className="sf-tabs-bar" style={{ marginBottom: '16px' }}>
            <div className="sf-tabs-list">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sf-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {(activeCategory === 'Overview' || activeCategory === 'Class Performance') && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
                  Class Performance Report
                </h2>
                <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{dateRange}</span>
              </div>
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #e2e8f0', textAlign: 'left', color: '#64748b' }}>
                      <th style={{ padding: '10px 8px' }}>Class</th>
                      <th style={{ padding: '10px 8px' }}>Students</th>
                      <th style={{ padding: '10px 8px' }}>Average Score</th>
                      <th style={{ padding: '10px 8px' }}>Assignment Completion</th>
                      <th style={{ padding: '10px 8px' }}>Quiz Average</th>
                      <th style={{ padding: '10px 8px' }}>Trend</th>
                      <th style={{ padding: '10px 8px' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredClasses.map((row) => (
                      <tr key={row.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                        <td style={{ padding: '10px 8px', fontWeight: 600 }}>
                          {row.name} ({row.subject})
                        </td>
                        <td style={{ padding: '10px 8px' }}>{row.students}</td>
                        <td style={{ padding: '10px 8px' }}>{row.avgScore}%</td>
                        <td style={{ padding: '10px 8px' }}>{row.assignmentCompletion}%</td>
                        <td style={{ padding: '10px 8px' }}>{row.quizAvg}%</td>
                        <td style={{ padding: '10px 8px' }}>
                          <span className="sd-pill-teal">{row.trend}</span>
                        </td>
                        <td style={{ padding: '10px 8px' }}>
                          <button
                            type="button"
                            className="sd-quick-btn"
                            style={{ width: 'auto', padding: '5px 10px' }}
                            onClick={() => setSelectedClassId(row.id)}
                          >
                            View Class Report
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeCategory === 'Overview' || activeCategory === 'Student Activity') && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                  flexWrap: 'wrap',
                  gap: '10px',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
                  Student Activity Report
                </h2>
                <div className="sf-search-pill" style={{ minWidth: '240px' }}>
                  <Search size={14} />
                  <input
                    type="text"
                    placeholder="Search student or class..."
                    value={studentSearch}
                    onChange={(e) => setStudentSearch(e.target.value)}
                  />
                </div>
              </div>
              <div className="sd-stack">
                {filteredStudents.map((st) => (
                  <div key={st.id} className="sd-list-row">
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        {st.name} ({st.className})
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Last active: {st.lastActive} • {st.contentAccessed} resources •{' '}
                        {st.assignmentsCompleted} assignments • {st.quizzesAttempted} quizzes
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="sd-pill-teal">{st.status}</span>
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setSelectedStudentId(st.id)}
                      >
                        View Report
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeCategory === 'Assignment Reports' && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 700 }}>
                <FileText size={17} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                Assignment Analytics
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#475569' }}>
                Overall assignment completion across {filteredClasses.length} class(es) is{' '}
                <strong>{summary.assignmentComp}%</strong> for {dateRange}.
              </p>
            </div>
          )}

          {activeCategory === 'Quiz Reports' && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 700 }}>
                <BarChart3 size={17} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                Quiz Analytics
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#475569' }}>
                Average quiz score across evaluated attempts is <strong>{summary.quizAvg}%</strong>.
              </p>
            </div>
          )}

          {activeCategory === 'Learning Engagement' && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 700 }}>
                <BookOpen size={17} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                Learning Engagement
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#475569' }}>
                {summary.activeStudents} of {summary.totalStudents} students recorded learning
                activity during {dateRange}.
              </p>
            </div>
          )}

          {activeCategory === 'Competition Reports' && (
            <div className="td-card" style={{ padding: '20px', marginBottom: '18px' }}>
              <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 700 }}>
                <Award size={17} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
                Competition Participation
              </h2>
              <p style={{ fontSize: '0.86rem', color: '#475569' }}>
                3 active school competitions with 64 registered student participants.
              </p>
            </div>
          )}

          {/* Insights & Observations */}
          <div className="td-card" style={{ padding: '18px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '0.98rem', fontWeight: 700 }}>
              Key Insights &amp; Observations ({dateRange})
            </h3>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '0.85rem', color: '#475569' }}>
              <li>XII-A (Computer Science) leads with 91% average score and +5.0% improvement.</li>
              <li>XI-A (Physics) maintains 92% assignment completion across 42 students.</li>
              <li>X-A (Mathematics) shows a -1.3% dip and may benefit from a revision quiz.</li>
            </ul>
          </div>
        </>
      )}

      {/* Generate Custom Report Modal */}
      {showGenerator && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: '500px' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '1.08rem', fontWeight: 700 }}>
              Generate Custom Report
            </h3>
            {!showPreview ? (
              <div className="sd-stack">
                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Report Type
                  <select
                    className="td-select"
                    style={{ width: '100%', marginTop: '6px' }}
                    value={reportType}
                    onChange={(e) => setReportType(e.target.value)}
                  >
                    <option value="Class Performance">Class Performance</option>
                    <option value="Student Activity">Student Activity</option>
                    <option value="Assignment Performance">Assignment Performance</option>
                    <option value="Quiz Performance">Quiz Performance</option>
                    <option value="Learning Engagement">Learning Engagement</option>
                  </select>
                </label>

                <label style={{ fontSize: '0.85rem', fontWeight: 600 }}>
                  Export Format
                  <select
                    className="td-select"
                    style={{ width: '100%', marginTop: '6px' }}
                    value={exportFormat}
                    onChange={(e) => setExportFormat(e.target.value as 'CSV' | 'PDF')}
                  >
                    <option value="CSV">CSV / Excel</option>
                    <option value="PDF">PDF Summary</option>
                  </select>
                </label>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    style={{ width: 'auto', padding: '8px 14px' }}
                    onClick={() => setShowGenerator(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => setShowPreview(true)}
                  >
                    Preview Report
                  </button>
                </div>
              </div>
            ) : (
              <div className="sd-stack">
                <div
                  style={{
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '10px',
                    padding: '14px',
                    fontSize: '0.85rem',
                  }}
                >
                  <div>
                    <strong>Skiilskuul — {reportType}</strong>
                  </div>
                  <div>Scope: {classFilter} • Period: {dateRange}</div>
                  <div>
                    Summary: {summary.totalStudents} students, {summary.avgPerf}% avg score,{' '}
                    {summary.assignmentComp}% assignment completion.
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    style={{ width: 'auto', padding: '8px 14px' }}
                    onClick={() => setShowPreview(false)}
                  >
                    Back
                  </button>
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => {
                      handleExportCsv();
                      setShowGenerator(false);
                    }}
                  >
                    <FileSpreadsheet size={15} />
                    Download {exportFormat}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
