import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  GraduationCap,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  Users,
  X,
  XCircle,
} from 'lucide-react';

export type UserType = 'Student' | 'Teacher' | 'Parent' | 'Organiser' | 'Admin';
export type AccountStatus = 'Active' | 'Pending' | 'Suspended' | 'Inactive';
export type VerificationStatus = 'Verified' | 'Pending Verification' | 'Rejected' | 'Not Verified';

export interface PlatformUser {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  userType: UserType;
  school: string;
  verification: VerificationStatus;
  accountStatus: AccountStatus;
  registeredAt: string;
  classSection?: string;
  subject?: string;
  qualification?: string;
  organisation?: string;
  suspensionReason?: string;
}

const INITIAL_USERS: PlatformUser[] = [
  {
    id: 'USR-1001',
    name: 'Aarav Sharma',
    username: 'aarav_sharma',
    email: 'aarav.sharma@dpsblr.edu',
    phone: '+91 98100 11223',
    userType: 'Student',
    school: 'Delhi Public School, Bengaluru',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Nov 12, 2026',
    classSection: 'XI-A',
  },
  {
    id: 'USR-1002',
    name: 'Ms. Priya Sharma',
    username: 'priya_sharma',
    email: 'priya.sharma@skiilskuul.edu',
    phone: '+91 98765 43210',
    userType: 'Teacher',
    school: 'Delhi Public School, Bengaluru',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Oct 04, 2026',
    subject: 'Physics & Computer Science',
    qualification: 'M.Sc. Physics, B.Ed.',
  },
  {
    id: 'USR-1003',
    name: 'Rajesh Patel',
    username: 'rajesh_patel',
    email: 'rajesh.patel@gmail.com',
    userType: 'Parent',
    school: 'Greenwood Public School',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 21, 2026',
  },
  {
    id: 'USR-1004',
    name: 'STEM India Foundation',
    username: 'stem_india',
    email: 'events@stemindia.org',
    userType: 'Organiser',
    school: 'National STEM Council',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Sep 18, 2026',
    organisation: 'National STEM Council',
  },
  {
    id: 'USR-1005',
    name: 'Rohan Verma',
    username: 'rohan_v',
    email: 'rohan.verma@dpsblr.edu',
    userType: 'Student',
    school: 'Delhi Public School, Bengaluru',
    verification: 'Not Verified',
    accountStatus: 'Suspended',
    registeredAt: 'Nov 28, 2026',
    classSection: 'XI-B',
    suspensionReason: 'Repeated spam links in community discussions.',
  },
  {
    id: 'USR-1006',
    name: 'Ananya Iyer',
    username: 'ananya_iyer',
    email: 'ananya.iyer@greenwood.edu',
    userType: 'Student',
    school: 'Greenwood Public School',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Oct 22, 2026',
    classSection: 'XII-A',
  },
  {
    id: 'USR-1007',
    name: 'Mr. Arvind Rao',
    username: 'arvind_rao',
    email: 'arvind.rao@greenwood.edu',
    userType: 'Teacher',
    school: 'Greenwood Public School',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 22, 2026',
    subject: 'Mathematics',
    qualification: 'M.Sc. Mathematics',
  },
];

const CATEGORY_TABS = [
  'All Users',
  'Students',
  'Teachers',
  'Parents',
  'Organisers',
  'Admins',
  'Pending Approval',
  'Suspended',
  'Inactive',
] as const;

export function SuperAdminUserManagementContent() {
  const [users, setUsers] = useState<PlatformUser[]>(INITIAL_USERS);
  const [activeTab, setActiveTab] = useState<(typeof CATEGORY_TABS)[number]>('All Users');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [verificationFilter, setVerificationFilter] = useState<string>('All');
  const [pageSize, setPageSize] = useState<number>(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerUser, setDrawerUser] = useState<PlatformUser | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add User Form
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newType, setNewType] = useState<UserType>('Student');
  const [newSchool, setNewSchool] = useState('Delhi Public School, Bengaluru');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend / Reject Modal
  const [reasonModal, setReasonModal] = useState<{
    userId: string;
    action: 'Suspend' | 'Reject';
    reason: string;
  } | null>(null);

  // Audit log
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'log-1',
      text: 'Approved teacher verification for Ms. Priya Sharma',
      actor: 'Aasif Khan',
      time: '32 mins ago',
    },
    {
      id: 'log-2',
      text: 'Suspended account rohan_v for community spam',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      students: users.filter((u) => u.userType === 'Student').length,
      teachers: users.filter((u) => u.userType === 'Teacher').length,
      parents: users.filter((u) => u.userType === 'Parent').length,
      organisers: users.filter((u) => u.userType === 'Organiser').length,
      pending: users.filter((u) => u.accountStatus === 'Pending').length,
    };
  }, [users]);

  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesTab =
        activeTab === 'All Users' ||
        (activeTab === 'Students' && u.userType === 'Student') ||
        (activeTab === 'Teachers' && u.userType === 'Teacher') ||
        (activeTab === 'Parents' && u.userType === 'Parent') ||
        (activeTab === 'Organisers' && u.userType === 'Organiser') ||
        (activeTab === 'Admins' && u.userType === 'Admin') ||
        (activeTab === 'Pending Approval' && u.accountStatus === 'Pending') ||
        (activeTab === 'Suspended' && u.accountStatus === 'Suspended') ||
        (activeTab === 'Inactive' && u.accountStatus === 'Inactive');

      const matchesType = typeFilter === 'All' || u.userType === typeFilter;
      const matchesStatus = statusFilter === 'All' || u.accountStatus === statusFilter;
      const matchesVerif =
        verificationFilter === 'All' || u.verification === verificationFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.username.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.id.toLowerCase().includes(q);

      return matchesTab && matchesType && matchesStatus && matchesVerif && matchesSearch;
    });
  }, [users, activeTab, typeFilter, statusFilter, verificationFilter, searchQuery]);

  const visibleUsers = filteredUsers.slice(0, pageSize);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `log-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = (checked: boolean) => {
    setSelectedIds(checked ? visibleUsers.map((u) => u.id) : []);
  };

  const handleExportCsv = (list: PlatformUser[]) => {
    const rows = [
      ['User ID', 'Name', 'Username', 'Email', 'User Type', 'School', 'Account Status', 'Verification', 'Registered'],
      ...list.map((u) => [
        u.id,
        u.name,
        u.username,
        u.email,
        u.userType,
        u.school,
        u.accountStatus,
        u.verification,
        u.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-users-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveUser = (u: PlatformUser) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === u.id
          ? { ...item, accountStatus: 'Active', verification: 'Verified' }
          : item
      )
    );
    addAudit(`Approved and activated ${u.userType} account: ${u.name} (${u.id})`);
    if (drawerUser?.id === u.id) {
      setDrawerUser({ ...u, accountStatus: 'Active', verification: 'Verified' });
    }
  };

  const handleCreateUser = () => {
    setAddError(null);
    if (!newName.trim() || !newUsername.trim() || !newEmail.trim()) {
      setAddError('Full Name, Username, and Email are required.');
      return;
    }
    if (
      users.some(
        (u) =>
          u.email.toLowerCase() === newEmail.trim().toLowerCase() ||
          u.username.toLowerCase() === newUsername.trim().toLowerCase()
      )
    ) {
      setAddError('A user with this email or username already exists.');
      return;
    }
    const created: PlatformUser = {
      id: `USR-${Math.floor(1010 + Math.random() * 8900)}`,
      name: newName.trim(),
      username: newUsername.trim(),
      email: newEmail.trim(),
      userType: newType,
      school: newSchool.trim() || 'Skiilskuul Platform',
      verification: 'Pending Verification',
      accountStatus: 'Pending',
      registeredAt: 'Dec 23, 2026',
    };
    setUsers((prev) => [created, ...prev]);
    addAudit(`Created new ${created.userType} account: ${created.name} (${created.id})`);
    setNewName('');
    setNewUsername('');
    setNewEmail('');
    setShowAddModal(false);
  };

  const handleSubmitReason = () => {
    if (!reasonModal || !reasonModal.reason.trim()) return;
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id !== reasonModal.userId) return u;
        if (reasonModal.action === 'Suspend') {
          return {
            ...u,
            accountStatus: 'Suspended',
            suspensionReason: reasonModal.reason.trim(),
          };
        }
        return {
          ...u,
          accountStatus: 'Inactive',
          verification: 'Rejected',
        };
      })
    );
    addAudit(
      `${reasonModal.action === 'Suspend' ? 'Suspended' : 'Rejected'} user ${reasonModal.userId}: ${reasonModal.reason.trim()}`
    );
    setReasonModal(null);
    setDrawerUser(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>User Management</span>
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
            User Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            View, manage, approve and control all users across the Skiilskuul platform.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowAddModal(true)}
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
            Add User
          </button>
          <button
            type="button"
            onClick={() => handleExportCsv(filteredUsers)}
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
            Export Users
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
          { label: 'Total Users', value: stats.total, bg: '#ecfdf5', color: '#10b981', icon: Users },
          { label: 'Students', value: stats.students, bg: '#eff6ff', color: '#3b82f6', icon: GraduationCap },
          { label: 'Teachers', value: stats.teachers, bg: '#fff7ed', color: '#f59e0b', icon: UserCheck },
          { label: 'Parents', value: stats.parents, bg: '#f5f3ff', color: '#8b5cf6', icon: Users },
          { label: 'Organisers', value: stats.organisers, bg: '#fdf2f8', color: '#ec4899', icon: ShieldCheck },
          { label: 'Pending Approvals', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock },
        ].map((card) => {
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
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Category Tabs */}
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
        {CATEGORY_TABS.map((tab) => {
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
            placeholder="Search by name, username, email or user ID..."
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
          <option value="All">All User Types</option>
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
          <option value="Parent">Parent</option>
          <option value="Organiser">Organiser</option>
          <option value="Admin">Admin</option>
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
          <option value="Inactive">Inactive</option>
        </select>

        <select
          value={verificationFilter}
          onChange={(e) => setVerificationFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Verifications</option>
          <option value="Verified">Verified</option>
          <option value="Pending Verification">Pending Verification</option>
          <option value="Rejected">Rejected</option>
          <option value="Not Verified">Not Verified</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSearchQuery('');
            setTypeFilter('All');
            setStatusFilter('All');
            setVerificationFilter('All');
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

      {/* Bulk Actions Bar */}
      {selectedIds.length > 0 && (
        <div
          style={{
            background: '#ecfdf5',
            border: '1px solid #a7f3d0',
            borderRadius: '10px',
            padding: '10px 14px',
            marginBottom: '12px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '10px',
            fontSize: '0.84rem',
          }}
        >
          <strong>{selectedIds.length} user(s) selected</strong>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => {
                setUsers((prev) =>
                  prev.map((u) =>
                    selectedIds.includes(u.id)
                      ? { ...u, accountStatus: 'Active', verification: 'Verified' }
                      : u
                  )
                );
                addAudit(`Bulk approved ${selectedIds.length} user(s)`);
                setSelectedIds([]);
              }}
              style={{
                padding: '5px 10px',
                borderRadius: '7px',
                border: 'none',
                background: '#059669',
                color: '#ffffff',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              Approve Selected
            </button>
            <button
              type="button"
              onClick={() =>
                handleExportCsv(users.filter((u) => selectedIds.includes(u.id)))
              }
              style={{
                padding: '5px 10px',
                borderRadius: '7px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              Export Selected
            </button>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          border: '1px solid #e2e8f0',
          overflowX: 'auto',
          marginBottom: '18px',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
              <th style={{ padding: '10px 12px' }}>
                <input
                  type="checkbox"
                  checked={visibleUsers.length > 0 && selectedIds.length === visibleUsers.length}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                />
              </th>
              <th style={{ padding: '10px 8px' }}>User</th>
              <th style={{ padding: '10px 8px' }}>User ID</th>
              <th style={{ padding: '10px 8px' }}>Username</th>
              <th style={{ padding: '10px 8px' }}>Email</th>
              <th style={{ padding: '10px 8px' }}>User Type</th>
              <th style={{ padding: '10px 8px' }}>School</th>
              <th style={{ padding: '10px 8px' }}>Verification</th>
              <th style={{ padding: '10px 8px' }}>Account Status</th>
              <th style={{ padding: '10px 8px' }}>Registered</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.map((u) => (
              <tr key={u.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(u.id)}
                    onChange={() => handleToggleSelect(u.id)}
                  />
                </td>
                <td style={{ padding: '10px 8px', fontWeight: 600, color: '#0f172a' }}>{u.name}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{u.id}</td>
                <td style={{ padding: '10px 8px', color: '#0f766e' }}>@{u.username}</td>
                <td style={{ padding: '10px 8px' }}>{u.email}</td>
                <td style={{ padding: '10px 8px' }}>{u.userType}</td>
                <td style={{ padding: '10px 8px' }}>{u.school}</td>
                <td style={{ padding: '10px 8px' }}>{u.verification}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background:
                        u.accountStatus === 'Active'
                          ? '#dcfce7'
                          : u.accountStatus === 'Pending'
                            ? '#fef3c7'
                            : '#fee2e2',
                      color:
                        u.accountStatus === 'Active'
                          ? '#166534'
                          : u.accountStatus === 'Pending'
                            ? '#92400e'
                            : '#991b1b',
                    }}
                  >
                    {u.accountStatus}
                  </span>
                </td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{u.registeredAt}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setDrawerUser(u)}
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
                    {u.accountStatus === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => handleApproveUser(u)}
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

        {/* Pagination Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '10px 14px',
            borderTop: '1px solid #e2e8f0',
            fontSize: '0.8rem',
            color: '#64748b',
          }}
        >
          <span>
            Showing {visibleUsers.length} of {filteredUsers.length} matching users
          </span>
          <select
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
            style={{ padding: '4px 8px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
            <option value={100}>100 / page</option>
          </select>
        </div>
      </div>

      {/* Recent User Management Activity */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          padding: '16px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
          Recent User Management Activity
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

      {/* User Details Drawer */}
      {drawerUser && (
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
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>User Details</h3>
              <button
                type="button"
                onClick={() => setDrawerUser(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>{drawerUser.name}</div>
              <div>@{drawerUser.username} • {drawerUser.id}</div>
              <div>{drawerUser.email}</div>
              <div>{drawerUser.userType} • {drawerUser.school}</div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerUser.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerUser.verification}</strong>
              </div>
              {drawerUser.suspensionReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Suspension Reason: {drawerUser.suspensionReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerUser.accountStatus !== 'Active' && (
                <button
                  type="button"
                  onClick={() => handleApproveUser(drawerUser)}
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
                  Activate / Approve
                </button>
              )}
              {drawerUser.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() =>
                    setReasonModal({ userId: drawerUser.id, action: 'Suspend', reason: '' })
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
                  <ShieldAlert size={14} />
                  Suspend Account
                </button>
              )}
              {drawerUser.accountStatus === 'Pending' && (
                <button
                  type="button"
                  onClick={() =>
                    setReasonModal({ userId: drawerUser.id, action: 'Reject', reason: '' })
                  }
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#334155',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <XCircle size={14} />
                  Reject
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add User Modal */}
      {showAddModal && (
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
              gap: '12px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New User</h3>
            {addError && <div style={{ color: '#dc2626', fontSize: '0.82rem' }}>{addError}</div>}
            <input
              type="text"
              placeholder="Full Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Username"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as UserType)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Student">Student</option>
              <option value="Teacher">Teacher</option>
              <option value="Parent">Parent</option>
              <option value="Organiser">Organiser</option>
              <option value="Admin">Admin</option>
            </select>
            <input
              type="text"
              placeholder="School / Institution"
              value={newSchool}
              onChange={(e) => setNewSchool(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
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
                onClick={handleCreateUser}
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
                Create User
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Suspend / Reject Reason Modal */}
      {reasonModal && (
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
              {reasonModal.action === 'Suspend' ? 'Suspend Account' : 'Reject Account'}
            </h3>
            <textarea
              rows={3}
              placeholder="Enter required reason..."
              value={reasonModal.reason}
              onChange={(e) =>
                setReasonModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setReasonModal(null)}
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
                disabled={!reasonModal.reason.trim()}
                onClick={handleSubmitReason}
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
