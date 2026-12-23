import { useState, type FormEvent } from 'react';
import {
  Bell,
  Eye,
  EyeOff,
  HelpCircle,
  Link2,
  Lock,
  Shield,
  Sliders,
  User,
} from 'lucide-react';

interface SettingsPageProps {
  userName: string;
  userEmail: string;
}

type SettingsCat =
  | 'Account'
  | 'Privacy'
  | 'Security'
  | 'Notifications'
  | 'Preferences'
  | 'Connected Accounts'
  | 'Help & Support';

const CATEGORIES: Array<{ id: SettingsCat; label: string; desc: string; icon: typeof User }> = [
  { id: 'Account', label: 'Account', desc: 'Profile info, email & data', icon: User },
  { id: 'Privacy', label: 'Privacy', desc: 'Visibility & blocked users', icon: Shield },
  { id: 'Security', label: 'Security', desc: 'Password & active sessions', icon: Lock },
  { id: 'Notifications', label: 'Notifications', desc: 'Alerts & frequency', icon: Bell },
  { id: 'Preferences', label: 'Preferences', desc: 'Language, theme & time zone', icon: Sliders },
  { id: 'Connected Accounts', label: 'Connected Accounts', desc: 'Google & Microsoft', icon: Link2 },
  { id: 'Help & Support', label: 'Help & Support', desc: 'FAQ & contact support', icon: HelpCircle },
];

export function SettingsPage({ userName, userEmail }: SettingsPageProps) {
  const [activeCat, setActiveCat] = useState<SettingsCat>('Account');
  const [fullName, setFullName] = useState(userName || 'Aasif Khan');
  const [city, setCity] = useState('Bengaluru');
  const [newEmail, setNewEmail] = useState('');
  const [confirmModal, setConfirmModal] = useState<'deactivate' | 'delete' | null>(null);

  // Privacy state
  const [profileVis, setProfileVis] = useState<'Public' | 'Private'>('Public');
  const [showOnline, setShowOnline] = useState(true);
  const [appearInSearch, setAppearInSearch] = useState(true);
  const [blockedUsers, setBlockedUsers] = useState<Array<{ id: string; name: string; username: string }>>([]);

  // Security state
  const [currPwd, setCurrPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confPwd, setConfPwd] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  // Notifications state
  const [notifSocial, setNotifSocial] = useState(true);
  const [notifComp, setNotifComp] = useState(true);
  const [notifEvents, setNotifEvents] = useState(true);
  const [notifLearning, setNotifLearning] = useState(true);
  const [notifFreq, setNotifFreq] = useState('Immediately');

  // Preferences state
  const [language, setLanguage] = useState('English');
  const [theme, setTheme] = useState('Light');
  const [timezone, setTimezone] = useState('Asia/Kolkata (IST)');

  // Connected Accounts
  const [googleConnected, setGoogleConnected] = useState(true);
  const [msConnected, setMsConnected] = useState(false);

  // Support
  const [supportSubject, setSupportSubject] = useState('');
  const [supportDesc, setSupportDesc] = useState('');

  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleSaveAccount = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      notify('Full Name is required.');
      return;
    }
    notify('Account information updated!');
  };

  const handleChangeEmail = (e: FormEvent) => {
    e.preventDefault();
    if (!newEmail.includes('@')) {
      notify('Please enter a valid email address.');
      return;
    }
    notify(`Verification link sent to ${newEmail}`);
    setNewEmail('');
  };

  const handleChangePassword = (e: FormEvent) => {
    e.preventDefault();
    if (newPwd.length < 8) {
      notify('New password must be at least 8 characters.');
      return;
    }
    if (newPwd !== confPwd) {
      notify('New passwords do not match.');
      return;
    }
    setCurrPwd('');
    setNewPwd('');
    setConfPwd('');
    notify('Password updated successfully!');
  };

  const handleSupportSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!supportSubject.trim() || !supportDesc.trim()) return;
    setSupportSubject('');
    setSupportDesc('');
    notify('Support request submitted! We will get back to you soon.');
  };

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Header */}
      <div className="sf-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account, privacy, security and notification preferences.</p>
        </div>
        <div className="sd-profile-btn" style={{ cursor: 'default' }}>
          <span className="sd-avatar">{(fullName || 'AK').slice(0, 2).toUpperCase()}</span>
          <div className="sd-profile-info">
            <strong>{fullName}</strong>
            <small>{userEmail}</small>
          </div>
          <span className="sd-pill-teal">Active</span>
        </div>
      </div>

      {/* 2-Column Settings Layout */}
      <div className="st-layout">
        {/* Left Settings Navigation */}
        <nav className="st-nav" aria-label="Settings Categories">
          {CATEGORIES.map(({ id, label, desc, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`st-nav-item ${activeCat === id ? 'active' : ''}`}
              onClick={() => setActiveCat(id)}
            >
              <Icon size={17} />
              <div>
                <strong>{label}</strong>
                <small>{desc}</small>
              </div>
            </button>
          ))}
        </nav>

        {/* Right Settings Panel */}
        <div className="sd-stack">
          {activeCat === 'Account' && (
            <>
              <form className="sd-panel" onSubmit={handleSaveAccount}>
                <div className="sd-panel-title">Account Information</div>
                <div className="sd-kv-grid" style={{ marginBottom: '14px' }}>
                  <div className="field">
                    <label htmlFor="st-name">Full Name</label>
                    <input
                      id="st-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="st-city">City</label>
                    <input
                      id="st-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </div>
                  <div><small>School</small><strong>Delhi Public School (Verified)</strong></div>
                  <div><small>Class</small><strong>12th Standard • Science</strong></div>
                </div>
                <button type="submit" className="sd-btn-teal">
                  Save Changes
                </button>
              </form>

              <form className="sd-panel" onSubmit={handleChangeEmail}>
                <div className="sd-panel-title">Change Email Address</div>
                <p style={{ fontSize: '0.84rem', color: '#5b7370', marginBottom: '10px' }}>
                  Current Email: <strong>{userEmail}</strong>
                </p>
                <div className="sd-inline-form">
                  <input
                    type="email"
                    placeholder="Enter new email address..."
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                  />
                  <button type="submit" className="sd-btn-teal">
                    Verify &amp; Update
                  </button>
                </div>
              </form>

              <section className="sd-panel">
                <div className="sd-panel-title">Account Management</div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => notify('Data export requested. Download link will be emailed.')}
                  >
                    Download My Data
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setConfirmModal('deactivate')}
                  >
                    Deactivate Account
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    style={{ color: '#dc2626', borderColor: '#fecaca' }}
                    onClick={() => setConfirmModal('delete')}
                  >
                    Delete Account
                  </button>
                </div>
              </section>
            </>
          )}

          {activeCat === 'Privacy' && (
            <section className="sd-panel">
              <div className="sd-panel-title">Your Privacy</div>
              <p style={{ fontSize: '0.86rem', color: '#5b7370', marginBottom: '14px' }}>
                Control what other students and people on Skiilskuul can see.
              </p>
              <div className="field">
                <label htmlFor="st-vis">Profile Visibility</label>
                <select
                  id="st-vis"
                  value={profileVis}
                  onChange={(e) => {
                    setProfileVis(e.target.value as 'Public' | 'Private');
                    notify(`Profile visibility set to ${e.target.value}`);
                  }}
                >
                  <option value="Public">Public Profile</option>
                  <option value="Private">Private Profile</option>
                </select>
              </div>
              <div className="sd-stack">
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Show my online status</strong><small>Let peers see when you are active</small></div>
                  <input type="checkbox" checked={showOnline} onChange={(e) => setShowOnline(e.target.checked)} />
                </label>
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Appear in student search</strong><small>Allow classmates to find you in Explore</small></div>
                  <input type="checkbox" checked={appearInSearch} onChange={(e) => setAppearInSearch(e.target.checked)} />
                </label>
              </div>
              <div style={{ marginTop: '18px' }}>
                <strong style={{ fontSize: '0.9rem', color: '#0f3d3e' }}>Blocked Accounts</strong>
                {blockedUsers.length === 0 ? (
                  <p style={{ fontSize: '0.82rem', color: '#5b7370', marginTop: '6px' }}>
                    You have no blocked accounts.
                  </p>
                ) : (
                  blockedUsers.map((u) => (
                    <div key={u.id} className="sd-list-row" style={{ marginTop: '8px' }}>
                      <span>{u.name} ({u.username})</span>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        onClick={() => setBlockedUsers((prev) => prev.filter((x) => x.id !== u.id))}
                      >
                        Unblock
                      </button>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}

          {activeCat === 'Security' && (
            <>
              <form className="sd-panel" onSubmit={handleChangePassword}>
                <div className="sd-panel-title">Change Password</div>
                <div className="field">
                  <label htmlFor="cur-pwd">Current Password</label>
                  <div className="input-with-icon">
                    <input
                      id="cur-pwd"
                      type={showPwd ? 'text' : 'password'}
                      value={currPwd}
                      onChange={(e) => setCurrPwd(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="new-pwd">New Password (min 8 chars)</label>
                  <input
                    id="new-pwd"
                    type={showPwd ? 'text' : 'password'}
                    value={newPwd}
                    onChange={(e) => setNewPwd(e.target.value)}
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="cnf-pwd">Confirm New Password</label>
                  <input
                    id="cnf-pwd"
                    type={showPwd ? 'text' : 'password'}
                    value={confPwd}
                    onChange={(e) => setConfPwd(e.target.value)}
                    required
                  />
                </div>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <button type="submit" className="sd-btn-teal">
                    Update Password
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setShowPwd((s) => !s)}
                  >
                    {showPwd ? <EyeOff size={14} /> : <Eye size={14} />} {showPwd ? 'Hide' : 'Show'}
                  </button>
                </div>
              </form>

              <section className="sd-panel">
                <div className="sd-panel-title">Active Sessions</div>
                <div className="sd-list-row">
                  <div><strong>Windows • Chrome Browser</strong><small>Current Session • Active now</small></div>
                  <span className="sd-pill-teal">Current</span>
                </div>
              </section>
            </>
          )}

          {activeCat === 'Notifications' && (
            <section className="sd-panel">
              <div className="sd-panel-title">Notification Preferences</div>
              <div className="sd-stack">
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Social Notifications</strong><small>Followers, likes, comments &amp; messages</small></div>
                  <input type="checkbox" checked={notifSocial} onChange={(e) => setNotifSocial(e.target.checked)} />
                </label>
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Competition Notifications</strong><small>Deadlines, results &amp; certificates</small></div>
                  <input type="checkbox" checked={notifComp} onChange={(e) => setNotifComp(e.target.checked)} />
                </label>
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Events Notifications</strong><small>Reminders &amp; schedule updates</small></div>
                  <input type="checkbox" checked={notifEvents} onChange={(e) => setNotifEvents(e.target.checked)} />
                </label>
                <label className="sd-list-row" style={{ cursor: 'pointer' }}>
                  <div><strong>Learning Hub Notifications</strong><small>Lessons, quizzes &amp; streaks</small></div>
                  <input type="checkbox" checked={notifLearning} onChange={(e) => setNotifLearning(e.target.checked)} />
                </label>
                <div className="field" style={{ marginTop: '8px' }}>
                  <label htmlFor="nt-freq">Notification Frequency</label>
                  <select id="nt-freq" value={notifFreq} onChange={(e) => setNotifFreq(e.target.value)}>
                    <option value="Immediately">Immediately</option>
                    <option value="Daily Summary">Daily Summary</option>
                    <option value="Weekly Summary">Weekly Summary</option>
                  </select>
                </div>
                <button
                  type="button"
                  className="sd-btn-teal"
                  style={{ alignSelf: 'flex-start' }}
                  onClick={() => notify('Notification preferences saved!')}
                >
                  Save Preferences
                </button>
              </div>
            </section>
          )}

          {activeCat === 'Preferences' && (
            <section className="sd-panel">
              <div className="sd-panel-title">App Preferences</div>
              <div className="sd-kv-grid">
                <div className="field">
                  <label htmlFor="pr-lang">Language</label>
                  <select id="pr-lang" value={language} onChange={(e) => setLanguage(e.target.value)}>
                    <option value="English">English</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="pr-theme">Theme</label>
                  <select id="pr-theme" value={theme} onChange={(e) => setTheme(e.target.value)}>
                    <option value="Light">Light</option>
                    <option value="System Default">System Default</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="pr-tz">Time Zone</label>
                  <select id="pr-tz" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                    <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
              </div>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => notify('App preferences saved!')}
              >
                Save Preferences
              </button>
            </section>
          )}

          {activeCat === 'Connected Accounts' && (
            <section className="sd-panel">
              <div className="sd-panel-title">Connected Accounts</div>
              <div className="sd-stack">
                <div className="sd-list-row">
                  <div><strong>Google</strong><small>{googleConnected ? userEmail : 'Not Connected'}</small></div>
                  <button
                    type="button"
                    className={googleConnected ? 'sd-quick-btn' : 'sd-btn-teal'}
                    onClick={() => setGoogleConnected((g) => !g)}
                  >
                    {googleConnected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
                <div className="sd-list-row">
                  <div><strong>Microsoft</strong><small>{msConnected ? 'Connected' : 'Not Connected'}</small></div>
                  <button
                    type="button"
                    className={msConnected ? 'sd-quick-btn' : 'sd-btn-teal'}
                    onClick={() => setMsConnected((m) => !m)}
                  >
                    {msConnected ? 'Disconnect' : 'Connect'}
                  </button>
                </div>
              </div>
            </section>
          )}

          {activeCat === 'Help & Support' && (
            <form className="sd-panel" onSubmit={handleSupportSubmit}>
              <div className="sd-panel-title">Contact Support</div>
              <div className="field">
                <label htmlFor="sup-sub">Subject *</label>
                <input
                  id="sup-sub"
                  type="text"
                  value={supportSubject}
                  onChange={(e) => setSupportSubject(e.target.value)}
                  placeholder="How can we help?"
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="sup-desc">Description *</label>
                <textarea
                  id="sup-desc"
                  rows={3}
                  value={supportDesc}
                  onChange={(e) => setSupportDesc(e.target.value)}
                  placeholder="Describe your issue or question..."
                  required
                />
              </div>
              <button type="submit" className="sd-btn-teal">
                Submit Request
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Confirmation Modal */}
      {confirmModal && (
        <div className="modal-backdrop" onClick={() => setConfirmModal(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <h3>{confirmModal === 'delete' ? 'Delete Account?' : 'Deactivate Account?'}</h3>
            <p style={{ fontSize: '0.86rem', color: '#4d6664', marginBottom: '16px' }}>
              {confirmModal === 'delete'
                ? 'This will permanently remove your account information and content.'
                : 'Your profile will be hidden until you sign back in.'}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setConfirmModal(null)}>
                Cancel
              </button>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => {
                  setConfirmModal(null);
                  notify(`Account ${confirmModal} request confirmed.`);
                }}
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
