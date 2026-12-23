import { useState, type FormEvent } from 'react';
import {
  Archive,
  CheckCircle2,
  Clock,
  Copy,
  FileText,
  Megaphone,
  Pin,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';

type AnnTab = 'All Announcements' | 'Published' | 'Scheduled' | 'Drafts' | 'Archived';
type AnnStatus = 'Published' | 'Scheduled' | 'Draft' | 'Archived';

interface Announcement {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'Normal' | 'Important' | 'Urgent';
  target: string;
  date: string;
  status: AnnStatus;
  pinned?: boolean;
}

const INITIAL_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Winter Science Exhibition',
    description: 'Our school will be hosting a Science Exhibition on Dec 30. All science models must be registered by Dec 26.',
    category: 'Event Announcement',
    priority: 'Important',
    target: 'All Assigned Classes',
    date: '2 hours ago',
    status: 'Published',
    pinned: true,
  },
  {
    id: 'ann-2',
    title: 'Project Submission Reminder',
    description: 'Class XII – Submit your final Computer Science projects by Dec 25.',
    category: 'Assignment Reminder',
    priority: 'Urgent',
    target: 'XII-A',
    date: '1 day ago',
    status: 'Published',
  },
  {
    id: 'ann-3',
    title: 'Unit Test 3 Syllabus Update',
    description: 'Physics Chapters 1–5 will be covered in the upcoming January assessment.',
    category: 'Exam Announcement',
    priority: 'Normal',
    target: 'XI-A, XI-B',
    date: 'Scheduled: Dec 26, 9:00 AM',
    status: 'Scheduled',
  },
  {
    id: 'ann-4',
    title: 'Lab Safety Guidelines (Draft)',
    description: 'Updated chemistry and physics lab safety rules for Term 2.',
    category: 'Academic Notice',
    priority: 'Normal',
    target: 'All Assigned Classes',
    date: 'Edited yesterday',
    status: 'Draft',
  },
];

export function TeacherAnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(INITIAL_ANNOUNCEMENTS);
  const [activeTab, setActiveTab] = useState<AnnTab>('All Announcements');
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState('General Update');
  const [priority, setPriority] = useState<Announcement['priority']>('Normal');
  const [target, setTarget] = useState('All Assigned Classes');
  const [scheduleDate, setScheduleDate] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleCreate = (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!title.trim() || !desc.trim()) {
      notify('Title and description are required.');
      return;
    }
    const status: AnnStatus = asDraft ? 'Draft' : scheduleDate ? 'Scheduled' : 'Published';
    setAnnouncements((prev) => [
      {
        id: `ann-${Date.now()}`,
        title: title.trim(),
        description: desc.trim(),
        category,
        priority,
        target,
        date: asDraft ? 'Saved just now' : scheduleDate ? `Scheduled: ${scheduleDate}` : 'Just now',
        status,
      },
      ...prev,
    ]);
    setTitle('');
    setDesc('');
    setScheduleDate('');
    setModalOpen(false);
    notify(asDraft ? 'Saved as draft!' : status === 'Scheduled' ? 'Announcement scheduled!' : 'Announcement published!');
  };

  const q = search.trim().toLowerCase();
  const filtered = announcements
    .filter((a) => {
      if (activeTab === 'Published' && a.status !== 'Published') return false;
      if (activeTab === 'Scheduled' && a.status !== 'Scheduled') return false;
      if (activeTab === 'Drafts' && a.status !== 'Draft') return false;
      if (activeTab === 'Archived' && a.status !== 'Archived') return false;
      if (priorityFilter !== 'All' && a.priority !== priorityFilter) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.target.toLowerCase().includes(q)
      );
    })
    .sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

  const totalCount = announcements.length;
  const pubCount = announcements.filter((a) => a.status === 'Published').length;
  const schedCount = announcements.filter((a) => a.status === 'Scheduled').length;
  const draftCount = announcements.filter((a) => a.status === 'Draft').length;

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Announcements</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Announcements</h1>
          <p>Share important updates, classroom news and information with your students.</p>
        </div>
        <button type="button" className="sd-btn-teal" onClick={() => setModalOpen(true)}>
          <Plus size={15} /> Create Announcement
        </button>
      </div>

      {/* 4 Statistics Cards */}
      <div className="ev-stats-grid">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><Megaphone size={19} color="#2563eb" /></div>
          <div><strong>{totalCount}</strong><span>Total Announcements</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>{pubCount}</strong><span>Published</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><Clock size={19} color="#ea580c" /></div>
          <div><strong>{schedCount}</strong><span>Scheduled</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><FileText size={19} color="#7c3aed" /></div>
          <div><strong>{draftCount}</strong><span>Drafts</span></div>
        </article>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['All Announcements', 'Published', 'Scheduled', 'Drafts', 'Archived'] as AnnTab[]).map(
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

      {/* Search & Filters */}
      <div className="ex-filters-bar">
        <div className="sf-search-pill">
          <Search size={14} />
          <input
            type="search"
            placeholder="Search announcements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
          <option value="All">All Priorities</option>
          <option value="Normal">Normal</option>
          <option value="Important">Important</option>
          <option value="Urgent">Urgent</option>
        </select>
      </div>

      {/* List */}
      <div className="sd-stack">
        {filtered.length === 0 ? (
          <div className="td-card ex-empty">
            <p>No announcements match your filter.</p>
          </div>
        ) : (
          filtered.map((a) => (
            <article key={a.id} className="td-card">
              <div className="sd-project-top">
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
                  {a.pinned && <Pin size={14} color="#ea580c" />}
                  <span className="sd-pill-teal">{a.category}</span>
                  <span className="sd-pill-gold">{a.priority}</span>
                </div>
                <span className="sd-pill-teal">{a.status}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {a.title}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#4d6664', marginBottom: '10px' }}>
                {a.description}
              </p>
              <div className="ex-card-actions">
                <small style={{ color: '#5b7370' }}>
                  Target: {a.target} • {a.date}
                </small>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() =>
                      setAnnouncements((prev) =>
                        prev.map((x) => (x.id === a.id ? { ...x, pinned: !x.pinned } : x)),
                      )
                    }
                  >
                    <Pin size={13} /> {a.pinned ? 'Unpin' : 'Pin'}
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => {
                      setAnnouncements((prev) => [
                        { ...a, id: `ann-${Date.now()}`, title: `${a.title} (Copy)`, status: 'Draft', pinned: false },
                        ...prev,
                      ]);
                      notify('Announcement duplicated as draft.');
                    }}
                  >
                    <Copy size={13} />
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() =>
                      setAnnouncements((prev) =>
                        prev.map((x) => (x.id === a.id ? { ...x, status: 'Archived' } : x)),
                      )
                    }
                  >
                    <Archive size={13} />
                  </button>
                  <button
                    type="button"
                    className="sd-icon-del"
                    onClick={() => setAnnouncements((prev) => prev.filter((x) => x.id !== a.id))}
                    aria-label="Delete announcement"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Create Announcement Modal */}
      {modalOpen && (
        <div className="modal-backdrop" onClick={() => setModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => handleCreate(e, false)}
          >
            <h3>Create Announcement</h3>
            <div className="field">
              <label htmlFor="ann-title">Title *</label>
              <input
                id="ann-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="ann-desc">Description *</label>
              <textarea
                id="ann-desc"
                rows={3}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                required
              />
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="ann-cat">Category</label>
                <select id="ann-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="General Update">General Update</option>
                  <option value="Academic Notice">Academic Notice</option>
                  <option value="Assignment Reminder">Assignment Reminder</option>
                  <option value="Exam Announcement">Exam Announcement</option>
                  <option value="Event Announcement">Event Announcement</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="ann-pri">Priority</label>
                <select
                  id="ann-pri"
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as Announcement['priority'])}
                >
                  <option value="Normal">Normal</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="ann-tgt">Target Audience</label>
                <select id="ann-tgt" value={target} onChange={(e) => setTarget(e.target.value)}>
                  <option value="All Assigned Classes">All Assigned Classes</option>
                  <option value="XI-A">XI-A (Physics)</option>
                  <option value="XII-A">XII-A (Computer Science)</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="ann-sch">Schedule Date (optional)</label>
                <input
                  id="ann-sch"
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => setScheduleDate(e.target.value)}
                />
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setModalOpen(false)}>
                Cancel
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={(e) => handleCreate(e, true)}
              >
                Save Draft
              </button>
              <button type="submit" className="sd-btn-teal">
                {scheduleDate ? 'Schedule' : 'Publish Now'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
