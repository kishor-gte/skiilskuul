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
  Upload,
  UserPlus,
  Users,
  X,
} from 'lucide-react';

type StudentAccountStatus = 'Active' | 'Pending' | 'Suspended' | 'Inactive';
type StudentVerificationStatus = 'Verified' | 'Pending Verification' | 'Rejected' | 'Not Verified';

interface StudentRecord {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  school: string;
  className: string;
  section: string;
  academicYear: string;
  parentName: string;
  parentRelation: string;
  verification: StudentVerificationStatus;
  accountStatus: StudentAccountStatus;
  registeredAt: string;
  suspensionReason?: string;
}

const INITIAL_STUDENTS: StudentRecord[] = [
  {
    id: 'STU-2001',
    name: 'Aarav Sharma',
    username: 'aarav_sharma',
    email: 'aarav.sharma@dpsblr.edu',
    phone: '+91 98100 11223',
    school: 'Delhi Public School, Bengaluru',
    className: 'XI',
    section: 'A',
    academicYear: '2026–27',
    parentName: 'Vikram Sharma',
    parentRelation: 'Father',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Nov 12, 2026',
  },
  {
    id: 'STU-2002',
    name: 'Diya Patel',
    username: 'diya_patel',
    email: 'diya.patel@greenwood.edu',
    phone: '+91 98220 44556',
    school: 'Greenwood Public School',
    className: 'XII',
    section: 'A',
    academicYear: '2026–27',
    parentName: 'Rajesh Patel',
    parentRelation: 'Father',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Oct 18, 2026',
  },
  {
    id: 'STU-2003',
    name: 'Rohan Verma',
    username: 'rohan_v',
    email: 'rohan.verma@dpsblr.edu',
    school: 'Delhi Public School, Bengaluru',
    className: 'XI',
    section: 'B',
    academicYear: '2026–27',
    parentName: 'Sunita Verma',
    parentRelation: 'Mother',
    verification: 'Not Verified',
    accountStatus: 'Suspended',
    registeredAt: 'Nov 28, 2026',
    suspensionReason: 'Repeated spam links in community discussions.',
  },
  {
    id: 'STU-2004',
    name: 'Ananya Iyer',
    username: 'ananya_iyer',
    email: 'ananya.iyer@greenwood.edu',
    school: 'Greenwood Public School',
    className: 'XII',
    section: 'A',
    academicYear: '2026–27',
    parentName: 'Ramesh Iyer',
    parentRelation: 'Father',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Oct 22, 2026',
  },
  {
    id: 'STU-2005',
    name: 'Kabir Nair',
    username: 'kabir_nair',
    email: 'kabir.nair@dpsblr.edu',
    school: 'Delhi Public School, Bengaluru',
    className: 'X',
    section: 'A',
    academicYear: '2026–27',
    parentName: 'Meera Nair',
    parentRelation: 'Mother',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 22, 2026',
  },
  {
    id: 'STU-2006',
    name: 'Meera Krishnan',
    username: 'meera_k',
    email: 'meera.k@nationalpublic.edu',
    school: 'National Public School',
    className: 'IX',
    section: 'B',
    academicYear: '2026–27',
    parentName: 'Suresh Krishnan',
    parentRelation: 'Father',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 23, 2026',
  },
];

const TABS = [
  'All Students',
  'Active',
  'Pending Approval',
  'Verified',
  'Not Verified',
  'Suspended',
  'Inactive',
  'Recently Registered',
] as const;

export function SuperAdminStudentManagementContent() {
  const [students, setStudents] = useState<StudentRecord[]>(INITIAL_STUDENTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Students');
  const [searchQuery, setSearchQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('All');
  const [classFilter, setClassFilter] = useState('All');
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerStudent, setDrawerStudent] = useState<StudentRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // Add Student Form
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newSchool, setNewSchool] = useState('Delhi Public School, Bengaluru');
  const [newClass, setNewClass] = useState('XI');
  const [newSection, setNewSection] = useState('A');
  const [newParent, setNewParent] = useState('');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ studentId: string; reason: string } | null>(
    null
  );

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'slog-1',
      text: 'Approved student verification for Aarav Sharma (STU-2001)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
    {
      id: 'slog-2',
      text: 'Suspended student rohan_v (STU-2003) for community spam',
      actor: 'Aasif Khan',
      time: '3 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: students.length,
      active: students.filter((s) => s.accountStatus === 'Active').length,
      pending: students.filter((s) => s.accountStatus === 'Pending').length,
      verified: students.filter((s) => s.verification === 'Verified').length,
      suspended: students.filter((s) => s.accountStatus === 'Suspended').length,
      recent: students.filter((s) => s.registeredAt.includes('Dec')).length,
    };
  }, [students]);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesTab =
        activeTab === 'All Students' ||
        (activeTab === 'Active' && s.accountStatus === 'Active') ||
        (activeTab === 'Pending Approval' && s.accountStatus === 'Pending') ||
        (activeTab === 'Verified' && s.verification === 'Verified') ||
        (activeTab === 'Not Verified' && s.verification !== 'Verified') ||
        (activeTab === 'Suspended' && s.accountStatus === 'Suspended') ||
        (activeTab === 'Inactive' && s.accountStatus === 'Inactive') ||
        (activeTab === 'Recently Registered' && s.registeredAt.includes('Dec'));

      const matchesSchool = schoolFilter === 'All' || s.school === schoolFilter;
      const matchesClass = classFilter === 'All' || s.className === classFilter;

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.username.toLowerCase().includes(q) ||
        s.email.toLowerCase().includes(q) ||
        s.id.toLowerCase().includes(q);

      return matchesTab && matchesSchool && matchesClass && matchesSearch;
    });
  }, [students, activeTab, schoolFilter, classFilter, searchQuery]);

  const visibleStudents = filteredStudents.slice(0, pageSize);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `slog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = (list: StudentRecord[]) => {
    const rows = [
      ['Student ID', 'Name', 'Username', 'Email', 'School', 'Class', 'Section', 'Account Status', 'Verification', 'Registered'],
      ...list.map((s) => [
        s.id,
        s.name,
        s.username,
        s.email,
        s.school,
        s.className,
        s.section,
        s.accountStatus,
        s.verification,
        s.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-students-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveStudent = (s: StudentRecord) => {
    setStudents((prev) =>
      prev.map((item) =>
        item.id === s.id
          ? { ...item, accountStatus: 'Active', verification: 'Verified' }
          : item
      )
    );
    addAudit(`Approved & verified student ${s.name} (${s.id})`);
    if (drawerStudent?.id === s.id) {
      setDrawerStudent({ ...s, accountStatus: 'Active', verification: 'Verified' });
    }
  };

  const handleCreateStudent = () => {
    setAddError(null);
    if (!newName.trim() || !newUsername.trim() || !newEmail.trim()) {
      setAddError('Full Name, Username, and Email are required.');
      return;
    }
    if (
      students.some(
        (s) =>
          s.email.toLowerCase() === newEmail.trim().toLowerCase() ||
          s.username.toLowerCase() === newUsername.trim().toLowerCase()
      )
    ) {
      setAddError('A student with this email or username already exists.');
      return;
    }
    const created: StudentRecord = {
      id: `STU-${Math.floor(2010 + Math.random() * 7900)}`,
      name: newName.trim(),
      username: newUsername.trim(),
      email: newEmail.trim(),
      school: newSchool,
      className: newClass,
      section: newSection,
      academicYear: '2026–27',
      parentName: newParent.trim() || 'Parent Pending',
      parentRelation: 'Guardian',
      verification: 'Pending Verification',
      accountStatus: 'Pending',
      registeredAt: 'Dec 23, 2026',
    };
    setStudents((prev) => [created, ...prev]);
    addAudit(`Created student account: ${created.name} (${created.id})`);
    setNewName('');
    setNewUsername('');
    setNewEmail('');
    setNewParent('');
    setShowAddModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setStudents((prev) =>
      prev.map((s) =>
        s.id === suspendModal.studentId
          ? {
              ...s,
              accountStatus: 'Suspended',
              suspensionReason: suspendModal.reason.trim(),
            }
          : s
      )
    );
    addAudit(`Suspended student ${suspendModal.studentId}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerStudent(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Student Management</span>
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
            Student Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage student profiles, academic information, school affiliations, verification and
            account access across Skiilskuul.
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
            Add Student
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
            Import Students
          </button>
          <button
            type="button"
            onClick={() => handleExportCsv(filteredStudents)}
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
            Export Students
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
          { label: 'Total Students', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: GraduationCap },
          { label: 'Active Students', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: Users },
          { label: 'Pending Approvals', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock },
          { label: 'Verified Students', value: stats.verified, bg: '#f0fdfa', color: '#14b8a6', icon: ShieldCheck },
          { label: 'Suspended Students', value: stats.suspended, bg: '#fef2f2', color: '#dc2626', icon: ShieldAlert },
          { label: 'New Registrations', value: stats.recent, bg: '#f5f3ff', color: '#8b5cf6', icon: UserPlus },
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
            placeholder="Search by student name, username, email or student ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>

        <select
          value={schoolFilter}
          onChange={(e) => setSchoolFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Schools</option>
          <option value="Delhi Public School, Bengaluru">Delhi Public School, Bengaluru</option>
          <option value="Greenwood Public School">Greenwood Public School</option>
          <option value="National Public School">National Public School</option>
        </select>

        <select
          value={classFilter}
          onChange={(e) => setClassFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Classes</option>
          <option value="IX">Class IX</option>
          <option value="X">Class X</option>
          <option value="XI">Class XI</option>
          <option value="XII">Class XII</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSearchQuery('');
            setSchoolFilter('All');
            setClassFilter('All');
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
          <strong>{selectedIds.length} student(s) selected</strong>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => {
                setStudents((prev) =>
                  prev.map((s) =>
                    selectedIds.includes(s.id)
                      ? { ...s, accountStatus: 'Active', verification: 'Verified' }
                      : s
                  )
                );
                addAudit(`Bulk approved ${selectedIds.length} student(s)`);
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
                handleExportCsv(students.filter((s) => selectedIds.includes(s.id)))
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

      {/* Students Table */}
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
                  checked={visibleStudents.length > 0 && selectedIds.length === visibleStudents.length}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? visibleStudents.map((s) => s.id) : [])
                  }
                />
              </th>
              <th style={{ padding: '10px 8px' }}>Student</th>
              <th style={{ padding: '10px 8px' }}>Student ID</th>
              <th style={{ padding: '10px 8px' }}>Username</th>
              <th style={{ padding: '10px 8px' }}>Email</th>
              <th style={{ padding: '10px 8px' }}>School</th>
              <th style={{ padding: '10px 8px' }}>Class</th>
              <th style={{ padding: '10px 8px' }}>Verification</th>
              <th style={{ padding: '10px 8px' }}>Account Status</th>
              <th style={{ padding: '10px 8px' }}>Registered</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleStudents.map((s) => (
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
                <td style={{ padding: '10px 8px', color: '#0f766e' }}>@{s.username}</td>
                <td style={{ padding: '10px 8px' }}>{s.email}</td>
                <td style={{ padding: '10px 8px' }}>{s.school}</td>
                <td style={{ padding: '10px 8px' }}>
                  {s.className}-{s.section}
                </td>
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
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{s.registeredAt}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setDrawerStudent(s)}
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
                        onClick={() => handleApproveStudent(s)}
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
            Showing {visibleStudents.length} of {filteredStudents.length} matching students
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

      {/* Recent Student Management Activity */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          padding: '16px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
          Recent Student Management Activity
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

      {/* Student Profile Drawer */}
      {drawerStudent && (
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
                Student Profile Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerStudent(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerStudent.name}
              </div>
              <div>@{drawerStudent.username} • {drawerStudent.id}</div>
              <div>{drawerStudent.email}</div>
              <div style={{ marginTop: '6px' }}>
                <strong>School:</strong> {drawerStudent.school} ({drawerStudent.className}-
                {drawerStudent.section}, {drawerStudent.academicYear})
              </div>
              <div>
                <strong>Parent / Guardian:</strong> {drawerStudent.parentName} (
                {drawerStudent.parentRelation})
              </div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerStudent.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerStudent.verification}</strong>
              </div>
              {drawerStudent.suspensionReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Suspension Reason: {drawerStudent.suspensionReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerStudent.accountStatus !== 'Active' && (
                <button
                  type="button"
                  onClick={() => handleApproveStudent(drawerStudent)}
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
                  Approve / Activate
                </button>
              )}
              {drawerStudent.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() =>
                    setSuspendModal({ studentId: drawerStudent.id, reason: '' })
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
                  Suspend Student
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Student Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New Student</h3>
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
              value={newSchool}
              onChange={(e) => setNewSchool(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Delhi Public School, Bengaluru">Delhi Public School, Bengaluru</option>
              <option value="Greenwood Public School">Greenwood Public School</option>
              <option value="National Public School">National Public School</option>
            </select>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newClass}
                onChange={(e) => setNewClass(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="IX">Class IX</option>
                <option value="X">Class X</option>
                <option value="XI">Class XI</option>
                <option value="XII">Class XII</option>
              </select>
              <input
                type="text"
                placeholder="Section"
                value={newSection}
                onChange={(e) => setNewSection(e.target.value)}
                style={{ width: '90px', padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>
            <input
              type="text"
              placeholder="Parent / Guardian Name"
              value={newParent}
              onChange={(e) => setNewParent(e.target.value)}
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
                onClick={handleCreateStudent}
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
                Create Student
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Students Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Import Students</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
              Upload a CSV file matching the Skiilskuul student template.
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend Student</h3>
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
