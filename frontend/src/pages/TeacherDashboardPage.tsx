import { useState } from 'react';
import {
  ArrowRight,
  BarChart2,
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  ClipboardCheck,
  HelpCircle,
  Megaphone,
  Menu,
  Plus,
  Search,
  Trophy,
  Upload,
  Users,
} from 'lucide-react';
import { TeacherSidebar, type TeacherTab } from '../components/TeacherSidebar';
import { TeacherAnnouncementsPage } from './TeacherAnnouncementsPage';
import { TeacherAssignmentsPage } from './TeacherAssignmentsPage';
import { TeacherCompetitionManagerPage } from './TeacherCompetitionManagerPage';
import { TeacherLearningContentPage } from './TeacherLearningContentPage';
import { TeacherMyClassesPage } from './TeacherMyClassesPage';
import { TeacherQuizManagerPage } from './TeacherQuizManagerPage';
import { TeacherStudentProfilesPage } from './TeacherStudentProfilesPage';
import { TeacherStudentProgressPage } from './TeacherStudentProgressPage';
import { TeacherTalentVerificationPage } from './TeacherTalentVerificationPage';
import { TeacherCommunityManagementPage } from './TeacherCommunityManagementPage';
import { TeacherReportsPage } from './TeacherReportsPage';
import { TeacherSettingsPage } from './TeacherSettingsPage';
import './TeacherDashboard.css';

interface TeacherDashboardPageProps {
  userName: string;
  userEmail: string;
  initialTab?: TeacherTab;
  onSignOut: () => void;
}

const TAB_TO_PATH: Record<TeacherTab, string> = {
  Overview: '/dashboard/teacher',
  'My Classes': '/dashboard/teacher/classes',
  'Student Profiles': '/dashboard/teacher/student-profiles',
  Announcements: '/dashboard/teacher/announcements',
  'Learning Content': '/dashboard/teacher/learning-content',
  Assignments: '/dashboard/teacher/assignments',
  'Quiz Manager': '/dashboard/teacher/quiz-manager',
  'Competition Manager': '/dashboard/teacher/competition-manager',
  'Student Progress': '/dashboard/teacher/student-progress',
  'Talent Verification': '/dashboard/teacher/talent-verification',
  'Community Management': '/dashboard/teacher/community-management',
  Reports: '/dashboard/teacher/reports',
  Settings: '/dashboard/teacher/settings',
};

const CLASSES = [
  { code: 'XI-A', subject: 'Physics', students: 42, perf: '92%' },
  { code: 'XI-B', subject: 'Physics', students: 38, perf: '88%' },
  { code: 'XII-A', subject: 'Computer Science', students: 36, perf: '90%' },
  { code: 'X-A', subject: 'Mathematics', students: 34, perf: '86%' },
  { code: 'IX-B', subject: 'Science', students: 32, perf: '89%' },
];

const SUBJECT_PROGRESS = [
  { name: 'Mathematics', pct: 88 },
  { name: 'Physics', pct: 92 },
  { name: 'Chemistry', pct: 85 },
  { name: 'Biology', pct: 80 },
  { name: 'Computer Science', pct: 93 },
];

export function TeacherDashboardPage({
  userName,
  userEmail,
  initialTab = 'Overview',
  onSignOut,
}: TeacherDashboardPageProps) {
  const [activeTab, setActiveTabState] = useState<TeacherTab>(initialTab);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [activityRange, setActivityRange] = useState<'7D' | '30D' | '90D'>('30D');
  const [academicYear, setAcademicYear] = useState('Academic Year 2026-27');
  const [search, setSearch] = useState('');

  const teacherName = userName || 'Ms. Priya Sharma';

  const setActiveTab = (tab: TeacherTab) => {
    setActiveTabState(tab);
    const nextPath = TAB_TO_PATH[tab];
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }
  };

  return (
    <div className="td-layout">
      <TeacherSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        teacherName={teacherName}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="td-main">
        {/* Top Navbar */}
        <header className="td-topbar">
          <div className="td-topbar-left">
            <button
              type="button"
              className="td-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={18} />
            </button>

            <div className="td-search">
              <Search size={15} />
              <input
                type="search"
                placeholder="Search students, classes, content..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <span className="td-kbd">Ctrl + K</span>
            </div>
          </div>

          <div className="td-topbar-right">
            <div className="sd-profile-wrap">
              <button
                type="button"
                className="td-create-btn"
                onClick={() => setCreateOpen((c) => !c)}
              >
                <Plus size={15} /> Create <ChevronDown size={14} />
              </button>
              {createOpen && (
                <div className="sd-profile-menu">
                  <button type="button" onClick={() => { setActiveTab('Announcements'); setCreateOpen(false); }}>
                    Create Announcement
                  </button>
                  <button type="button" onClick={() => { setActiveTab('Learning Content'); setCreateOpen(false); }}>
                    Upload Learning Content
                  </button>
                  <button type="button" onClick={() => { setActiveTab('Assignments'); setCreateOpen(false); }}>
                    Create Assignment
                  </button>
                  <button type="button" onClick={() => { setActiveTab('Quiz Manager'); setCreateOpen(false); }}>
                    Create Quiz
                  </button>
                </div>
              )}
            </div>

            <button type="button" className="sd-icon-btn" aria-label="Notifications">
              <Bell size={17} />
              <span className="sd-icon-dot" />
            </button>
            <button type="button" className="sd-icon-btn" aria-label="Help">
              <HelpCircle size={17} />
            </button>

            <div className="sd-profile-wrap">
              <button
                type="button"
                className="sd-profile-btn"
                onClick={() => setProfileOpen((p) => !p)}
              >
                <span className="sd-avatar">{teacherName.slice(0, 2).toUpperCase()}</span>
                <div className="sd-profile-info">
                  <strong>{teacherName}</strong>
                  <small>Teacher</small>
                </div>
                <ChevronDown size={14} />
              </button>
              {profileOpen && (
                <div className="sd-profile-menu">
                  <button type="button" onClick={() => { setActiveTab('Settings'); setProfileOpen(false); }}>
                    Settings ({userEmail})
                  </button>
                  <button type="button" onClick={onSignOut}>
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="td-content">
          {activeTab === 'My Classes' ? (
            <TeacherMyClassesPage onNavigateTab={setActiveTab} />
          ) : activeTab === 'Student Profiles' ? (
            <TeacherStudentProfilesPage />
          ) : activeTab === 'Announcements' ? (
            <TeacherAnnouncementsPage />
          ) : activeTab === 'Learning Content' ? (
            <TeacherLearningContentPage />
          ) : activeTab === 'Assignments' ? (
            <TeacherAssignmentsPage />
          ) : activeTab === 'Quiz Manager' ? (
            <TeacherQuizManagerPage />
          ) : activeTab === 'Competition Manager' ? (
            <TeacherCompetitionManagerPage />
          ) : activeTab === 'Student Progress' ? (
            <TeacherStudentProgressPage onNavigateTab={setActiveTab} />
          ) : activeTab === 'Talent Verification' ? (
            <TeacherTalentVerificationPage />
          ) : activeTab === 'Community Management' ? (
            <TeacherCommunityManagementPage />
          ) : activeTab === 'Reports' ? (
            <TeacherReportsPage />
          ) : activeTab === 'Settings' ? (
            <TeacherSettingsPage />
          ) : (
            <>
              {/* Heading Row */}
              <div className="td-header-row">
                <div>
                  <h1>Teacher Overview 👋</h1>
                  <p>Manage your classes, students, content and activities in one place.</p>
                </div>
                <div className="td-header-controls">
                  <span className="td-date-pill">
                    <Calendar size={14} /> Tue, Dec 23, 2026
                  </span>
                  <select
                    className="td-year-select"
                    value={academicYear}
                    onChange={(e) => setAcademicYear(e.target.value)}
                  >
                    <option value="Academic Year 2026-27">Academic Year 2026-27</option>
                    <option value="Academic Year 2025-26">Academic Year 2025-26</option>
                  </select>
                </div>
              </div>

              {/* 5 Stat Cards */}
              <div className="td-stats-row">
                <article className="td-stat-card td-stat-green">
                  <div className="td-stat-icon"><Users size={20} color="#0f766e" /></div>
                  <div><strong>5</strong><span>Assigned Classes</span><small>Classes 9–12</small></div>
                </article>
                <article className="td-stat-card td-stat-blue">
                  <div className="td-stat-icon"><Users size={20} color="#2563eb" /></div>
                  <div><strong>182</strong><span>Total Students</span><small>↑ +12 this month</small></div>
                </article>
                <article className="td-stat-card td-stat-orange">
                  <div className="td-stat-icon"><BookOpen size={20} color="#ea580c" /></div>
                  <div><strong>38</strong><span>Learning Contents</span><small>Videos, Notes &amp; Resources</small></div>
                </article>
                <article className="td-stat-card td-stat-purple">
                  <div className="td-stat-icon"><ClipboardCheck size={20} color="#7c3aed" /></div>
                  <div><strong>14</strong><span>Active Assignments</span><small>5 Submissions Pending</small></div>
                </article>
                <article className="td-stat-card td-stat-mint">
                  <div className="td-stat-icon"><Trophy size={20} color="#059669" /></div>
                  <div><strong>3</strong><span>Active Competitions</span><small>2 Ongoing • 1 Upcoming</small></div>
                </article>
              </div>

              {/* Middle 3-Column Row */}
              <div className="td-grid-3">
                {/* My Classes */}
                <section className="td-card">
                  <div className="td-card-head">
                    <h2>My Classes</h2>
                    <button type="button" className="td-link-btn" onClick={() => setActiveTab('My Classes')}>
                      View all →
                    </button>
                  </div>
                  {CLASSES.map((c) => (
                    <div key={c.code} className="td-class-row">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span className="td-class-badge">{c.code}</span>
                        <div>
                          <strong style={{ fontSize: '0.86rem' }}>{c.subject}</strong>
                          <small style={{ display: 'block', fontSize: '0.74rem', color: '#5b7370' }}>
                            ({c.students} Students)
                          </small>
                        </div>
                      </div>
                      <span className="sd-pill-teal">{c.perf}</span>
                    </div>
                  ))}
                </section>

                {/* Student Activity */}
                <section className="td-card">
                  <div className="td-card-head">
                    <h2><BarChart2 size={17} /> Student Activity</h2>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {(['7D', '30D', '90D'] as const).map((r) => (
                        <button
                          key={r}
                          type="button"
                          className={`sd-tag-btn ${activityRange === r ? 'active' : ''}`}
                          onClick={() => setActivityRange(r)}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>
                  <svg viewBox="0 0 360 150" style={{ width: '100%', height: 'auto', display: 'block' }}>
                    <defs>
                      <linearGradient id="tdArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.02" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M10 120 Q 50 85, 90 105 T 170 78 T 250 82 T 310 42 L 350 75 L 350 140 L 10 140 Z"
                      fill="url(#tdArea)"
                    />
                    <path
                      d="M10 120 Q 50 85, 90 105 T 170 78 T 250 82 T 310 42 L 350 75"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="2.5"
                    />
                    <circle cx="310" cy="42" r="4.5" fill="#0f766e" />
                    <rect x="235" y="8" width="95" height="24" rx="6" fill="#0f3d3e" />
                    <text x="282" y="24" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700">
                      178 Activities
                    </text>
                  </svg>
                </section>

                {/* Quick Actions */}
                <section className="td-card">
                  <div className="td-card-head">
                    <h2>Quick Actions</h2>
                  </div>
                  <button type="button" className="td-quick-item" onClick={() => setActiveTab('Announcements')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Megaphone size={15} /> Create Announcement</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" className="td-quick-item" onClick={() => setActiveTab('Learning Content')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Upload size={15} /> Upload Learning Content</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" className="td-quick-item" onClick={() => setActiveTab('Assignments')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><ClipboardCheck size={15} /> Create Assignment</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" className="td-quick-item" onClick={() => setActiveTab('Quiz Manager')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><HelpCircle size={15} /> Create Quiz</span>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" className="td-quick-item" onClick={() => setActiveTab('Competition Manager')}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Trophy size={15} /> Start a Competition</span>
                    <ArrowRight size={14} />
                  </button>
                </section>
              </div>

              {/* Lower 3-Column Row */}
              <div className="td-grid-bottom">
                <section className="td-card">
                  <div className="td-card-head">
                    <h2>Recent Announcements</h2>
                    <button type="button" className="td-link-btn" onClick={() => setActiveTab('Announcements')}>
                      View All →
                    </button>
                  </div>
                  <div className="sd-stack">
                    <div className="sd-list-row">
                      <div><strong>Winter Science Exhibition</strong><small>Hosting on Dec 30 • 2 hours ago</small></div>
                      <span className="sd-pill-gold">Pinned</span>
                    </div>
                    <div className="sd-list-row">
                      <div><strong>Project Submission Reminder</strong><small>Class XII • 1 day ago</small></div>
                    </div>
                  </div>
                </section>

                <section className="td-card">
                  <div className="td-card-head">
                    <h2>Student Progress Overview</h2>
                    <button type="button" className="td-link-btn" onClick={() => setActiveTab('Reports')}>
                      View Report →
                    </button>
                  </div>
                  <div className="sd-stack">
                    {SUBJECT_PROGRESS.map((s) => (
                      <div key={s.name}>
                        <div className="sd-skill-top">
                          <strong>{s.name}</strong>
                          <span className="sd-pill-teal">{s.pct}%</span>
                        </div>
                        <div className="sd-skill-bar">
                          <div className="sd-skill-fill" style={{ width: `${s.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="td-card">
                  <div className="td-card-head">
                    <h2>Upcoming &amp; Due</h2>
                    <button type="button" className="td-link-btn" onClick={() => setActiveTab('Assignments')}>
                      View All →
                    </button>
                  </div>
                  <div className="sd-stack">
                    <div className="sd-list-row">
                      <div><strong>Assignment Review</strong><small>XII-A • Due Today</small></div>
                      <span className="sd-pill-gold">5 Pending</span>
                    </div>
                    <div className="sd-list-row">
                      <div><strong>Physics Quiz</strong><small>XI-A • Tomorrow, 10:00 AM</small></div>
                    </div>
                    <div className="sd-list-row">
                      <div><strong>Science Club Competition</strong><small>All Classes • Dec 28, 2026</small></div>
                    </div>
                  </div>
                </section>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
