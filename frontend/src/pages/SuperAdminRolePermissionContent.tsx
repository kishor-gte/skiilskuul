import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  History,
  KeyRound,
  Lock,
  Plus,
  Search,
  Shield,
  ShieldAlert,
  Users,
  X,
} from 'lucide-react';

interface RoleRecord {
  id: string;
  name: string;
  code: string;
  description: string;
  assignedUsers: number;
  permissionsCount: number;
  type: 'System Role' | 'Custom Role';
  status: 'Active' | 'Inactive';
  createdAt: string;
}

const INITIAL_ROLES: RoleRecord[] = [
  {
    id: 'ROL-01',
    name: 'Super Admin',
    code: 'SUPER_ADMIN',
    description: 'Highest-level platform authority across all 25 modules.',
    assignedUsers: 1,
    permissionsCount: 150,
    type: 'System Role',
    status: 'Active',
    createdAt: 'Apr 01, 2026',
  },
  {
    id: 'ROL-02',
    name: 'Content Manager',
    code: 'CONTENT_MANAGER',
    description: 'Manages and moderates platform posts, photos, videos & reels.',
    assignedUsers: 3,
    permissionsCount: 24,
    type: 'Custom Role',
    status: 'Active',
    createdAt: 'Oct 15, 2026',
  },
  {
    id: 'ROL-03',
    name: 'Support Admin',
    code: 'SUPPORT_ADMIN',
    description: 'Handles support tickets, complaints and user queries.',
    assignedUsers: 4,
    permissionsCount: 18,
    type: 'System Role',
    status: 'Active',
    createdAt: 'Aug 10, 2026',
  },
  {
    id: 'ROL-04',
    name: 'Competition Manager',
    code: 'COMPETITION_ADMIN',
    description: 'Manages competitions, registrations, judging and certificates.',
    assignedUsers: 2,
    permissionsCount: 21,
    type: 'Custom Role',
    status: 'Active',
    createdAt: 'Nov 02, 2026',
  },
];

const MATRIX_MODULES = [
  'User Management',
  'Student Management',
  'Teacher Management',
  'School Management',
  'Content Management',
  'Competition Management',
  'Event Management',
  'Support Management',
];

const TABS = [
  'All Roles',
  'Permission Matrix',
  'Admin Users',
  'Role Assignments',
  'Access Requests',
  'Access History',
] as const;

export function SuperAdminRolePermissionContent() {
  const [roles, setRoles] = useState<RoleRecord[]>(INITIAL_ROLES);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Roles');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerRole, setDrawerRole] = useState<RoleRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Role Form
  const [newName, setNewName] = useState('');
  const [newCode, setNewCode] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [createError, setCreateError] = useState<string | null>(null);

  // Permission Matrix state for selected role
  const [matrixRoleCode, setMatrixRoleCode] = useState('CONTENT_MANAGER');
  const [matrixState, setMatrixState] = useState<Record<string, Record<string, boolean>>>({
    'Content Management': { View: true, Create: true, Edit: true, Delete: false, Approve: true, Export: true },
    'User Management': { View: true, Create: false, Edit: false, Delete: false, Approve: false, Export: false },
  });

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'rplog-1',
      text: 'Updated permissions for CONTENT_MANAGER',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      totalAdmins: 10,
      activeAdmins: 9,
      totalRoles: roles.length,
      customRoles: roles.filter((r) => r.type === 'Custom Role').length,
      totalPermissions: 150,
      pendingRequests: 2,
      suspendedAdmins: 1,
      recentChanges: auditLogs.length,
    };
  }, [roles, auditLogs]);

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return roles.filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.code.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q)
    );
  }, [roles, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Role ID', 'Role Name', 'Role Code', 'Type', 'Assigned Users', 'Permissions', 'Status'],
      ...filteredRoles.map((r) => [
        r.id,
        r.name,
        r.code,
        r.type,
        String(r.assignedUsers),
        String(r.permissionsCount),
        r.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-roles-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateRole = () => {
    setCreateError(null);
    if (!newName.trim() || !newCode.trim()) {
      setCreateError('Role Name and Role Code are required.');
      return;
    }
    const normalizedCode = newCode.trim().toUpperCase().replace(/\s+/g, '_');
    if (roles.some((r) => r.code === normalizedCode)) {
      setCreateError('A role with this Role Code already exists.');
      return;
    }
    const created: RoleRecord = {
      id: `ROL-0${roles.length + 1}`,
      name: newName.trim(),
      code: normalizedCode,
      description: newDesc.trim() || 'Custom administrative role.',
      assignedUsers: 0,
      permissionsCount: 12,
      type: 'Custom Role',
      status: 'Active',
      createdAt: 'Dec 23, 2026',
    };
    setRoles((prev) => [...prev, created]);
    setAuditLogs((prev) => [
      {
        id: `rplog-${Date.now()}`,
        text: `Created custom role ${created.name} (${created.code})`,
        actor: 'Aasif Khan',
        time: 'Just now',
      },
      ...prev,
    ]);
    setNewName('');
    setNewCode('');
    setNewDesc('');
    setShowCreateModal(false);
  };

  const toggleMatrixPerm = (mod: string, action: string) => {
    if (matrixRoleCode === 'SUPER_ADMIN') return;
    setMatrixState((prev) => ({
      ...prev,
      [mod]: {
        ...(prev[mod] ?? {}),
        [action]: !(prev[mod]?.[action] ?? false),
      },
    }));
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Role &amp; Permission</span>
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
            Role &amp; Permission Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage administrator roles, permissions and platform access.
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
            Create Role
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

      {/* 8 Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Admin Users', value: stats.totalAdmins, bg: '#eff6ff', color: '#3b82f6', icon: Users, tab: 'Admin Users' as const },
          { label: 'Active Admins', value: stats.activeAdmins, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'Admin Users' as const },
          { label: 'Total Roles', value: stats.totalRoles, bg: '#f5f3ff', color: '#8b5cf6', icon: Shield, tab: 'All Roles' as const },
          { label: 'Custom Roles', value: stats.customRoles, bg: '#f0fdfa', color: '#14b8a6', icon: KeyRound, tab: 'All Roles' as const },
          { label: 'Total Permissions', value: stats.totalPermissions, bg: '#fff7ed', color: '#f59e0b', icon: Lock, tab: 'Permission Matrix' as const },
          { label: 'Pending Requests', value: stats.pendingRequests, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Access Requests' as const },
          { label: 'Suspended Admins', value: stats.suspendedAdmins, bg: '#fef2f2', color: '#dc2626', icon: ShieldAlert, tab: 'Admin Users' as const },
          { label: 'Recent Changes', value: stats.recentChanges, bg: '#f8fafc', color: '#64748b', icon: History, tab: 'Access History' as const },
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
                <Icon size={15} color={card.color} />
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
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

      {activeTab === 'Permission Matrix' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            overflowX: 'auto',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '10px' }}>
            <h2 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>
              Role Permission Matrix
            </h2>
            <select
              value={matrixRoleCode}
              onChange={(e) => setMatrixRoleCode(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '8px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              {roles.map((r) => (
                <option key={r.code} value={r.code}>
                  {r.name} ({r.code})
                </option>
              ))}
            </select>
          </div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left' }}>
                <th style={{ padding: '10px 12px' }}>Module</th>
                {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'].map((act) => (
                  <th key={act} style={{ padding: '10px 8px', textAlign: 'center' }}>
                    {act}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MATRIX_MODULES.map((mod) => (
                <tr key={mod} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '10px 12px', fontWeight: 600 }}>{mod}</td>
                  {['View', 'Create', 'Edit', 'Delete', 'Approve', 'Export'].map((act) => (
                    <td key={act} style={{ padding: '10px 8px', textAlign: 'center' }}>
                      <input
                        type="checkbox"
                        checked={
                          matrixRoleCode === 'SUPER_ADMIN'
                            ? true
                            : (matrixState[mod]?.[act] ?? false)
                        }
                        disabled={matrixRoleCode === 'SUPER_ADMIN'}
                        onChange={() => toggleMatrixPerm(mod, act)}
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'Access History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Role &amp; Permission Audit History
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
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              background: '#ffffff',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              padding: '7px 12px',
              marginBottom: '14px',
              maxWidth: '420px',
            }}
          >
            <Search size={15} color="#64748b" />
            <input
              type="text"
              placeholder="Search roles by name, code or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
            />
          </div>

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
                  <th style={{ padding: '10px 12px' }}>Role Name</th>
                  <th style={{ padding: '10px 8px' }}>Code</th>
                  <th style={{ padding: '10px 8px' }}>Description</th>
                  <th style={{ padding: '10px 8px' }}>Users</th>
                  <th style={{ padding: '10px 8px' }}>Permissions</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredRoles.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>{r.name}</td>
                    <td style={{ padding: '10px 8px', fontFamily: 'monospace', color: '#0f766e' }}>
                      {r.code}
                    </td>
                    <td style={{ padding: '10px 8px' }}>{r.description}</td>
                    <td style={{ padding: '10px 8px' }}>{r.assignedUsers}</td>
                    <td style={{ padding: '10px 8px' }}>{r.permissionsCount}</td>
                    <td style={{ padding: '10px 8px' }}>{r.type}</td>
                    <td style={{ padding: '10px 8px' }}>{r.status}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <button
                        type="button"
                        onClick={() => setDrawerRole(r)}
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
        </>
      )}

      {/* Role Details Drawer */}
      {drawerRole && (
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
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Role Details</h3>
              <button
                type="button"
                onClick={() => setDrawerRole(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerRole.name} ({drawerRole.code})
              </div>
              <p style={{ margin: '4px 0 8px' }}>{drawerRole.description}</p>
              <div>Type: <strong>{drawerRole.type}</strong> • Status: <strong>{drawerRole.status}</strong></div>
              <div>Assigned Users: <strong>{drawerRole.assignedUsers}</strong> • Permissions: <strong>{drawerRole.permissionsCount}</strong></div>
            </div>
          </div>
        </div>
      )}

      {/* Create Role Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Custom Role</h3>
            {createError && <div style={{ color: '#dc2626', fontSize: '0.82rem' }}>{createError}</div>}
            <input
              type="text"
              placeholder="Role Name (e.g., Content Manager)"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Role Code (e.g., CONTENT_MANAGER)"
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <textarea
              rows={3}
              placeholder="Role Description"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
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
                onClick={handleCreateRole}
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
                Create Role
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
