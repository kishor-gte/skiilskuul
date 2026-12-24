import React, { useMemo, useState } from 'react';
import {
  Settings,
  Globe,
  Palette,
  Users,
  GraduationCap,
  Layers,
  FileText,
  Bell,
  Shield,
  Plug,
  Mail,
  Server,
  History,
  Search,
  Save,
  RotateCcw,
  Plus,
  CheckCircle2,
  AlertTriangle,
  Lock,
  Upload,
  Pencil,
  Send,
  Check,
  X,
  Clock,
} from 'lucide-react';
import './SuperAdminPlatformSettings.css';

type SettingsSectionId =
  | 'general'
  | 'website'
  | 'branding'
  | 'users'
  | 'academic'
  | 'categories'
  | 'content'
  | 'notifications'
  | 'security'
  | 'integrations'
  | 'email'
  | 'system'
  | 'history';

interface PlatformCategory {
  id: string;
  name: string;
  type: 'Subject' | 'Competition' | 'Event' | 'Community';
  itemsCount: number;
  active: boolean;
}

interface ConfigHistoryItem {
  id: string;
  section: string;
  change: string;
  changedBy: string;
  timestamp: string;
}

interface AcademicYearRow {
  id: string;
  label: string;
  startDate: string;
  endDate: string;
  status: 'Active' | 'Upcoming' | 'Archived';
}

interface PlatformSettingsState {
  platformName: string;
  tagline: string;
  supportEmail: string;
  supportPhone: string;
  timezone: string;
  defaultLanguage: string;
  maintenanceMode: boolean;
  homepageBannerTitle: string;
  seoMetaTitle: string;
  seoMetaDescription: string;
  footerCopyright: string;
  logoPreviewUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  defaultTheme: 'Light' | 'Dark' | 'System';
  allowStudentRegistration: boolean;
  allowTeacherRegistration: boolean;
  requireSchoolVerification: boolean;
  requireEmailVerification: boolean;
  supportedClasses: string[];
  streams: string[];
  maxUploadSizeMb: number;
  requireContentApproval: boolean;
  profanityFilterEnabled: boolean;
  enableEmailAlerts: boolean;
  enablePushAlerts: boolean;
  enableInAppAlerts: boolean;
  sessionTimeoutMinutes: number;
  enforce2FAForAdmins: boolean;
  passwordMinLength: number;
  smtpHost: string;
  smtpPort: number;
  smtpFromName: string;
  paymentGatewayStatus: 'Connected' | 'Disconnected';
  analyticsEnabled: boolean;
  autoBackupEnabled: boolean;
  backupFrequency: 'Daily' | 'Weekly';
}

const INITIAL_SETTINGS: PlatformSettingsState = {
  platformName: 'Skiilskuul',
  tagline: 'Learn • Compete • Create • Grow',
  supportEmail: 'support@skiilskuul.com',
  supportPhone: '+91 1800-120-4500',
  timezone: 'Asia/Kolkata (IST)',
  defaultLanguage: 'English (India)',
  maintenanceMode: false,
  homepageBannerTitle: 'Discover Your Talent. Build Your Future.',
  seoMetaTitle: 'Skiilskuul | Student Learning, Competitions & Talent Passport',
  seoMetaDescription: 'Empowering Classes 9–12 students to learn, compete, and build verified talent portfolios.',
  footerCopyright: '© 2026 Skiilskuul Education Pvt. Ltd. All rights reserved.',
  logoPreviewUrl: '',
  primaryColor: '#0b3536',
  secondaryColor: '#0d9488',
  accentColor: '#10b981',
  defaultTheme: 'Light',
  allowStudentRegistration: true,
  allowTeacherRegistration: true,
  requireSchoolVerification: true,
  requireEmailVerification: true,
  supportedClasses: ['Class 9', 'Class 10', 'Class 11', 'Class 12'],
  streams: ['Science', 'Commerce', 'Arts & Humanities'],
  maxUploadSizeMb: 25,
  requireContentApproval: true,
  profanityFilterEnabled: true,
  enableEmailAlerts: true,
  enablePushAlerts: true,
  enableInAppAlerts: true,
  sessionTimeoutMinutes: 60,
  enforce2FAForAdmins: true,
  passwordMinLength: 8,
  smtpHost: 'smtp.sendgrid.net',
  smtpPort: 587,
  smtpFromName: 'Skiilskuul Notifications',
  paymentGatewayStatus: 'Connected',
  analyticsEnabled: true,
  autoBackupEnabled: true,
  backupFrequency: 'Daily',
};

const INITIAL_CATEGORIES: PlatformCategory[] = [
  { id: 'cat-1', name: 'Mathematics & Logic', type: 'Subject', itemsCount: 42, active: true },
  { id: 'cat-2', name: 'Physics & Astronomy', type: 'Subject', itemsCount: 36, active: true },
  { id: 'cat-3', name: 'National Coding Olympiad', type: 'Competition', itemsCount: 14, active: true },
  { id: 'cat-4', name: 'Inter-School Robotics', type: 'Competition', itemsCount: 9, active: true },
  { id: 'cat-5', name: 'STEM Career Workshops', type: 'Event', itemsCount: 18, active: true },
  { id: 'cat-6', name: 'Young Innovators Club', type: 'Community', itemsCount: 27, active: true },
];

const INITIAL_ACADEMIC_YEARS: AcademicYearRow[] = [
  { id: 'ay-1', label: 'Apr 2026 – Mar 2027', startDate: '2026-04-01', endDate: '2027-03-31', status: 'Active' },
  { id: 'ay-2', label: 'Apr 2027 – Mar 2028', startDate: '2027-04-01', endDate: '2028-03-31', status: 'Upcoming' },
  { id: 'ay-3', label: 'Apr 2025 – Mar 2026', startDate: '2025-04-01', endDate: '2026-03-31', status: 'Archived' },
];

const INITIAL_HISTORY: ConfigHistoryItem[] = [
  {
    id: 'hist-1',
    section: 'Academic Settings',
    change: 'Updated active academic year to Apr 2026 – Mar 2027',
    changedBy: 'Aasif Khan',
    timestamp: '2026-12-22 14:30 IST',
  },
  {
    id: 'hist-2',
    section: 'Security Settings',
    change: 'Enabled mandatory 2FA for all administrative accounts',
    changedBy: 'Aasif Khan',
    timestamp: '2026-12-20 11:15 IST',
  },
  {
    id: 'hist-3',
    section: 'Platform Categories',
    change: 'Added "Inter-School Robotics" competition category',
    changedBy: 'Aasif Khan',
    timestamp: '2026-12-18 16:45 IST',
  },
];

const NAV_ITEMS: {
  id: SettingsSectionId;
  label: string;
  icon: React.ComponentType<{ size?: number }>;
  keywords: string;
}[] = [
  { id: 'general', label: 'General', icon: Settings, keywords: 'platform name tagline support timezone language maintenance' },
  { id: 'website', label: 'Website Configuration', icon: Globe, keywords: 'homepage banner seo meta footer' },
  { id: 'branding', label: 'Branding & Appearance', icon: Palette, keywords: 'logo colors theme hex' },
  { id: 'users', label: 'User & Registration', icon: Users, keywords: 'student teacher signup verification' },
  { id: 'academic', label: 'Academic Settings', icon: GraduationCap, keywords: 'academic year classes streams' },
  { id: 'categories', label: 'Platform Categories', icon: Layers, keywords: 'subjects competitions events communities' },
  { id: 'content', label: 'Content Settings', icon: FileText, keywords: 'upload size approval profanity moderation' },
  { id: 'notifications', label: 'Notification Settings', icon: Bell, keywords: 'email push in-app alerts' },
  { id: 'security', label: 'Security Settings', icon: Shield, keywords: 'session timeout 2fa password' },
  { id: 'integrations', label: 'Integrations', icon: Plug, keywords: 'payment gateway razorpay stripe analytics' },
  { id: 'email', label: 'Email Configuration', icon: Mail, keywords: 'smtp host port sender test' },
  { id: 'system', label: 'System Settings', icon: Server, keywords: 'backup database version uptime' },
  { id: 'history', label: 'Configuration History', icon: History, keywords: 'audit log changes' },
];

const ToggleRow: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}> = ({ checked, onChange, label, description }) => (
  <div className="sa-toggle-row">
    <div>
      <p className="sa-toggle-title">{label}</p>
      {description && <p className="sa-toggle-desc">{description}</p>}
    </div>
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`sa-switch ${checked ? 'on' : ''}`}
    >
      <span className="sa-switch-thumb" />
    </button>
  </div>
);

export const SuperAdminPlatformSettingsContent: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SettingsSectionId>('general');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedSettings, setSavedSettings] = useState<PlatformSettingsState>(INITIAL_SETTINGS);
  const [draftSettings, setDraftSettings] = useState<PlatformSettingsState>(INITIAL_SETTINGS);
  const [lastSavedAt, setLastSavedAt] = useState<string>('Today, 14:30 IST');

  const [categories, setCategories] = useState<PlatformCategory[]>(INITIAL_CATEGORIES);
  const [categorySearch, setCategorySearch] = useState('');
  const [categoryTypeFilter, setCategoryTypeFilter] = useState<'All' | PlatformCategory['type']>('All');
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryType, setNewCategoryType] = useState<PlatformCategory['type']>('Subject');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [editingCatName, setEditingCatName] = useState('');

  const [academicYears] = useState<AcademicYearRow[]>(INITIAL_ACADEMIC_YEARS);
  const [history, setHistory] = useState<ConfigHistoryItem[]>(INITIAL_HISTORY);
  const [historySearch, setHistorySearch] = useState('');

  const [testEmailAddress, setTestEmailAddress] = useState('admin@skiilskuul.com');
  const [testEmailStatus, setTestEmailStatus] = useState<string | null>(null);

  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<{ text: string; type: 'success' | 'error' } | null>(null);

  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(savedSettings) !== JSON.stringify(draftSettings),
    [savedSettings, draftSettings]
  );

  const filteredNavItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return NAV_ITEMS;
    return NAV_ITEMS.filter(
      (item) => item.label.toLowerCase().includes(q) || item.keywords.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const filteredCategories = useMemo(() => {
    return categories.filter((c) => {
      const matchesType = categoryTypeFilter === 'All' || c.type === categoryTypeFilter;
      const matchesSearch = c.name.toLowerCase().includes(categorySearch.trim().toLowerCase());
      return matchesType && matchesSearch;
    });
  }, [categories, categoryTypeFilter, categorySearch]);

  const filteredHistory = useMemo(() => {
    const q = historySearch.trim().toLowerCase();
    if (!q) return history;
    return history.filter(
      (h) =>
        h.section.toLowerCase().includes(q) ||
        h.change.toLowerCase().includes(q) ||
        h.changedBy.toLowerCase().includes(q)
    );
  }, [history, historySearch]);

  const showToast = (text: string, type: 'success' | 'error' = 'success') => {
    setToastMessage({ text, type });
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleSaveChanges = () => {
    if (!draftSettings.platformName.trim() || !draftSettings.supportEmail.trim()) {
      showToast('Platform Name and Support Email are required.', 'error');
      return;
    }
    setSavedSettings(draftSettings);
    const nowLabel = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setLastSavedAt(`Today, ${nowLabel} IST`);
    const currentNavLabel = NAV_ITEMS.find((n) => n.id === activeSection)?.label || 'Platform Settings';
    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        section: currentNavLabel,
        change: `Updated configuration in ${currentNavLabel}`,
        changedBy: 'Aasif Khan',
        timestamp: new Date().toLocaleString('en-IN', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    showToast('Settings saved successfully.');
  };

  const handleResetChanges = () => {
    setDraftSettings(savedSettings);
    showToast('Unsaved changes discarded.');
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setDraftSettings((prev) => ({ ...prev, logoPreviewUrl: url }));
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    setCategories((prev) => [
      { id: `cat-${Date.now()}`, name: trimmed, type: newCategoryType, itemsCount: 0, active: true },
      ...prev,
    ]);
    setNewCategoryName('');
    setHistory((prev) => [
      {
        id: `hist-${Date.now()}`,
        section: 'Platform Categories',
        change: `Added ${newCategoryType} category "${trimmed}"`,
        changedBy: 'Aasif Khan',
        timestamp: new Date().toLocaleString('en-IN'),
      },
      ...prev,
    ]);
    showToast(`Category "${trimmed}" added.`);
  };

  const saveEditedCategory = (id: string) => {
    const trimmed = editingCatName.trim();
    if (!trimmed) return;
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name: trimmed } : c)));
    setEditingCatId(null);
    showToast('Category updated.');
  };

  const handleSendTestEmail = () => {
    if (!testEmailAddress.trim()) return;
    setTestEmailStatus(`Test email queued for ${testEmailAddress} via ${draftSettings.smtpHost}:${draftSettings.smtpPort}`);
    showToast('Test email dispatched.');
  };

  return (
    <div className="sa-settings-root">
      {toastMessage && (
        <div className={`sa-toast ${toastMessage.type === 'error' ? 'error' : ''}`}>
          <CheckCircle2 size={16} />
          <span>{toastMessage.text}</span>
        </div>
      )}

      {/* Header */}
      <div className="sa-settings-header">
        <div>
          <h1 className="sa-settings-title">Platform Settings</h1>
          <p className="sa-settings-subtitle">
            Manage your platform configuration, website preferences and system controls.
          </p>
        </div>

        <div className="sa-settings-header-actions">
          <div className="sa-search-box">
            <Search size={16} className="sa-search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Settings..."
              className="sa-search-input"
            />
          </div>

          <span className="sa-last-saved">
            <Clock size={14} />
            Last saved: {lastSavedAt}
          </span>

          {hasUnsavedChanges && (
            <button type="button" onClick={handleResetChanges} className="sa-btn sa-btn-secondary">
              <RotateCcw size={15} />
              Cancel
            </button>
          )}

          <button
            type="button"
            onClick={handleSaveChanges}
            disabled={!hasUnsavedChanges}
            className="sa-btn sa-btn-primary"
          >
            <Save size={15} />
            Save Changes
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="sa-settings-body">
        <div className="sa-settings-mobile-nav">
          <select
            aria-label="Settings Category"
            value={activeSection}
            onChange={(e) => setActiveSection(e.target.value as SettingsSectionId)}
            className="sa-select"
          >
            {filteredNavItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <aside className="sa-settings-sidebar" aria-label="Settings categories">
          {filteredNavItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`sa-nav-item ${activeSection === item.id ? 'active' : ''}`}
              >
                <Icon size={16} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </aside>

        <div className="sa-settings-panel">
          {/* 1. General */}
          {activeSection === 'general' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">General Settings</h2>
                <p className="sa-section-desc">
                  Configure platform identity, support contact details, and regional preferences.
                </p>
              </div>

              <div className="sa-form-grid">
                <div className="sa-field">
                  <label className="sa-label">
                    Platform Name <span className="sa-required">*</span>
                  </label>
                  <input
                    type="text"
                    value={draftSettings.platformName}
                    onChange={(e) => setDraftSettings({ ...draftSettings, platformName: e.target.value })}
                    className="sa-input"
                  />
                </div>

                <div className="sa-field">
                  <label className="sa-label">Tagline</label>
                  <input
                    type="text"
                    value={draftSettings.tagline}
                    onChange={(e) => setDraftSettings({ ...draftSettings, tagline: e.target.value })}
                    className="sa-input"
                  />
                </div>

                <div className="sa-field">
                  <label className="sa-label">
                    Support Email <span className="sa-required">*</span>
                  </label>
                  <input
                    type="email"
                    value={draftSettings.supportEmail}
                    onChange={(e) => setDraftSettings({ ...draftSettings, supportEmail: e.target.value })}
                    className="sa-input"
                  />
                </div>

                <div className="sa-field">
                  <label className="sa-label">Support Phone</label>
                  <input
                    type="text"
                    value={draftSettings.supportPhone}
                    onChange={(e) => setDraftSettings({ ...draftSettings, supportPhone: e.target.value })}
                    className="sa-input"
                  />
                </div>

                <div className="sa-field">
                  <label className="sa-label">Default Timezone</label>
                  <select
                    value={draftSettings.timezone}
                    onChange={(e) => setDraftSettings({ ...draftSettings, timezone: e.target.value })}
                    className="sa-select"
                  >
                    <option value="Asia/Kolkata (IST)">Asia/Kolkata (IST)</option>
                    <option value="UTC">UTC</option>
                    <option value="America/New_York (EST)">America/New_York (EST)</option>
                  </select>
                </div>

                <div className="sa-field">
                  <label className="sa-label">Default Language</label>
                  <select
                    value={draftSettings.defaultLanguage}
                    onChange={(e) => setDraftSettings({ ...draftSettings, defaultLanguage: e.target.value })}
                    className="sa-select"
                  >
                    <option value="English (India)">English (India)</option>
                    <option value="English (US)">English (US)</option>
                    <option value="Hindi">Hindi</option>
                  </select>
                </div>
              </div>

              <div className="sa-maintenance-box">
                <div>
                  <p className="sa-toggle-title">Maintenance Mode</p>
                  <p className="sa-toggle-desc">
                    Restricts non-admin access while displaying a scheduled maintenance notice.
                  </p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={draftSettings.maintenanceMode}
                  onClick={() =>
                    draftSettings.maintenanceMode
                      ? setDraftSettings({ ...draftSettings, maintenanceMode: false })
                      : setShowMaintenanceModal(true)
                  }
                  className={`sa-switch ${draftSettings.maintenanceMode ? 'on' : ''}`}
                >
                  <span className="sa-switch-thumb" />
                </button>
              </div>
            </div>
          )}

          {/* 2. Website Configuration */}
          {activeSection === 'website' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Website Configuration</h2>
                <p className="sa-section-desc">
                  Manage public homepage copy, search engine metadata, and footer text.
                </p>
              </div>
              <div className="sa-form-stack">
                <div className="sa-field">
                  <label className="sa-label">Homepage Banner Title</label>
                  <input
                    type="text"
                    value={draftSettings.homepageBannerTitle}
                    onChange={(e) => setDraftSettings({ ...draftSettings, homepageBannerTitle: e.target.value })}
                    className="sa-input"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">SEO Meta Title</label>
                  <input
                    type="text"
                    value={draftSettings.seoMetaTitle}
                    onChange={(e) => setDraftSettings({ ...draftSettings, seoMetaTitle: e.target.value })}
                    className="sa-input"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">SEO Meta Description</label>
                  <textarea
                    value={draftSettings.seoMetaDescription}
                    onChange={(e) => setDraftSettings({ ...draftSettings, seoMetaDescription: e.target.value })}
                    className="sa-textarea"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">Footer Copyright</label>
                  <input
                    type="text"
                    value={draftSettings.footerCopyright}
                    onChange={(e) => setDraftSettings({ ...draftSettings, footerCopyright: e.target.value })}
                    className="sa-input"
                  />
                </div>
              </div>
            </div>
          )}

          {/* 3. Branding & Appearance */}
          {activeSection === 'branding' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Branding & Appearance</h2>
                <p className="sa-section-desc">
                  Manage platform logo, brand colour palette, and default theme.
                </p>
              </div>
              <div className="sa-logo-row">
                <div className="sa-logo-preview">
                  {draftSettings.logoPreviewUrl ? (
                    <img src={draftSettings.logoPreviewUrl} alt="Logo preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                  ) : (
                    'SK'
                  )}
                </div>
                <label className="sa-btn sa-btn-secondary">
                  <Upload size={15} />
                  Upload Logo
                  <input type="file" accept="image/*" onChange={handleLogoUpload} style={{ display: 'none' }} />
                </label>
              </div>

              <div className="sa-color-grid">
                {[
                  { key: 'primaryColor' as const, label: 'Primary Brand' },
                  { key: 'secondaryColor' as const, label: 'Secondary Teal' },
                  { key: 'accentColor' as const, label: 'Accent Green' },
                ].map((c) => (
                  <div key={c.key} className="sa-field">
                    <label className="sa-label">{c.label}</label>
                    <div className="sa-color-input-wrap">
                      <input
                        type="color"
                        value={draftSettings[c.key]}
                        onChange={(e) => setDraftSettings({ ...draftSettings, [c.key]: e.target.value })}
                        className="sa-color-picker"
                      />
                      <input
                        type="text"
                        value={draftSettings[c.key]}
                        onChange={(e) => setDraftSettings({ ...draftSettings, [c.key]: e.target.value })}
                        className="sa-input"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="sa-field" style={{ maxWidth: 240 }}>
                <label className="sa-label">Default Theme</label>
                <select
                  value={draftSettings.defaultTheme}
                  onChange={(e) =>
                    setDraftSettings({
                      ...draftSettings,
                      defaultTheme: e.target.value as PlatformSettingsState['defaultTheme'],
                    })
                  }
                  className="sa-select"
                >
                  <option value="Light">Light</option>
                  <option value="Dark">Dark</option>
                  <option value="System">System</option>
                </select>
              </div>
            </div>
          )}

          {/* 4. User & Registration */}
          {activeSection === 'users' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">User & Registration</h2>
                <p className="sa-section-desc">Control public sign-ups and account verification requirements.</p>
              </div>
              <div className="sa-toggle-list">
                <ToggleRow
                  checked={draftSettings.allowStudentRegistration}
                  onChange={(v) => setDraftSettings({ ...draftSettings, allowStudentRegistration: v })}
                  label="Allow Student Registration"
                  description="Enable new student sign-ups on the public registration page."
                />
                <ToggleRow
                  checked={draftSettings.allowTeacherRegistration}
                  onChange={(v) => setDraftSettings({ ...draftSettings, allowTeacherRegistration: v })}
                  label="Allow Teacher Registration"
                  description="Allow educators to submit onboarding applications."
                />
                <ToggleRow
                  checked={draftSettings.requireSchoolVerification}
                  onChange={(v) => setDraftSettings({ ...draftSettings, requireSchoolVerification: v })}
                  label="Require School Verification"
                  description="Teachers must be verified by a school or Super Admin before full access."
                />
                <ToggleRow
                  checked={draftSettings.requireEmailVerification}
                  onChange={(v) => setDraftSettings({ ...draftSettings, requireEmailVerification: v })}
                  label="Require Email Verification"
                  description="Users must confirm their email address before signing in."
                />
              </div>
            </div>
          )}

          {/* 5. Academic Settings */}
          {activeSection === 'academic' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Academic Settings</h2>
                <p className="sa-section-desc">
                  Manage academic years, supported grade levels (Classes 9–12), and streams.
                </p>
              </div>
              <div className="sa-table-wrap">
                <table className="sa-table">
                  <thead>
                    <tr>
                      <th>Academic Year</th>
                      <th>Start Date</th>
                      <th>End Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {academicYears.map((ay) => (
                      <tr key={ay.id}>
                        <td style={{ fontWeight: 600 }}>{ay.label}</td>
                        <td>{ay.startDate}</td>
                        <td>{ay.endDate}</td>
                        <td>
                          <span
                            className={`sa-badge ${
                              ay.status === 'Active'
                                ? 'sa-badge-green'
                                : ay.status === 'Upcoming'
                                  ? 'sa-badge-blue'
                                  : 'sa-badge-gray'
                            }`}
                          >
                            {ay.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 6. Platform Categories */}
          {activeSection === 'categories' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Platform Categories</h2>
                <p className="sa-section-desc">
                  Organize subjects, competitions, events, and community categories.
                </p>
              </div>

              <form onSubmit={handleAddCategory} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 16 }}>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Add category name..."
                  className="sa-input"
                  style={{ width: 240 }}
                />
                <select
                  value={newCategoryType}
                  onChange={(e) => setNewCategoryType(e.target.value as PlatformCategory['type'])}
                  className="sa-select"
                  style={{ width: 150 }}
                >
                  <option value="Subject">Subject</option>
                  <option value="Competition">Competition</option>
                  <option value="Event">Event</option>
                  <option value="Community">Community</option>
                </select>
                <button type="submit" className="sa-btn sa-btn-primary">
                  <Plus size={15} />
                  Add Category
                </button>
              </form>

              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 10, marginBottom: 12 }}>
                <input
                  type="text"
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Filter categories..."
                  className="sa-input"
                  style={{ width: 220, height: 36 }}
                />
                <select
                  value={categoryTypeFilter}
                  onChange={(e) => setCategoryTypeFilter(e.target.value as 'All' | PlatformCategory['type'])}
                  className="sa-select"
                  style={{ width: 150, height: 36 }}
                >
                  <option value="All">All Types</option>
                  <option value="Subject">Subject</option>
                  <option value="Competition">Competition</option>
                  <option value="Event">Event</option>
                  <option value="Community">Community</option>
                </select>
              </div>

              <div className="sa-table-wrap">
                <table className="sa-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Type</th>
                      <th>Usage</th>
                      <th>Status</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCategories.map((cat) => (
                      <tr key={cat.id}>
                        <td style={{ fontWeight: 600 }}>
                          {editingCatId === cat.id ? (
                            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                              <input
                                type="text"
                                value={editingCatName}
                                onChange={(e) => setEditingCatName(e.target.value)}
                                className="sa-input"
                                style={{ height: 32, width: 180 }}
                              />
                              <button type="button" onClick={() => saveEditedCategory(cat.id)} className="sa-btn sa-btn-secondary" style={{ height: 32, padding: '0 8px' }}>
                                <Check size={14} />
                              </button>
                              <button type="button" onClick={() => setEditingCatId(null)} className="sa-btn sa-btn-secondary" style={{ height: 32, padding: '0 8px' }}>
                                <X size={14} />
                              </button>
                            </div>
                          ) : (
                            cat.name
                          )}
                        </td>
                        <td>{cat.type}</td>
                        <td>{cat.itemsCount}</td>
                        <td>
                          <span className={`sa-badge ${cat.active ? 'sa-badge-green' : 'sa-badge-gray'}`}>
                            {cat.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingCatId(cat.id);
                                setEditingCatName(cat.name);
                              }}
                              className="sa-btn sa-btn-secondary"
                              style={{ height: 30, padding: '0 8px' }}
                              title="Edit"
                            >
                              <Pencil size={13} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setCategories((prev) =>
                                  prev.map((c) => (c.id === cat.id ? { ...c, active: !c.active } : c))
                                )
                              }
                              className="sa-btn sa-btn-secondary"
                              style={{ height: 30, padding: '0 10px', fontSize: 12 }}
                            >
                              {cat.active ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 7. Content Settings */}
          {activeSection === 'content' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Content Settings</h2>
                <p className="sa-section-desc">Configure media upload limits and automated moderation rules.</p>
              </div>
              <div className="sa-field" style={{ maxWidth: 200, marginBottom: 12 }}>
                <label className="sa-label">Max Upload Size (MB)</label>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={draftSettings.maxUploadSizeMb}
                  onChange={(e) => setDraftSettings({ ...draftSettings, maxUploadSizeMb: Number(e.target.value) })}
                  className="sa-input"
                />
              </div>
              <div className="sa-toggle-list">
                <ToggleRow
                  checked={draftSettings.requireContentApproval}
                  onChange={(v) => setDraftSettings({ ...draftSettings, requireContentApproval: v })}
                  label="Require Content Approval"
                  description="Moderators must review new public posts before they appear in feeds."
                />
                <ToggleRow
                  checked={draftSettings.profanityFilterEnabled}
                  onChange={(v) => setDraftSettings({ ...draftSettings, profanityFilterEnabled: v })}
                  label="Automated Profanity Filter"
                  description="Automatically flag inappropriate language in comments and discussions."
                />
              </div>
            </div>
          )}

          {/* 8. Notification Settings */}
          {activeSection === 'notifications' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Notification Settings</h2>
                <p className="sa-section-desc">Enable or disable platform-wide delivery channels.</p>
              </div>
              <div className="sa-toggle-list">
                <ToggleRow
                  checked={draftSettings.enableEmailAlerts}
                  onChange={(v) => setDraftSettings({ ...draftSettings, enableEmailAlerts: v })}
                  label="Email Notifications"
                  description="Send transactional and announcement emails to users."
                />
                <ToggleRow
                  checked={draftSettings.enablePushAlerts}
                  onChange={(v) => setDraftSettings({ ...draftSettings, enablePushAlerts: v })}
                  label="Push Notifications"
                  description="Deliver real-time browser and mobile push alerts."
                />
                <ToggleRow
                  checked={draftSettings.enableInAppAlerts}
                  onChange={(v) => setDraftSettings({ ...draftSettings, enableInAppAlerts: v })}
                  label="In-App Notifications"
                  description="Show notification bell alerts inside student and teacher dashboards."
                />
              </div>
            </div>
          )}

          {/* 9. Security Settings */}
          {activeSection === 'security' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Security Settings</h2>
                <p className="sa-section-desc">Manage session lifetimes, password policies, and admin access controls.</p>
              </div>
              <div className="sa-form-grid" style={{ marginBottom: 12 }}>
                <div className="sa-field">
                  <label className="sa-label">Session Timeout (minutes)</label>
                  <input
                    type="number"
                    min={10}
                    max={480}
                    value={draftSettings.sessionTimeoutMinutes}
                    onChange={(e) =>
                      setDraftSettings({ ...draftSettings, sessionTimeoutMinutes: Number(e.target.value) })
                    }
                    className="sa-input"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">Minimum Password Length</label>
                  <input
                    type="number"
                    min={6}
                    max={32}
                    value={draftSettings.passwordMinLength}
                    onChange={(e) => setDraftSettings({ ...draftSettings, passwordMinLength: Number(e.target.value) })}
                    className="sa-input"
                  />
                </div>
              </div>
              <div className="sa-toggle-list">
                <ToggleRow
                  checked={draftSettings.enforce2FAForAdmins}
                  onChange={(v) => setDraftSettings({ ...draftSettings, enforce2FAForAdmins: v })}
                  label="Enforce 2FA for Administrators"
                  description="Require two-factor authentication for all Super Admin and Admin accounts."
                />
              </div>
            </div>
          )}

          {/* 10. Integrations */}
          {activeSection === 'integrations' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Integrations</h2>
                <p className="sa-section-desc">
                  Connected third-party services. Secret keys are stored securely on the backend.
                </p>
              </div>
              <div className="sa-toggle-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <Lock size={18} color="#059669" />
                  <div>
                    <p className="sa-toggle-title">Payment Gateway (Razorpay / Stripe)</p>
                    <p className="sa-toggle-desc">Handles subscription billing and competition fees.</p>
                  </div>
                </div>
                <span className="sa-badge sa-badge-green">{draftSettings.paymentGatewayStatus}</span>
              </div>
              <ToggleRow
                checked={draftSettings.analyticsEnabled}
                onChange={(v) => setDraftSettings({ ...draftSettings, analyticsEnabled: v })}
                label="Platform Analytics"
                description="Collect anonymized learning and engagement metrics."
              />
            </div>
          )}

          {/* 11. Email Configuration */}
          {activeSection === 'email' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">Email Configuration</h2>
                <p className="sa-section-desc">Configure outbound SMTP relay and verify delivery.</p>
              </div>
              <div className="sa-form-grid" style={{ marginBottom: 20 }}>
                <div className="sa-field">
                  <label className="sa-label">SMTP Host</label>
                  <input
                    type="text"
                    value={draftSettings.smtpHost}
                    onChange={(e) => setDraftSettings({ ...draftSettings, smtpHost: e.target.value })}
                    className="sa-input"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">SMTP Port</label>
                  <input
                    type="number"
                    value={draftSettings.smtpPort}
                    onChange={(e) => setDraftSettings({ ...draftSettings, smtpPort: Number(e.target.value) })}
                    className="sa-input"
                  />
                </div>
                <div className="sa-field">
                  <label className="sa-label">Sender Name</label>
                  <input
                    type="text"
                    value={draftSettings.smtpFromName}
                    onChange={(e) => setDraftSettings({ ...draftSettings, smtpFromName: e.target.value })}
                    className="sa-input"
                  />
                </div>
              </div>

              <div style={{ paddingTop: 16, borderTop: '1px solid #f1f5f9' }}>
                <label className="sa-label">Test SMTP Connection</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 8 }}>
                  <input
                    type="email"
                    value={testEmailAddress}
                    onChange={(e) => setTestEmailAddress(e.target.value)}
                    placeholder="Recipient email..."
                    className="sa-input"
                    style={{ width: 260 }}
                  />
                  <button type="button" onClick={handleSendTestEmail} className="sa-btn sa-btn-secondary">
                    <Send size={14} />
                    Send Test Email
                  </button>
                </div>
                {testEmailStatus && (
                  <p style={{ marginTop: 8, fontSize: 12.5, color: '#047857' }}>{testEmailStatus}</p>
                )}
              </div>
            </div>
          )}

          {/* 12. System Settings */}
          {activeSection === 'system' && (
            <div>
              <div className="sa-section-header">
                <h2 className="sa-section-title">System Settings</h2>
                <p className="sa-section-desc">
                  Read-only environment information and automated database backup schedule.
                </p>
              </div>
              <div className="sa-info-grid">
                {[
                  { label: 'Platform Version', value: 'v2.4.0' },
                  { label: 'Environment', value: 'Production' },
                  { label: 'Database', value: 'MySQL 8.0' },
                  { label: 'System Status', value: 'Healthy' },
                ].map((info) => (
                  <div key={info.label} className="sa-info-card">
                    <p className="sa-info-label">{info.label}</p>
                    <p className="sa-info-value">{info.value}</p>
                  </div>
                ))}
              </div>
              <ToggleRow
                checked={draftSettings.autoBackupEnabled}
                onChange={(v) => setDraftSettings({ ...draftSettings, autoBackupEnabled: v })}
                label="Automated Database Backups"
                description="Automatically create encrypted database snapshots."
              />
              <div className="sa-field" style={{ maxWidth: 220, marginTop: 12 }}>
                <label className="sa-label">Backup Frequency</label>
                <select
                  value={draftSettings.backupFrequency}
                  onChange={(e) =>
                    setDraftSettings({
                      ...draftSettings,
                      backupFrequency: e.target.value as PlatformSettingsState['backupFrequency'],
                    })
                  }
                  className="sa-select"
                >
                  <option value="Daily">Daily</option>
                  <option value="Weekly">Weekly</option>
                </select>
              </div>
            </div>
          )}

          {/* 13. Configuration History */}
          {activeSection === 'history' && (
            <div>
              <div className="sa-section-header" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 12 }}>
                <div>
                  <h2 className="sa-section-title">Configuration History</h2>
                  <p className="sa-section-desc">Audit log of recent platform configuration changes.</p>
                </div>
                <input
                  type="text"
                  value={historySearch}
                  onChange={(e) => setHistorySearch(e.target.value)}
                  placeholder="Search audit log..."
                  className="sa-input"
                  style={{ width: 220, height: 36 }}
                />
              </div>

              <div className="sa-table-wrap">
                <table className="sa-table">
                  <thead>
                    <tr>
                      <th>Date & Time</th>
                      <th>Administrator</th>
                      <th>Section</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredHistory.map((item) => (
                      <tr key={item.id}>
                        <td style={{ whiteSpace: 'nowrap', color: '#64748b' }}>{item.timestamp}</td>
                        <td style={{ fontWeight: 600 }}>{item.changedBy}</td>
                        <td>{item.section}</td>
                        <td>{item.change}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Consistent Panel Footer */}
          {hasUnsavedChanges && (
            <div className="sa-panel-footer">
              <button type="button" onClick={handleResetChanges} className="sa-btn sa-btn-secondary">
                Cancel
              </button>
              <button type="button" onClick={handleSaveChanges} className="sa-btn sa-btn-primary">
                <Save size={15} />
                Save Changes
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Maintenance Mode Confirmation Modal */}
      {showMaintenanceModal && (
        <div className="sa-modal-backdrop">
          <div className="sa-modal">
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <AlertTriangle size={20} color="#d97706" />
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: '#0b3536' }}>
                Enable Maintenance Mode?
              </h3>
            </div>
            <p style={{ marginTop: 10, fontSize: 13.5, color: '#475569', lineHeight: 1.5 }}>
              Enabling maintenance mode will temporarily restrict access for students, teachers, and parents until disabled.
            </p>
            <div style={{ marginTop: 20, display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button
                type="button"
                onClick={() => setShowMaintenanceModal(false)}
                className="sa-btn sa-btn-secondary"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraftSettings((prev) => ({ ...prev, maintenanceMode: true }));
                  setShowMaintenanceModal(false);
                }}
                className="sa-btn sa-btn-danger"
              >
                Enable Maintenance Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
