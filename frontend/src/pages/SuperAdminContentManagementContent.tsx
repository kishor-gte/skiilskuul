import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Film,
  Flag,
  Image as ImageIcon,
  Plus,
  Search,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';

type ContentType = 'Post' | 'Photo' | 'Video' | 'Reel';
type CreatorRole = 'Student' | 'Teacher' | 'Organiser';
type VisibilityStatus = 'Public' | 'Private' | 'Restricted' | 'Removed';
type ModerationStatus = 'Pending' | 'Approved' | 'Rejected' | 'Flagged' | 'Removed';

interface ContentRecord {
  id: string;
  type: ContentType;
  caption: string;
  creator: string;
  creatorRole: CreatorRole;
  publishedAt: string;
  visibility: VisibilityStatus;
  moderationStatus: ModerationStatus;
  reportsCount: number;
  views: number;
  likes: number;
  moderationReason?: string;
}

const INITIAL_CONTENT: ContentRecord[] = [
  {
    id: 'CNT-7001',
    type: 'Post',
    caption: '12 Physics Olympiad solved problem sets for Class XI–XII',
    creator: 'Ms. Priya Sharma',
    creatorRole: 'Teacher',
    publishedAt: 'Dec 23, 2026',
    visibility: 'Public',
    moderationStatus: 'Approved',
    reportsCount: 0,
    views: 840,
    likes: 142,
  },
  {
    id: 'CNT-7002',
    type: 'Photo',
    caption: 'Autonomous Line-Following Robot prototype at STEM Fair',
    creator: 'Aarav Sharma',
    creatorRole: 'Student',
    publishedAt: 'Dec 22, 2026',
    visibility: 'Public',
    moderationStatus: 'Pending',
    reportsCount: 0,
    views: 120,
    likes: 34,
  },
  {
    id: 'CNT-7003',
    type: 'Video',
    caption: 'Introduction to Python Data Structures in 10 Minutes',
    creator: 'National STEM Council',
    creatorRole: 'Organiser',
    publishedAt: 'Dec 21, 2026',
    visibility: 'Public',
    moderationStatus: 'Approved',
    reportsCount: 0,
    views: 1520,
    likes: 289,
  },
  {
    id: 'CNT-7004',
    type: 'Reel',
    caption: 'Quick Chemistry Titration Lab Tips',
    creator: 'Diya Patel',
    creatorRole: 'Student',
    publishedAt: 'Dec 20, 2026',
    visibility: 'Public',
    moderationStatus: 'Flagged',
    reportsCount: 2,
    views: 490,
    likes: 61,
  },
  {
    id: 'CNT-7005',
    type: 'Post',
    caption: 'Promotional external link spam in Science Club',
    creator: 'Rohan Verma',
    creatorRole: 'Student',
    publishedAt: 'Dec 19, 2026',
    visibility: 'Removed',
    moderationStatus: 'Removed',
    reportsCount: 4,
    views: 75,
    likes: 2,
    moderationReason: 'Repeated promotional spam links.',
  },
];

const TABS = [
  'All Content',
  'Posts',
  'Photos',
  'Videos',
  'Reels',
  'Pending Approval',
  'Reported Content',
  'Rejected Content',
  'Removed Content',
  'Activity History',
] as const;

export function SuperAdminContentManagementContent() {
  const [items, setItems] = useState<ContentRecord[]>(INITIAL_CONTENT);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Content');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerItem, setDrawerItem] = useState<ContentRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Content Form
  const [newType, setNewType] = useState<ContentType>('Post');
  const [newCaption, setNewCaption] = useState('');
  const [newVisibility, setNewVisibility] = useState<VisibilityStatus>('Public');

  // Moderation reason modal
  const [modModal, setModModal] = useState<{
    id: string;
    action: 'Reject' | 'Restrict' | 'Remove';
    reason: string;
  } | null>(null);

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'clog-1',
      text: 'Approved 12 learning resources by Ms. Priya Sharma (CNT-7001)',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
    {
      id: 'clog-2',
      text: 'Removed spam post CNT-7005 after 4 user reports',
      actor: 'Aasif Khan',
      time: '3 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: items.length,
      published: items.filter((i) => i.moderationStatus === 'Approved').length,
      photos: items.filter((i) => i.type === 'Photo').length,
      videosReels: items.filter((i) => i.type === 'Video' || i.type === 'Reel').length,
      pending: items.filter((i) => i.moderationStatus === 'Pending').length,
      reported: items.filter((i) => i.reportsCount > 0).length,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    return items.filter((i) => {
      const matchesTab =
        activeTab === 'All Content' ||
        (activeTab === 'Posts' && i.type === 'Post') ||
        (activeTab === 'Photos' && i.type === 'Photo') ||
        (activeTab === 'Videos' && i.type === 'Video') ||
        (activeTab === 'Reels' && i.type === 'Reel') ||
        (activeTab === 'Pending Approval' && i.moderationStatus === 'Pending') ||
        (activeTab === 'Reported Content' && i.reportsCount > 0) ||
        (activeTab === 'Rejected Content' && i.moderationStatus === 'Rejected') ||
        (activeTab === 'Removed Content' && i.moderationStatus === 'Removed');

      const matchesType = typeFilter === 'All' || i.type === typeFilter;
      const matchesRole = roleFilter === 'All' || i.creatorRole === roleFilter;
      const matchesStatus = statusFilter === 'All' || i.moderationStatus === statusFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        i.id.toLowerCase().includes(q) ||
        i.caption.toLowerCase().includes(q) ||
        i.creator.toLowerCase().includes(q);

      return matchesTab && matchesType && matchesRole && matchesStatus && matchesSearch;
    });
  }, [items, activeTab, typeFilter, roleFilter, statusFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `clog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Content ID', 'Type', 'Caption', 'Creator', 'Role', 'Published', 'Visibility', 'Moderation Status', 'Reports'],
      ...filteredItems.map((i) => [
        i.id,
        i.type,
        i.caption,
        i.creator,
        i.creatorRole,
        i.publishedAt,
        i.visibility,
        i.moderationStatus,
        String(i.reportsCount),
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-content-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApprove = (item: ContentRecord) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, moderationStatus: 'Approved', visibility: 'Public' } : i
      )
    );
    addAudit(`Approved content ${item.id} (${item.type})`);
    if (drawerItem?.id === item.id) {
      setDrawerItem({ ...item, moderationStatus: 'Approved', visibility: 'Public' });
    }
  };

  const handleModModalSubmit = () => {
    if (!modModal || !modModal.reason.trim()) return;
    setItems((prev) =>
      prev.map((i) => {
        if (i.id !== modModal.id) return i;
        if (modModal.action === 'Reject') {
          return { ...i, moderationStatus: 'Rejected', moderationReason: modModal.reason.trim() };
        }
        if (modModal.action === 'Restrict') {
          return { ...i, visibility: 'Restricted', moderationReason: modModal.reason.trim() };
        }
        return {
          ...i,
          visibility: 'Removed',
          moderationStatus: 'Removed',
          moderationReason: modModal.reason.trim(),
        };
      })
    );
    addAudit(`${modModal.action}ed content ${modModal.id}: ${modModal.reason.trim()}`);
    setModModal(null);
    setDrawerItem(null);
  };

  const handleCreateContent = () => {
    if (!newCaption.trim()) return;
    const created: ContentRecord = {
      id: `CNT-${Math.floor(7010 + Math.random() * 2900)}`,
      type: newType,
      caption: newCaption.trim(),
      creator: 'Aasif Khan',
      creatorRole: 'Organiser',
      publishedAt: 'Dec 23, 2026',
      visibility: newVisibility,
      moderationStatus: 'Approved',
      reportsCount: 0,
      views: 0,
      likes: 0,
    };
    setItems((prev) => [created, ...prev]);
    addAudit(`Created platform content ${created.id} (${created.type})`);
    setNewCaption('');
    setShowCreateModal(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Content Management</span>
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
            Content Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage, review, approve and moderate posts, photos, videos and reels published across
            Skiilskuul.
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
            Create Content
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
            Export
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
          { label: 'Total Content', value: stats.total, bg: '#ecfdf5', color: '#10b981', icon: FileText, tab: 'All Content' as const },
          { label: 'Published Posts', value: stats.published, bg: '#eff6ff', color: '#3b82f6', icon: CheckCircle2, tab: 'All Content' as const },
          { label: 'Photos', value: stats.photos, bg: '#f5f3ff', color: '#8b5cf6', icon: ImageIcon, tab: 'Photos' as const },
          { label: 'Videos & Reels', value: stats.videosReels, bg: '#f0fdfa', color: '#14b8a6', icon: Film, tab: 'Videos' as const },
          { label: 'Pending Approval', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Approval' as const },
          { label: 'Reported Content', value: stats.reported, bg: '#fef2f2', color: '#dc2626', icon: Flag, tab: 'Reported Content' as const },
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

      {activeTab === 'Activity History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Content Moderation &amp; Audit History
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {auditLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>{log.text}</span>
                <span style={{ color: '#64748b' }}>
                  {log.actor} • {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Search & Filters */}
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
                placeholder="Search by content ID, caption or creator name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Types</option>
              <option value="Post">Post</option>
              <option value="Photo">Photo</option>
              <option value="Video">Video</option>
              <option value="Reel">Reel</option>
            </select>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Roles</option>
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
              <option value="Organiser">Organiser</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Moderation</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Flagged">Flagged</option>
              <option value="Removed">Removed</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('All');
                setRoleFilter('All');
                setStatusFilter('All');
              }}
              style={{
                padding: '7px 12px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Clear Filters
            </button>
          </div>

          {/* Content Table */}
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
                  <th style={{ padding: '10px 12px' }}>Content ID</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Caption</th>
                  <th style={{ padding: '10px 8px' }}>Creator</th>
                  <th style={{ padding: '10px 8px' }}>Role</th>
                  <th style={{ padding: '10px 8px' }}>Published</th>
                  <th style={{ padding: '10px 8px' }}>Visibility</th>
                  <th style={{ padding: '10px 8px' }}>Moderation</th>
                  <th style={{ padding: '10px 8px' }}>Reports</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((i) => (
                  <tr key={i.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{i.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{i.type}</td>
                    <td style={{ padding: '10px 8px', maxWidth: '240px' }}>{i.caption}</td>
                    <td style={{ padding: '10px 8px' }}>{i.creator}</td>
                    <td style={{ padding: '10px 8px' }}>{i.creatorRole}</td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{i.publishedAt}</td>
                    <td style={{ padding: '10px 8px' }}>{i.visibility}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            i.moderationStatus === 'Approved'
                              ? '#dcfce7'
                              : i.moderationStatus === 'Pending'
                                ? '#fef3c7'
                                : '#fee2e2',
                          color:
                            i.moderationStatus === 'Approved'
                              ? '#166534'
                              : i.moderationStatus === 'Pending'
                                ? '#92400e'
                                : '#991b1b',
                        }}
                      >
                        {i.moderationStatus}
                      </span>
                    </td>
                    <td style={{ padding: '10px 8px' }}>{i.reportsCount}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerItem(i)}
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
                        {i.moderationStatus === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(i)}
                            style={{
                              padding: '4px 8px',
                              borderRadius: '6px',
                              border: 'none',
                              background: '#059669',
                              color: '#ffffff',
                              fontSize: '0.76rem',
                              cursor: 'pointer',
                            }}
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Content Preview & Moderation Drawer */}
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
              maxWidth: '440px',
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
                Content Preview &amp; Moderation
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
                {drawerItem.id} • {drawerItem.type}
              </div>
              <p style={{ margin: '4px 0 8px', color: '#0f172a' }}>{drawerItem.caption}</p>
              <div>
                <strong>Creator:</strong> {drawerItem.creator} ({drawerItem.creatorRole})
              </div>
              <div>
                <strong>Engagement:</strong> {drawerItem.views} views • {drawerItem.likes} likes •{' '}
                {drawerItem.reportsCount} reports
              </div>
              <div style={{ marginTop: '6px' }}>
                Visibility: <strong>{drawerItem.visibility}</strong> • Moderation:{' '}
                <strong>{drawerItem.moderationStatus}</strong>
              </div>
              {drawerItem.moderationReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Moderation Note: {drawerItem.moderationReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerItem.moderationStatus !== 'Approved' && (
                <button
                  type="button"
                  onClick={() => handleApprove(drawerItem)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#059669',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <CheckCircle2 size={14} />
                  Approve
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setModModal({ id: drawerItem.id, action: 'Restrict', reason: '' })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <ShieldAlert size={14} />
                Restrict
              </button>
              <button
                type="button"
                onClick={() =>
                  setModModal({ id: drawerItem.id, action: 'Remove', reason: '' })
                }
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #fecaca',
                  background: '#fef2f2',
                  color: '#dc2626',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <Trash2 size={14} />
                Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Content Modal */}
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
              maxWidth: '440px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Content</h3>
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as ContentType)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Post">Post</option>
              <option value="Photo">Photo</option>
              <option value="Video">Video</option>
              <option value="Reel">Reel</option>
            </select>
            <textarea
              rows={3}
              placeholder="Caption or description..."
              value={newCaption}
              onChange={(e) => setNewCaption(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newVisibility}
              onChange={(e) => setNewVisibility(e.target.value as VisibilityStatus)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Public">Public</option>
              <option value="Private">Private</option>
            </select>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                style={{
                  padding: '8px 14px',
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
                onClick={handleCreateContent}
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
                Publish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Moderation Reason Modal */}
      {modModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              {modModal.action} Content
            </h3>
            <textarea
              rows={3}
              placeholder="Enter required moderation reason..."
              value={modModal.reason}
              onChange={(e) =>
                setModModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setModModal(null)}
                style={{
                  padding: '8px 14px',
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
                disabled={!modModal.reason.trim()}
                onClick={handleModModalSubmit}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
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
