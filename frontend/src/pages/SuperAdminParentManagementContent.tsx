import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck,
  Link2,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';

type ParentAccountStatus = 'Active' | 'Suspended' | 'Inactive';
type ParentVerificationStatus = 'Verified' | 'Pending' | 'Rejected';
type ConsentStatus = 'Approved' | 'Pending' | 'Rejected' | 'Revoked';

interface LinkedChild {
  studentId: string;
  studentName: string;
  classGrade: string;
  school: string;
  relationship: 'Father' | 'Mother' | 'Guardian' | 'Other';
  consentStatus: ConsentStatus;
}

interface ParentRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  cityState: string;
  verification: ParentVerificationStatus;
  consentStatus: ConsentStatus;
  accountStatus: ParentAccountStatus;
  registeredAt: string;
  children: LinkedChild[];
  suspensionReason?: string;
}

const INITIAL_PARENTS: ParentRecord[] = [
  {
    id: 'PAR-5001',
    name: 'Vikram Sharma',
    email: 'vikram.sharma@gmail.com',
    phone: '+91 98100 55443',
    cityState: 'Bengaluru, Karnataka',
    verification: 'Verified',
    consentStatus: 'Approved',
    accountStatus: 'Active',
    registeredAt: 'Nov 12, 2026',
    children: [
      {
        studentId: 'STU-2001',
        studentName: 'Aarav Sharma',
        classGrade: 'XI-A',
        school: 'Delhi Public School, Bengaluru',
        relationship: 'Father',
        consentStatus: 'Approved',
      },
    ],
  },
  {
    id: 'PAR-5002',
    name: 'Rajesh Patel',
    email: 'rajesh.patel@gmail.com',
    phone: '+91 98220 77889',
    cityState: 'Bengaluru, Karnataka',
    verification: 'Pending',
    consentStatus: 'Pending',
    accountStatus: 'Active',
    registeredAt: 'Dec 21, 2026',
    children: [
      {
        studentId: 'STU-2002',
        studentName: 'Diya Patel',
        classGrade: 'XII-A',
        school: 'Greenwood Public School',
        relationship: 'Father',
        consentStatus: 'Pending',
      },
    ],
  },
  {
    id: 'PAR-5003',
    name: 'Meera Nair',
    email: 'meera.nair@yahoo.com',
    phone: '+91 98450 99112',
    cityState: 'Bengaluru, Karnataka',
    verification: 'Verified',
    consentStatus: 'Approved',
    accountStatus: 'Active',
    registeredAt: 'Dec 22, 2026',
    children: [
      {
        studentId: 'STU-2005',
        studentName: 'Kabir Nair',
        classGrade: 'X-A',
        school: 'Delhi Public School, Bengaluru',
        relationship: 'Mother',
        consentStatus: 'Approved',
      },
    ],
  },
  {
    id: 'PAR-5004',
    name: 'Sunita Verma',
    email: 'sunita.verma@gmail.com',
    phone: '+91 99001 22334',
    cityState: 'Bengaluru, Karnataka',
    verification: 'Rejected',
    consentStatus: 'Revoked',
    accountStatus: 'Suspended',
    registeredAt: 'Nov 28, 2026',
    children: [
      {
        studentId: 'STU-2003',
        studentName: 'Rohan Verma',
        classGrade: 'XI-B',
        school: 'Delhi Public School, Bengaluru',
        relationship: 'Mother',
        consentStatus: 'Revoked',
      },
    ],
    suspensionReason: 'Consent revoked and identity verification incomplete.',
  },
];

type ModuleTab =
  | 'Parent Accounts'
  | 'Parent–Student Relationships'
  | 'Consent Management'
  | 'Activity History';

export function SuperAdminParentManagementContent() {
  const [parents, setParents] = useState<ParentRecord[]>(INITIAL_PARENTS);
  const [activeTab, setActiveTab] = useState<ModuleTab>('Parent Accounts');
  const [searchQuery, setSearchQuery] = useState('');
  const [consentFilter, setConsentFilter] = useState('All');
  const [verifFilter, setVerifFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerParent, setDrawerParent] = useState<ParentRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add Parent Form
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCity, setNewCity] = useState('Bengaluru, Karnataka');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ parentId: string; reason: string } | null>(
    null
  );

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'plog-1',
      text: 'Approved parent verification for Vikram Sharma (PAR-5001)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
    {
      id: 'plog-2',
      text: 'Consent revoked by Sunita Verma (PAR-5004) for STU-2003',
      actor: 'System',
      time: '3 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: parents.length,
      verified: parents.filter((p) => p.verification === 'Verified').length,
      pendingVerif: parents.filter((p) => p.verification === 'Pending').length,
      active: parents.filter((p) => p.accountStatus === 'Active').length,
      linked: parents.filter((p) => p.children.length > 0).length,
      pendingConsent: parents.filter((p) => p.consentStatus === 'Pending').length,
    };
  }, [parents]);

  const filteredParents = useMemo(() => {
    return parents.filter((p) => {
      const matchesConsent = consentFilter === 'All' || p.consentStatus === consentFilter;
      const matchesVerif = verifFilter === 'All' || p.verification === verifFilter;
      const matchesStatus = statusFilter === 'All' || p.accountStatus === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.email.toLowerCase().includes(q) ||
        p.phone.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      return matchesConsent && matchesVerif && matchesStatus && matchesSearch;
    });
  }, [parents, consentFilter, verifFilter, statusFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `plog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Parent ID', 'Name', 'Email', 'Phone', 'Linked Children', 'Consent Status', 'Verification', 'Account Status', 'Registered'],
      ...filteredParents.map((p) => [
        p.id,
        p.name,
        p.email,
        p.phone,
        String(p.children.length),
        p.consentStatus,
        p.verification,
        p.accountStatus,
        p.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-parents-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleVerifyParent = (p: ParentRecord) => {
    setParents((prev) =>
      prev.map((item) =>
        item.id === p.id
          ? { ...item, verification: 'Verified', accountStatus: 'Active' }
          : item
      )
    );
    addAudit(`Verified parent account: ${p.name} (${p.id})`);
    if (drawerParent?.id === p.id) {
      setDrawerParent({ ...p, verification: 'Verified', accountStatus: 'Active' });
    }
  };

  const handleCreateParent = () => {
    setAddError(null);
    if (!newName.trim() || !newEmail.trim() || !newPhone.trim()) {
      setAddError('Full Name, Email, and Mobile Number are required.');
      return;
    }
    if (parents.some((p) => p.email.toLowerCase() === newEmail.trim().toLowerCase())) {
      setAddError('A parent with this email already exists.');
      return;
    }
    const created: ParentRecord = {
      id: `PAR-${Math.floor(5010 + Math.random() * 4900)}`,
      name: newName.trim(),
      email: newEmail.trim(),
      phone: newPhone.trim(),
      cityState: newCity.trim() || 'Bengaluru, Karnataka',
      verification: 'Pending',
      consentStatus: 'Pending',
      accountStatus: 'Active',
      registeredAt: 'Dec 23, 2026',
      children: [],
    };
    setParents((prev) => [created, ...prev]);
    addAudit(`Registered new parent: ${created.name} (${created.id})`);
    setNewName('');
    setNewEmail('');
    setNewPhone('');
    setShowAddModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setParents((prev) =>
      prev.map((p) =>
        p.id === suspendModal.parentId
          ? {
              ...p,
              accountStatus: 'Suspended',
              suspensionReason: suspendModal.reason.trim(),
            }
          : p
      )
    );
    addAudit(`Suspended parent ${suspendModal.parentId}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerParent(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Parent Management</span>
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
            Parent Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage parent accounts, student relationships, and parental consent across the
            Skiilskuul platform.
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
            Add Parent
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
          {
            label: 'Total Parents',
            value: stats.total,
            bg: '#eff6ff',
            color: '#3b82f6',
            icon: Users,
            onClick: () => {
              setConsentFilter('All');
              setVerifFilter('All');
              setStatusFilter('All');
            },
          },
          {
            label: 'Verified Parents',
            value: stats.verified,
            bg: '#f0fdfa',
            color: '#14b8a6',
            icon: ShieldCheck,
            onClick: () => setVerifFilter('Verified'),
          },
          {
            label: 'Pending Verification',
            value: stats.pendingVerif,
            bg: '#fefce8',
            color: '#ca8a04',
            icon: Clock,
            onClick: () => setVerifFilter('Pending'),
          },
          {
            label: 'Active Parents',
            value: stats.active,
            bg: '#ecfdf5',
            color: '#10b981',
            icon: CheckCircle2,
            onClick: () => setStatusFilter('Active'),
          },
          {
            label: 'Linked Parents',
            value: stats.linked,
            bg: '#f5f3ff',
            color: '#8b5cf6',
            icon: Link2,
            onClick: () => setActiveTab('Parent–Student Relationships'),
          },
          {
            label: 'Pending Consent',
            value: stats.pendingConsent,
            bg: '#fff7ed',
            color: '#f59e0b',
            icon: FileCheck,
            onClick: () => setConsentFilter('Pending'),
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={card.onClick}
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
            'Parent Accounts',
            'Parent–Student Relationships',
            'Consent Management',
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

      {activeTab === 'Parent Accounts' && (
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
                placeholder="Search by parent name, email, phone number or parent ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={consentFilter}
              onChange={(e) => setConsentFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Consent</option>
              <option value="Approved">Approved</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
              <option value="Revoked">Revoked</option>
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
                setConsentFilter('All');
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
                  <th style={{ padding: '10px 12px' }}>Parent ID</th>
                  <th style={{ padding: '10px 8px' }}>Parent Name</th>
                  <th style={{ padding: '10px 8px' }}>Email</th>
                  <th style={{ padding: '10px 8px' }}>Phone Number</th>
                  <th style={{ padding: '10px 8px' }}>Linked Children</th>
                  <th style={{ padding: '10px 8px' }}>Consent Status</th>
                  <th style={{ padding: '10px 8px' }}>Verification</th>
                  <th style={{ padding: '10px 8px' }}>Account Status</th>
                  <th style={{ padding: '10px 8px' }}>Registered</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredParents.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{p.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600, color: '#0f172a' }}>{p.name}</td>
                    <td style={{ padding: '10px 8px' }}>{p.email}</td>
                    <td style={{ padding: '10px 8px' }}>{p.phone}</td>
                    <td style={{ padding: '10px 8px' }}>{p.children.length}</td>
                    <td style={{ padding: '10px 8px' }}>{p.consentStatus}</td>
                    <td style={{ padding: '10px 8px' }}>{p.verification}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            p.accountStatus === 'Active' ? '#dcfce7' : '#fee2e2',
                          color: p.accountStatus === 'Active' ? '#166534' : '#991b1b',
                        }}
                      >
                        {p.accountStatus}
                      </span>
                    </td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{p.registeredAt}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerParent(p)}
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
                        {p.verification === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleVerifyParent(p)}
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
                            Verify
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

      {activeTab === 'Parent–Student Relationships' && (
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
                <th style={{ padding: '10px 12px' }}>Parent</th>
                <th style={{ padding: '10px 8px' }}>Student</th>
                <th style={{ padding: '10px 8px' }}>School</th>
                <th style={{ padding: '10px 8px' }}>Class</th>
                <th style={{ padding: '10px 8px' }}>Relationship</th>
                <th style={{ padding: '10px 12px' }}>Consent Status</th>
              </tr>
            </thead>
            <tbody>
              {parents.flatMap((p) =>
                p.children.map((c) => (
                  <tr key={`${p.id}-${c.studentId}`} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>
                      {p.name} ({p.id})
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      {c.studentName} ({c.studentId})
                    </td>
                    <td style={{ padding: '10px 8px' }}>{c.school}</td>
                    <td style={{ padding: '10px 8px' }}>{c.classGrade}</td>
                    <td style={{ padding: '10px 8px' }}>{c.relationship}</td>
                    <td style={{ padding: '10px 12px' }}>{c.consentStatus}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'Consent Management' && (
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
                <th style={{ padding: '10px 12px' }}>Parent Name</th>
                <th style={{ padding: '10px 8px' }}>Student</th>
                <th style={{ padding: '10px 8px' }}>Consent Type</th>
                <th style={{ padding: '10px 8px' }}>Status</th>
                <th style={{ padding: '10px 12px' }}>Submitted Date</th>
              </tr>
            </thead>
            <tbody>
              {parents.flatMap((p) =>
                p.children.map((c) => (
                  <tr key={`con-${p.id}-${c.studentId}`} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>{p.name}</td>
                    <td style={{ padding: '10px 8px' }}>{c.studentName}</td>
                    <td style={{ padding: '10px 8px' }}>Platform &amp; Learning Participation</td>
                    <td style={{ padding: '10px 8px' }}>{c.consentStatus}</td>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{p.registeredAt}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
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
            Parent Management Activity History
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

      {/* Parent Details Drawer */}
      {drawerParent && (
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
                Parent Profile Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerParent(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerParent.name}
              </div>
              <div>{drawerParent.id} • {drawerParent.cityState}</div>
              <div>{drawerParent.email} • {drawerParent.phone}</div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerParent.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerParent.verification}</strong> • Consent:{' '}
                <strong>{drawerParent.consentStatus}</strong>
              </div>
            </div>

            <div>
              <div style={{ fontWeight: 700, fontSize: '0.88rem', marginBottom: '6px' }}>
                Linked Children ({drawerParent.children.length})
              </div>
              {drawerParent.children.map((c) => (
                <div
                  key={c.studentId}
                  style={{
                    background: '#f8fafc',
                    padding: '10px',
                    borderRadius: '10px',
                    fontSize: '0.82rem',
                    marginBottom: '6px',
                  }}
                >
                  <strong>{c.studentName}</strong> ({c.studentId}) — {c.relationship}
                  <div style={{ color: '#64748b' }}>
                    {c.school} ({c.classGrade}) • Consent: {c.consentStatus}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerParent.verification !== 'Verified' && (
                <button
                  type="button"
                  onClick={() => handleVerifyParent(drawerParent)}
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
                  Approve Verification
                </button>
              )}
              {drawerParent.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() =>
                    setSuspendModal({ parentId: drawerParent.id, reason: '' })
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
                  Suspend Parent
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Parent Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New Parent</h3>
            {addError && <div style={{ color: '#dc2626', fontSize: '0.82rem' }}>{addError}</div>}
            <input
              type="text"
              placeholder="Full Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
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
            <input
              type="text"
              placeholder="City, State"
              value={newCity}
              onChange={(e) => setNewCity(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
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
                onClick={handleCreateParent}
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
                Save Parent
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend Parent</h3>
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
