import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Compass,
  Download,
  Eye,
  FileText,
  HelpCircle,
  Lightbulb,
  Plus,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';

type ExperienceCategory = 'Mystery Challenge' | 'Future Me' | 'Impossible Classroom' | 'What If?';
type ExperienceStatus = 'Active' | 'Draft' | 'Completed';

interface ExperienceItem {
  id: string;
  title: string;
  category: ExperienceCategory;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  eligibleClasses: string;
  participants: number;
  submissions: number;
  status: ExperienceStatus;
}

const INITIAL_EXPERIENCES: ExperienceItem[] = [
  {
    id: 'EXP-01',
    title: 'Solve the Missing Lab Apparatus Mystery',
    category: 'Mystery Challenge',
    difficulty: 'Medium',
    eligibleClasses: 'IX–XII',
    participants: 420,
    submissions: 310,
    status: 'Active',
  },
  {
    id: 'EXP-02',
    title: 'My 2035 Career & Skill Roadmap',
    category: 'Future Me',
    difficulty: 'Easy',
    eligibleClasses: 'IX–XII',
    participants: 680,
    submissions: 590,
    status: 'Active',
  },
  {
    id: 'EXP-03',
    title: 'Design a Zero-Waste School Without Electricity',
    category: 'Impossible Classroom',
    difficulty: 'Hard',
    eligibleClasses: 'X–XII',
    participants: 290,
    submissions: 215,
    status: 'Active',
  },
  {
    id: 'EXP-04',
    title: 'What if there were no internet for one month?',
    category: 'What If?',
    difficulty: 'Medium',
    eligibleClasses: 'IX–XI',
    participants: 510,
    submissions: 440,
    status: 'Completed',
  },
];

const TABS = [
  'Overview',
  'All Experiences',
  'Mystery Challenge',
  'Future Me',
  'Impossible Classroom',
  'What If?',
  'Student Submissions',
  'Participation & Analytics',
  'Content Library',
  'Settings',
] as const;

export function SuperAdminSpecialExperiencesContent() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>(INITIAL_EXPERIENCES);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerItem, setDrawerItem] = useState<ExperienceItem | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Form
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<ExperienceCategory>('Mystery Challenge');
  const [newDifficulty, setNewDifficulty] = useState<'Easy' | 'Medium' | 'Hard'>('Medium');
  const [newClasses, setNewClasses] = useState('IX–XII');

  const stats = useMemo(() => {
    return {
      total: experiences.length,
      active: experiences.filter((e) => e.status === 'Active').length,
      participants: experiences.reduce((acc, e) => acc + e.participants, 0),
      submissions: experiences.reduce((acc, e) => acc + e.submissions, 0),
      pendingReviews: 24,
      completed: experiences.filter((e) => e.status === 'Completed').length,
    };
  }, [experiences]);

  const filteredExperiences = useMemo(() => {
    return experiences.filter((e) => {
      const matchesTab =
        activeTab === 'Overview' ||
        activeTab === 'All Experiences' ||
        e.category === activeTab;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q || e.title.toLowerCase().includes(q) || e.id.toLowerCase().includes(q);
      return matchesTab && matchesSearch;
    });
  }, [experiences, activeTab, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['ID', 'Title', 'Experience', 'Difficulty', 'Classes', 'Participants', 'Submissions', 'Status'],
      ...filteredExperiences.map((e) => [
        e.id,
        e.title,
        e.category,
        e.difficulty,
        e.eligibleClasses,
        String(e.participants),
        String(e.submissions),
        e.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-special-experiences-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreate = (asDraft: boolean) => {
    if (!newTitle.trim()) return;
    const created: ExperienceItem = {
      id: `EXP-0${experiences.length + 1}`,
      title: newTitle.trim(),
      category: newCategory,
      difficulty: newDifficulty,
      eligibleClasses: newClasses,
      participants: 0,
      submissions: 0,
      status: asDraft ? 'Draft' : 'Active',
    };
    setExperiences((prev) => [created, ...prev]);
    setNewTitle('');
    setShowCreateModal(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Special Experiences</span>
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
            Special Experiences
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Create, manage and monitor interactive learning experiences that inspire students to
            think creatively, explore possibilities and solve problems.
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
            Create Experience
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
            Export Reports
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
          { label: 'Total Experiences', value: stats.total, bg: '#f5f3ff', color: '#8b5cf6', icon: Sparkles, tab: 'All Experiences' as const },
          { label: 'Active Experiences', value: stats.active, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'All Experiences' as const },
          { label: 'Student Participants', value: stats.participants, bg: '#eff6ff', color: '#3b82f6', icon: Users, tab: 'Participation & Analytics' as const },
          { label: 'Total Submissions', value: stats.submissions, bg: '#f0fdfa', color: '#14b8a6', icon: FileText, tab: 'Student Submissions' as const },
          { label: 'Pending Reviews', value: stats.pendingReviews, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Student Submissions' as const },
          { label: 'Completed Experiences', value: stats.completed, bg: '#fff7ed', color: '#f59e0b', icon: CheckCircle2, tab: 'All Experiences' as const },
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

      {/* 4 Experience Summary Cards on Overview */}
      {activeTab === 'Overview' && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            gap: '12px',
            marginBottom: '18px',
          }}
        >
          {[
            {
              title: 'Mystery Challenge' as const,
              desc: 'Logic puzzles, clue analysis & team mysteries.',
              accent: '#7c3aed',
              bg: '#f5f3ff',
              icon: HelpCircle,
            },
            {
              title: 'Future Me' as const,
              desc: 'Career exploration, goal setting & self-reflection.',
              accent: '#2563eb',
              bg: '#eff6ff',
              icon: Compass,
            },
            {
              title: 'Impossible Classroom' as const,
              desc: 'Imaginative problem-solving beyond limits.',
              accent: '#ea580c',
              bg: '#fff7ed',
              icon: Lightbulb,
            },
            {
              title: 'What If?' as const,
              desc: 'Scenario-based creative & critical thinking.',
              accent: '#0f766e',
              bg: '#f0fdfa',
              icon: Sparkles,
            },
          ].map((exp) => {
            const Icon = exp.icon;
            return (
              <div
                key={exp.title}
                style={{
                  background: exp.bg,
                  borderRadius: '14px',
                  padding: '16px',
                  border: `1px solid ${exp.accent}22`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '10px',
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: exp.accent, fontWeight: 800, fontSize: '0.98rem' }}>
                    <Icon size={18} />
                    {exp.title}
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.82rem', color: '#475569' }}>
                    {exp.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab(exp.title)}
                  style={{
                    alignSelf: 'flex-start',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: exp.accent,
                    color: '#ffffff',
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  Manage
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Search + Table */}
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
            placeholder="Search experiences by title or ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>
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
              <th style={{ padding: '10px 12px' }}>ID</th>
              <th style={{ padding: '10px 8px' }}>Title</th>
              <th style={{ padding: '10px 8px' }}>Experience</th>
              <th style={{ padding: '10px 8px' }}>Difficulty</th>
              <th style={{ padding: '10px 8px' }}>Classes</th>
              <th style={{ padding: '10px 8px' }}>Participants</th>
              <th style={{ padding: '10px 8px' }}>Submissions</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredExperiences.map((e) => (
              <tr key={e.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{e.id}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{e.title}</td>
                <td style={{ padding: '10px 8px' }}>{e.category}</td>
                <td style={{ padding: '10px 8px' }}>{e.difficulty}</td>
                <td style={{ padding: '10px 8px' }}>{e.eligibleClasses}</td>
                <td style={{ padding: '10px 8px' }}>{e.participants}</td>
                <td style={{ padding: '10px 8px' }}>{e.submissions}</td>
                <td style={{ padding: '10px 8px' }}>{e.status}</td>
                <td style={{ padding: '10px 12px' }}>
                  <button
                    type="button"
                    onClick={() => setDrawerItem(e)}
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
                Experience Details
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
              <div>{drawerItem.id} • {drawerItem.category} ({drawerItem.difficulty})</div>
              <div><strong>Eligible Classes:</strong> {drawerItem.eligibleClasses}</div>
              <div><strong>Participants:</strong> {drawerItem.participants} • Submissions: {drawerItem.submissions}</div>
              <div style={{ marginTop: '6px' }}>Status: <strong>{drawerItem.status}</strong></div>
            </div>
          </div>
        </div>
      )}

      {/* Create Experience Modal */}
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
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Experience</h3>
            <input
              type="text"
              placeholder="Experience Title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as ExperienceCategory)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            >
              <option value="Mystery Challenge">Mystery Challenge</option>
              <option value="Future Me">Future Me</option>
              <option value="Impossible Classroom">Impossible Classroom</option>
              <option value="What If?">What If?</option>
            </select>
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newDifficulty}
                onChange={(e) => setNewDifficulty(e.target.value as 'Easy' | 'Medium' | 'Hard')}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
              <input
                type="text"
                placeholder="Classes (IX–XII)"
                value={newClasses}
                onChange={(e) => setNewClasses(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
            </div>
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
                onClick={() => handleCreate(true)}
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
                onClick={() => handleCreate(false)}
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
