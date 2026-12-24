import { useMemo, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Flag,
  MessageSquare,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

type CommunityVisibility = 'Public' | 'Private' | 'Restricted';
type CommunityStatus = 'Active' | 'Pending' | 'Suspended' | 'Archived';

interface CommunityRecord {
  id: string;
  name: string;
  description: string;
  category: string;
  createdBy: string;
  membersCount: number;
  moderatorsCount: number;
  discussionsCount: number;
  visibility: CommunityVisibility;
  status: CommunityStatus;
  createdAt: string;
  suspensionReason?: string;
}

const INITIAL_COMMUNITIES: CommunityRecord[] = [
  {
    id: 'COM-9001',
    name: 'Physics & Astronomy Explorers',
    description: 'Astrophysics, mechanics, and Olympiad problem solving.',
    category: 'Science Club',
    createdBy: 'Ms. Priya Sharma',
    membersCount: 68,
    moderatorsCount: 2,
    discussionsCount: 24,
    visibility: 'Public',
    status: 'Active',
    createdAt: 'Oct 12, 2026',
  },
  {
    id: 'COM-9002',
    name: 'Full-Stack & AI Builders',
    description: 'Python, React, and AI/ML student projects and hackathons.',
    category: 'Coding Club',
    createdBy: 'Aarav Sharma',
    membersCount: 94,
    moderatorsCount: 3,
    discussionsCount: 41,
    visibility: 'Public',
    status: 'Active',
    createdAt: 'Nov 02, 2026',
  },
  {
    id: 'COM-9003',
    name: 'Mathematics Olympiad Circle',
    description: 'Weekly number theory, combinatorics, and geometry challenges.',
    category: 'Mathematics Club',
    createdBy: 'Mr. Arvind Rao',
    membersCount: 12,
    moderatorsCount: 1,
    discussionsCount: 3,
    visibility: 'Private',
    status: 'Pending',
    createdAt: 'Dec 22, 2026',
  },
  {
    id: 'COM-9004',
    name: 'Green Campus Initiative',
    description: 'Student-led sustainability projects and eco-awareness.',
    category: 'Environmental Awareness',
    createdBy: 'Diya Patel',
    membersCount: 43,
    moderatorsCount: 1,
    discussionsCount: 11,
    visibility: 'Public',
    status: 'Archived',
    createdAt: 'Sep 19, 2026',
  },
];

const TABS = [
  'All Communities',
  'Active Communities',
  'Pending Approval',
  'Members',
  'Moderators',
  'Discussions',
  'Reported Content',
  'Activity History',
] as const;

export function SuperAdminCommunityManagementContent() {
  const [communities, setCommunities] = useState<CommunityRecord[]>(INITIAL_COMMUNITIES);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Communities');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerCommunity, setDrawerCommunity] = useState<CommunityRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Community Form
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState('Science Club');
  const [newVisibility, setNewVisibility] = useState<CommunityVisibility>('Public');

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ id: string; reason: string } | null>(null);

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'comlog-1',
      text: 'Approved community Physics & Astronomy Explorers (COM-9001)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: communities.length,
      active: communities.filter((c) => c.status === 'Active').length,
      members: communities.reduce((acc, c) => acc + c.membersCount, 0),
      pending: communities.filter((c) => c.status === 'Pending').length,
      moderators: communities.reduce((acc, c) => acc + c.moderatorsCount, 0),
      reported: 2,
    };
  }, [communities]);

  const filteredCommunities = useMemo(() => {
    return communities.filter((c) => {
      const matchesTab =
        activeTab === 'All Communities' ||
        (activeTab === 'Active Communities' && c.status === 'Active') ||
        (activeTab === 'Pending Approval' && c.status === 'Pending');

      const matchesVis = visibilityFilter === 'All' || c.visibility === visibilityFilter;
      const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.createdBy.toLowerCase().includes(q);

      return matchesTab && matchesVis && matchesStatus && matchesSearch;
    });
  }, [communities, activeTab, visibilityFilter, statusFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `comlog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Community ID', 'Name', 'Category', 'Created By', 'Members', 'Moderators', 'Discussions', 'Visibility', 'Status', 'Created'],
      ...filteredCommunities.map((c) => [
        c.id,
        c.name,
        c.category,
        c.createdBy,
        String(c.membersCount),
        String(c.moderatorsCount),
        String(c.discussionsCount),
        c.visibility,
        c.status,
        c.createdAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-communities-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveCommunity = (c: CommunityRecord) => {
    setCommunities((prev) =>
      prev.map((item) => (item.id === c.id ? { ...item, status: 'Active' } : item))
    );
    addAudit(`Approved community ${c.name} (${c.id})`);
    if (drawerCommunity?.id === c.id) {
      setDrawerCommunity({ ...c, status: 'Active' });
    }
  };

  const handleCreateCommunity = () => {
    if (!newName.trim()) return;
    const created: CommunityRecord = {
      id: `COM-${Math.floor(9010 + Math.random() * 900)}`,
      name: newName.trim(),
      description: newDesc.trim() || 'Student learning community.',
      category: newCategory,
      createdBy: 'Aasif Khan',
      membersCount: 1,
      moderatorsCount: 1,
      discussionsCount: 0,
      visibility: newVisibility,
      status: 'Active',
      createdAt: 'Dec 23, 2026',
    };
    setCommunities((prev) => [created, ...prev]);
    addAudit(`Created community ${created.name} (${created.id})`);
    setNewName('');
    setNewDesc('');
    setShowCreateModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === suspendModal.id
          ? { ...c, status: 'Suspended', suspensionReason: suspendModal.reason.trim() }
          : c
      )
    );
    addAudit(`Suspended community ${suspendModal.id}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerCommunity(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Community Management</span>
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
            Community Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage platform communities, members, moderators and discussions while maintaining a
            safe and engaging learning environment.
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
            Create Community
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
          { label: 'Total Communities', value: stats.total, bg: '#ecfdf5', color: '#10b981', icon: MessageSquare, tab: 'All Communities' as const },
          { label: 'Active Communities', value: stats.active, bg: '#eff6ff', color: '#3b82f6', icon: CheckCircle2, tab: 'Active Communities' as const },
          { label: 'Total Members', value: stats.members, bg: '#f0fdfa', color: '#14b8a6', icon: Users, tab: 'Members' as const },
          { label: 'Pending Approval', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Approval' as const },
          { label: 'Total Moderators', value: stats.moderators, bg: '#f5f3ff', color: '#8b5cf6', icon: ShieldCheck, tab: 'Moderators' as const },
          { label: 'Reported Discussions', value: stats.reported, bg: '#fef2f2', color: '#dc2626', icon: Flag, tab: 'Reported Content' as const },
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
            Community Activity &amp; Audit History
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
      ) : activeTab === 'Members' ||
        activeTab === 'Moderators' ||
        activeTab === 'Discussions' ||
        activeTab === 'Reported Content' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            fontSize: '0.85rem',
            color: '#475569',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>
            {activeTab}
          </h2>
          <p style={{ margin: 0 }}>
            Showing {activeTab.toLowerCase()} across {communities.length} platform communities.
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
                placeholder="Search by community name, ID or owner..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={visibilityFilter}
              onChange={(e) => setVisibilityFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Visibility</option>
              <option value="Public">Public</option>
              <option value="Private">Private</option>
              <option value="Restricted">Restricted</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
              <option value="Archived">Archived</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setVisibilityFilter('All');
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

          {/* Communities Table */}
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
                  <th style={{ padding: '10px 8px' }}>Community</th>
                  <th style={{ padding: '10px 8px' }}>Category</th>
                  <th style={{ padding: '10px 8px' }}>Created By</th>
                  <th style={{ padding: '10px 8px' }}>Members</th>
                  <th style={{ padding: '10px 8px' }}>Discussions</th>
                  <th style={{ padding: '10px 8px' }}>Visibility</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCommunities.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{c.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{c.name}</td>
                    <td style={{ padding: '10px 8px' }}>{c.category}</td>
                    <td style={{ padding: '10px 8px' }}>{c.createdBy}</td>
                    <td style={{ padding: '10px 8px' }}>{c.membersCount}</td>
                    <td style={{ padding: '10px 8px' }}>{c.discussionsCount}</td>
                    <td style={{ padding: '10px 8px' }}>{c.visibility}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            c.status === 'Active'
                              ? '#dcfce7'
                              : c.status === 'Pending'
                                ? '#fef3c7'
                                : '#fee2e2',
                          color:
                            c.status === 'Active'
                              ? '#166534'
                              : c.status === 'Pending'
                                ? '#92400e'
                                : '#991b1b',
                        }}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerCommunity(c)}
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
                        {c.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApproveCommunity(c)}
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

      {/* Community Details Drawer */}
      {drawerCommunity && (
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
                Community Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerCommunity(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerCommunity.name}
              </div>
              <div>{drawerCommunity.id} • {drawerCommunity.category}</div>
              <p style={{ margin: '6px 0' }}>{drawerCommunity.description}</p>
              <div>
                <strong>Owner:</strong> {drawerCommunity.createdBy}
              </div>
              <div>
                <strong>Stats:</strong> {drawerCommunity.membersCount} members •{' '}
                {drawerCommunity.moderatorsCount} moderators • {drawerCommunity.discussionsCount}{' '}
                discussions
              </div>
              <div style={{ marginTop: '6px' }}>
                Visibility: <strong>{drawerCommunity.visibility}</strong> • Status:{' '}
                <strong>{drawerCommunity.status}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerCommunity.status !== 'Active' && (
                <button
                  type="button"
                  onClick={() => handleApproveCommunity(drawerCommunity)}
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
                  Approve / Restore
                </button>
              )}
              {drawerCommunity.status !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() => setSuspendModal({ id: drawerCommunity.id, reason: '' })}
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
                  <ShieldAlert size={14} />
                  Suspend
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setCommunities((prev) =>
                    prev.map((c) =>
                      c.id === drawerCommunity.id ? { ...c, status: 'Archived' } : c
                    )
                  );
                  addAudit(`Archived community ${drawerCommunity.name} (${drawerCommunity.id})`);
                  setDrawerCommunity(null);
                }}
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
                <Archive size={14} />
                Archive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Create Community Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Community</h3>
            <input
              type="text"
              placeholder="Community Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <textarea
              rows={3}
              placeholder="Community Description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Science Club">Science Club</option>
              <option value="Coding Club">Coding Club</option>
              <option value="Mathematics Club">Mathematics Club</option>
              <option value="Environmental Awareness">Environmental Awareness</option>
            </select>
            <select
              value={newVisibility}
              onChange={(e) => setNewVisibility(e.target.value as CommunityVisibility)}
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
                onClick={handleCreateCommunity}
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
                Create Community
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suspend Modal */}
      {suspendModal && (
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend Community</h3>
            <textarea
              rows={3}
              placeholder="Enter required suspension reason..."
              value={suspendModal.reason}
              onChange={(e) =>
                setSuspendModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setSuspendModal(null)}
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
                disabled={!suspendModal.reason.trim()}
                onClick={handleSuspendConfirm}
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
                Confirm Suspend
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
