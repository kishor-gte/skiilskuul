import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';

type OrganiserType = 'Individual' | 'Company' | 'School' | 'Institution' | 'Other';
type OrganiserVerification = 'Verified' | 'Pending' | 'Rejected';
type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected';
type OrganiserAccountStatus = 'Active' | 'Suspended' | 'Inactive';

interface OrganiserRecord {
  id: string;
  name: string;
  organisation: string;
  email: string;
  phone: string;
  organiserType: OrganiserType;
  verification: OrganiserVerification;
  applicationStatus: ApplicationStatus;
  accountStatus: OrganiserAccountStatus;
  registeredAt: string;
  eventsCount: number;
  competitionsCount: number;
  suspensionReason?: string;
}

const INITIAL_ORGANISERS: OrganiserRecord[] = [
  {
    id: 'ORG-6001',
    name: 'Dr. Ramesh Kulkarni',
    organisation: 'National STEM Council',
    email: 'events@stemindia.org',
    phone: '+91 98111 22334',
    organiserType: 'Institution',
    verification: 'Verified',
    applicationStatus: 'Approved',
    accountStatus: 'Active',
    registeredAt: 'Sep 18, 2026',
    eventsCount: 6,
    competitionsCount: 4,
  },
  {
    id: 'ORG-6002',
    name: 'Neha Deshmukh',
    organisation: 'CodeQuest Academy',
    email: 'neha@codequest.in',
    phone: '+91 98222 33445',
    organiserType: 'Company',
    verification: 'Pending',
    applicationStatus: 'Pending',
    accountStatus: 'Inactive',
    registeredAt: 'Dec 21, 2026',
    eventsCount: 0,
    competitionsCount: 0,
  },
  {
    id: 'ORG-6003',
    name: 'Arjun Menon',
    organisation: 'Independent Mentor',
    email: 'arjun.menon@gmail.com',
    phone: '+91 98333 44556',
    organiserType: 'Individual',
    verification: 'Verified',
    applicationStatus: 'Approved',
    accountStatus: 'Active',
    registeredAt: 'Nov 04, 2026',
    eventsCount: 2,
    competitionsCount: 1,
  },
  {
    id: 'ORG-6004',
    name: 'Spark Robotics Guild',
    organisation: 'Spark Robotics Pvt Ltd',
    email: 'contact@sparkrobotics.io',
    phone: '+91 98444 55667',
    organiserType: 'Company',
    verification: 'Rejected',
    applicationStatus: 'Rejected',
    accountStatus: 'Suspended',
    registeredAt: 'Nov 19, 2026',
    eventsCount: 0,
    competitionsCount: 0,
    suspensionReason: 'Missing organisation registration certificate.',
  },
];

type ModuleTab =
  | 'Organiser Accounts'
  | 'Pending Approvals'
  | 'Verification'
  | 'Organiser Permissions'
  | 'Activity History';

export function SuperAdminOrganiserManagementContent() {
  const [organisers, setOrganisers] = useState<OrganiserRecord[]>(INITIAL_ORGANISERS);
  const [activeTab, setActiveTab] = useState<ModuleTab>('Organiser Accounts');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [verifFilter, setVerifFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerOrg, setDrawerOrg] = useState<OrganiserRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Organiser Form
  const [newName, setNewName] = useState('');
  const [newOrgName, setNewOrgName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newType, setNewType] = useState<OrganiserType>('Company');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ orgId: string; reason: string } | null>(
    null
  );

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'olog-1',
      text: 'Approved organiser application for National STEM Council (ORG-6001)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
    {
      id: 'olog-2',
      text: 'Rejected verification for Spark Robotics Guild (ORG-6004)',
      actor: 'Aasif Khan',
      time: '3 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: organisers.length,
      verified: organisers.filter((o) => o.verification === 'Verified').length,
      pending: organisers.filter((o) => o.applicationStatus === 'Pending').length,
      approved: organisers.filter((o) => o.applicationStatus === 'Approved').length,
      rejected: organisers.filter((o) => o.applicationStatus === 'Rejected').length,
      suspended: organisers.filter((o) => o.accountStatus === 'Suspended').length,
    };
  }, [organisers]);

  const filteredOrganisers = useMemo(() => {
    return organisers.filter((o) => {
      const matchesTab =
        activeTab !== 'Pending Approvals' || o.applicationStatus === 'Pending';
      const matchesType = typeFilter === 'All' || o.organiserType === typeFilter;
      const matchesVerif = verifFilter === 'All' || o.verification === verifFilter;
      const matchesStatus = statusFilter === 'All' || o.accountStatus === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        o.name.toLowerCase().includes(q) ||
        o.organisation.toLowerCase().includes(q) ||
        o.email.toLowerCase().includes(q) ||
        o.id.toLowerCase().includes(q);
      return matchesTab && matchesType && matchesVerif && matchesStatus && matchesSearch;
    });
  }, [organisers, activeTab, typeFilter, verifFilter, statusFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `olog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Organiser ID', 'Name', 'Organisation', 'Email', 'Phone', 'Type', 'Verification', 'Application', 'Account Status', 'Registered'],
      ...filteredOrganisers.map((o) => [
        o.id,
        o.name,
        o.organisation,
        o.email,
        o.phone,
        o.organiserType,
        o.verification,
        o.applicationStatus,
        o.accountStatus,
        o.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-organisers-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveOrganiser = (o: OrganiserRecord) => {
    setOrganisers((prev) =>
      prev.map((item) =>
        item.id === o.id
          ? {
              ...item,
              verification: 'Verified',
              applicationStatus: 'Approved',
              accountStatus: 'Active',
            }
          : item
      )
    );
    addAudit(`Approved & verified organiser: ${o.organisation} (${o.id})`);
    if (drawerOrg?.id === o.id) {
      setDrawerOrg({
        ...o,
        verification: 'Verified',
        applicationStatus: 'Approved',
        accountStatus: 'Active',
      });
    }
  };

  const handleCreateOrganiser = () => {
    setAddError(null);
    if (!newName.trim() || !newEmail.trim() || !newPhone.trim()) {
      setAddError('Organiser Name, Email, and Mobile Number are required.');
      return;
    }
    if (organisers.some((o) => o.email.toLowerCase() === newEmail.trim().toLowerCase())) {
      setAddError('An organiser with this email already exists.');
      return;
    }
    const created: OrganiserRecord = {
      id: `ORG-${Math.floor(6010 + Math.random() * 3900)}`,
      name: newName.trim(),
      organisation: newOrgName.trim() || 'Independent',
      email: newEmail.trim(),
      phone: newPhone.trim(),
      organiserType: newType,
      verification: 'Pending',
      applicationStatus: 'Pending',
      accountStatus: 'Inactive',
      registeredAt: 'Dec 23, 2026',
      eventsCount: 0,
      competitionsCount: 0,
    };
    setOrganisers((prev) => [created, ...prev]);
    addAudit(`Registered new organiser: ${created.organisation} (${created.id})`);
    setNewName('');
    setNewOrgName('');
    setNewEmail('');
    setNewPhone('');
    setShowAddModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setOrganisers((prev) =>
      prev.map((o) =>
        o.id === suspendModal.orgId
          ? {
              ...o,
              accountStatus: 'Suspended',
              suspensionReason: suspendModal.reason.trim(),
            }
          : o
      )
    );
    addAudit(`Suspended organiser ${suspendModal.orgId}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerOrg(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Organiser Management</span>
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
            Organiser Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage organiser registrations, verify profiles, approve applications and monitor
            organiser activities across Skiilskuul.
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
            Add Organiser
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
          { label: 'Total Organisers', value: stats.total, bg: '#f5f3ff', color: '#8b5cf6', icon: Award },
          { label: 'Verified Organisers', value: stats.verified, bg: '#f0fdfa', color: '#14b8a6', icon: ShieldCheck },
          { label: 'Pending Approval', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock },
          { label: 'Approved Organisers', value: stats.approved, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2 },
          { label: 'Rejected Applications', value: stats.rejected, bg: '#fef2f2', color: '#dc2626', icon: XCircle },
          { label: 'Suspended Organisers', value: stats.suspended, bg: '#fff7ed', color: '#f59e0b', icon: ShieldAlert },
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

      {/* Module Tabs */}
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
        {(
          [
            'Organiser Accounts',
            'Pending Approvals',
            'Verification',
            'Organiser Permissions',
            'Activity History',
          ] as ModuleTab[]
        ).map((tab) => {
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

      {(activeTab === 'Organiser Accounts' || activeTab === 'Pending Approvals') && (
        <>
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
                placeholder="Search by organiser name, ID, email or organisation..."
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
              <option value="Individual">Individual</option>
              <option value="Company">Company</option>
              <option value="School">School</option>
              <option value="Institution">Institution</option>
              <option value="Other">Other</option>
            </select>

            <select
              value={verifFilter}
              onChange={(e) => setVerifFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Verifications</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
              <option value="Inactive">Inactive</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('All');
                setVerifFilter('All');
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
                  <th style={{ padding: '10px 12px' }}>Organiser ID</th>
                  <th style={{ padding: '10px 8px' }}>Organiser Name</th>
                  <th style={{ padding: '10px 8px' }}>Organisation</th>
                  <th style={{ padding: '10px 8px' }}>Email</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Verification</th>
                  <th style={{ padding: '10px 8px' }}>Application</th>
                  <th style={{ padding: '10px 8px' }}>Account Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrganisers.map((o) => (
                  <tr key={o.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{o.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600, color: '#0f172a' }}>{o.name}</td>
                    <td style={{ padding: '10px 8px' }}>{o.organisation}</td>
                    <td style={{ padding: '10px 8px' }}>{o.email}</td>
                    <td style={{ padding: '10px 8px' }}>{o.organiserType}</td>
                    <td style={{ padding: '10px 8px' }}>{o.verification}</td>
                    <td style={{ padding: '10px 8px' }}>{o.applicationStatus}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background: o.accountStatus === 'Active' ? '#dcfce7' : '#fee2e2',
                          color: o.accountStatus === 'Active' ? '#166534' : '#991b1b',
                        }}
                      >
                        {o.accountStatus}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerOrg(o)}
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
                        {o.applicationStatus === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApproveOrganiser(o)}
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

      {activeTab === 'Verification' && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
            fontSize: '0.84rem',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 700 }}>
            Organiser Verification Queue
          </h2>
          {organisers.map((o) => (
            <div
              key={o.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '10px 0',
                borderBottom: '1px solid #f1f5f9',
              }}
            >
              <div>
                <strong>{o.name}</strong> ({o.organisation}) — {o.organiserType}
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <span>{o.verification}</span>
                {o.verification === 'Pending' && (
                  <button
                    type="button"
                    onClick={() => handleApproveOrganiser(o)}
                    style={{
                      padding: '4px 10px',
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
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Organiser Permissions' && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
            fontSize: '0.84rem',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '1rem', fontWeight: 700 }}>
            Default Organiser Permissions Policy
          </h2>
          <ul style={{ margin: 0, paddingLeft: '18px', color: '#475569' }}>
            <li>Create &amp; edit own events and competitions (requires Verified status)</li>
            <li>Manage event registrations and competition participants</li>
            <li>View event analytics &amp; reports for own events only</li>
          </ul>
        </div>
      )}

      {activeTab === 'Activity History' && (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Organiser Activity &amp; Audit History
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
      )}

      {/* Organiser Details Drawer */}
      {drawerOrg && (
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
                Organiser Profile Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerOrg(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerOrg.name}
              </div>
              <div>{drawerOrg.organisation} • {drawerOrg.organiserType}</div>
              <div>{drawerOrg.id} • {drawerOrg.email} • {drawerOrg.phone}</div>
              <div style={{ marginTop: '6px' }}>
                <strong>Events &amp; Competitions:</strong> {drawerOrg.eventsCount} events,{' '}
                {drawerOrg.competitionsCount} competitions
              </div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerOrg.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerOrg.verification}</strong> • Application:{' '}
                <strong>{drawerOrg.applicationStatus}</strong>
              </div>
              {drawerOrg.suspensionReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Note: {drawerOrg.suspensionReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerOrg.applicationStatus !== 'Approved' && (
                <button
                  type="button"
                  onClick={() => handleApproveOrganiser(drawerOrg)}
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
                  Approve &amp; Verify
                </button>
              )}
              {drawerOrg.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() => setSuspendModal({ orgId: drawerOrg.id, reason: '' })}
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
                  Suspend Organiser
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Organiser Modal */}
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
              maxWidth: '440px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New Organiser</h3>
            {addError && <div style={{ color: '#dc2626', fontSize: '0.82rem' }}>{addError}</div>}
            <input
              type="text"
              placeholder="Organiser Full Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Organisation Name"
              value={newOrgName}
              onChange={(e) => setNewOrgName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="email"
              placeholder="Email Address"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Mobile Number"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as OrganiserType)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Company">Company</option>
              <option value="Individual">Individual</option>
              <option value="School">School</option>
              <option value="Institution">Institution</option>
              <option value="Other">Other</option>
            </select>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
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
                onClick={handleCreateOrganiser}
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
                Create Organiser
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend Organiser</h3>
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
