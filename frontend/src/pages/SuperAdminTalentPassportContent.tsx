import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck,
  FolderGit2,
  History,
  Search,
  ShieldCheck,
  Sparkles,
  X,
  XCircle,
} from 'lucide-react';

type VerificationStatus = 'Verified' | 'Pending' | 'Rejected' | 'Information Required';

interface TalentPassportRecord {
  id: string;
  studentName: string;
  studentId: string;
  school: string;
  grade: string;
  skillsCount: number;
  projectsCount: number;
  certificatesCount: number;
  achievementsCount: number;
  verificationStatus: VerificationStatus;
  lastUpdated: string;
  reviewNote?: string;
}

const INITIAL_PASSPORTS: TalentPassportRecord[] = [
  {
    id: 'TP-1001',
    studentName: 'Aarav Sharma',
    studentId: 'STU-2001',
    school: 'Delhi Public School, Bengaluru',
    grade: 'Class 11',
    skillsCount: 8,
    projectsCount: 3,
    certificatesCount: 5,
    achievementsCount: 4,
    verificationStatus: 'Verified',
    lastUpdated: 'Dec 22, 2026',
  },
  {
    id: 'TP-1002',
    studentName: 'Diya Patel',
    studentId: 'STU-2002',
    school: 'Greenwood Public School',
    grade: 'Class 12',
    skillsCount: 11,
    projectsCount: 5,
    certificatesCount: 6,
    achievementsCount: 3,
    verificationStatus: 'Pending',
    lastUpdated: 'Dec 23, 2026',
  },
  {
    id: 'TP-1003',
    studentName: 'Ananya Iyer',
    studentId: 'STU-2004',
    school: 'Greenwood Public School',
    grade: 'Class 12',
    skillsCount: 9,
    projectsCount: 4,
    certificatesCount: 4,
    achievementsCount: 5,
    verificationStatus: 'Verified',
    lastUpdated: 'Dec 20, 2026',
  },
  {
    id: 'TP-1004',
    studentName: 'Kabir Nair',
    studentId: 'STU-2005',
    school: 'Delhi Public School, Bengaluru',
    grade: 'Class 10',
    skillsCount: 5,
    projectsCount: 2,
    certificatesCount: 2,
    achievementsCount: 1,
    verificationStatus: 'Information Required',
    lastUpdated: 'Dec 21, 2026',
    reviewNote: 'Please upload official Robotics competition certificate.',
  },
];

const TABS = [
  'Overview',
  'All Talent Passports',
  'Skills',
  'Projects',
  'Certificates',
  'Achievements',
  'Pending Verification',
  'Verification History',
] as const;

export function SuperAdminTalentPassportContent() {
  const [passports, setPassports] = useState<TalentPassportRecord[]>(INITIAL_PASSPORTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerPassport, setDrawerPassport] = useState<TalentPassportRecord | null>(null);
  const [reasonModal, setReasonModal] = useState<{
    id: string;
    action: 'Reject' | 'Information Required';
    reason: string;
  } | null>(null);

  const [historyLogs, setHistoryLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'tplog-1',
      text: 'Verified Talent Passport for Aarav Sharma (TP-1001)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
    {
      id: 'tplog-2',
      text: 'Requested additional evidence for Kabir Nair (TP-1004)',
      actor: 'Aasif Khan',
      time: '3 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: passports.length,
      verified: passports.filter((p) => p.verificationStatus === 'Verified').length,
      pending: passports.filter((p) => p.verificationStatus === 'Pending').length,
      rejected: passports.filter((p) => p.verificationStatus === 'Rejected').length,
      skills: passports.reduce((acc, p) => acc + p.skillsCount, 0),
      projects: passports.reduce((acc, p) => acc + p.projectsCount, 0),
    };
  }, [passports]);

  const filteredPassports = useMemo(() => {
    return passports.filter((p) => {
      const matchesTab =
        activeTab !== 'Pending Verification' || p.verificationStatus === 'Pending';
      const matchesGrade = gradeFilter === 'All' || p.grade === gradeFilter;
      const matchesStatus =
        statusFilter === 'All' || p.verificationStatus === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.studentName.toLowerCase().includes(q) ||
        p.studentId.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.school.toLowerCase().includes(q);
      return matchesTab && matchesGrade && matchesStatus && matchesSearch;
    });
  }, [passports, activeTab, gradeFilter, statusFilter, searchQuery]);

  const addHistory = (text: string) => {
    setHistoryLogs((prev) => [
      { id: `tplog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Passport ID', 'Student Name', 'Student ID', 'School', 'Class', 'Skills', 'Projects', 'Certificates', 'Achievements', 'Status', 'Last Updated'],
      ...filteredPassports.map((p) => [
        p.id,
        p.studentName,
        p.studentId,
        p.school,
        p.grade,
        String(p.skillsCount),
        String(p.projectsCount),
        String(p.certificatesCount),
        String(p.achievementsCount),
        p.verificationStatus,
        p.lastUpdated,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-talent-passports-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApprove = (p: TalentPassportRecord) => {
    setPassports((prev) =>
      prev.map((item) =>
        item.id === p.id
          ? { ...item, verificationStatus: 'Verified', lastUpdated: 'Dec 23, 2026' }
          : item
      )
    );
    addHistory(`Verified Talent Passport for ${p.studentName} (${p.id})`);
    if (drawerPassport?.id === p.id) {
      setDrawerPassport({ ...p, verificationStatus: 'Verified', lastUpdated: 'Dec 23, 2026' });
    }
  };

  const handleReasonSubmit = () => {
    if (!reasonModal || !reasonModal.reason.trim()) return;
    const nextStatus: VerificationStatus =
      reasonModal.action === 'Reject' ? 'Rejected' : 'Information Required';
    setPassports((prev) =>
      prev.map((p) =>
        p.id === reasonModal.id
          ? {
              ...p,
              verificationStatus: nextStatus,
              reviewNote: reasonModal.reason.trim(),
              lastUpdated: 'Dec 23, 2026',
            }
          : p
      )
    );
    addHistory(`${reasonModal.action} for ${reasonModal.id}: ${reasonModal.reason.trim()}`);
    setReasonModal(null);
    setDrawerPassport(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Talent Passport Management</span>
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
            Talent Passport Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage and verify students&apos; skills, projects, certificates and achievements.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setActiveTab('Verification History')}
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
            <History size={15} />
            Verification History
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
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
            <Download size={15} />
            Export Records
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
          { label: 'Total Talent Passports', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: Award, tab: 'All Talent Passports' as const },
          { label: 'Verified Passports', value: stats.verified, bg: '#ecfdf5', color: '#10b981', icon: ShieldCheck, tab: 'All Talent Passports' as const },
          { label: 'Pending Verification', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Verification' as const },
          { label: 'Rejected Records', value: stats.rejected, bg: '#fef2f2', color: '#dc2626', icon: XCircle, tab: 'Verification History' as const },
          { label: 'Total Student Skills', value: stats.skills, bg: '#f5f3ff', color: '#8b5cf6', icon: Sparkles, tab: 'Skills' as const },
          { label: 'Total Student Projects', value: stats.projects, bg: '#f0fdfa', color: '#14b8a6', icon: FolderGit2, tab: 'Projects' as const },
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

      {activeTab === 'Verification History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Verification Audit History
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {historyLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>{log.text}</span>
                <span style={{ color: '#64748b' }}>
                  {log.actor} • {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : activeTab === 'Skills' ||
        activeTab === 'Projects' ||
        activeTab === 'Certificates' ||
        activeTab === 'Achievements' ? (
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
            <FileCheck size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            {activeTab} Management
          </h2>
          <p style={{ margin: 0 }}>
            Reviewing student {activeTab.toLowerCase()} across {passports.length} Talent Passports.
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
                placeholder="Search by student name, ID or school..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={gradeFilter}
              onChange={(e) => setGradeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Classes</option>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Rejected">Rejected</option>
              <option value="Information Required">Information Required</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setGradeFilter('All');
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

          {/* Passports Table */}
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
                  <th style={{ padding: '10px 12px' }}>Student</th>
                  <th style={{ padding: '10px 8px' }}>Student ID</th>
                  <th style={{ padding: '10px 8px' }}>School</th>
                  <th style={{ padding: '10px 8px' }}>Class</th>
                  <th style={{ padding: '10px 8px' }}>Skills</th>
                  <th style={{ padding: '10px 8px' }}>Projects</th>
                  <th style={{ padding: '10px 8px' }}>Certificates</th>
                  <th style={{ padding: '10px 8px' }}>Achievements</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPassports.map((p) => (
                  <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', fontWeight: 600 }}>{p.studentName}</td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{p.studentId}</td>
                    <td style={{ padding: '10px 8px' }}>{p.school}</td>
                    <td style={{ padding: '10px 8px' }}>{p.grade}</td>
                    <td style={{ padding: '10px 8px' }}>{p.skillsCount}</td>
                    <td style={{ padding: '10px 8px' }}>{p.projectsCount}</td>
                    <td style={{ padding: '10px 8px' }}>{p.certificatesCount}</td>
                    <td style={{ padding: '10px 8px' }}>{p.achievementsCount}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            p.verificationStatus === 'Verified'
                              ? '#dcfce7'
                              : p.verificationStatus === 'Pending'
                                ? '#fef3c7'
                                : p.verificationStatus === 'Rejected'
                                  ? '#fee2e2'
                                  : '#dbeafe',
                          color:
                            p.verificationStatus === 'Verified'
                              ? '#166534'
                              : p.verificationStatus === 'Pending'
                                ? '#92400e'
                                : p.verificationStatus === 'Rejected'
                                  ? '#991b1b'
                                  : '#1d4ed8',
                        }}
                      >
                        {p.verificationStatus}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerPassport(p)}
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
                        {p.verificationStatus === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(p)}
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

      {/* Passport Drawer */}
      {drawerPassport && (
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
                Student Talent Passport
              </h3>
              <button
                type="button"
                onClick={() => setDrawerPassport(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerPassport.studentName}
              </div>
              <div>{drawerPassport.id} • {drawerPassport.studentId}</div>
              <div>{drawerPassport.school} • {drawerPassport.grade}</div>
              <div style={{ marginTop: '6px' }}>
                <strong>Records:</strong> {drawerPassport.skillsCount} skills •{' '}
                {drawerPassport.projectsCount} projects • {drawerPassport.certificatesCount}{' '}
                certificates • {drawerPassport.achievementsCount} achievements
              </div>
              <div style={{ marginTop: '6px' }}>
                Status: <strong>{drawerPassport.verificationStatus}</strong> (Updated{' '}
                {drawerPassport.lastUpdated})
              </div>
              {drawerPassport.reviewNote && (
                <div style={{ marginTop: '6px', color: '#92400e' }}>
                  Review Note: {drawerPassport.reviewNote}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerPassport.verificationStatus !== 'Verified' && (
                <button
                  type="button"
                  onClick={() => handleApprove(drawerPassport)}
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
                  setReasonModal({
                    id: drawerPassport.id,
                    action: 'Information Required',
                    reason: '',
                  })
                }
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Request More Info
              </button>
              <button
                type="button"
                onClick={() =>
                  setReasonModal({
                    id: drawerPassport.id,
                    action: 'Reject',
                    reason: '',
                  })
                }
                style={{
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
                Reject
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reason Modal */}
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
              {reasonModal.action}
            </h3>
            <textarea
              rows={3}
              placeholder="Enter required reason or missing evidence details..."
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
                onClick={handleReasonSubmit}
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
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
