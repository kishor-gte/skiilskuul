import { useState } from 'react';
import { SuperAdminUserManagementContent } from './SuperAdminUserManagementContent';
import { SuperAdminStudentManagementContent } from './SuperAdminStudentManagementContent';
import { SuperAdminTeacherManagementContent } from './SuperAdminTeacherManagementContent';
import { SuperAdminSchoolManagementContent } from './SuperAdminSchoolManagementContent';
import { SuperAdminParentManagementContent } from './SuperAdminParentManagementContent';
import { SuperAdminOrganiserManagementContent } from './SuperAdminOrganiserManagementContent';
import { SuperAdminContentManagementContent } from './SuperAdminContentManagementContent';
import { SuperAdminSocialFeedManagementContent } from './SuperAdminSocialFeedManagementContent';
import { SuperAdminCommunityManagementContent } from './SuperAdminCommunityManagementContent';
import { SuperAdminCompetitionManagementContent } from './SuperAdminCompetitionManagementContent';
import { SuperAdminEventManagementContent } from './SuperAdminEventManagementContent';
import { SuperAdminLearningHubManagementContent } from './SuperAdminLearningHubManagementContent';
import { SuperAdminTalentPassportContent } from './SuperAdminTalentPassportContent';
import { SuperAdminLeaderboardManagementContent } from './SuperAdminLeaderboardManagementContent';
import { SuperAdminSpecialExperiencesContent } from './SuperAdminSpecialExperiencesContent';
import { SuperAdminNotificationManagementContent } from './SuperAdminNotificationManagementContent';
import { SuperAdminReportManagementContent } from './SuperAdminReportManagementContent';
import { SuperAdminSafetySecurityContent } from './SuperAdminSafetySecurityContent';
import { SuperAdminSubscriptionManagementContent } from './SuperAdminSubscriptionManagementContent';
import { SuperAdminPaymentManagementContent } from './SuperAdminPaymentManagementContent';
import { SuperAdminAnalyticsReportsContent } from './SuperAdminAnalyticsReportsContent';
import { SuperAdminSupportManagementContent } from './SuperAdminSupportManagementContent';
import { SuperAdminRolePermissionContent } from './SuperAdminRolePermissionContent';
import { SuperAdminPlatformSettingsContent } from './SuperAdminPlatformSettingsContent';
import {
  Activity,
  AlertTriangle,
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  Calendar,
  ChevronDown,
  CreditCard,
  Crown,
  FileCheck,
  FileText,
  Flag,
  GraduationCap,
  HelpCircle,
  KeyRound,
  LayoutDashboard,
  Lock,
  LogOut,
  Megaphone,
  MessageSquare,
  Plus,
  Search,
  Settings,
  Share2,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';

interface SuperAdminDashboardPageProps {
  username: string;
  initialNav?: string;
  onNavigatePath?: (path: string) => void;
  onLogout: () => void;
}

const SIDEBAR_ITEMS = [
  { id: 'Dashboard', label: 'Dashboard', icon: LayoutDashboard, expandable: false },
  { id: 'User Management', label: 'User Management', icon: Users, expandable: true },
  { id: 'Student Management', label: 'Student Management', icon: GraduationCap, expandable: true },
  { id: 'Teacher Management', label: 'Teacher Management', icon: UserCheck, expandable: true },
  { id: 'School Management', label: 'School Management', icon: Building2, expandable: true },
  { id: 'Parent Management', label: 'Parent Management', icon: Users, expandable: true },
  { id: 'Organiser Management', label: 'Organiser Management', icon: Award, expandable: true },
  { id: 'Content Management', label: 'Content Management', icon: FileText, expandable: true },
  { id: 'Social Feed Management', label: 'Social Feed Management', icon: Share2, expandable: true },
  { id: 'Community Management', label: 'Community Management', icon: MessageSquare, expandable: true },
  { id: 'Competition Management', label: 'Competition Management', icon: Trophy, expandable: true },
  { id: 'Event Management', label: 'Event Management', icon: Calendar, expandable: true },
  { id: 'Learning Hub Management', label: 'Learning Hub Management', icon: BookOpen, expandable: true },
  { id: 'Talent Passport', label: 'Talent Passport', icon: Award, expandable: true },
  { id: 'Leaderboard Management', label: 'Leaderboard Management', icon: BarChart3, expandable: true },
  { id: 'Special Experiences', label: 'Special Experiences', icon: Sparkles, expandable: true },
  { id: 'Notification Management', label: 'Notification Management', icon: Bell, expandable: true },
  { id: 'Report Management', label: 'Report Management', icon: Flag, expandable: true },
  { id: 'Safety & Security', label: 'Safety & Security', icon: ShieldCheck, expandable: true },
  { id: 'Subscription Management', label: 'Subscription Management', icon: CreditCard, expandable: true },
  { id: 'Payment Management', label: 'Payment Management', icon: CreditCard, expandable: true },
  { id: 'Analytics & Reports', label: 'Analytics & Reports', icon: Activity, expandable: true },
  { id: 'Support Management', label: 'Support Management', icon: HelpCircle, expandable: true },
  { id: 'Role & Permission', label: 'Role & Permission', icon: KeyRound, expandable: true },
  { id: 'Platform Settings', label: 'Platform Settings', icon: Settings, expandable: true },
];

const PLATFORM_MODULES = [
  { id: 'User Management', label: 'User Management', icon: Users, bg: '#dcfce7', color: '#16a34a' },
  { id: 'Student Management', label: 'Student Management', icon: GraduationCap, bg: '#dbeafe', color: '#2563eb' },
  { id: 'Teacher Management', label: 'Teacher Management', icon: UserCheck, bg: '#ffedd5', color: '#ea580c' },
  { id: 'School Management', label: 'School Management', icon: Building2, bg: '#ede9fe', color: '#7c3aed' },
  { id: 'Parent Management', label: 'Parent Management', icon: Users, bg: '#e0f2fe', color: '#0284c7' },
  { id: 'Organiser Management', label: 'Organiser Management', icon: Award, bg: '#fef3c7', color: '#d97706' },

  { id: 'Content Management', label: 'Content Management', icon: FileText, bg: '#dcfce7', color: '#16a34a' },
  { id: 'Social Feed Management', label: 'Social Feed Management', icon: Share2, bg: '#f3e8ff', color: '#9333ea' },
  { id: 'Community Management', label: 'Community Management', icon: MessageSquare, bg: '#d1fae5', color: '#059669' },
  { id: 'Competition Management', label: 'Competition Management', icon: Trophy, bg: '#fee2e2', color: '#dc2626' },
  { id: 'Event Management', label: 'Event Management', icon: Calendar, bg: '#ffedd5', color: '#ea580c' },
  { id: 'Learning Hub Management', label: 'Learning Hub Management', icon: BookOpen, bg: '#dbeafe', color: '#2563eb' },

  { id: 'Talent Passport', label: 'Talent Passport', icon: Award, bg: '#fef3c7', color: '#d97706' },
  { id: 'Leaderboard Management', label: 'Leaderboard Management', icon: BarChart3, bg: '#fce7f3', color: '#db2777' },
  { id: 'Special Experiences', label: 'Special Experiences', icon: Sparkles, bg: '#ede9fe', color: '#7c3aed' },
  { id: 'Notification Management', label: 'Notification Management', icon: Bell, bg: '#fef9c3', color: '#ca8a04' },
  { id: 'Report Management', label: 'Report Management', icon: Flag, bg: '#fee2e2', color: '#dc2626' },
  { id: 'Safety & Security', label: 'Safety & Security', icon: Lock, bg: '#e0f2fe', color: '#0284c7' },

  { id: 'Subscription Management', label: 'Subscription Management', icon: CreditCard, bg: '#dbeafe', color: '#2563eb' },
  { id: 'Payment Management', label: 'Payment Management', icon: CreditCard, bg: '#dcfce7', color: '#16a34a' },
  { id: 'Analytics & Reports', label: 'Analytics & Reports', icon: Activity, bg: '#ede9fe', color: '#7c3aed' },
  { id: 'Support Management', label: 'Support Management', icon: HelpCircle, bg: '#e0f2fe', color: '#0284c7' },
  { id: 'Role & Permission', label: 'Role & Permission', icon: KeyRound, bg: '#fef3c7', color: '#d97706' },
  { id: 'Platform Settings', label: 'Platform Settings', icon: Settings, bg: '#dbeafe', color: '#2563eb' },
];

const STAT_CARDS = [
  {
    label: 'Total Users',
    value: '12,480',
    growth: '+8.4%',
    sub: 'vs. previous period',
    bg: '#ecfdf5',
    iconBg: '#d1fae5',
    iconColor: '#10b981',
    icon: Users,
  },
  {
    label: 'Students',
    value: '10,920',
    growth: '+9.1%',
    sub: '',
    bg: '#eff6ff',
    iconBg: '#dbeafe',
    iconColor: '#3b82f6',
    icon: GraduationCap,
  },
  {
    label: 'Teachers',
    value: '620',
    growth: '+4.3%',
    sub: '',
    bg: '#fff7ed',
    iconBg: '#ffedd5',
    iconColor: '#f59e0b',
    icon: UserCheck,
  },
  {
    label: 'Schools',
    value: '54',
    growth: '+12.5%',
    sub: '',
    bg: '#f5f3ff',
    iconBg: '#ede9fe',
    iconColor: '#8b5cf6',
    icon: Building2,
  },
  {
    label: 'Competitions',
    value: '128',
    growth: '+18.7%',
    sub: '',
    bg: '#fdf2f8',
    iconBg: '#fce7f3',
    iconColor: '#ec4899',
    icon: Trophy,
  },
  {
    label: 'Learning Content',
    value: '3,460',
    growth: '+11.2%',
    sub: '',
    bg: '#f0fdfa',
    iconBg: '#ccfbf1',
    iconColor: '#14b8a6',
    icon: BookOpen,
  },
];

const RECENT_ACTIVITIES = [
  {
    title: 'New school registered: Greenwood Public School',
    meta: 'School Registration • 10 mins ago',
    icon: Building2,
    bg: '#dcfce7',
    color: '#16a34a',
  },
  {
    title: 'Teacher verification approved: Priya Sharma',
    meta: 'Teacher Management • 32 mins ago',
    icon: Shield,
    bg: '#ede9fe',
    color: '#7c3aed',
  },
  {
    title: 'New competition created: Innovation Challenge 2026',
    meta: 'Competition Management • 1 hour ago',
    icon: Trophy,
    bg: '#fef3c7',
    color: '#d97706',
  },
  {
    title: 'Content approved: 12 learning resources',
    meta: 'Content Management • 2 hours ago',
    icon: FileCheck,
    bg: '#dbeafe',
    color: '#2563eb',
  },
  {
    title: 'Reported post resolved: Community - Science Club',
    meta: 'Report Management • 3 hours ago',
    icon: AlertTriangle,
    bg: '#fef9c3',
    color: '#ca8a04',
  },
];

export function SuperAdminDashboardPage({
  username,
  initialNav = 'Dashboard',
  onNavigatePath,
  onLogout,
}: SuperAdminDashboardPageProps) {
  const [activeNav, setActiveNav] = useState(initialNav);
  const [searchQuery, setSearchQuery] = useState('');
  const [academicYear, setAcademicYear] = useState('This Academic Year (Apr 2026 – Mar 2027)');

  const handleSelectNav = (navId: string) => {
    setActiveNav(navId);
    if (navId === 'User Management') {
      onNavigatePath?.('/super-admin/dashboard/user-management');
    } else if (navId === 'Student Management') {
      onNavigatePath?.('/super-admin/dashboard/student-management');
    } else if (navId === 'Teacher Management') {
      onNavigatePath?.('/super-admin/dashboard/teacher-management');
    } else if (navId === 'School Management') {
      onNavigatePath?.('/super-admin/dashboard/school-management');
    } else if (navId === 'Parent Management') {
      onNavigatePath?.('/super-admin/dashboard/parent-management');
    } else if (navId === 'Organiser Management') {
      onNavigatePath?.('/super-admin/dashboard/organiser-management');
    } else if (navId === 'Content Management') {
      onNavigatePath?.('/super-admin/dashboard/content-management');
    } else if (navId === 'Social Feed Management') {
      onNavigatePath?.('/super-admin/dashboard/social-feed-management');
    } else if (navId === 'Community Management') {
      onNavigatePath?.('/super-admin/dashboard/community-management');
    } else if (navId === 'Competition Management') {
      onNavigatePath?.('/super-admin/dashboard/competition-management');
    } else if (navId === 'Event Management') {
      onNavigatePath?.('/super-admin/dashboard/event-management');
    } else if (navId === 'Learning Hub Management') {
      onNavigatePath?.('/super-admin/dashboard/learning-hub-management');
    } else if (navId === 'Talent Passport') {
      onNavigatePath?.('/super-admin/dashboard/talent-passport-management');
    } else if (navId === 'Leaderboard Management') {
      onNavigatePath?.('/super-admin/dashboard/leaderboard-management');
    } else if (navId === 'Special Experiences') {
      onNavigatePath?.('/super-admin/dashboard/special-experiences');
    } else if (navId === 'Notification Management') {
      onNavigatePath?.('/super-admin/dashboard/notification-management');
    } else if (navId === 'Report Management') {
      onNavigatePath?.('/super-admin/dashboard/report-management');
    } else if (navId === 'Safety & Security') {
      onNavigatePath?.('/super-admin/dashboard/safety-security');
    } else if (navId === 'Subscription Management') {
      onNavigatePath?.('/super-admin/dashboard/subscription-management');
    } else if (navId === 'Payment Management') {
      onNavigatePath?.('/super-admin/dashboard/payment-management');
    } else if (navId === 'Analytics & Reports') {
      onNavigatePath?.('/super-admin/dashboard/analytics&reports');
    } else if (navId === 'Support Management') {
      onNavigatePath?.('/super-admin/dashboard/support-management');
    } else if (navId === 'Role & Permission') {
      onNavigatePath?.('/super-admin/dashboard/role&permission-management');
    } else if (navId === 'Platform Settings') {
      onNavigatePath?.('/super-admin/dashboard/Settings');
    } else if (navId === 'Dashboard') {
      onNavigatePath?.('/super-admin/dashboard');
    }
  };

  const displayName = username === 'admin' || username === 'admin@skiilskuul.edu' ? 'Aasif Khan' : username;

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f5f7f9', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Fixed Dark Teal Sidebar */}
      <aside
        style={{
          width: '248px',
          flexShrink: 0,
          background: '#0b3536',
          color: '#e2e8f0',
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          padding: '16px 12px',
        }}
      >
        {/* Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '4px 8px 14px' }}>
          <div
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '8px',
              background: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              fontWeight: 800,
            }}
          >
            S
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
            Skiilskuul
          </span>
        </div>

        {/* Super Admin Profile */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '10px 8px 14px',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            marginBottom: '10px',
          }}
        >
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#14b8a6',
                color: '#0b3536',
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.95rem',
              }}
            >
              AK
            </div>
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: '#22c55e',
                border: '2px solid #0b3536',
              }}
            />
          </div>
          <div style={{ minWidth: 0 }}>
            <span
              style={{
                display: 'inline-block',
                background: '#7c3aed',
                color: '#ffffff',
                fontSize: '0.65rem',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
                marginBottom: '3px',
              }}
            >
              Super Admin
            </span>
            <div style={{ fontSize: '0.88rem', fontWeight: 700, color: '#ffffff', lineHeight: 1.2 }}>
              {displayName}
            </div>
            <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>Platform Administrator</div>
          </div>
        </div>

        {/* 25 Navigation Items */}
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 }}>
          {SIDEBAR_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectNav(item.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  width: '100%',
                  padding: '8px 10px',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: 'pointer',
                  background: isActive ? '#10b981' : 'transparent',
                  color: isActive ? '#ffffff' : '#cbd5e1',
                  fontSize: '0.82rem',
                  fontWeight: isActive ? 700 : 500,
                  textAlign: 'left',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '9px', minWidth: 0 }}>
                  <Icon size={15} style={{ flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {item.label}
                  </span>
                </span>
                {item.expandable && <ChevronDown size={13} style={{ opacity: 0.7, flexShrink: 0 }} />}
              </button>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={onLogout}
          style={{
            marginTop: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 10px',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.16)',
            background: 'transparent',
            color: '#fecaca',
            fontSize: '0.8rem',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          <LogOut size={14} />
          Sign Out
        </button>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        {/* White Top Navbar */}
        <header
          style={{
            height: '62px',
            background: '#ffffff',
            borderBottom: '1px solid #e2e8f0',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            position: 'sticky',
            top: 0,
            zIndex: 10,
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              borderRadius: '9px',
              padding: '7px 12px',
              width: '100%',
              maxWidth: '380px',
            }}
          >
            <Search size={15} color="#64748b" />
            <input
              type="text"
              placeholder="Search users, schools, content, competitions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none',
                outline: 'none',
                background: 'transparent',
                width: '100%',
                fontSize: '0.84rem',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              type="button"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: '#059669',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                padding: '7px 14px',
                fontWeight: 600,
                fontSize: '0.83rem',
                cursor: 'pointer',
              }}
            >
              <Plus size={15} />
              Create
              <ChevronDown size={14} />
            </button>

            <button
              type="button"
              aria-label="Notifications"
              style={{
                position: 'relative',
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid #e2e8f0',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <Bell size={16} color="#334155" />
              <span
                style={{
                  position: 'absolute',
                  top: '7px',
                  right: '8px',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  background: '#ef4444',
                }}
              />
            </button>

            <button
              type="button"
              aria-label="Help"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                border: '1px solid #e2e8f0',
                background: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <HelpCircle size={16} color="#334155" />
            </button>

            <div
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 700,
                fontSize: '0.8rem',
                color: '#0f172a',
              }}
            >
              AK
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <main style={{ padding: '20px 24px', flex: 1 }}>
          {activeNav === 'User Management' ? (
            <SuperAdminUserManagementContent />
          ) : activeNav === 'Student Management' ? (
            <SuperAdminStudentManagementContent />
          ) : activeNav === 'Teacher Management' ? (
            <SuperAdminTeacherManagementContent />
          ) : activeNav === 'School Management' ? (
            <SuperAdminSchoolManagementContent />
          ) : activeNav === 'Parent Management' ? (
            <SuperAdminParentManagementContent />
          ) : activeNav === 'Organiser Management' ? (
            <SuperAdminOrganiserManagementContent />
          ) : activeNav === 'Content Management' ? (
            <SuperAdminContentManagementContent />
          ) : activeNav === 'Social Feed Management' ? (
            <SuperAdminSocialFeedManagementContent />
          ) : activeNav === 'Community Management' ? (
            <SuperAdminCommunityManagementContent />
          ) : activeNav === 'Competition Management' ? (
            <SuperAdminCompetitionManagementContent />
          ) : activeNav === 'Event Management' ? (
            <SuperAdminEventManagementContent />
          ) : activeNav === 'Learning Hub Management' ? (
            <SuperAdminLearningHubManagementContent />
          ) : activeNav === 'Talent Passport' ? (
            <SuperAdminTalentPassportContent />
          ) : activeNav === 'Leaderboard Management' ? (
            <SuperAdminLeaderboardManagementContent />
          ) : activeNav === 'Special Experiences' ? (
            <SuperAdminSpecialExperiencesContent />
          ) : activeNav === 'Notification Management' ? (
            <SuperAdminNotificationManagementContent />
          ) : activeNav === 'Report Management' ? (
            <SuperAdminReportManagementContent />
          ) : activeNav === 'Safety & Security' ? (
            <SuperAdminSafetySecurityContent />
          ) : activeNav === 'Subscription Management' ? (
            <SuperAdminSubscriptionManagementContent />
          ) : activeNav === 'Payment Management' ? (
            <SuperAdminPaymentManagementContent />
          ) : activeNav === 'Analytics & Reports' ? (
            <SuperAdminAnalyticsReportsContent />
          ) : activeNav === 'Support Management' ? (
            <SuperAdminSupportManagementContent />
          ) : activeNav === 'Role & Permission' ? (
            <SuperAdminRolePermissionContent />
          ) : activeNav === 'Platform Settings' ? (
            <SuperAdminPlatformSettingsContent />
          ) : (
            <>
          {/* Dashboard Header */}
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
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '11px',
                  background: '#7c3aed',
                  color: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Crown size={22} />
              </div>
              <div>
                <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
                  Super Admin Dashboard
                </h1>
                <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
                  Complete platform control, monitoring and management for Skiilskuul.
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '9px',
                padding: '7px 12px',
                fontSize: '0.83rem',
                color: '#334155',
              }}
            >
              <Calendar size={15} color="#64748b" />
              <select
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
                aria-label="Academic Year"
                style={{ border: 'none', outline: 'none', background: 'transparent', fontSize: '0.83rem', fontWeight: 500 }}
              >
                <option value="This Academic Year (Apr 2026 – Mar 2027)">
                  This Academic Year (Apr 2026 – Mar 2027)
                </option>
                <option value="Last Academic Year (Apr 2025 – Mar 2026)">
                  Last Academic Year (Apr 2025 – Mar 2026)
                </option>
              </select>
            </div>
          </div>

          {/* 6 Platform Statistics Cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
              gap: '12px',
              marginBottom: '18px',
            }}
          >
            {STAT_CARDS.map((card) => {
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
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <div
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '8px',
                        background: card.iconBg,
                        color: card.iconColor,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Icon size={15} />
                    </div>
                    <span style={{ fontSize: '0.82rem', fontWeight: 600, color: '#1e293b' }}>
                      {card.label}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
                    <span style={{ fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
                      {card.value}
                    </span>
                    <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#16a34a' }}>
                      ↑ {card.growth}
                    </span>
                  </div>
                  {card.sub && (
                    <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>
                      {card.sub}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* 3-Column Middle Row: Platform Growth, User Distribution, Quick Actions */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '14px',
              marginBottom: '18px',
            }}
          >
            {/* Platform Growth */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h2 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>Platform Growth</h2>
                <div style={{ display: 'flex', gap: '10px', fontSize: '0.75rem' }}>
                  <span style={{ color: '#16a34a', fontWeight: 600 }}>● Students</span>
                  <span style={{ color: '#9333ea', fontWeight: 600 }}>● Teachers</span>
                </div>
              </div>
              <svg viewBox="0 0 360 140" style={{ width: '100%', height: '145px' }}>
                <line x1="30" y1="20" x2="345" y2="20" stroke="#f1f5f9" />
                <line x1="30" y1="50" x2="345" y2="50" stroke="#f1f5f9" />
                <line x1="30" y1="80" x2="345" y2="80" stroke="#f1f5f9" />
                <line x1="30" y1="110" x2="345" y2="110" stroke="#e2e8f0" />
                <polyline
                  fill="none"
                  stroke="#16a34a"
                  strokeWidth="2.5"
                  points="35,96 72,88 110,80 148,66 186,58 224,52 262,40 300,32 338,24"
                />
                <polyline
                  fill="none"
                  stroke="#9333ea"
                  strokeWidth="2"
                  points="35,104 72,102 110,101 148,100 186,98 224,97 262,95 300,93 338,91"
                />
                {['Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((m, i) => (
                  <text key={m} x={30 + i * 38} y="128" fontSize="9" fill="#64748b">
                    {m}
                  </text>
                ))}
              </svg>
            </div>

            {/* User Distribution */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '0.98rem', fontWeight: 700 }}>
                User Distribution
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
                <div style={{ position: 'relative', width: '126px', height: '126px', flexShrink: 0 }}>
                  <svg viewBox="0 0 120 120" style={{ width: '100%', height: '100%' }}>
                    <circle cx="60" cy="60" r="46" fill="none" stroke="#e2e8f0" strokeWidth="16" />
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="16"
                      strokeDasharray="252 289"
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: '1.05rem', color: '#0f172a' }}>
                      12,480
                    </span>
                    <span style={{ fontSize: '0.68rem', color: '#64748b' }}>Total Users</span>
                  </div>
                </div>
                <div style={{ flex: 1, fontSize: '0.78rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {[
                    ['Students', '87.5%', '#10b981'],
                    ['Teachers', '5.0%', '#3b82f6'],
                    ['Parents', '3.2%', '#f59e0b'],
                    ['Organisers', '2.0%', '#8b5cf6'],
                    ['Admins', '0.5%', '#c084fc'],
                    ['Others', '1.8%', '#94a3b8'],
                  ].map(([role, pct, color]) => (
                    <div key={role} style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span>
                        <span style={{ color }}>●</span> {role}
                      </span>
                      <strong>{pct}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '0.98rem', fontWeight: 700 }}>
                Quick Actions
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                {[
                  { label: 'Add User', icon: UserPlus, bg: '#ecfdf5', color: '#059669' },
                  { label: 'Register School', icon: Building2, bg: '#f5f3ff', color: '#7c3aed' },
                  { label: 'Create Competition', icon: Trophy, bg: '#fef2f2', color: '#dc2626' },
                  { label: 'Send Announcement', icon: Megaphone, bg: '#eff6ff', color: '#2563eb' },
                ].map((act) => {
                  const Icon = act.icon;
                  return (
                    <button
                      key={act.label}
                      type="button"
                      onClick={() => setActiveNav(act.label)}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '6px',
                        padding: '14px 10px',
                        borderRadius: '11px',
                        border: 'none',
                        background: act.bg,
                        color: '#0f172a',
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={20} color={act.color} />
                      <span>{act.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Row: Platform Modules (6x4) + Recent Platform Activity */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 2.2fr) minmax(280px, 1fr)',
              gap: '14px',
              alignItems: 'start',
            }}
          >
            {/* Platform Modules */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <h2 style={{ margin: '0 0 12px', fontSize: '0.98rem', fontWeight: 700 }}>
                Platform Modules
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
                  gap: '10px',
                }}
              >
                {PLATFORM_MODULES.filter((m) =>
                  m.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
                ).map((mod) => {
                  const Icon = mod.icon;
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => setActiveNav(mod.id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '9px',
                        padding: '10px',
                        borderRadius: '10px',
                        border: '1px solid #e2e8f0',
                        background: '#ffffff',
                        cursor: 'pointer',
                        textAlign: 'left',
                      }}
                    >
                      <div
                        style={{
                          width: '30px',
                          height: '30px',
                          borderRadius: '8px',
                          background: mod.bg,
                          color: mod.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={15} />
                      </div>
                      <span style={{ fontSize: '0.76rem', fontWeight: 600, color: '#1e293b', lineHeight: 1.2 }}>
                        {mod.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Recent Platform Activity */}
            <div
              style={{
                background: '#ffffff',
                borderRadius: '14px',
                padding: '16px',
                border: '1px solid #e2e8f0',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <h2 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>
                  Recent Platform Activity
                </h2>
                <span style={{ fontSize: '0.76rem', color: '#0f766e', fontWeight: 600 }}>
                  View All →
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {RECENT_ACTIVITIES.map((act) => {
                  const Icon = act.icon;
                  return (
                    <div key={act.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                      <div
                        style={{
                          width: '32px',
                          height: '32px',
                          borderRadius: '50%',
                          background: act.bg,
                          color: act.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={15} />
                      </div>
                      <div>
                        <div style={{ fontSize: '0.8rem', fontWeight: 600, color: '#0f172a', lineHeight: 1.3 }}>
                          {act.title}
                        </div>
                        <div style={{ fontSize: '0.72rem', color: '#64748b', marginTop: '2px' }}>
                          {act.meta}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}
