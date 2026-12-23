import {
  Award,
  BarChart3,
  BookOpen,
  Calendar,
  Compass,
  Home,
  MessageSquare,
  Rss,
  Settings,
  Sparkles,
  Trophy,
  User,
  Users,
  X,
} from 'lucide-react';

export type SidebarTab =
  | 'Home'
  | 'My Profile'
  | 'Social Feed'
  | 'Explore'
  | 'Messages'
  | 'Communities'
  | 'Competition Arena'
  | 'Talent Passport'
  | 'Learning Hub'
  | 'Events'
  | 'Leaderboard'
  | 'Special Experiences'
  | 'Settings';

interface StudentSidebarProps {
  activeTab: SidebarTab;
  onSelectTab: (tab: SidebarTab) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: Array<{ label: SidebarTab; icon: typeof Home; badge?: number }> = [
  { label: 'Home', icon: Home },
  { label: 'My Profile', icon: User },
  { label: 'Social Feed', icon: Rss },
  { label: 'Explore', icon: Compass },
  { label: 'Messages', icon: MessageSquare, badge: 3 },
  { label: 'Communities', icon: Users },
  { label: 'Competition Arena', icon: Trophy },
  { label: 'Talent Passport', icon: Award },
  { label: 'Learning Hub', icon: BookOpen },
  { label: 'Events', icon: Calendar },
  { label: 'Leaderboard', icon: BarChart3 },
  { label: 'Special Experiences', icon: Sparkles },
  { label: 'Settings', icon: Settings },
];

export function StudentSidebar({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
}: StudentSidebarProps) {
  return (
    <>
      {mobileOpen && (
        <div className="sd-sidebar-backdrop" onClick={onCloseMobile} aria-hidden="true" />
      )}

      <aside className={`sd-sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Student Navigation">
        {/* Branding */}
        <div className="sd-sidebar-brand">
          <div className="sd-brand-row">
            <div className="sd-brand-icon" aria-hidden="true">
              <Sparkles size={20} strokeWidth={2.2} />
            </div>
            <div>
              <div className="sd-brand-name">Skiilskuul</div>
              <div className="sd-brand-tagline">Learn • Compete • Create • Grow.</div>
            </div>
          </div>
          <button
            type="button"
            className="sd-sidebar-close"
            onClick={onCloseMobile}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>

        {/* 13 Navigation Items */}
        <nav className="sd-nav-list">
          {NAV_ITEMS.map(({ label, icon: Icon, badge }) => {
            const isActive = activeTab === label;
            return (
              <button
                key={label}
                type="button"
                className={`sd-nav-item ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSelectTab(label);
                  onCloseMobile();
                }}
              >
                <Icon size={18} strokeWidth={isActive ? 2.3 : 1.9} className="sd-nav-icon" />
                <span className="sd-nav-label">{label}</span>
                {badge !== undefined && <span className="sd-nav-badge">{badge}</span>}
              </button>
            );
          })}
        </nav>

        {/* Bottom Competition CTA Card */}
        <div className="sd-cta-card">
          <div className="sd-cta-trophy" aria-hidden="true">
            <Trophy size={26} strokeWidth={2} />
          </div>
          <h4>Weekly Arena Live!</h4>
          <p>Compete with peers &amp; win verified badges.</p>
          <button
            type="button"
            className="sd-cta-btn"
            onClick={() => {
              onSelectTab('Competition Arena');
              onCloseMobile();
            }}
          >
            Join Competition
          </button>
        </div>
      </aside>
    </>
  );
}
