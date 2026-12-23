import {
  Award,
  BarChart2,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  FileText,
  HelpCircle,
  Home,
  Megaphone,
  Settings,
  ShieldCheck,
  Trophy,
  UserCheck,
  Users,
  Video,
  X,
} from 'lucide-react';

export type TeacherTab =
  | 'Overview'
  | 'My Classes'
  | 'Student Profiles'
  | 'Announcements'
  | 'Learning Content'
  | 'Assignments'
  | 'Quiz Manager'
  | 'Competition Manager'
  | 'Student Progress'
  | 'Talent Verification'
  | 'Community Management'
  | 'Reports'
  | 'Settings';

interface TeacherSidebarProps {
  activeTab: TeacherTab;
  onSelectTab: (tab: TeacherTab) => void;
  teacherName: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const TEACHER_NAV: Array<{ label: TeacherTab; icon: typeof Home }> = [
  { label: 'Overview', icon: Home },
  { label: 'My Classes', icon: Users },
  { label: 'Student Profiles', icon: UserCheck },
  { label: 'Announcements', icon: Megaphone },
  { label: 'Learning Content', icon: Video },
  { label: 'Assignments', icon: ClipboardList },
  { label: 'Quiz Manager', icon: HelpCircle },
  { label: 'Competition Manager', icon: Trophy },
  { label: 'Student Progress', icon: BarChart2 },
  { label: 'Talent Verification', icon: ShieldCheck },
  { label: 'Community Management', icon: Award },
  { label: 'Reports', icon: FileText },
  { label: 'Settings', icon: Settings },
];

export function TeacherSidebar({
  activeTab,
  onSelectTab,
  teacherName,
  mobileOpen,
  onCloseMobile,
}: TeacherSidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div className="td-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside className={`td-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Teacher Navigation">
        {/* Branding */}
        <div className="td-brand-bar">
          <div className="td-brand">
            <span className="td-brand-icon" aria-hidden="true">
              <BookOpen size={20} />
            </span>
            <span className="td-brand-text">Skiilskuul™</span>
          </div>
          <button
            type="button"
            className="td-close-btn"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Teacher Profile Card */}
        <div className="td-profile-card">
          <img
            src="/images/hero/students-collaborating.webp"
            alt={teacherName}
            className="td-profile-avatar"
          />
          <div className="td-profile-meta">
            <div className="td-profile-name">
              <strong>{teacherName}</strong>
              <CheckCircle2 size={13} color="#14b8a6" />
            </div>
            <small>Teacher</small>
            <span className="td-verified-pill">Verified Educator</span>
          </div>
          <ChevronDown size={14} color="#9ed2ca" />
        </div>

        {/* 13 Navigation Items */}
        <nav className="td-nav">
          {TEACHER_NAV.map(({ label, icon: Icon }) => {
            const active = activeTab === label;
            return (
              <button
                key={label}
                type="button"
                className={`td-nav-item ${active ? 'active' : ''}`}
                onClick={() => {
                  onSelectTab(label);
                  onCloseMobile();
                }}
              >
                <Icon size={17} strokeWidth={active ? 2.2 : 1.85} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
