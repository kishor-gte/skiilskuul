import { useState, type FormEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Eye,
  Plus,
  Search,
  Trash2,
  Trophy,
  Users,
} from 'lucide-react';

type CompTab = 'All Competitions' | 'Registration Open' | 'Active' | 'Completed' | 'Drafts' | 'Archived';
type CompStatus = 'Registration Open' | 'Active' | 'Completed' | 'Draft' | 'Archived';

interface TeacherComp {
  id: string;
  title: string;
  category: string;
  participation: 'Individual' | 'Team' | 'Both';
  classes: string;
  deadline: string;
  registered: number;
  pendingEval: number;
  status: CompStatus;
  cover: string;
  description: string;
}

const INITIAL_COMPS: TeacherComp[] = [
  {
    id: 'tc-1',
    title: 'Science Innovation Challenge',
    category: 'Science & Technology',
    participation: 'Team',
    classes: 'Classes 9–12',
    deadline: 'Jan 08, 2027',
    registered: 64,
    pendingEval: 6,
    status: 'Registration Open',
    cover: '/images/competitions/science-innovation.webp',
    description: 'Design a practical sustainability prototype and present your findings.',
  },
  {
    id: 'tc-2',
    title: 'Coding Championship 2026',
    category: 'Coding & Programming',
    participation: 'Individual',
    classes: 'Classes 10–12',
    deadline: 'Dec 30, 2026',
    registered: 88,
    pendingEval: 12,
    status: 'Active',
    cover: '/images/competitions/coding-championship.webp',
    description: 'Solve algorithmic challenges and build fast, clean solutions.',
  },
  {
    id: 'tc-3',
    title: 'National Quiz Battle',
    category: 'General Knowledge',
    participation: 'Both',
    classes: 'Classes 9–12',
    deadline: 'Nov 20, 2026',
    registered: 120,
    pendingEval: 0,
    status: 'Completed',
    cover: '/images/competitions/quiz-battle.webp',
    description: 'Rapid-fire trivia across science, history, and technology.',
  },
];

const PARTICIPANTS = [
  { name: 'Ananya Patel', classCode: 'XII-A', type: 'Team', team: 'Solar Purifier Team', status: 'Approved' },
  { name: 'Kabir Mehta', classCode: 'XI-A', type: 'Individual', team: '–', status: 'Pending' },
];

export function TeacherCompetitionManagerPage() {
  const [comps, setComps] = useState<TeacherComp[]>(INITIAL_COMPS);
  const [activeTab, setActiveTab] = useState<CompTab>('All Competitions');
  const [search, setSearch] = useState('');
  const [detailId, setDetailId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<'Overview' | 'Participants' | 'Evaluate' | 'Results'>('Overview');
  const [participants, setParticipants] = useState(PARTICIPANTS);
  const [evalScore, setEvalScore] = useState('92');
  const [createOpen, setCreateOpen] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newCat, setNewCat] = useState('Science & Technology');
  const [newPart, setNewPart] = useState<TeacherComp['participation']>('Team');
  const [newDeadline, setNewDeadline] = useState('2027-01-15');
  const [newDesc, setNewDesc] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleCreate = (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setComps((prev) => [
      {
        id: `tc-${Date.now()}`,
        title: newTitle.trim(),
        category: newCat,
        participation: newPart,
        classes: 'Classes 9–12',
        deadline: newDeadline,
        registered: 0,
        pendingEval: 0,
        status: asDraft ? 'Draft' : 'Registration Open',
        cover: '/images/competitions/science-innovation.webp',
        description: newDesc.trim() || 'School-wide student competition.',
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewDesc('');
    setCreateOpen(false);
    notify(asDraft ? 'Saved as draft!' : 'Competition published!');
  };

  const q = search.trim().toLowerCase();
  const filtered = comps.filter((c) => {
    if (activeTab === 'Registration Open' && c.status !== 'Registration Open') return false;
    if (activeTab === 'Active' && c.status !== 'Active') return false;
    if (activeTab === 'Completed' && c.status !== 'Completed') return false;
    if (activeTab === 'Drafts' && c.status !== 'Draft') return false;
    if (activeTab === 'Archived' && c.status !== 'Archived') return false;
    if (!q) return true;
    return c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
  });

  const detail = comps.find((c) => c.id === detailId) ?? null;

  if (detail) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setDetailId(null)}
        >
          <ArrowLeft size={15} /> Back to Competition Manager
        </button>

        <section className="cm-detail-hero">
          <img src={detail.cover} alt={detail.title} className="cm-detail-cover" />
          <div className="cm-detail-info">
            <div>
              <span className="sd-pill-teal">{detail.category} • {detail.participation}</span>
              <h1>{detail.title}</h1>
              <p>{detail.description}</p>
              <small style={{ color: '#5b7370' }}>
                {detail.classes} • Deadline: {detail.deadline} • {detail.registered} Registered
              </small>
            </div>
            <span className="sd-pill-gold">{detail.status}</span>
          </div>
        </section>

        <div className="sf-tabs-list">
          {(['Overview', 'Participants', 'Evaluate', 'Results'] as const).map((t) => (
            <button
              key={t}
              type="button"
              className={`sf-tab ${detailTab === t ? 'active' : ''}`}
              onClick={() => setDetailTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        <section className="td-card">
          {detailTab === 'Overview' && (
            <p style={{ fontSize: '0.9rem', color: '#4d6664' }}>
              {detail.description} • {detail.pendingEval} submissions pending evaluation.
            </p>
          )}
          {detailTab === 'Participants' && (
            <div className="sd-stack">
              {participants.map((p, idx) => (
                <div key={p.name} className="sd-list-row">
                  <div>
                    <strong>{p.name} ({p.classCode})</strong>
                    <small>{p.type} • Team: {p.team}</small>
                  </div>
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span className={p.status === 'Approved' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                      {p.status}
                    </span>
                    {p.status === 'Pending' && (
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() =>
                          setParticipants((prev) =>
                            prev.map((x, i) => (i === idx ? { ...x, status: 'Approved' } : x)),
                          )
                        }
                      >
                        Approve
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
          {detailTab === 'Evaluate' && (
            <div className="sd-stack">
              <div className="field">
                <label htmlFor="eval-sc">Assign Score (out of 100)</label>
                <input
                  id="eval-sc"
                  type="number"
                  min={0}
                  max={100}
                  value={evalScore}
                  onChange={(e) => setEvalScore(e.target.value)}
                />
              </div>
              <button
                type="button"
                className="sd-btn-teal"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => notify(`Evaluation saved (${evalScore}/100)!`)}
              >
                Submit Evaluation
              </button>
            </div>
          )}
          {detailTab === 'Results' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>#1 Aasif Khan</strong><small>XII-A • 96/100</small></div>
                <span className="sd-pill-gold">Winner</span>
              </div>
              <button
                type="button"
                className="sd-btn-teal"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => notify('Results published to Student Leaderboard & Talent Passport!')}
              >
                Publish Results
              </button>
            </div>
          )}
        </section>
      </div>
    );
  }

  const activeCount = comps.filter((c) => c.status === 'Active' || c.status === 'Registration Open').length;
  const totalReg = comps.reduce((acc, c) => acc + c.registered, 0);
  const totalPending = comps.reduce((acc, c) => acc + c.pendingEval, 0);
  const completedCount = comps.filter((c) => c.status === 'Completed').length;

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Competition Manager</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Competition Manager</h1>
          <p>Create exciting school competitions, manage student participation and celebrate achievements.</p>
        </div>
        <button type="button" className="sd-btn-teal" onClick={() => setCreateOpen(true)}>
          <Plus size={15} /> Create Competition
        </button>
      </div>

      {/* 5 Summary Cards */}
      <div className="td-stats-row">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><Trophy size={19} color="#2563eb" /></div>
          <div><strong>{comps.length}</strong><span>Total Competitions</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>{activeCount}</strong><span>Active</span></div>
        </article>
        <article className="td-stat-card td-stat-mint">
          <div className="td-stat-icon"><Users size={19} color="#059669" /></div>
          <div><strong>{totalReg}</strong><span>Registered Students</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><ClipboardCheck size={19} color="#7c3aed" /></div>
          <div><strong>{totalPending}</strong><span>Pending Evaluations</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><Trophy size={19} color="#ea580c" /></div>
          <div><strong>{completedCount}</strong><span>Completed</span></div>
        </article>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['All Competitions', 'Registration Open', 'Active', 'Completed', 'Drafts', 'Archived'] as CompTab[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                className={`sf-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ),
          )}
        </div>
      </div>

      {/* Search */}
      <div className="ex-filters-bar">
        <div className="sf-search-pill">
          <Search size={14} />
          <input
            type="search"
            placeholder="Search competitions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Grid */}
      <div className="sd-projects-grid">
        {filtered.map((c) => (
          <article key={c.id} className="ex-project-card">
            <img src={c.cover} alt={c.title} className="ex-proj-thumb" loading="lazy" />
            <div className="ex-proj-body">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{c.category}</span>
                <span className="sd-pill-gold">{c.status}</span>
              </div>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                {c.participation} • {c.registered} Registered • Deadline: {c.deadline}
              </small>
              <div className="ex-card-actions">
                <button type="button" className="sd-btn-teal" onClick={() => setDetailId(c.id)}>
                  <Eye size={13} /> View Details
                </button>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() =>
                      setComps((prev) => [
                        { ...c, id: `tc-${Date.now()}`, title: `${c.title} (Copy)`, status: 'Draft' },
                        ...prev,
                      ])
                    }
                  >
                    <Copy size={13} />
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() =>
                      setComps((prev) =>
                        prev.map((x) => (x.id === c.id ? { ...x, status: 'Archived' } : x)),
                      )
                    }
                  >
                    <Archive size={13} />
                  </button>
                  <button
                    type="button"
                    className="sd-icon-del"
                    onClick={() => setComps((prev) => prev.filter((x) => x.id !== c.id))}
                    aria-label="Delete competition"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Create Competition Modal */}
      {createOpen && (
        <div className="modal-backdrop" onClick={() => setCreateOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => handleCreate(e, false)}
          >
            <h3>Create Competition</h3>
            <div className="field">
              <label htmlFor="cm-title">Competition Name *</label>
              <input
                id="cm-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="cm-cat">Category</label>
                <select id="cm-cat" value={newCat} onChange={(e) => setNewCat(e.target.value)}>
                  <option value="Science & Technology">Science &amp; Technology</option>
                  <option value="Coding & Programming">Coding &amp; Programming</option>
                  <option value="General Knowledge">General Knowledge</option>
                  <option value="Creative Writing">Creative Writing</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="cm-part">Participation</label>
                <select
                  id="cm-part"
                  value={newPart}
                  onChange={(e) => setNewPart(e.target.value as TeacherComp['participation'])}
                >
                  <option value="Individual">Individual</option>
                  <option value="Team">Team</option>
                  <option value="Both">Both</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="cm-dl">Registration Deadline</label>
              <input
                id="cm-dl"
                type="date"
                value={newDeadline}
                onChange={(e) => setNewDeadline(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="cm-desc">Description</label>
              <textarea
                id="cm-desc"
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setCreateOpen(false)}>
                Cancel
              </button>
              <button type="button" className="sd-quick-btn" onClick={(e) => handleCreate(e, true)}>
                Save Draft
              </button>
              <button type="submit" className="sd-btn-teal">
                Publish Now
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
