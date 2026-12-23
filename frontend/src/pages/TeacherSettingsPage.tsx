import { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  KeyRound,
  Lock,
  Palette,
  Save,
  Shield,
  ShieldCheck,
  User,
} from 'lucide-react';

type SettingsSection =
  | 'Profile Information'
  | 'Account Settings'
  | 'Permissions & Access'
  | 'Notification Preferences'
  | 'Privacy & Security'
  | 'Password & Authentication'
  | 'Appearance'
  | 'Help & Support';

const NAV_ITEMS: Array<{ id: SettingsSection; label: string; icon: typeof User }> = [
  { id: 'Profile Information', label: 'Profile Information', icon: User },
  { id: 'Account Settings', label: 'Account Settings', icon: Shield },
  { id: 'Permissions & Access', label: 'Permissions & Access', icon: Lock },
  { id: 'Notification Preferences', label: 'Notification Preferences', icon: Bell },
  { id: 'Privacy & Security', label: 'Privacy & Security', icon: ShieldCheck },
  { id: 'Password & Authentication', label: 'Password & Authentication', icon: KeyRound },
  { id: 'Appearance', label: 'Appearance', icon: Palette },
  { id: 'Help & Support', label: 'Help & Support', icon: HelpCircle },
];

export function TeacherSettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>('Profile Information');
  const [isDirty, setIsDirty] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Profile Information
  const [fullName, setFullName] = useState('Ms. Priya Sharma');
  const [email, setEmail] = useState('priya.sharma@skiilskuul.edu');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [designation, setDesignation] = useState('Senior Physics & CS Educator');
  const [subjectSpec, setSubjectSpec] = useState('Physics, Computer Science');
  const [qualification, setQualification] = useState('M.Sc. Physics, B.Ed.');
  const [experience, setExperience] = useState('8 Years');
  const [bio, setBio] = useState(
    'Passionate about inquiry-based STEM learning and mentoring students for national Olympiads.'
  );
  const [languages, setLanguages] = useState('English, Hindi');
  const [location, setLocation] = useState('Bengaluru, India');

  // Account Settings
  const [showDeactivateModal, setShowDeactivateModal] = useState(false);
  const [deactivateConfirmText, setDeactivateConfirmText] = useState('');

  // Permissions & Access
  const [showPermModal, setShowPermModal] = useState(false);
  const [permRequestName, setPermRequestName] = useState('Manage School-Wide Events');
  const [permRequestReason, setPermRequestReason] = useState('');
  const [permRequests, setPermRequests] = useState<
    Array<{ id: string; permission: string; status: 'Pending' | 'Approved' | 'Rejected' }>
  >([]);

  // Notification Preferences
  const [emailNotifs, setEmailNotifs] = useState({
    assignmentSubmissions: true,
    quizSubmissions: true,
    achievementRequests: true,
    communityReports: true,
    platformAnnouncements: true,
  });
  const [inAppNotifs, setInAppNotifs] = useState({
    studentActivity: true,
    assignmentReminders: true,
    communityModeration: true,
  });
  const [notifFrequency, setNotifFrequency] = useState<'Real-Time' | 'Daily Summary' | 'Weekly Summary'>(
    'Real-Time'
  );
  const [quietHoursEnabled, setQuietHoursEnabled] = useState(false);
  const [quietStart, setQuietStart] = useState('22:00');
  const [quietEnd, setQuietEnd] = useState('07:00');

  // Privacy & Security
  const [profileVisibility, setProfileVisibility] = useState<'School Community' | 'My Classes Only'>(
    'School Community'
  );
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(true);

  // Password & Authentication
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  // Appearance
  const [themeMode, setThemeMode] = useState<'Light Mode' | 'Dark Mode' | 'System Default'>(
    'Light Mode'
  );
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');

  // Help & Support
  const [supportCategory, setSupportCategory] = useState('Technical Issue');
  const [supportSubject, setSupportSubject] = useState('');
  const [supportDescription, setSupportDescription] = useState('');
  const [supportTicketId, setSupportTicketId] = useState<string | null>(null);

  const markDirty = () => {
    setIsDirty(true);
    setSaveMessage(null);
  };

  const handleSave = () => {
    setIsDirty(false);
    setSaveMessage('Your settings have been saved.');
  };

  const handleUpdatePassword = () => {
    setPasswordError(null);
    if (!currentPassword || newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('New password and confirmation do not match.');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setSaveMessage('Password updated successfully.');
  };

  const handleSubmitSupport = () => {
    if (!supportSubject.trim() || !supportDescription.trim()) return;
    const ticket = `TKT-${Math.floor(1000 + Math.random() * 9000)}`;
    setSupportTicketId(ticket);
    setSupportSubject('');
    setSupportDescription('');
  };

  return (
    <div className="cm-page">
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Settings</span>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1 className="td-page-title">Settings</h1>
          <p className="td-page-sub">
            Manage your teacher profile, account security, permissions and notification preferences.
          </p>
        </div>
        <div className="td-header-controls">
          <span className="sd-pill-teal">
            <ShieldCheck size={14} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
            Verified Educator
          </span>
          {isDirty && (
            <button type="button" className="sd-btn-teal" onClick={handleSave}>
              <Save size={15} />
              Save Changes
            </button>
          )}
        </div>
      </div>

      {saveMessage && (
        <div
          style={{
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            color: '#065f46',
            borderRadius: '10px',
            padding: '10px 14px',
            fontSize: '0.86rem',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <CheckCircle2 size={16} />
          {saveMessage}
        </div>
      )}

      {/* Main Layout: Left Settings Nav + Right Panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 250px) 1fr',
          gap: '18px',
          alignItems: 'start',
        }}
      >
        {/* Left Navigation */}
        <div className="td-card" style={{ padding: '10px' }}>
          <div className="sd-stack" style={{ gap: '4px' }}>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    width: '100%',
                    textAlign: 'left',
                    padding: '10px 12px',
                    borderRadius: '10px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.86rem',
                    fontWeight: active ? 600 : 500,
                    background: active ? '#e6f7f5' : 'transparent',
                    color: active ? '#0f766e' : '#334155',
                  }}
                >
                  <Icon size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel */}
        <div className="td-card" style={{ padding: '22px' }}>
          {activeSection === 'Profile Information' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Personal Information
              </h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '12px',
                }}
              >
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Full Name
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Email Address
                  <input
                    type="email"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Phone Number
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Designation
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={designation}
                    onChange={(e) => {
                      setDesignation(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Subject Specialization
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={subjectSpec}
                    onChange={(e) => {
                      setSubjectSpec(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Qualification
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={qualification}
                    onChange={(e) => {
                      setQualification(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Teaching Experience
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={experience}
                    onChange={(e) => {
                      setExperience(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Languages Known
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={languages}
                    onChange={(e) => {
                      setLanguages(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
                <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  Location
                  <input
                    type="text"
                    className="td-select"
                    style={{ width: '100%', marginTop: '5px' }}
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      markDirty();
                    }}
                  />
                </label>
              </div>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Short Bio
                <textarea
                  rows={3}
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={bio}
                  onChange={(e) => {
                    setBio(e.target.value);
                    markDirty();
                  }}
                />
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" className="sd-btn-teal" onClick={handleSave}>
                  Save Profile
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Account Settings' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Account Settings</h2>
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Account Email</div>
                  <strong>{email}</strong>
                </div>
                <span className="sd-pill-teal">Active</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b', fontSize: '0.8rem' }}>Last Login</div>
                  <strong>Today, Dec 23, 2026 • 09:15 AM</strong>
                </div>
              </div>
              <div style={{ paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px', color: '#dc2626' }}
                  onClick={() => setShowDeactivateModal(true)}
                >
                  Deactivate Account
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Permissions & Access' && (
            <div className="sd-stack">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                  Permissions &amp; Access
                </h2>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setShowPermModal(true)}
                >
                  Request Permission
                </button>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ fontWeight: 600 }}>Assigned Classes</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    XI-A, XI-B, XII-A, X-A, IX-B
                  </div>
                </div>
                <span className="sd-pill-teal">Allowed</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ fontWeight: 600 }}>
                    Create Assignments, Quizzes &amp; Verify Achievements
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    Standard Verified Educator permissions
                  </div>
                </div>
                <span className="sd-pill-teal">Allowed</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ fontWeight: 600 }}>Platform-Wide Admin Settings</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    Restricted to School Administrators
                  </div>
                </div>
                <span className="sd-pill-gold">Restricted</span>
              </div>
              {permRequests.map((pr) => (
                <div key={pr.id} className="sd-list-row">
                  <div>
                    <strong>{pr.permission}</strong>
                  </div>
                  <span className="sd-pill-gold">{pr.status}</span>
                </div>
              ))}
            </div>
          )}

          {activeSection === 'Notification Preferences' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Notification Preferences
              </h2>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>Email Notifications</div>
              {(
                [
                  ['assignmentSubmissions', 'Assignment Submissions'],
                  ['quizSubmissions', 'Quiz Submissions'],
                  ['achievementRequests', 'Achievement Verification Requests'],
                  ['communityReports', 'Community Reports'],
                  ['platformAnnouncements', 'Important Platform Announcements'],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}
                >
                  <input
                    type="checkbox"
                    checked={emailNotifs[key]}
                    onChange={(e) => {
                      setEmailNotifs((prev) => ({ ...prev, [key]: e.target.checked }));
                      markDirty();
                    }}
                  />
                  {label}
                </label>
              ))}

              <div style={{ fontWeight: 600, fontSize: '0.9rem', marginTop: '6px' }}>
                In-App Notifications
              </div>
              {(
                [
                  ['studentActivity', 'Student Activity Updates'],
                  ['assignmentReminders', 'Assignment Reminders'],
                  ['communityModeration', 'Community Moderation Alerts'],
                ] as const
              ).map(([key, label]) => (
                <label
                  key={key}
                  style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}
                >
                  <input
                    type="checkbox"
                    checked={inAppNotifs[key]}
                    onChange={(e) => {
                      setInAppNotifs((prev) => ({ ...prev, [key]: e.target.checked }));
                      markDirty();
                    }}
                  />
                  {label}
                </label>
              ))}

              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Notification Frequency
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={notifFrequency}
                  onChange={(e) => {
                    setNotifFrequency(
                      e.target.value as 'Real-Time' | 'Daily Summary' | 'Weekly Summary'
                    );
                    markDirty();
                  }}
                >
                  <option value="Real-Time">Real-Time</option>
                  <option value="Daily Summary">Daily Summary</option>
                  <option value="Weekly Summary">Weekly Summary</option>
                </select>
              </label>

              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                <input
                  type="checkbox"
                  checked={quietHoursEnabled}
                  onChange={(e) => {
                    setQuietHoursEnabled(e.target.checked);
                    markDirty();
                  }}
                />
                Enable Quiet Hours ({quietStart} – {quietEnd})
              </label>
              {quietHoursEnabled && (
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type="time"
                    className="td-select"
                    value={quietStart}
                    onChange={(e) => {
                      setQuietStart(e.target.value);
                      markDirty();
                    }}
                  />
                  <input
                    type="time"
                    className="td-select"
                    value={quietEnd}
                    onChange={(e) => {
                      setQuietEnd(e.target.value);
                      markDirty();
                    }}
                  />
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="sd-btn-teal" onClick={handleSave}>
                  Save Preferences
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Privacy & Security' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Privacy &amp; Security
              </h2>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Profile Visibility
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={profileVisibility}
                  onChange={(e) => {
                    setProfileVisibility(
                      e.target.value as 'School Community' | 'My Classes Only'
                    );
                    markDirty();
                  }}
                >
                  <option value="School Community">School Community</option>
                  <option value="My Classes Only">My Classes Only</option>
                </select>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.86rem' }}>
                <input
                  type="checkbox"
                  checked={twoFactorEnabled}
                  onChange={(e) => {
                    setTwoFactorEnabled(e.target.checked);
                    markDirty();
                  }}
                />
                Two-Factor Authentication (2FA) Enabled
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="sd-btn-teal" onClick={handleSave}>
                  Save Privacy Settings
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Password & Authentication' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Password &amp; Authentication
              </h2>
              {passwordError && (
                <div style={{ color: '#dc2626', fontSize: '0.84rem' }}>{passwordError}</div>
              )}
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Current Password
                <input
                  type={showPasswords ? 'text' : 'password'}
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                />
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                New Password
                <input
                  type={showPasswords ? 'text' : 'password'}
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Confirm New Password
                <input
                  type={showPasswords ? 'text' : 'password'}
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </label>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '7px 12px' }}
                  onClick={() => setShowPasswords((p) => !p)}
                >
                  {showPasswords ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showPasswords ? 'Hide Passwords' : 'Show Passwords'}
                </button>
                <button type="button" className="sd-btn-teal" onClick={handleUpdatePassword}>
                  Update Password
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Appearance' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Appearance</h2>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Theme Preference
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={themeMode}
                  onChange={(e) => {
                    setThemeMode(
                      e.target.value as 'Light Mode' | 'Dark Mode' | 'System Default'
                    );
                    markDirty();
                  }}
                >
                  <option value="Light Mode">Light Mode</option>
                  <option value="Dark Mode">Dark Mode</option>
                  <option value="System Default">System Default</option>
                </select>
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Date Format
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={dateFormat}
                  onChange={(e) => {
                    setDateFormat(e.target.value);
                    markDirty();
                  }}
                >
                  <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                  <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                </select>
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="sd-btn-teal" onClick={handleSave}>
                  Save Appearance
                </button>
              </div>
            </div>
          )}

          {activeSection === 'Help & Support' && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>Help &amp; Support</h2>
              {supportTicketId && (
                <div
                  style={{
                    background: '#ecfdf5',
                    border: '1px solid #a7f3d0',
                    color: '#065f46',
                    borderRadius: '10px',
                    padding: '10px 14px',
                    fontSize: '0.85rem',
                  }}
                >
                  Support request submitted! Reference ID: <strong>{supportTicketId}</strong>
                </div>
              )}
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Issue Category
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  value={supportCategory}
                  onChange={(e) => setSupportCategory(e.target.value)}
                >
                  <option value="Technical Issue">Technical Issue</option>
                  <option value="Account & Permissions">Account &amp; Permissions</option>
                  <option value="Classroom & Student Data">Classroom &amp; Student Data</option>
                </select>
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Subject
                <input
                  type="text"
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  placeholder="Brief summary of your issue..."
                  value={supportSubject}
                  onChange={(e) => setSupportSubject(e.target.value)}
                />
              </label>
              <label style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Description
                <textarea
                  rows={3}
                  className="td-select"
                  style={{ width: '100%', marginTop: '5px' }}
                  placeholder="Describe the issue in detail..."
                  value={supportDescription}
                  onChange={(e) => setSupportDescription(e.target.value)}
                />
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="sd-btn-teal" onClick={handleSubmitSupport}>
                  Submit Request
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Request Permission Modal */}
      {showPermModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: '440px' }}>
            <h3 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 700 }}>
              Request Additional Permission
            </h3>
            <div className="sd-stack">
              <input
                type="text"
                className="td-select"
                value={permRequestName}
                onChange={(e) => setPermRequestName(e.target.value)}
              />
              <textarea
                rows={3}
                className="td-select"
                placeholder="Reason for requesting this permission..."
                value={permRequestReason}
                onChange={(e) => setPermRequestReason(e.target.value)}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() => setShowPermModal(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => {
                    setPermRequests((prev) => [
                      ...prev,
                      {
                        id: `pr-${Date.now()}`,
                        permission: permRequestName,
                        status: 'Pending',
                      },
                    ]);
                    setPermRequestReason('');
                    setShowPermModal(false);
                  }}
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Deactivate Account Modal */}
      {showDeactivateModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: '440px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 700, color: '#dc2626' }}>
              Deactivate Teacher Account
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '10px' }}>
              Type <strong>DEACTIVATE</strong> to confirm. Your account will be scheduled for
              deactivation per school retention policy.
            </p>
            <input
              type="text"
              className="td-select"
              style={{ width: '100%', marginBottom: '12px' }}
              value={deactivateConfirmText}
              onChange={(e) => setDeactivateConfirmText(e.target.value)}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                className="sd-quick-btn"
                style={{ width: 'auto', padding: '8px 14px' }}
                onClick={() => {
                  setDeactivateConfirmText('');
                  setShowDeactivateModal(false);
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sd-btn-teal"
                style={{ background: '#dc2626' }}
                disabled={deactivateConfirmText !== 'DEACTIVATE'}
                onClick={() => {
                  setShowDeactivateModal(false);
                  setSaveMessage('Account deactivation request recorded for administrator review.');
                }}
              >
                Confirm Deactivation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
