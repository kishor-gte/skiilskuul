import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Film,
  HelpCircle,
  Plus,
  Search,
  X,
} from 'lucide-react';

type LearningContentType = 'Video' | 'Study Note' | 'Quiz' | 'Resource';
type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected';
type PubStatus = 'Draft' | 'Published' | 'Archived';

interface LearningItem {
  id: string;
  title: string;
  type: LearningContentType;
  subject: string;
  grade: string;
  chapter: string;
  uploadedBy: string;
  uploadedAt: string;
  approvalStatus: ApprovalStatus;
  pubStatus: PubStatus;
}

const INITIAL_ITEMS: LearningItem[] = [
  {
    id: 'LH-101',
    title: 'Rotational Motion & Moment of Inertia',
    type: 'Video',
    subject: 'Physics',
    grade: 'Class 11',
    chapter: 'System of Particles',
    uploadedBy: 'Ms. Priya Sharma',
    uploadedAt: 'Dec 22, 2026',
    approvalStatus: 'Approved',
    pubStatus: 'Published',
  },
  {
    id: 'LH-102',
    title: 'Euclid Division Lemma & Real Numbers Notes',
    type: 'Study Note',
    subject: 'Mathematics',
    grade: 'Class 10',
    chapter: 'Real Numbers',
    uploadedBy: 'Mr. Arvind Rao',
    uploadedAt: 'Dec 21, 2026',
    approvalStatus: 'Pending',
    pubStatus: 'Draft',
  },
  {
    id: 'LH-103',
    title: 'Python Data Structures Practice Quiz',
    type: 'Quiz',
    subject: 'Computer Science',
    grade: 'Class 12',
    chapter: 'Stacks & Queues',
    uploadedBy: 'Ms. Priya Sharma',
    uploadedAt: 'Dec 20, 2026',
    approvalStatus: 'Approved',
    pubStatus: 'Published',
  },
  {
    id: 'LH-104',
    title: 'Organic Chemistry Reaction Mechanisms PDF',
    type: 'Resource',
    subject: 'Chemistry',
    grade: 'Class 12',
    chapter: 'Haloalkanes',
    uploadedBy: 'Dr. Kavita Menon',
    uploadedAt: 'Dec 19, 2026',
    approvalStatus: 'Pending',
    pubStatus: 'Draft',
  },
];

const TABS = [
  'Overview',
  'Subjects',
  'Chapters & Topics',
  'Videos',
  'Study Notes',
  'Quizzes',
  'Learning Resources',
  'Pending Approval',
  'Content Creators',
  'Student Activity',
  'Activity History',
] as const;

export function SuperAdminLearningHubManagementContent() {
  const [items, setItems] = useState<LearningItem[]>(INITIAL_ITEMS);
  const [subjects, setSubjects] = useState([
    { id: 'SUB-01', name: 'Physics', code: 'PHY-11', grade: 'Class 11', chapters: 12, status: 'Active' },
    { id: 'SUB-02', name: 'Mathematics', code: 'MAT-10', grade: 'Class 10', chapters: 15, status: 'Active' },
    { id: 'SUB-03', name: 'Computer Science', code: 'CSC-12', grade: 'Class 12', chapters: 10, status: 'Active' },
    { id: 'SUB-04', name: 'Chemistry', code: 'CHE-12', grade: 'Class 12', chapters: 14, status: 'Active' },
  ]);

  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState('All');
  const [drawerItem, setDrawerItem] = useState<LearningItem | null>(null);
  const [showAddContent, setShowAddContent] = useState(false);
  const [showAddSubject, setShowAddSubject] = useState(false);

  // Add Content
  const [newTitle, setNewTitle] = useState('');
  const [newType, setNewType] = useState<LearningContentType>('Video');
  const [newSubject, setNewSubject] = useState('Physics');
  const [newGrade, setNewGrade] = useState('Class 11');
  const [newChapter, setNewChapter] = useState('');

  // Add Subject
  const [subName, setSubName] = useState('');
  const [subCode, setSubCode] = useState('');
  const [subGrade, setSubGrade] = useState('Class 10');

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'lhlog-1',
      text: 'Approved & published Rotational Motion video (LH-101)',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      subjects: subjects.length,
      videos: items.filter((i) => i.type === 'Video').length,
      notes: items.filter((i) => i.type === 'Study Note').length,
      quizzes: items.filter((i) => i.type === 'Quiz').length,
      resources: items.filter((i) => i.type === 'Resource').length,
      pending: items.filter((i) => i.approvalStatus === 'Pending').length,
    };
  }, [items, subjects]);

  const filteredItems = useMemo(() => {
    return items.filter((i) => {
      const matchesTab =
        activeTab === 'Overview' ||
        (activeTab === 'Videos' && i.type === 'Video') ||
        (activeTab === 'Study Notes' && i.type === 'Study Note') ||
        (activeTab === 'Quizzes' && i.type === 'Quiz') ||
        (activeTab === 'Learning Resources' && i.type === 'Resource') ||
        (activeTab === 'Pending Approval' && i.approvalStatus === 'Pending');

      const matchesGrade = gradeFilter === 'All' || i.grade === gradeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.subject.toLowerCase().includes(q) ||
        i.id.toLowerCase().includes(q);

      return matchesTab && matchesGrade && matchesSearch;
    });
  }, [items, activeTab, gradeFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `lhlog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['ID', 'Title', 'Type', 'Subject', 'Class', 'Chapter', 'Uploaded By', 'Approval', 'Status'],
      ...filteredItems.map((i) => [
        i.id,
        i.title,
        i.type,
        i.subject,
        i.grade,
        i.chapter,
        i.uploadedBy,
        i.approvalStatus,
        i.pubStatus,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-learning-hub-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApprove = (item: LearningItem) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === item.id ? { ...i, approvalStatus: 'Approved', pubStatus: 'Published' } : i
      )
    );
    addAudit(`Approved & published ${item.type}: ${item.title} (${item.id})`);
    if (drawerItem?.id === item.id) {
      setDrawerItem({ ...item, approvalStatus: 'Approved', pubStatus: 'Published' });
    }
  };

  const handleAddContent = () => {
    if (!newTitle.trim()) return;
    const created: LearningItem = {
      id: `LH-${Math.floor(105 + Math.random() * 890)}`,
      title: newTitle.trim(),
      type: newType,
      subject: newSubject,
      grade: newGrade,
      chapter: newChapter.trim() || 'Chapter 1',
      uploadedBy: 'Aasif Khan',
      uploadedAt: 'Dec 23, 2026',
      approvalStatus: 'Approved',
      pubStatus: 'Published',
    };
    setItems((prev) => [created, ...prev]);
    addAudit(`Added ${created.type}: ${created.title} (${created.id})`);
    setNewTitle('');
    setNewChapter('');
    setShowAddContent(false);
  };

  const handleAddSubject = () => {
    if (!subName.trim() || !subCode.trim()) return;
    setSubjects((prev) => [
      ...prev,
      {
        id: `SUB-0${prev.length + 1}`,
        name: subName.trim(),
        code: subCode.trim().toUpperCase(),
        grade: subGrade,
        chapters: 1,
        status: 'Active',
      },
    ]);
    addAudit(`Added subject ${subName.trim()} (${subCode.trim().toUpperCase()})`);
    setSubName('');
    setSubCode('');
    setShowAddSubject(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Learning Hub Management</span>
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
            Learning Hub Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage academic subjects, educational videos, study notes, quizzes and learning
            resources for Skiilskuul students.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowAddContent(true)}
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
            Add Learning Content
          </button>
          <button
            type="button"
            onClick={() => setShowAddSubject(true)}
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
            <Plus size={15} />
            Add Subject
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
          { label: 'Total Subjects', value: stats.subjects, bg: '#eff6ff', color: '#3b82f6', icon: BookOpen, tab: 'Subjects' as const },
          { label: 'Total Learning Videos', value: stats.videos, bg: '#ecfdf5', color: '#10b981', icon: Film, tab: 'Videos' as const },
          { label: 'Total Study Notes', value: stats.notes, bg: '#f5f3ff', color: '#8b5cf6', icon: FileText, tab: 'Study Notes' as const },
          { label: 'Total Quizzes', value: stats.quizzes, bg: '#fff7ed', color: '#f59e0b', icon: HelpCircle, tab: 'Quizzes' as const },
          { label: 'Total Resources', value: stats.resources, bg: '#f0fdfa', color: '#14b8a6', icon: FileText, tab: 'Learning Resources' as const },
          { label: 'Pending Approval', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Approval' as const },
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

      {activeTab === 'Subjects' ? (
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
                <th style={{ padding: '10px 12px' }}>Subject ID</th>
                <th style={{ padding: '10px 8px' }}>Subject Name</th>
                <th style={{ padding: '10px 8px' }}>Code</th>
                <th style={{ padding: '10px 8px' }}>Class</th>
                <th style={{ padding: '10px 8px' }}>Chapters</th>
                <th style={{ padding: '10px 12px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((s) => (
                <tr key={s.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '10px 12px', color: '#64748b' }}>{s.id}</td>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>{s.name}</td>
                  <td style={{ padding: '10px 8px' }}>{s.code}</td>
                  <td style={{ padding: '10px 8px' }}>{s.grade}</td>
                  <td style={{ padding: '10px 8px' }}>{s.chapters}</td>
                  <td style={{ padding: '10px 12px' }}>
                    <span style={{ padding: '2px 8px', borderRadius: '999px', fontSize: '0.74rem', fontWeight: 600, background: '#dcfce7', color: '#166534' }}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : activeTab === 'Activity History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Learning Hub Activity &amp; Audit History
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
      ) : activeTab === 'Chapters & Topics' ||
        activeTab === 'Content Creators' ||
        activeTab === 'Student Activity' ? (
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
            Organised across Classes 9–12 and {subjects.length} active subjects.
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
                placeholder="Search by title, subject or content ID..."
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

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setGradeFilter('All');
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

          {/* Learning Content Table */}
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
                  <th style={{ padding: '10px 8px' }}>Title</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Subject</th>
                  <th style={{ padding: '10px 8px' }}>Class</th>
                  <th style={{ padding: '10px 8px' }}>Chapter</th>
                  <th style={{ padding: '10px 8px' }}>Uploaded By</th>
                  <th style={{ padding: '10px 8px' }}>Approval</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((i) => (
                  <tr key={i.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{i.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{i.title}</td>
                    <td style={{ padding: '10px 8px' }}>{i.type}</td>
                    <td style={{ padding: '10px 8px' }}>{i.subject}</td>
                    <td style={{ padding: '10px 8px' }}>{i.grade}</td>
                    <td style={{ padding: '10px 8px' }}>{i.chapter}</td>
                    <td style={{ padding: '10px 8px' }}>{i.uploadedBy}</td>
                    <td style={{ padding: '10px 8px' }}>{i.approvalStatus}</td>
                    <td style={{ padding: '10px 8px' }}>{i.pubStatus}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerItem(i)}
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
                        {i.approvalStatus === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApprove(i)}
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

      {/* Details Drawer */}
      {drawerItem && (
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
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                Learning Content Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerItem(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerItem.title}
              </div>
              <div>{drawerItem.id} • {drawerItem.type}</div>
              <div>{drawerItem.grade} • {drawerItem.subject} • {drawerItem.chapter}</div>
              <div><strong>Uploaded By:</strong> {drawerItem.uploadedBy} ({drawerItem.uploadedAt})</div>
              <div style={{ marginTop: '6px' }}>
                Approval: <strong>{drawerItem.approvalStatus}</strong> • Publication:{' '}
                <strong>{drawerItem.pubStatus}</strong>
              </div>
            </div>

            {drawerItem.approvalStatus !== 'Approved' && (
              <button
                type="button"
                onClick={() => handleApprove(drawerItem)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontSize: '0.84rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <CheckCircle2 size={14} />
                Approve &amp; Publish
              </button>
            )}
          </div>
        </div>
      )}

      {/* Add Content Modal */}
      {showAddContent && (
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
              Add Learning Content
            </h3>
            <input
              type="text"
              placeholder="Content Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newType}
              onChange={(e) => setNewType(e.target.value as LearningContentType)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Video">Video</option>
              <option value="Study Note">Study Note</option>
              <option value="Quiz">Quiz</option>
              <option value="Resource">Resource</option>
            </select>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                placeholder="Subject"
                value={newSubject}
                onChange={(e) => setNewSubject(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <select
                value={newGrade}
                onChange={(e) => setNewGrade(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
                <option value="Class 11">Class 11</option>
                <option value="Class 12">Class 12</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Chapter"
              value={newChapter}
              onChange={(e) => setNewChapter(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowAddContent(false)}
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
                onClick={handleAddContent}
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
                Publish Content
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Subject Modal */}
      {showAddSubject && (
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
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Add Subject</h3>
            <input
              type="text"
              placeholder="Subject Name"
              value={subName}
              onChange={(e) => setSubName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Subject Code (e.g., BIO-11)"
              value={subCode}
              onChange={(e) => setSubCode(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={subGrade}
              onChange={(e) => setSubGrade(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowAddSubject(false)}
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
                onClick={handleAddSubject}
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
                Save Subject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
