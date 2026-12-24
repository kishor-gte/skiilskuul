import { useMemo, useState } from 'react';
import {
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileText,
  Plus,
  Search,
  Trophy,
  Users,
  X,
} from 'lucide-react';

type CompetitionStatus = 'Draft' | 'Upcoming' | 'Ongoing' | 'Completed';
type CompetitionType = 'Individual' | 'Team';

interface CompetitionRecord {
  id: string;
  name: string;
  category: string;
  type: CompetitionType;
  organiser: string;
  targetClass: string;
  regStart: string;
  regEnd: string;
  compDate: string;
  registrations: number;
  submissions: number;
  status: CompetitionStatus;
}

const INITIAL_COMPETITIONS: CompetitionRecord[] = [
  {
    id: 'CMP-101',
    name: 'National Science Olympiad 2026',
    category: 'Science',
    type: 'Individual',
    organiser: 'National STEM Council',
    targetClass: 'IX–XII',
    regStart: 'Dec 01, 2026',
    regEnd: 'Dec 28, 2026',
    compDate: 'Jan 10, 2027',
    registrations: 5400,
    submissions: 1240,
    status: 'Ongoing',
  },
  {
    id: 'CMP-102',
    name: 'Innovation Challenge 2026',
    category: 'Innovation',
    type: 'Team',
    organiser: 'CodeQuest Academy',
    targetClass: 'XI–XII',
    regStart: 'Dec 15, 2026',
    regEnd: 'Jan 05, 2027',
    compDate: 'Jan 20, 2027',
    registrations: 820,
    submissions: 0,
    status: 'Upcoming',
  },
  {
    id: 'CMP-103',
    name: 'All-India Mathematics Quiz',
    category: 'Mathematics',
    type: 'Individual',
    organiser: 'Ms. Priya Sharma',
    targetClass: 'IX–X',
    regStart: 'Nov 01, 2026',
    regEnd: 'Nov 20, 2026',
    compDate: 'Nov 30, 2026',
    registrations: 1940,
    submissions: 1810,
    status: 'Completed',
  },
  {
    id: 'CMP-104',
    name: 'AI & Robotics Hackathon',
    category: 'Coding',
    type: 'Team',
    organiser: 'National STEM Council',
    targetClass: 'X–XII',
    regStart: 'Jan 10, 2027',
    regEnd: 'Jan 25, 2027',
    compDate: 'Feb 05, 2027',
    registrations: 0,
    submissions: 0,
    status: 'Draft',
  },
];

const TABS = [
  'All Competitions',
  'Upcoming',
  'Ongoing',
  'Completed',
  'Drafts',
  'Registrations',
  'Teams',
  'Submissions',
  'Judging & Evaluation',
  'Results & Winners',
  'Certificates',
  'Activity History',
] as const;

export function SuperAdminCompetitionManagementContent() {
  const [competitions, setCompetitions] = useState<CompetitionRecord[]>(INITIAL_COMPETITIONS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Competitions');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [drawerComp, setDrawerComp] = useState<CompetitionRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Form
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Science');
  const [newType, setNewType] = useState<CompetitionType>('Individual');
  const [newOrganiser, setNewOrganiser] = useState('National STEM Council');
  const [newTargetClass, setNewTargetClass] = useState('IX–XII');

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'cmplog-1',
      text: 'Published Innovation Challenge 2026 (CMP-102)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
    {
      id: 'cmplog-2',
      text: 'Published results & certificates for All-India Mathematics Quiz (CMP-103)',
      actor: 'Aasif Khan',
      time: '2 days ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: competitions.length,
      active: competitions.filter((c) => c.status === 'Ongoing').length,
      upcoming: competitions.filter((c) => c.status === 'Upcoming').length,
      registrations: competitions.reduce((acc, c) => acc + c.registrations, 0),
      pendingSubmissions: 148,
      completed: competitions.filter((c) => c.status === 'Completed').length,
    };
  }, [competitions]);

  const filteredCompetitions = useMemo(() => {
    return competitions.filter((c) => {
      const matchesTab =
        activeTab === 'All Competitions' ||
        (activeTab === 'Upcoming' && c.status === 'Upcoming') ||
        (activeTab === 'Ongoing' && c.status === 'Ongoing') ||
        (activeTab === 'Completed' && c.status === 'Completed') ||
        (activeTab === 'Drafts' && c.status === 'Draft');

      const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
      const matchesType = typeFilter === 'All' || c.type === typeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.organiser.toLowerCase().includes(q);

      return matchesTab && matchesCat && matchesType && matchesSearch;
    });
  }, [competitions, activeTab, categoryFilter, typeFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `cmplog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['ID', 'Name', 'Category', 'Type', 'Organiser', 'Target Class', 'Registrations', 'Submissions', 'Status', 'Date'],
      ...filteredCompetitions.map((c) => [
        c.id,
        c.name,
        c.category,
        c.type,
        c.organiser,
        c.targetClass,
        String(c.registrations),
        String(c.submissions),
        c.status,
        c.compDate,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-competitions-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateCompetition = (asDraft: boolean) => {
    if (!newName.trim()) return;
    const created: CompetitionRecord = {
      id: `CMP-${Math.floor(105 + Math.random() * 890)}`,
      name: newName.trim(),
      category: newCategory,
      type: newType,
      organiser: newOrganiser,
      targetClass: newTargetClass,
      regStart: 'Dec 24, 2026',
      regEnd: 'Jan 15, 2027',
      compDate: 'Jan 25, 2027',
      registrations: 0,
      submissions: 0,
      status: asDraft ? 'Draft' : 'Upcoming',
    };
    setCompetitions((prev) => [created, ...prev]);
    addAudit(`${asDraft ? 'Saved draft' : 'Published'} competition: ${created.name} (${created.id})`);
    setNewName('');
    setShowCreateModal(false);
  };

  const handlePublishDraft = (c: CompetitionRecord) => {
    setCompetitions((prev) =>
      prev.map((item) => (item.id === c.id ? { ...item, status: 'Upcoming' } : item))
    );
    addAudit(`Published competition ${c.name} (${c.id})`);
    if (drawerComp?.id === c.id) {
      setDrawerComp({ ...c, status: 'Upcoming' });
    }
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Competition Management</span>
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
            Competition Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage competitions, registrations, teams, submissions, judging, results and
            certificates across Skiilskuul.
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
            Create Competition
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
          { label: 'Total Competitions', value: stats.total, bg: '#fdf2f8', color: '#ec4899', icon: Trophy, tab: 'All Competitions' as const },
          { label: 'Active Competitions', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'Ongoing' as const },
          { label: 'Upcoming Competitions', value: stats.upcoming, bg: '#eff6ff', color: '#3b82f6', icon: Calendar, tab: 'Upcoming' as const },
          { label: 'Total Registrations', value: stats.registrations, bg: '#f5f3ff', color: '#8b5cf6', icon: Users, tab: 'Registrations' as const },
          { label: 'Pending Submissions', value: stats.pendingSubmissions, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Submissions' as const },
          { label: 'Completed Competitions', value: stats.completed, bg: '#f0fdfa', color: '#14b8a6', icon: Award, tab: 'Completed' as const },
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
            Competition Activity &amp; Audit History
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
      ) : activeTab === 'Registrations' ||
        activeTab === 'Teams' ||
        activeTab === 'Submissions' ||
        activeTab === 'Judging & Evaluation' ||
        activeTab === 'Results & Winners' ||
        activeTab === 'Certificates' ? (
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
            <FileText size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            {activeTab}
          </h2>
          <p style={{ margin: 0 }}>
            Managing {activeTab.toLowerCase()} across {competitions.length} platform competitions.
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
                placeholder="Search by competition name, ID or organiser..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Categories</option>
              <option value="Science">Science</option>
              <option value="Mathematics">Mathematics</option>
              <option value="Innovation">Innovation</option>
              <option value="Coding">Coding</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Types</option>
              <option value="Individual">Individual</option>
              <option value="Team">Team</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('All');
                setTypeFilter('All');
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

          {/* Competitions Table */}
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
                  <th style={{ padding: '10px 8px' }}>Competition</th>
                  <th style={{ padding: '10px 8px' }}>Category</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Organiser</th>
                  <th style={{ padding: '10px 8px' }}>Target Class</th>
                  <th style={{ padding: '10px 8px' }}>Registrations</th>
                  <th style={{ padding: '10px 8px' }}>Submissions</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCompetitions.map((c) => (
                  <tr key={c.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{c.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{c.name}</td>
                    <td style={{ padding: '10px 8px' }}>{c.category}</td>
                    <td style={{ padding: '10px 8px' }}>{c.type}</td>
                    <td style={{ padding: '10px 8px' }}>{c.organiser}</td>
                    <td style={{ padding: '10px 8px' }}>{c.targetClass}</td>
                    <td style={{ padding: '10px 8px' }}>{c.registrations}</td>
                    <td style={{ padding: '10px 8px' }}>{c.submissions}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            c.status === 'Ongoing' || c.status === 'Completed'
                              ? '#dcfce7'
                              : c.status === 'Upcoming'
                                ? '#dbeafe'
                                : '#fef3c7',
                          color:
                            c.status === 'Ongoing' || c.status === 'Completed'
                              ? '#166534'
                              : c.status === 'Upcoming'
                                ? '#1d4ed8'
                                : '#92400e',
                        }}
                      >
                        {c.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerComp(c)}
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
                        {c.status === 'Draft' && (
                          <button
                            type="button"
                            onClick={() => handlePublishDraft(c)}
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
                            Publish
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

      {/* Competition Details Drawer */}
      {drawerComp && (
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
                Competition Details
              </h3>
              <button
                type="button"
                onClick={() => setDrawerComp(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerComp.name}
              </div>
              <div>{drawerComp.id} • {drawerComp.category} ({drawerComp.type})</div>
              <div><strong>Organiser:</strong> {drawerComp.organiser}</div>
              <div><strong>Target Class:</strong> {drawerComp.targetClass}</div>
              <div><strong>Schedule:</strong> Reg {drawerComp.regStart} – {drawerComp.regEnd} • Event {drawerComp.compDate}</div>
              <div style={{ marginTop: '6px' }}>
                Registrations: <strong>{drawerComp.registrations}</strong> • Submissions:{' '}
                <strong>{drawerComp.submissions}</strong> • Status: <strong>{drawerComp.status}</strong>
              </div>
            </div>

            {drawerComp.status === 'Draft' && (
              <button
                type="button"
                onClick={() => handlePublishDraft(drawerComp)}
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
                Publish Competition
              </button>
            )}
          </div>
        </div>
      )}

      {/* Create Competition Modal */}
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
              maxWidth: '460px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Competition</h3>
            <input
              type="text"
              placeholder="Competition Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Science">Science</option>
                <option value="Mathematics">Mathematics</option>
                <option value="Innovation">Innovation</option>
                <option value="Coding">Coding</option>
              </select>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as CompetitionType)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Individual">Individual</option>
                <option value="Team">Team</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Organiser"
              value={newOrganiser}
              onChange={(e) => setNewOrganiser(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Target Classes (e.g., IX–XII)"
              value={newTargetClass}
              onChange={(e) => setNewTargetClass(e.target.value)}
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
                onClick={() => handleCreateCompetition(true)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handleCreateCompetition(false)}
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
                Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
