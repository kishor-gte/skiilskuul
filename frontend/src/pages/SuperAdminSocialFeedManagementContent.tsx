import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Flag,
  Heart,
  MessageSquare,
  Search,
  Share2,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';

type FeedPostType = 'Text' | 'Photo' | 'Video' | 'Reel';
type FeedVisibility = 'Public' | 'Private' | 'Restricted' | 'Removed';
type FeedModerationStatus = 'Published' | 'Pending' | 'Flagged' | 'Removed';

interface FeedPostRecord {
  id: string;
  creator: string;
  creatorRole: 'Student' | 'Teacher' | 'Organiser';
  caption: string;
  postType: FeedPostType;
  likes: number;
  comments: number;
  shares: number;
  publishedAt: string;
  visibility: FeedVisibility;
  status: FeedModerationStatus;
  reportsCount: number;
  moderationReason?: string;
}

const INITIAL_POSTS: FeedPostRecord[] = [
  {
    id: 'POST-8001',
    creator: 'Ms. Priya Sharma',
    creatorRole: 'Teacher',
    caption: 'Winter Science Exhibition registration is now open for Classes IX–XII!',
    postType: 'Text',
    likes: 124,
    comments: 18,
    shares: 22,
    publishedAt: 'Dec 23, 2026',
    visibility: 'Public',
    status: 'Published',
    reportsCount: 0,
  },
  {
    id: 'POST-8002',
    creator: 'Aarav Sharma',
    creatorRole: 'Student',
    caption: 'Our autonomous rover prototype at the Robotics Lab',
    postType: 'Photo',
    likes: 88,
    comments: 12,
    shares: 9,
    publishedAt: 'Dec 22, 2026',
    visibility: 'Public',
    status: 'Pending',
    reportsCount: 0,
  },
  {
    id: 'POST-8003',
    creator: 'Diya Patel',
    creatorRole: 'Student',
    caption: 'Quick 60-second Python recursion walkthrough',
    postType: 'Reel',
    likes: 210,
    comments: 31,
    shares: 45,
    publishedAt: 'Dec 21, 2026',
    visibility: 'Public',
    status: 'Flagged',
    reportsCount: 2,
  },
  {
    id: 'POST-8004',
    creator: 'Rohan Verma',
    creatorRole: 'Student',
    caption: 'External promotional link spam',
    postType: 'Text',
    likes: 1,
    comments: 0,
    shares: 0,
    publishedAt: 'Dec 20, 2026',
    visibility: 'Removed',
    status: 'Removed',
    reportsCount: 4,
    moderationReason: 'Promotional spam links.',
  },
];

const TABS = [
  'Feed Overview',
  'All Posts',
  'Reported Posts',
  'Pending Moderation',
  'Restricted Posts',
  'Removed Posts',
  'Comments Management',
  'Activity History',
] as const;

export function SuperAdminSocialFeedManagementContent() {
  const [posts, setPosts] = useState<FeedPostRecord[]>(INITIAL_POSTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Feed Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [drawerPost, setDrawerPost] = useState<FeedPostRecord | null>(null);
  const [modModal, setModModal] = useState<{
    id: string;
    action: 'Restrict' | 'Remove';
    reason: string;
  } | null>(null);

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'sflog-1',
      text: 'Removed spam post POST-8004 after 4 user reports',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    const totalEngagements = posts.reduce(
      (acc, p) => acc + p.likes + p.comments + p.shares,
      0
    );
    return {
      total: posts.length,
      published: posts.filter((p) => p.status === 'Published').length,
      pending: posts.filter((p) => p.status === 'Pending').length,
      reported: posts.filter((p) => p.reportsCount > 0).length,
      restricted: posts.filter((p) => p.visibility === 'Restricted').length,
      engagements: totalEngagements,
    };
  }, [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter((p) => {
      const matchesTab =
        activeTab === 'Feed Overview' ||
        activeTab === 'All Posts' ||
        (activeTab === 'Reported Posts' && p.reportsCount > 0) ||
        (activeTab === 'Pending Moderation' && p.status === 'Pending') ||
        (activeTab === 'Restricted Posts' && p.visibility === 'Restricted') ||
        (activeTab === 'Removed Posts' && p.status === 'Removed');

      const matchesRole = roleFilter === 'All' || p.creatorRole === roleFilter;
      const matchesType = typeFilter === 'All' || p.postType === typeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.id.toLowerCase().includes(q) ||
        p.caption.toLowerCase().includes(q) ||
        p.creator.toLowerCase().includes(q);

      return matchesTab && matchesRole && matchesType && matchesSearch;
    });
  }, [posts, activeTab, roleFilter, typeFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `sflog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Post ID', 'Creator', 'Role', 'Type', 'Caption', 'Likes', 'Comments', 'Shares', 'Visibility', 'Status', 'Reports'],
      ...filteredPosts.map((p) => [
        p.id,
        p.creator,
        p.creatorRole,
        p.postType,
        p.caption,
        String(p.likes),
        String(p.comments),
        String(p.shares),
        p.visibility,
        p.status,
        String(p.reportsCount),
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-social-feed-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApprovePost = (post: FeedPostRecord) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === post.id ? { ...p, status: 'Published', visibility: 'Public' } : p
      )
    );
    addAudit(`Approved feed post ${post.id} by ${post.creator}`);
    if (drawerPost?.id === post.id) {
      setDrawerPost({ ...post, status: 'Published', visibility: 'Public' });
    }
  };

  const handleModSubmit = () => {
    if (!modModal || !modModal.reason.trim()) return;
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id !== modModal.id) return p;
        if (modModal.action === 'Restrict') {
          return { ...p, visibility: 'Restricted', moderationReason: modModal.reason.trim() };
        }
        return {
          ...p,
          visibility: 'Removed',
          status: 'Removed',
          moderationReason: modModal.reason.trim(),
        };
      })
    );
    addAudit(`${modModal.action}ed feed post ${modModal.id}: ${modModal.reason.trim()}`);
    setModModal(null);
    setDrawerPost(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Social Feed Management</span>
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
            Social Feed Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Monitor platform-wide social activity, review reported posts, manage feed visibility and
            maintain a safe community.
          </p>
        </div>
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
          Export Report
        </button>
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
          { label: 'Total Feed Posts', value: stats.total, bg: '#ecfdf5', color: '#10b981', icon: MessageSquare, tab: 'All Posts' as const },
          { label: 'Published Posts', value: stats.published, bg: '#eff6ff', color: '#3b82f6', icon: CheckCircle2, tab: 'All Posts' as const },
          { label: 'Pending Moderation', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Moderation' as const },
          { label: 'Reported Posts', value: stats.reported, bg: '#fef2f2', color: '#dc2626', icon: Flag, tab: 'Reported Posts' as const },
          { label: 'Restricted Posts', value: stats.restricted, bg: '#fff7ed', color: '#f59e0b', icon: ShieldAlert, tab: 'Restricted Posts' as const },
          { label: 'Total Engagements', value: stats.engagements, bg: '#f5f3ff', color: '#8b5cf6', icon: Heart, tab: 'Feed Overview' as const },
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
            Social Feed Moderation &amp; Audit History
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
      ) : activeTab === 'Comments Management' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
            fontSize: '0.84rem',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700 }}>
            Comments Management
          </h2>
          <p style={{ margin: 0, color: '#64748b' }}>
            All reported and recent feed comments are monitored here with full post context.
          </p>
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
                placeholder="Search by post ID, caption or creator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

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
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Post Types</option>
              <option value="Text">Text</option>
              <option value="Photo">Photo</option>
              <option value="Video">Video</option>
              <option value="Reel">Reel</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setRoleFilter('All');
                setTypeFilter('All');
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

          {/* Posts Table */}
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
                  <th style={{ padding: '10px 12px' }}>Post ID</th>
                  <th style={{ padding: '10px 8px' }}>Creator</th>
                  <th style={{ padding: '10px 8px' }}>Role</th>
                  <th style={{ padding: '10px 8px' }}>Caption</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Engagement</th>
                  <th style={{ padding: '10px 8px' }}>Visibility</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPosts.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{p.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{p.creator}</td>
                    <td style={{ padding: '10px 8px' }}>{p.creatorRole}</td>
                    <td style={{ padding: '10px 8px', maxWidth: '240px' }}>{p.caption}</td>
                    <td style={{ padding: '10px 8px' }}>{p.postType}</td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>
                      <Heart size={12} style={{ verticalAlign: 'middle' }} /> {p.likes} •{' '}
                      <Share2 size={12} style={{ verticalAlign: 'middle' }} /> {p.shares}
                    </td>
                    <td style={{ padding: '10px 8px' }}>{p.visibility}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            p.status === 'Published'
                              ? '#dcfce7'
                              : p.status === 'Pending'
                                ? '#fef3c7'
                                : '#fee2e2',
                          color:
                            p.status === 'Published'
                              ? '#166534'
                              : p.status === 'Pending'
                                ? '#92400e'
                                : '#991b1b',
                        }}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerPost(p)}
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
                        {p.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprovePost(p)}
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

      {/* Post Details Drawer */}
      {drawerPost && (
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
              maxWidth: '430px',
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
                Feed Post Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerPost(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerPost.id} • {drawerPost.postType}
              </div>
              <p style={{ margin: '4px 0 8px' }}>{drawerPost.caption}</p>
              <div>
                <strong>Creator:</strong> {drawerPost.creator} ({drawerPost.creatorRole})
              </div>
              <div>
                <strong>Engagement:</strong> {drawerPost.likes} likes • {drawerPost.comments}{' '}
                comments • {drawerPost.shares} shares
              </div>
              <div style={{ marginTop: '6px' }}>
                Visibility: <strong>{drawerPost.visibility}</strong> • Status:{' '}
                <strong>{drawerPost.status}</strong>
              </div>
              {drawerPost.moderationReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Note: {drawerPost.moderationReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerPost.status !== 'Published' && (
                <button
                  type="button"
                  onClick={() => handleApprovePost(drawerPost)}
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
                  Approve Post
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setModModal({ id: drawerPost.id, action: 'Restrict', reason: '' })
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
                Restrict Visibility
              </button>
              <button
                type="button"
                onClick={() =>
                  setModModal({ id: drawerPost.id, action: 'Remove', reason: '' })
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
                Remove Post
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
              {modModal.action} Post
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
                onClick={handleModSubmit}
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
