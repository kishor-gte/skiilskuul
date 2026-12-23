import { useState } from 'react';
import {
  Award,
  Bell,
  BookOpen,
  Calendar,
  ChevronDown,
  Menu,
  MessageSquare,
  Search,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { StudentSidebar, type SidebarTab } from '../components/StudentSidebar';
import { CommunitiesPage } from './CommunitiesPage';
import { CompetitionArenaPage } from './CompetitionArenaPage';
import { EventsPage } from './EventsPage';
import { ExplorePage } from './ExplorePage';
import { LeaderboardPage } from './LeaderboardPage';
import { LearningHubPage } from './LearningHubPage';
import { MessagesPage } from './MessagesPage';
import { SettingsPage } from './SettingsPage';
import { SocialFeedPage } from './SocialFeedPage';
import { SpecialExperiencesPage } from './SpecialExperiencesPage';
import { StudentMyProfilePage } from './StudentMyProfilePage';
import { TalentPassportPage } from './TalentPassportPage';
import './StudentDashboard.css';

interface StudentDashboardPageProps {
  userName: string;
  userEmail: string;
  initialTab?: SidebarTab;
  onSignOut: () => void;
}

const MODULES: Array<{
  title: SidebarTab;
  desc: string;
  theme: 'mint' | 'peach' | 'cream';
  icon: typeof BookOpen;
}> = [
  { title: 'Learning Hub', desc: 'Interactive lessons & practice paths', theme: 'mint', icon: BookOpen },
  { title: 'Competition Arena', desc: 'Live challenges & national contests', theme: 'peach', icon: Trophy },
  { title: 'Talent Passport', desc: 'Verified badges & skill portfolio', theme: 'cream', icon: Award },
  { title: 'Communities', desc: 'Connect with peers & study clubs', theme: 'mint', icon: Users },
  { title: 'Events', desc: 'Workshops, webinars & campus fests', theme: 'peach', icon: Calendar },
  { title: 'Special Experiences', desc: 'Mentorship & exclusive bootcamps', theme: 'cream', icon: Sparkles },
];

export function StudentDashboardPage({
  userName,
  userEmail,
  initialTab = 'Home',
  onSignOut,
}: StudentDashboardPageProps) {
  const [activeTab, setActiveTabState] = useState<SidebarTab>(initialTab);

  const setActiveTab = (tab: SidebarTab) => {
    setActiveTabState(tab);
    const targetPath =
      tab === 'My Profile'
        ? '/dashboard/student/myprofile'
        : tab === 'Social Feed'
          ? '/dashboard/student/social-feed'
          : tab === 'Explore'
            ? '/dashboard/student/explore'
            : tab === 'Messages'
              ? '/dashboard/student/messages'
              : tab === 'Communities'
                ? '/dashboard/student/communities'
                : tab === 'Competition Arena'
                  ? '/dashboard/student/competition-arena'
                  : tab === 'Talent Passport'
                    ? '/dashboard/student/talent-passport'
                    : tab === 'Learning Hub'
                      ? '/dashboard/student/learning-hub'
                      : tab === 'Events'
                        ? '/dashboard/student/events'
                        : tab === 'Leaderboard'
                          ? '/dashboard/student/leaderboard'
                          : tab === 'Special Experiences'
                            ? '/dashboard/student/special-experiences'
                            : tab === 'Settings'
                              ? '/dashboard/student/settings'
                              : '/dashboard/student';
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
  };
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const displayName = userName || 'Student';
  const initials = displayName
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="sd-layout">
      <StudentSidebar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="sd-main">
        {/* Top Navigation */}
        <header className="sd-topbar">
          <div className="sd-topbar-left">
            <button
              type="button"
              className="sd-mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation"
            >
              <Menu size={20} />
            </button>

            <div className="sd-search-box">
              <Search size={16} />
              <input
                type="search"
                placeholder="Search courses, competitions, peers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search dashboard"
              />
            </div>
          </div>

          <div className="sd-topbar-right">
            <button type="button" className="sd-icon-btn" aria-label="Notifications">
              <Bell size={18} />
              <span className="sd-icon-dot" />
            </button>
            <button
              type="button"
              className="sd-icon-btn"
              aria-label="Messages"
              onClick={() => setActiveTab('Messages')}
            >
              <MessageSquare size={18} />
              <span className="sd-icon-dot" />
            </button>

            <div className="sd-profile-wrap">
              <button
                type="button"
                className="sd-profile-btn"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
              >
                <span className="sd-avatar">{initials || 'ST'}</span>
                <div className="sd-profile-info">
                  <strong>{displayName}</strong>
                  <small>{userEmail}</small>
                </div>
                <ChevronDown size={15} />
              </button>

              {profileOpen && (
                <div className="sd-profile-menu">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('My Profile');
                      setProfileOpen(false);
                    }}
                  >
                    My Profile
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('Settings');
                      setProfileOpen(false);
                    }}
                  >
                    Settings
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
        <div className="sd-content">
          {activeTab === 'My Profile' ? (
            <StudentMyProfilePage
              userName={displayName}
              userEmail={userEmail}
              onBackHome={() => setActiveTab('Home')}
            />
          ) : activeTab === 'Social Feed' ? (
            <SocialFeedPage userName={displayName} />
          ) : activeTab === 'Explore' ? (
            <ExplorePage />
          ) : activeTab === 'Messages' ? (
            <MessagesPage userName={displayName} />
          ) : activeTab === 'Communities' ? (
            <CommunitiesPage userName={displayName} />
          ) : activeTab === 'Competition Arena' ? (
            <CompetitionArenaPage
              userName={displayName}
              userEmail={userEmail}
              onOpenMessages={() => setActiveTab('Messages')}
            />
          ) : activeTab === 'Talent Passport' ? (
            <TalentPassportPage userName={displayName} />
          ) : activeTab === 'Learning Hub' ? (
            <LearningHubPage userName={displayName} />
          ) : activeTab === 'Events' ? (
            <EventsPage userName={displayName} userEmail={userEmail} />
          ) : activeTab === 'Leaderboard' ? (
            <LeaderboardPage userName={displayName} />
          ) : activeTab === 'Special Experiences' ? (
            <SpecialExperiencesPage />
          ) : activeTab === 'Settings' ? (
            <SettingsPage userName={displayName} userEmail={userEmail} />
          ) : (
            <>
              {/* Welcome Banner + My Progress */}
          <div className="sd-hero-row">
            <section className="sd-welcome-card">
              <span className="sd-welcome-pill">Active Section: {activeTab}</span>
              <div>
                <h1>Welcome back, {displayName}!</h1>
                <p>
                  You have 2 upcoming competitions and 3 new messages. Keep your learning streak
                  going!
                </p>
              </div>
            </section>

            <section className="sd-progress-card" aria-label="My Progress">
              <div className="sd-ring-wrap">
                <svg width="86" height="86" viewBox="0 0 86 86">
                  <circle cx="43" cy="43" r="36" fill="none" stroke="#e6f7f4" strokeWidth="8" />
                  <circle
                    cx="43"
                    cy="43"
                    r="36"
                    fill="none"
                    stroke="#14b8a6"
                    strokeWidth="8"
                    strokeDasharray="226"
                    strokeDashoffset="50"
                    strokeLinecap="round"
                    transform="rotate(-90 43 43)"
                  />
                </svg>
                <span className="sd-ring-text">78%</span>
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', marginBottom: '4px' }}>
                  My Progress
                </h3>
                <p style={{ fontSize: '0.84rem', color: '#5b7370' }}>
                  14 of 18 weekly goals completed
                </p>
              </div>
            </section>
          </div>

          {/* Six Colourful Module Cards */}
          <section className="sd-modules-grid" aria-label="Platform Modules">
            {MODULES.map(({ title, desc, theme, icon: Icon }) => (
              <article
                key={title}
                className={`sd-module-card sd-mod-${theme}`}
                onClick={() => setActiveTab(title)}
              >
                <Icon size={22} color="#0f3d3e" />
                <h3>{title}</h3>
                <p>{desc}</p>
              </article>
            ))}
          </section>

          {/* Lower Grid: Feed + Achievements + Quick Actions + Events + Leaderboard */}
          <div className="sd-lower-grid">
            <div className="sd-stack">
              <section className="sd-panel">
                <div className="sd-panel-title">
                  <span>Personalised Feed</span>
                  <span className="sd-pill-teal">Live</span>
                </div>
                <div className="sd-stack">
                  <div className="sd-list-row">
                    <div>
                      <strong>Science Innovation Challenge 2026</strong>
                      <small>Submission deadline in 3 days • STEM Club</small>
                    </div>
                    <span className="sd-pill-teal">Open</span>
                  </div>
                  <div className="sd-list-row">
                    <div>
                      <strong>Python &amp; Logic Weekly Sprint</strong>
                      <small>New module unlocked in Learning Hub</small>
                    </div>
                    <span className="sd-pill-teal">New</span>
                  </div>
                </div>
              </section>

              <section className="sd-panel">
                <div className="sd-panel-title">
                  <span>My Achievements</span>
                  <span className="sd-pill-gold">Gold Tier</span>
                </div>
                <div className="sd-stack">
                  <div className="sd-list-row">
                    <div>
                      <strong>🏆 Coding Championship Finalist</strong>
                      <small>Earned 450 XP • Verified Badge</small>
                    </div>
                    <span className="sd-pill-gold">Gold</span>
                  </div>
                  <div className="sd-list-row">
                    <div>
                      <strong>⭐ 7-Day Learning Streak</strong>
                      <small>Consistent daily progress</small>
                    </div>
                    <span className="sd-pill-teal">Active</span>
                  </div>
                </div>
              </section>
            </div>

            <div className="sd-stack">
              <section className="sd-panel">
                <div className="sd-panel-title">Quick Actions</div>
                <div className="sd-quick-actions">
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setActiveTab('Competition Arena')}
                  >
                    Join Contest
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setActiveTab('Learning Hub')}
                  >
                    Start Lesson
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setActiveTab('Talent Passport')}
                  >
                    View Passport
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setActiveTab('Communities')}
                  >
                    Explore Clubs
                  </button>
                </div>
              </section>

              <section className="sd-panel">
                <div className="sd-panel-title">Upcoming Events</div>
                <div className="sd-stack">
                  <div className="sd-list-row">
                    <div>
                      <strong>Inter-School Quiz Battle</strong>
                      <small>Saturday, 4:00 PM</small>
                    </div>
                    <span className="sd-pill-gold">RSVP</span>
                  </div>
                </div>
              </section>

              <section className="sd-panel">
                <div className="sd-panel-title">Leaderboard</div>
                <div className="sd-stack">
                  <div className="sd-list-row">
                    <div>
                      <strong>#1 Ananya Patel</strong>
                      <small>Class 12 • 2,840 XP</small>
                    </div>
                    <span className="sd-pill-gold">🥇 1st</span>
                  </div>
                  <div className="sd-list-row">
                    <div>
                      <strong>#2 Kabir Mehta</strong>
                      <small>Class 11 • 2,690 XP</small>
                    </div>
                    <span className="sd-pill-teal">🥈 2nd</span>
                  </div>
                </div>
              </section>
            </div>
          </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
