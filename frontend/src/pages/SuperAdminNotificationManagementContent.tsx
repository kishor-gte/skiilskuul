import { useMemo, useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Mail,
  Megaphone,
  Plus,
  Search,
  Send,
  Smartphone,
  Users,
  X,
  XCircle,
} from 'lucide-react';

type NotificationChannel = 'Email' | 'Push' | 'In-App' | 'Announcement';
type DeliveryStatus = 'Sent' | 'Delivered' | 'Scheduled' | 'Draft' | 'Failed';

interface NotificationRecord {
  id: string;
  title: string;
  channel: NotificationChannel;
  recipientGroup: string;
  recipientsCount: number;
  deliveredCount: number;
  failedCount: number;
  sentAt: string;
  status: DeliveryStatus;
  message: string;
}

const INITIAL_NOTIFICATIONS: NotificationRecord[] = [
  {
    id: 'NTF-101',
    title: 'National Science Olympiad 2026 Registration Open',
    channel: 'Email',
    recipientGroup: 'All Students (Classes 9–12)',
    recipientsCount: 10920,
    deliveredCount: 10845,
    failedCount: 75,
    sentAt: 'Dec 22, 2026',
    status: 'Delivered',
    message: 'Registrations for NSO 2026 are now open until Dec 28.',
  },
  {
    id: 'NTF-102',
    title: 'Winter Science Exhibition Schedule Update',
    channel: 'In-App',
    recipientGroup: 'Class 11–12 Students',
    recipientsCount: 5200,
    deliveredCount: 5200,
    failedCount: 0,
    sentAt: 'Dec 23, 2026',
    status: 'Sent',
    message: 'Check the updated auditorium schedule for Dec 30.',
  },
  {
    id: 'NTF-103',
    title: 'New Python Data Structures Video Lesson',
    channel: 'Push',
    recipientGroup: 'Computer Science Students',
    recipientsCount: 2400,
    deliveredCount: 2310,
    failedCount: 90,
    sentAt: 'Dec 21, 2026',
    status: 'Delivered',
    message: 'A new 10-minute Python lesson is now live in Learning Hub.',
  },
  {
    id: 'NTF-104',
    title: 'Scheduled Platform Maintenance Notice',
    channel: 'Announcement',
    recipientGroup: 'Everyone',
    recipientsCount: 12480,
    deliveredCount: 0,
    failedCount: 0,
    sentAt: 'Dec 26, 2026',
    status: 'Scheduled',
    message: 'Scheduled maintenance on Dec 26 from 2:00 AM to 3:00 AM IST.',
  },
];

const TABS = [
  'Overview',
  'All Notifications',
  'Email Notifications',
  'Push Notifications',
  'In-App Notifications',
  'Announcements',
  'Notification Templates',
  'Scheduled Notifications',
  'Delivery Reports',
  'Settings',
] as const;

export function SuperAdminNotificationManagementContent() {
  const [notifications, setNotifications] = useState<NotificationRecord[]>(INITIAL_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerItem, setDrawerItem] = useState<NotificationRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Form
  const [newTitle, setNewTitle] = useState('');
  const [newChannel, setNewChannel] = useState<NotificationChannel>('In-App');
  const [newGroup, setNewGroup] = useState('All Students');
  const [newMessage, setNewMessage] = useState('');

  const stats = useMemo(() => {
    const totalSent = notifications.filter(
      (n) => n.status === 'Sent' || n.status === 'Delivered'
    ).length;
    const delivered = notifications.reduce((acc, n) => acc + n.deliveredCount, 0);
    const failed = notifications.reduce((acc, n) => acc + n.failedCount, 0);
    const scheduled = notifications.filter((n) => n.status === 'Scheduled').length;
    const announcements = notifications.filter((n) => n.channel === 'Announcement').length;
    const recipients = notifications.reduce((acc, n) => acc + n.recipientsCount, 0);
    return { totalSent, delivered, failed, scheduled, announcements, recipients };
  }, [notifications]);

  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      const matchesTab =
        activeTab === 'Overview' ||
        activeTab === 'All Notifications' ||
        (activeTab === 'Email Notifications' && n.channel === 'Email') ||
        (activeTab === 'Push Notifications' && n.channel === 'Push') ||
        (activeTab === 'In-App Notifications' && n.channel === 'In-App') ||
        (activeTab === 'Announcements' && n.channel === 'Announcement') ||
        (activeTab === 'Scheduled Notifications' && n.status === 'Scheduled');

      const matchesStatus = statusFilter === 'All' || n.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.id.toLowerCase().includes(q) ||
        n.recipientGroup.toLowerCase().includes(q);

      return matchesTab && matchesStatus && matchesSearch;
    });
  }, [notifications, activeTab, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['ID', 'Title', 'Channel', 'Recipient Group', 'Recipients', 'Delivered', 'Failed', 'Date', 'Status'],
      ...filteredNotifications.map((n) => [
        n.id,
        n.title,
        n.channel,
        n.recipientGroup,
        String(n.recipientsCount),
        String(n.deliveredCount),
        String(n.failedCount),
        n.sentAt,
        n.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-notifications-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateNotification = (mode: 'Send' | 'Draft' | 'Schedule') => {
    if (!newTitle.trim() || !newMessage.trim()) return;
    const status: DeliveryStatus =
      mode === 'Draft' ? 'Draft' : mode === 'Schedule' ? 'Scheduled' : 'Sent';
    const created: NotificationRecord = {
      id: `NTF-${Math.floor(105 + Math.random() * 890)}`,
      title: newTitle.trim(),
      channel: newChannel,
      recipientGroup: newGroup,
      recipientsCount: 1200,
      deliveredCount: status === 'Sent' ? 1200 : 0,
      failedCount: 0,
      sentAt: 'Dec 23, 2026',
      status,
      message: newMessage.trim(),
    };
    setNotifications((prev) => [created, ...prev]);
    setNewTitle('');
    setNewMessage('');
    setShowCreateModal(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Notification Management</span>
      </div>

      {/* Header */}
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
        <div>
          <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
            Notification Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Create, send, schedule and monitor email, push, in-app notifications and platform
            announcements.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Plus size={15} />
            Create Notification
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Download size={15} />
            Export Reports
          </button>
        </div>
      </div>

      {/* 6 Pastel Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Notifications Sent', value: stats.totalSent, bg: '#eff6ff', color: '#3b82f6', icon: Send, tab: 'All Notifications' as const },
          { label: 'Delivered', value: stats.delivered.toLocaleString(), bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'Delivery Reports' as const },
          { label: 'Failed', value: stats.failed, bg: '#fef2f2', color: '#dc2626', icon: XCircle, tab: 'Delivery Reports' as const },
          { label: 'Scheduled', value: stats.scheduled, bg: '#f5f3ff', color: '#8b5cf6', icon: Clock, tab: 'Scheduled Notifications' as const },
          { label: 'Active Announcements', value: stats.announcements, bg: '#fff7ed', color: '#f59e0b', icon: Megaphone, tab: 'Announcements' as const },
          { label: 'Total Recipients', value: stats.recipients.toLocaleString(), bg: '#f0fdfa', color: '#14b8a6', icon: Users, tab: 'All Notifications' as const },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setActiveTab(card.tab)}
              style={{
                background: card.bg,
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                {card.value}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          background: '#ffffff',
          padding: '8px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: active ? 700 : 500,
                background: active ? '#10b981' : 'transparent',
                color: active ? '#ffffff' : '#475569',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {/* 4 Channel Summary Cards on Overview */}
      {activeTab === 'Overview' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          {[
            { name: 'Email', icon: Mail, desc: '99.3% delivery rate across campaigns', tab: 'Email Notifications' as const },
            { name: 'Push', icon: Smartphone, desc: '96.2% device delivery rate', tab: 'Push Notifications' as const },
            { name: 'In-App', icon: Bell, desc: 'Real-time student & teacher alerts', tab: 'In-App Notifications' as const },
            { name: 'Announcements', icon: Megaphone, desc: 'Platform-wide pinned & scheduled notices', tab: 'Announcements' as const },
          ].map((ch) => {
            const Icon = ch.icon;
            return (
              <div
                key={ch.name}
                style={{
                  background: '#ffffff',
                  borderRadius: '12px',
                  padding: '14px',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, marginBottom: '4px' }}>
                  <Icon size={16} color="#0f766e" />
                  {ch.name}
                </div>
                <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '8px' }}>
                  {ch.desc}
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab(ch.tab)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#059669',
                    fontWeight: 600,
                    fontSize: '0.78rem',
                    padding: 0,
                    cursor: 'pointer',
                  }}
                >
                  Open {ch.name} →
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Search + Filters */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            background: '#ffffff',
            border: '1px solid #cbd5e1',
            borderRadius: '9px',
            padding: '7px 12px',
            flex: 1,
            minWidth: '240px',
          }}
        >
          <Search size={15} color="#64748b" />
          <input
            type="text"
            placeholder="Search by notification title, ID or recipient group..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Statuses</option>
          <option value="Delivered">Delivered</option>
          <option value="Sent">Sent</option>
          <option value="Scheduled">Scheduled</option>
          <option value="Draft">Draft</option>
          <option value="Failed">Failed</option>
        </select>
      </div>

      {/* Notifications Table */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflowX: 'auto',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
              <th style={{ padding: '10px 12px' }}>ID</th>
              <th style={{ padding: '10px 8px' }}>Title</th>
              <th style={{ padding: '10px 8px' }}>Channel</th>
              <th style={{ padding: '10px 8px' }}>Recipient Group</th>
              <th style={{ padding: '10px 8px' }}>Recipients</th>
              <th style={{ padding: '10px 8px' }}>Delivered</th>
              <th style={{ padding: '10px 8px' }}>Date</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredNotifications.map((n) => (
              <tr key={n.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{n.id}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{n.title}</td>
                <td style={{ padding: '10px 8px' }}>{n.channel}</td>
                <td style={{ padding: '10px 8px' }}>{n.recipientGroup}</td>
                <td style={{ padding: '10px 8px' }}>{n.recipientsCount.toLocaleString()}</td>
                <td style={{ padding: '10px 8px' }}>{n.deliveredCount.toLocaleString()}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{n.sentAt}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background:
                        n.status === 'Delivered' || n.status === 'Sent'
                          ? '#dcfce7'
                          : n.status === 'Scheduled'
                            ? '#ede9fe'
                            : '#fef3c7',
                      color:
                        n.status === 'Delivered' || n.status === 'Sent'
                          ? '#166534'
                          : n.status === 'Scheduled'
                            ? '#6d28d9'
                            : '#92400e',
                    }}
                  >
                    {n.status}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <button
                    type="button"
                    onClick={() => setDrawerItem(n)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Eye size={13} />
                    View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Details Drawer */}
      {drawerItem && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              height: '100%',
              padding: '22px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                Notification Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerItem.title}
              </div>
              <div>{drawerItem.id} • {drawerItem.channel} • {drawerItem.status}</div>
              <p style={{ margin: '8px 0' }}>{drawerItem.message}</p>
              <div><strong>Recipient Group:</strong> {drawerItem.recipientGroup}</div>
              <div><strong>Delivery:</strong> {drawerItem.deliveredCount} delivered / {drawerItem.failedCount} failed</div>
            </div>
          </div>
        </div>
      )}

      {/* Create Notification Modal */}
      {showCreateModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
              Create Notification
            </h3>
            <input
              type="text"
              placeholder="Notification Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newChannel}
                onChange={(e) => setNewChannel(e.target.value as NotificationChannel)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="In-App">In-App</option>
                <option value="Email">Email</option>
                <option value="Push">Push</option>
                <option value="Announcement">Announcement</option>
              </select>
              <select
                value={newGroup}
                onChange={(e) => setNewGroup(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="All Students">All Students</option>
                <option value="All Teachers">All Teachers</option>
                <option value="Parents">Parents</option>
                <option value="Organisers">Organisers</option>
                <option value="Everyone">Everyone</option>
              </select>
            </div>
            <textarea
              rows={3}
              placeholder="Notification message..."
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleCreateNotification('Draft')}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handleCreateNotification('Schedule')}
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f5f3ff',
                  color: '#6d28d9',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Schedule
              </button>
              <button
                type="button"
                onClick={() => handleCreateNotification('Send')}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Send Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
