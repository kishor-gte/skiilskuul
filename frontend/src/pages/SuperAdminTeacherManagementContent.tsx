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
  UserCheck,
  Users,
  X,
} from 'lucide-react';

type TeacherAccountStatus = 'Active' | 'Pending' | 'Suspended' | 'Inactive';
type TeacherVerificationStatus =
  | 'Verified'
  | 'Pending Verification'
  | 'Rejected'
  | 'Requires More Information'
  | 'Not Verified';

interface TeacherRecord {
  id: string;
  name: string;
  username: string;
  email: string;
  phone?: string;
  qualification: string;
  subjects: string;
  experience: string;
  school: string;
  verification: TeacherVerificationStatus;
  accountStatus: TeacherAccountStatus;
  registeredAt: string;
  suspensionReason?: string;
}

const INITIAL_TEACHERS: TeacherRecord[] = [
  {
    id: 'TCH-3001',
    name: 'Ms. Priya Sharma',
    username: 'priya_sharma',
    email: 'priya.sharma@skiilskuul.edu',
    phone: '+91 98765 43210',
    qualification: 'M.Sc. Physics, B.Ed.',
    subjects: 'Physics, Computer Science',
    experience: '8 Years',
    school: 'Delhi Public School, Bengaluru',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Oct 04, 2026',
  },
  {
    id: 'TCH-3002',
    name: 'Mr. Arvind Rao',
    username: 'arvind_rao',
    email: 'arvind.rao@greenwood.edu',
    phone: '+91 98450 22334',
    qualification: 'M.Sc. Mathematics',
    subjects: 'Mathematics',
    experience: '6 Years',
    school: 'Greenwood Public School',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 22, 2026',
  },
  {
    id: 'TCH-3003',
    name: 'Dr. Kavita Menon',
    username: 'kavita_menon',
    email: 'kavita.menon@nationalpublic.edu',
    qualification: 'Ph.D. Chemistry',
    subjects: 'Chemistry, Science',
    experience: '12 Years',
    school: 'National Public School',
    verification: 'Verified',
    accountStatus: 'Active',
    registeredAt: 'Sep 14, 2026',
  },
  {
    id: 'TCH-3004',
    name: 'Mr. Rajesh Nair',
    username: 'rajesh_nair',
    email: 'rajesh.nair@dpsblr.edu',
    qualification: 'B.Tech. Computer Science',
    subjects: 'Computer Science',
    experience: '4 Years',
    school: 'Delhi Public School, Bengaluru',
    verification: 'Rejected',
    accountStatus: 'Suspended',
    registeredAt: 'Nov 09, 2026',
    suspensionReason: 'Unverified qualification certificate.',
  },
  {
    id: 'TCH-3005',
    name: 'Ms. Sunita Kapoor',
    username: 'sunita_kapoor',
    email: 'sunita.kapoor@greenwood.edu',
    qualification: 'M.A. English, B.Ed.',
    subjects: 'English Literature',
    experience: '9 Years',
    school: 'Greenwood Public School',
    verification: 'Pending Verification',
    accountStatus: 'Pending',
    registeredAt: 'Dec 23, 2026',
  },
];

const TABS = [
  'All Teachers',
  'Active',
  'Pending Approval',
  'Verified',
  'Pending Verification',
  'Rejected',
  'Suspended',
  'Inactive',
] as const;

export function SuperAdminTeacherManagementContent() {
  const [teachers, setTeachers] = useState<TeacherRecord[]>(INITIAL_TEACHERS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Teachers');
  const [searchQuery, setSearchQuery] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('All');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [pageSize, setPageSize] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [drawerTeacher, setDrawerTeacher] = useState<TeacherRecord | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showImportModal, setShowImportModal] = useState(false);

  // Add Teacher Form
  const [newName, setNewName] = useState('');
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newQual, setNewQual] = useState('');
  const [newSubjects, setNewSubjects] = useState('');
  const [newSchool, setNewSchool] = useState('Delhi Public School, Bengaluru');
  const [addError, setAddError] = useState<string | null>(null);

  // Suspend modal
  const [suspendModal, setSuspendModal] = useState<{ teacherId: string; reason: string } | null>(
    null
  );

  // Audit logs
  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'tlog-1',
      text: 'Approved teacher verification for Ms. Priya Sharma (TCH-3001)',
      actor: 'Aasif Khan',
      time: '32 mins ago',
    },
    {
      id: 'tlog-2',
      text: 'Suspended teacher rajesh_nair (TCH-3004) pending qualification review',
      actor: 'Aasif Khan',
      time: '4 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    const schools = new Set(teachers.map((t) => t.school));
    return {
      total: teachers.length,
      active: teachers.filter((t) => t.accountStatus === 'Active').length,
      pending: teachers.filter((t) => t.accountStatus === 'Pending').length,
      verified: teachers.filter((t) => t.verification === 'Verified').length,
      suspended: teachers.filter((t) => t.accountStatus === 'Suspended').length,
      schools: schools.size,
    };
  }, [teachers]);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((t) => {
      const matchesTab =
        activeTab === 'All Teachers' ||
        (activeTab === 'Active' && t.accountStatus === 'Active') ||
        (activeTab === 'Pending Approval' && t.accountStatus === 'Pending') ||
        (activeTab === 'Verified' && t.verification === 'Verified') ||
        (activeTab === 'Pending Verification' && t.verification === 'Pending Verification') ||
        (activeTab === 'Rejected' && t.verification === 'Rejected') ||
        (activeTab === 'Suspended' && t.accountStatus === 'Suspended') ||
        (activeTab === 'Inactive' && t.accountStatus === 'Inactive');

      const matchesSchool = schoolFilter === 'All' || t.school === schoolFilter;
      const matchesSubject =
        subjectFilter === 'All' ||
        t.subjects.toLowerCase().includes(subjectFilter.toLowerCase());

      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.username.toLowerCase().includes(q) ||
        t.email.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.school.toLowerCase().includes(q);

      return matchesTab && matchesSchool && matchesSubject && matchesSearch;
    });
  }, [teachers, activeTab, schoolFilter, subjectFilter, searchQuery]);

  const visibleTeachers = filteredTeachers.slice(0, pageSize);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `tlog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = (list: TeacherRecord[]) => {
    const rows = [
      ['Teacher ID', 'Name', 'Username', 'Email', 'Qualification', 'Subjects', 'Experience', 'School', 'Verification', 'Account Status', 'Registered'],
      ...list.map((t) => [
        t.id,
        t.name,
        t.username,
        t.email,
        t.qualification,
        t.subjects,
        t.experience,
        t.school,
        t.verification,
        t.accountStatus,
        t.registeredAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((c) => `"${c}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-teachers-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveTeacher = (t: TeacherRecord) => {
    setTeachers((prev) =>
      prev.map((item) =>
        item.id === t.id
          ? { ...item, accountStatus: 'Active', verification: 'Verified' }
          : item
      )
    );
    addAudit(`Approved & verified teacher ${t.name} (${t.id})`);
    if (drawerTeacher?.id === t.id) {
      setDrawerTeacher({ ...t, accountStatus: 'Active', verification: 'Verified' });
    }
  };

  const handleCreateTeacher = () => {
    setAddError(null);
    if (!newName.trim() || !newUsername.trim() || !newEmail.trim()) {
      setAddError('Full Name, Username, and Email are required.');
      return;
    }
    if (
      teachers.some(
        (t) =>
          t.email.toLowerCase() === newEmail.trim().toLowerCase() ||
          t.username.toLowerCase() === newUsername.trim().toLowerCase()
      )
    ) {
      setAddError('A teacher with this email or username already exists.');
      return;
    }
    const created: TeacherRecord = {
      id: `TCH-${Math.floor(3010 + Math.random() * 6900)}`,
      name: newName.trim(),
      username: newUsername.trim(),
      email: newEmail.trim(),
      qualification: newQual.trim() || 'B.Ed.',
      subjects: newSubjects.trim() || 'General',
      experience: '1 Year',
      school: newSchool,
      verification: 'Pending Verification',
      accountStatus: 'Pending',
      registeredAt: 'Dec 23, 2026',
    };
    setTeachers((prev) => [created, ...prev]);
    addAudit(`Created teacher account: ${created.name} (${created.id})`);
    setNewName('');
    setNewUsername('');
    setNewEmail('');
    setNewQual('');
    setNewSubjects('');
    setShowAddModal(false);
  };

  const handleSuspendConfirm = () => {
    if (!suspendModal || !suspendModal.reason.trim()) return;
    setTeachers((prev) =>
      prev.map((t) =>
        t.id === suspendModal.teacherId
          ? {
              ...t,
              accountStatus: 'Suspended',
              suspensionReason: suspendModal.reason.trim(),
            }
          : t
      )
    );
    addAudit(`Suspended teacher ${suspendModal.teacherId}: ${suspendModal.reason.trim()}`);
    setSuspendModal(null);
    setDrawerTeacher(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Teacher Management</span>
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
            Teacher Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage teacher profiles, qualifications, school affiliations, verification and account
            approvals across Skiilskuul.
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
            Add Teacher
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
            Import Teachers
          </button>
          <button
            type="button"
            onClick={() => handleExportCsv(filteredTeachers)}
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
            Export Teachers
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
          { label: 'Total Teachers', value: stats.total, bg: '#fff7ed', color: '#f59e0b', icon: UserCheck },
          { label: 'Active Teachers', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: Users },
          { label: 'Pending Approvals', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock },
          { label: 'Verified Teachers', value: stats.verified, bg: '#f0fdfa', color: '#14b8a6', icon: ShieldCheck },
          { label: 'Suspended Teachers', value: stats.suspended, bg: '#fef2f2', color: '#dc2626', icon: ShieldAlert },
          { label: 'Schools Associated', value: stats.schools, bg: '#f5f3ff', color: '#8b5cf6', icon: Building2 },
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
            placeholder="Search by teacher name, username, email or teacher ID..."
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
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Computer Science">Computer Science</option>
          <option value="English">English</option>
        </select>

        <button
          type="button"
          onClick={() => {
            setSearchQuery('');
            setSchoolFilter('All');
            setSubjectFilter('All');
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
          <strong>{selectedIds.length} teacher(s) selected</strong>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() =>
                handleExportCsv(teachers.filter((t) => selectedIds.includes(t.id)))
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

      {/* Teachers Table */}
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
                  checked={visibleTeachers.length > 0 && selectedIds.length === visibleTeachers.length}
                  onChange={(e) =>
                    setSelectedIds(e.target.checked ? visibleTeachers.map((t) => t.id) : [])
                  }
                />
              </th>
              <th style={{ padding: '10px 8px' }}>Teacher</th>
              <th style={{ padding: '10px 8px' }}>Teacher ID</th>
              <th style={{ padding: '10px 8px' }}>Username</th>
              <th style={{ padding: '10px 8px' }}>Email</th>
              <th style={{ padding: '10px 8px' }}>Qualification</th>
              <th style={{ padding: '10px 8px' }}>Subjects</th>
              <th style={{ padding: '10px 8px' }}>School</th>
              <th style={{ padding: '10px 8px' }}>Verification</th>
              <th style={{ padding: '10px 8px' }}>Account Status</th>
              <th style={{ padding: '10px 8px' }}>Registered</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {visibleTeachers.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px' }}>
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(t.id)}
                    onChange={() =>
                      setSelectedIds((prev) =>
                        prev.includes(t.id) ? prev.filter((i) => i !== t.id) : [...prev, t.id]
                      )
                    }
                  />
                </td>
                <td style={{ padding: '10px 8px', fontWeight: 600, color: '#0f172a' }}>{t.name}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{t.id}</td>
                <td style={{ padding: '10px 8px', color: '#0f766e' }}>@{t.username}</td>
                <td style={{ padding: '10px 8px' }}>{t.email}</td>
                <td style={{ padding: '10px 8px' }}>{t.qualification}</td>
                <td style={{ padding: '10px 8px' }}>{t.subjects}</td>
                <td style={{ padding: '10px 8px' }}>{t.school}</td>
                <td style={{ padding: '10px 8px' }}>{t.verification}</td>
                <td style={{ padding: '10px 8px' }}>
                  <span
                    style={{
                      padding: '2px 8px',
                      borderRadius: '999px',
                      fontSize: '0.74rem',
                      fontWeight: 600,
                      background:
                        t.accountStatus === 'Active'
                          ? '#dcfce7'
                          : t.accountStatus === 'Pending'
                            ? '#fef3c7'
                            : '#fee2e2',
                      color:
                        t.accountStatus === 'Active'
                          ? '#166534'
                          : t.accountStatus === 'Pending'
                            ? '#92400e'
                            : '#991b1b',
                    }}
                  >
                    {t.accountStatus}
                  </span>
                </td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{t.registeredAt}</td>
                <td style={{ padding: '10px 12px' }}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      onClick={() => setDrawerTeacher(t)}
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
                    {t.accountStatus === 'Pending' && (
                      <button
                        type="button"
                        onClick={() => handleApproveTeacher(t)}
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
            Showing {visibleTeachers.length} of {filteredTeachers.length} matching teachers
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

      {/* Recent Teacher Management Activity */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: '14px',
          padding: '16px',
          border: '1px solid #e2e8f0',
        }}
      >
        <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
          Recent Teacher Management Activity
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

      {/* Teacher Profile Drawer */}
      {drawerTeacher && (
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
                Teacher Profile Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerTeacher(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerTeacher.name}
              </div>
              <div>@{drawerTeacher.username} • {drawerTeacher.id}</div>
              <div>{drawerTeacher.email}</div>
              <div style={{ marginTop: '6px' }}>
                <strong>Qualification:</strong> {drawerTeacher.qualification}
              </div>
              <div>
                <strong>Subjects:</strong> {drawerTeacher.subjects} ({drawerTeacher.experience})
              </div>
              <div>
                <strong>School Affiliation:</strong> {drawerTeacher.school}
              </div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerTeacher.accountStatus}</strong> • Verification:{' '}
                <strong>{drawerTeacher.verification}</strong>
              </div>
              {drawerTeacher.suspensionReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Suspension Reason: {drawerTeacher.suspensionReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerTeacher.accountStatus !== 'Active' && (
                <button
                  type="button"
                  onClick={() => handleApproveTeacher(drawerTeacher)}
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
                  Approve / Verify
                </button>
              )}
              {drawerTeacher.accountStatus !== 'Suspended' && (
                <button
                  type="button"
                  onClick={() =>
                    setSuspendModal({ teacherId: drawerTeacher.id, reason: '' })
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
                  Suspend Teacher
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add Teacher Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add New Teacher</h3>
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
            <input
              type="text"
              placeholder="Highest Qualification (e.g., M.Sc. Physics, B.Ed.)"
              value={newQual}
              onChange={(e) => setNewQual(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Teaching Subjects"
              value={newSubjects}
              onChange={(e) => setNewSubjects(e.target.value)}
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
                onClick={handleCreateTeacher}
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
                Create Teacher
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Import Teachers Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Import Teachers</h3>
            <p style={{ margin: 0, fontSize: '0.84rem', color: '#64748b' }}>
              Upload a CSV file matching the Skiilskuul teacher template.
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Suspend Teacher</h3>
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
