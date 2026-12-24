import { useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Upload,
  X,
  XCircle,
} from 'lucide-react';

type SchoolAccountStatus = 'Active' | 'Pending' | 'Suspended' | 'Inactive';
type SchoolVerificationStatus =
  | 'Verified'
  | 'Pending Verification'
  | 'Rejected'
  | 'Requires More Information'
  | 'Not Verified';

interface SchoolRecord {
  id: string;
  name: string;
  registrationNumber: string;
  schoolType: 'Public / Government' | 'Private' | 'International' | 'Other';
  board: 'CBSE' | 'ICSE' | 'State Board' | 'IB' | 'Other';
  city: string;
  state: string;
  principalName: string;
  officialEmail: string;
  studentsCount: number;
  teachersCount: number;
  verification: SchoolVerificationStatus;
  accountStatus: SchoolAccountStatus;
  registeredAt: string;
  suspensionReason?: string;
}

const INITIAL_SCHOOLS: SchoolRecord[] = [
  {
    id: 'SCH-4001',
    name: 'Delhi Public School, Bengaluru',
    registrationNumber: 'KA-CBSE-2012-084',
    schoolType: 'Private',
    board: 'CBSE',
    city: 'Bengaluru',
    state: 'Karnataka',
    principalName: 'Dr. Meenakshi Rao',
    officialEmail: 'admin@dpsblr.edu',
    studentsCount: 1420,
    teachersCount: 86,
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Aug 10, 2026',
  },
  {
    id: 'SCH-4002',
    name: 'Greenwood Public School',
    registrationNumber: 'KA-ICSE-2015-119',
    schoolType: 'Private',
    board: 'ICSE',
    city: 'Bengaluru',
    state: 'Karnataka',
    principalName: 'Mr. Suresh Iyer',
    officialEmail: 'contact@greenwood.edu',
    studentsCount: 980,
    teachersCount: 62,
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Dec 23, 2026',
  },
  {
    id: 'SCH-4003',
    name: 'National Public School',
    registrationNumber: 'KA-CBSE-2018-204',
    schoolType: 'Private',
    board: 'CBSE',
    city: 'Mysuru',
    state: 'Karnataka',
    principalName: 'Ms. Anjali Nair',
    officialEmail: 'office@nationalpublic.edu',
    studentsCount: 740,
    teachersCount: 48,
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 21, 2026',
  },
  {
    id: 'SCH-4004',
    name: 'Kendriya Vidyalaya Hebbal',
    registrationNumber: 'KA-GOV-2008-012',
    schoolType: 'Public / Government',
    board: 'CBSE',
    city: 'Bengaluru',
    state: 'Karnataka',
    principalName: 'Mr. R. K. Verma',
    officialEmail: 'kvhebbal@gov.in',
    studentsCount: 1120,
    teachersCount: 54,
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Sep 05, 2026',
  },
  {
    id: 'SCH-4005',
    name: 'Oakridge International Academy',
    registrationNumber: 'KA-IB-2020-331',
    schoolType: 'International',
    board: 'IB',
    city: 'Bengaluru',
    state: 'Karnataka',
    principalName: 'Dr. Elena Brooks',
    officialEmail: 'admissions@oakridge.edu',
    studentsCount: 0,
    teachersCount: 0,
    verification: 'Rejected',
    accountStatus: 'Inactive',
    registeredAt: 'Nov 19, 2026',
    suspensionReason: 'Incomplete board affiliation certificate.',
  },
];

const TABS = [
  'All Schools',
  'Active Schools',
  'Pending Approval',
  'Verified Schools',
  'Pending Verification',
  'Rejected',
  'Suspended',
  'Inactive',
] as const;

export function SuperAdminSchoolManagementContent() {
  const [schools, setSchools] = useState<SchoolRecord[]>(INITIAL_SCHOOLS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Schools');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  const [boardFilter, setBoardFilter] = useState('All');
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerSchool, setDrawerSchool] = useState<SchoolRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // Add School Form
  const [newName, setNewName] = useState('');
  const [newRegNo, setNewRegNo] = useState('');
  const [newType, setNewType] = useState<SchoolRecord['schoolType']>('Private');
  const [newBoard, setNewBoard] = useState<SchoolRecord['board']>('CBSE');
  const [newCity, setNewCity] = useState('Bengaluru');
  const [newState, setNewState] = useState('Karnataka');
  const [newEmail, setNewEmail] = useState('');
  const [newPrincipal, setNewPrincipal] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ schoolId: string; reason: string } | null>(
    null
  );

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'schlog-1',
      text: 'New school registered: Greenwood Public School (SCH-4002)',
      actor: 'Aasif Khan',
      time: '10 mins ago',
    },
    {
      id: 'schlog-2',
      text: 'Verified school: Delhi Public School, Bengaluru (SCH-4001)',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: schools.length,
      verified: schools.filter((s) => s.verification === 'Verified').length,
      pending: schools.filter((s) => s.accountStatus === 'Pending').length,
      active: schools.filter((s) => s.accountStatus === 'Active').length,
      rejected: schools.filter((s) => s.verification === 'Rejected').length,
      recent: schools.filter((s) => s.registeredAt.includes('Dec')).length,
    };
  }, [schools]);

  const filteredSchools = useMemo(() => {
    return schools.filter((s) => {
      const matchesTab =
        activeTab === 'All Schools' ||
        (activeTab === 'Active Schools' && s.accountStatus === 'Active') ||
        (activeTab === 'Pending Approval' && s.accountStatus === 'Pending') ||
        (activeTab === 'Verified Schools' && s.verification === 'Verified') ||
        (activeTab === 'Pending Verification' && s.verification === 'Pending Verification') ||
        (activeTab === 'Rejected' && s.verification === 'Rejected') ||
        (activeTab === 'Suspended' && s.accountStatus === 'Suspended') ||
        (activeTab === 'Inactive' && s.accountStatus === 'Inactive');

      const matchesType = typeFilter === 'All' || s.schoolType === typeFilter;
      const matchesBoard = boardFilter === 'All' || s.board === boardFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q) ||
        s.registrationNumber.toLowerCase().includes(q) ||
        s.officialEmail.toLowerCase().includes(q) ||
        s.city.toLowerCase().includes(q);

      return matchesTab && matchesType && matchesBoard && matchesSearch;
    });
  }, [schools, activeTab, typeFilter, boardFilter, searchQuery]);

  const visibleSchools = filteredSchools.slice(0, pageSize);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `schlog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = (list: SchoolRecord[]) => {
    const rows = [
      ['School ID', 'School Name', 'Registration Number', 'Type', 'Board', 'Location', 'Students', 'Teachers', 'Verification', 'Status', 'Registered'],
      ...list.map((s) => [
        s.id,
        s.name,
        s.registrationNumber,
        s.schoolType,
        s.board,
        `${s.city}, ${s.state}`,
        String(s.studentsCount),
        String(s.teachersCount),
        s.verification,
        s.accountStatus,
        s.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-schools-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveSchool = (s: SchoolRecord) => {
    setSchools((prev) =>
      prev.map((item) =>
        item.id === s.id
          ? { ...item, accountStatus: 'Active', verification: 'Verified' }
          : item
      )
    );
    addAudit(`Approved & verified school: ${s.name} (${s.id})`);
    if (drawerSchool?.id === s.id) {
      setDrawerSchool({ ...s, accountStatus: 'Active', verification: 'Verified' });
    }
  };

  const handleCreateSchool = () => {
    setAddError(null);
    if (!newName.trim() || !newRegNo.trim() || !newEmail.trim()) {
      setAddError('School Name, Registration Number, and Official Email are required.');
      return;
    }
    if (
      schools.some(
        (s) =>
          s.registrationNumber.toLowerCase() === newRegNo.trim().toLowerCase() ||
          s.officialEmail.toLowerCase() === newEmail.trim().toLowerCase()
      )
    ) {
      setAddError('A school with this registration number or official email already exists.');
      return;
    }
    const created: SchoolRecord = {
      id: `SCH-${Math.floor(4010 + Math.random() * 5900)}`,
      name: newName.trim(),
      registrationNumber: newRegNo.trim(),
      schoolType: newType,
      board: newBoard,
      city: newCity.trim() || 'Bengaluru',
      state: newState.trim() || 'Karnataka',
      principalName: newPrincipal.trim() || 'Principal Pending',
      officialEmail: newEmail.trim(),
      studentsCount: 0,
      teachersCount: 0,
      verification: 'Pending Verification',
      accountStatus: 'Pending',
      registeredAt: 'Dec 23, 2026',
    };
    setSchools((prev) => [created, ...prev]);
    addAudit(`Registered new school: ${created.name} (${created.id})`);
    setNewName('');
    setNewRegNo('');
    setNewEmail('');
    setNewPrincipal('');
    setShowAddModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setSchools((prev) =>
      prev.map((s) =>
        s.id === suspendModal.schoolId
          ? {
              ...s,
              accountStatus: 'Suspended',
              suspensionReason: suspendModal.reason.trim(),
            }
          : s
      )
    );
    addAudit(`Suspended school ${suspendModal.schoolId}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerSchool(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>School Management</span>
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
            School Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Register, verify, approve and manage schools across the Skiilskuul platform.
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
            Add School
          </button>
          <button
            type="button"
            onClick={() => setShowImportModal(true)}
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
            <Upload size={15} />
            Import Schools
          </button>
          <button
            type="button"
            onClick={() => handleExportCsv(filteredSchools)}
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
            Export Schools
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
          { label: 'Total Schools', value: stats.total, bg: '#f5f3ff', color: '#8b5cf6', icon: Building2 },
          { label: 'Verified Schools', value: stats.verified, bg: '#f0fdfa', color: '#14b8a6', icon: ShieldCheck },
          { label: 'Pending Approval', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock },
          { label: 'Active Schools', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2 },
          { label: 'Rejected Applications', value: stats.rejected, bg: '#fef2f2', color: '#dc2626', icon: XCircle },
          { label: 'New Registrations', value: stats.recent, bg: '#eff6ff', color: '#3b82f6', icon: Building2 },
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
            placeholder="Search by school name, school ID, email or registration number..."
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
          <option value="All">All School Types</option>
          <option value="Public / Government">Public / Government</option>
          <option value="Private">Private</option>
          <option value="International">International</option>
          <option value="Other">Other</option>
        </select>

        <select
          value={boardFilter}
          onChange={(e) => setBoardFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Boards</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="State Board">State Board</option>
          <option value="IB">IB</option>
          <option value="Other">Other</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSearchQuery('');
            setTypeFilter('All');
            setBoardFilter('All');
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

      {/* Bulk Actions */}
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
            fontSize: '0.84rem',
          }}
        >
          <strong>{selectedIds.length} school(s) selected</strong>
          <button
            type="button"
            onClick={() =>
              handleExportCsv(schools.filter((s) => selectedIds.includes(s.id)))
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
      )}

      {/* Schools Table */}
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
                  checked={visibleSchools.length > 0 && selectedIds.length === visibleSchools.length}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? visibleSchools.map((s) => s.id) : [])
                  }
                />
              </th>
              <th style={{ padding: '10px 8px' }}>School</th>
              <th style={{ padding: '10px 8px' }}>School ID</th>
              <th style={{ padding: '10px 8px' }}>Reg. Number</th>
              <th style={{ padding: '10px 8px' }}>Type</th>
              <th style={{ padding: '10px 8px' }}>Board</th>
              <th style={{ padding: '10px 8px' }}>Location</th>
              <th style={{ padding: '10px 8px' }}>Students</th>
              <th style={{ padding: '10px 8px' }}>Teachers</th>
              <th style={{ padding: '10px 8px' }}>Verification</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleSchools.map((s) => (
              <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(s.id)}
                    onChange={() =>
                      setSelectedIds((prev) =>
                        prev.includes(s.id) ? prev.filter((i) => i !== s.id) : [...prev, s.id]
                      )
                    }
                  />
                </td>
                <td style={{ padding: '10px 8px', fontWeight: 600, color: '#0f172a' }}>{s.name}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{s.id}</td>
                <td style={{ padding: '10px 8px', color: '#0f766e' }}>{s.registrationNumber}</td>
                <td style={{ padding: '10px 8px' }}>{s.schoolType}</td>
                <td style={{ padding: '10px 8px' }}>{s.board}</td>
                <td style={{ padding: '10px 8px' }}>
                  {s.city}, {s.state}
                </td>
                <td style={{ padding: '10px 8px' }}>{s.studentsCount}</td>
                <td style={{ padding: '10px 8px' }}>{s.teachersCount}</td>
                <td style={{ padding: '10px 8px' }}>{s.verification}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background:
                        s.accountStatus === 'Active'
                          ? '#dcfce7'
                          : s.accountStatus === 'Pending'
                            ? '#fef3c7'
                            : '#fee2e2',
                      color:
                        s.accountStatus === 'Active'
                          ? '#166534'
                          : s.accountStatus === 'Pending'
                            ? '#92400e'
                            : '#991b1b',
                    }}
                  >
                    {s.accountStatus}
                  </span>
                </td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setDrawerSchool(s)}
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
                    {s.accountStatus === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => handleApproveSchool(s)}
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
            Showing {visibleSchools.length} of {filteredSchools.length} matching schools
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

      {/* Recent School Management Activity */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          padding: '16px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
          Recent School Management Activity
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

      {/* School Profile Drawer */}
      {drawerSchool && (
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
                School Details Profile
              </h3>
              <button
                type="button"
                onClick={() => setDrawerSchool(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerSchool.name}
              </div>
              <div>{drawerSchool.id} • Reg: {drawerSchool.registrationNumber}</div>
              <div>{drawerSchool.schoolType} • {drawerSchool.board}</div>
              <div>{drawerSchool.city}, {drawerSchool.state}</div>
              <div style={{ marginTop: '6px' }}>
                <strong>Principal:</strong> {drawerSchool.principalName}
              </div>
              <div>
                <strong>Official Email:</strong> {drawerSchool.officialEmail}
              </div>
              <div>
                <strong>Associated Users:</strong> {drawerSchool.studentsCount} students,{' '}
                {drawerSchool.teachersCount} teachers
              </div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerSchool.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerSchool.verification}</strong>
              </div>
              {drawerSchool.suspensionReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Note: {drawerSchool.suspensionReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerSchool.accountStatus !== 'Active' && (
                <button
                  type="button"
                  onClick={() => handleApproveSchool(drawerSchool)}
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
                  Approve / Verify School
                </button>
              )}
              {drawerSchool.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() =>
                    setSuspendModal({ schoolId: drawerSchool.id, reason: '' })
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
                  Suspend School
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add School Modal */}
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
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New School</h3>
            {addError && <div style={{ color: '#dc2626', fontSize: '0.82rem' }}>{addError}</div>}
            <input
              type="text"
              placeholder="School Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Registration Number"
              value={newRegNo}
              onChange={(e) => setNewRegNo(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as SchoolRecord['schoolType'])}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Private">Private</option>
                <option value="Public / Government">Public / Government</option>
                <option value="International">International</option>
                <option value="Other">Other</option>
              </select>
              <select
                value={newBoard}
                onChange={(e) => setNewBoard(e.target.value as SchoolRecord['board'])}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="CBSE">CBSE</option>
                <option value="ICSE">ICSE</option>
                <option value="State Board">State Board</option>
                <option value="IB">IB</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="City"
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="text"
                placeholder="State"
                value={newState}
                onChange={(e) => setNewState(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>
            <input
              type="email"
              placeholder="Official Email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Principal Name"
              value={newPrincipal}
              onChange={(e) => setNewPrincipal(e.target.value)}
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
                onClick={handleCreateSchool}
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
                Submit School
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Schools Modal */}
      {showImportModal && (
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
              gap: '12px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Import Schools</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
              Upload a CSV file matching the Skiilskuul school registration template.
            </p>
            <input type="file" accept=".csv" />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setShowImportModal(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Close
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend School</h3>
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
