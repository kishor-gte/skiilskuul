import { useState, type FormEvent } from 'react';
import {
  Archive,
  BookOpen,
  CheckCircle2,
  Eye,
  FileText,
  FolderOpen,
  Link2,
  Plus,
  Search,
  Trash2,
  Upload,
  Video,
} from 'lucide-react';

type ContentTab =
  | 'All Content'
  | 'Videos'
  | 'Study Notes'
  | 'Documents & Resources'
  | 'Drafts'
  | 'Archived';

type ContentType = 'Video' | 'Notes' | 'PDF' | 'External Link';
type ContentStatus = 'Published' | 'Draft' | 'Archived';

interface LearningResource {
  id: string;
  title: string;
  description: string;
  subject: string;
  chapter: string;
  type: ContentType;
  targetClasses: string;
  status: ContentStatus;
  views: number;
  date: string;
  cover?: string;
  videoUrl?: string;
}

const INITIAL_RESOURCES: LearningResource[] = [
  {
    id: 'res-1',
    title: 'Laws of Motion — Visual Intuition',
    description: 'Newton’s three laws explained with real-world lab demonstrations.',
    subject: 'Physics',
    chapter: 'Chapter 5: Laws of Motion',
    type: 'Video',
    targetClasses: 'XI-A, XI-B',
    status: 'Published',
    views: 142,
    date: 'Dec 21, 2026',
    cover: '/images/subjects/science.webp',
    videoUrl: '/videos/slide-1.mp4',
  },
  {
    id: 'res-2',
    title: 'Python Data Structures & Algorithms Notes',
    description: 'Comprehensive PDF notes covering Stacks, Queues, and Trees.',
    subject: 'Computer Science',
    chapter: 'Chapter 1: Data Structures',
    type: 'Notes',
    targetClasses: 'XII-A',
    status: 'Published',
    views: 98,
    date: 'Dec 19, 2026',
    cover: '/images/subjects/computer-science.webp',
  },
  {
    id: 'res-3',
    title: 'Calculus Formula Sheet (Term 2)',
    description: 'Quick-revision PDF sheet for differentiation and integration.',
    subject: 'Mathematics',
    chapter: 'Chapter 4: Integrals',
    type: 'PDF',
    targetClasses: 'X-A, XII-A',
    status: 'Published',
    views: 215,
    date: 'Dec 15, 2026',
    cover: '/images/subjects/mathematics.webp',
  },
  {
    id: 'res-4',
    title: 'Electrostatics Practice Worksheet (Draft)',
    description: '20 numerical problems for Class 12 Physics revision.',
    subject: 'Physics',
    chapter: 'Chapter 1: Electrostatics',
    type: 'PDF',
    targetClasses: 'XII-A',
    status: 'Draft',
    views: 0,
    date: 'Edited yesterday',
  },
];

export function TeacherLearningContentPage() {
  const [resources, setResources] = useState<LearningResource[]>(INITIAL_RESOURCES);
  const [activeTab, setActiveTab] = useState<ContentTab>('All Content');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [uploadOpen, setUploadOpen] = useState(false);
  const [previewItem, setPreviewItem] = useState<LearningResource | null>(null);

  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSubject, setNewSubject] = useState('Physics');
  const [newChapter, setNewChapter] = useState('');
  const [newType, setNewType] = useState<ContentType>('Video');
  const [newClasses, setNewClasses] = useState('XI-A, XI-B');
  const [fileName, setFileName] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleUpload = (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      notify('Content title is required.');
      return;
    }
    const created: LearningResource = {
      id: `res-${Date.now()}`,
      title: newTitle.trim(),
      description: newDesc.trim() || `${newSubject} learning resource`,
      subject: newSubject,
      chapter: newChapter.trim() || 'General',
      type: newType,
      targetClasses: newClasses,
      status: asDraft ? 'Draft' : 'Published',
      views: 0,
      date: 'Just now',
      cover: '/images/subjects/science.webp',
      videoUrl: newType === 'Video' ? '/videos/slide-1.mp4' : undefined,
    };
    setResources((prev) => [created, ...prev]);
    setNewTitle('');
    setNewDesc('');
    setNewChapter('');
    setFileName(null);
    setUploadOpen(false);
    notify(asDraft ? 'Saved as draft!' : 'Learning content published!');
  };

  const q = search.trim().toLowerCase();
  const filtered = resources.filter((r) => {
    if (activeTab === 'Videos' && r.type !== 'Video') return false;
    if (activeTab === 'Study Notes' && r.type !== 'Notes') return false;
    if (activeTab === 'Documents & Resources' && r.type !== 'PDF' && r.type !== 'External Link') return false;
    if (activeTab === 'Drafts' && r.status !== 'Draft') return false;
    if (activeTab === 'Archived' && r.status !== 'Archived') return false;
    if (subjectFilter !== 'All' && r.subject !== subjectFilter) return false;
    if (!q) return true;
    return (
      r.title.toLowerCase().includes(q) ||
      r.subject.toLowerCase().includes(q) ||
      r.chapter.toLowerCase().includes(q)
    );
  });

  const videoCount = resources.filter((r) => r.type === 'Video').length;
  const notesCount = resources.filter((r) => r.type === 'Notes' || r.type === 'PDF').length;
  const pubCount = resources.filter((r) => r.status === 'Published').length;
  const draftCount = resources.filter((r) => r.status === 'Draft').length;

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Learning Content</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Learning Content</h1>
          <p>Create, upload and share learning resources with your students.</p>
        </div>
        <button type="button" className="sd-btn-teal" onClick={() => setUploadOpen(true)}>
          <Plus size={15} /> Upload Content
        </button>
      </div>

      {/* 5 Statistics Cards */}
      <div className="td-stats-row">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><FolderOpen size={19} color="#2563eb" /></div>
          <div><strong>{resources.length}</strong><span>Total Resources</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><Video size={19} color="#ea580c" /></div>
          <div><strong>{videoCount}</strong><span>Videos</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><FileText size={19} color="#7c3aed" /></div>
          <div><strong>{notesCount}</strong><span>Study Notes</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>{pubCount}</strong><span>Published</span></div>
        </article>
        <article className="td-stat-card td-stat-mint">
          <div className="td-stat-icon"><BookOpen size={19} color="#059669" /></div>
          <div><strong>{draftCount}</strong><span>Drafts</span></div>
        </article>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(
            [
              'All Content',
              'Videos',
              'Study Notes',
              'Documents & Resources',
              'Drafts',
              'Archived',
            ] as ContentTab[]
          ).map((tab) => (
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
          ))}
        </div>
      </div>

      {/* Search & Filters */}
      <div className="ex-filters-bar">
        <div className="sf-search-pill">
          <Search size={14} />
          <input
            type="search"
            placeholder="Search content, subject, chapter..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Mathematics">Mathematics</option>
          <option value="Computer Science">Computer Science</option>
        </select>
      </div>

      {/* Content Grid */}
      {filtered.length === 0 ? (
        <div className="td-card ex-empty">
          <p>No learning resources match this filter.</p>
          <button type="button" className="sd-btn-teal" onClick={() => setUploadOpen(true)}>
            Upload Content
          </button>
        </div>
      ) : (
        <div className="sd-projects-grid">
          {filtered.map((res) => (
            <article key={res.id} className="ex-project-card">
              {res.cover && (
                <img src={res.cover} alt={res.title} className="ex-proj-thumb" loading="lazy" />
              )}
              <div className="ex-proj-body">
                <div className="sd-project-top">
                  <span className="sd-pill-teal">{res.subject} • {res.type}</span>
                  <span className="sd-pill-gold">{res.status}</span>
                </div>
                <h3>{res.title}</h3>
                <p>{res.description}</p>
                <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                  {res.chapter} • Classes: {res.targetClasses} • {res.views} views
                </small>
                <div className="ex-card-actions">
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => setPreviewItem(res)}
                  >
                    <Eye size={13} /> Preview
                  </button>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() =>
                        setResources((prev) =>
                          prev.map((x) =>
                            x.id === res.id
                              ? { ...x, status: x.status === 'Published' ? 'Draft' : 'Published' }
                              : x,
                          ),
                        )
                      }
                    >
                      {res.status === 'Published' ? 'Unpublish' : 'Publish'}
                    </button>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() =>
                        setResources((prev) =>
                          prev.map((x) => (x.id === res.id ? { ...x, status: 'Archived' } : x)),
                        )
                      }
                      aria-label="Archive"
                    >
                      <Archive size={13} />
                    </button>
                    <button
                      type="button"
                      className="sd-icon-del"
                      onClick={() => setResources((prev) => prev.filter((x) => x.id !== res.id))}
                      aria-label="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Upload Content Modal */}
      {uploadOpen && (
        <div className="modal-backdrop" onClick={() => setUploadOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => handleUpload(e, false)}
          >
            <h3>Upload Learning Content</h3>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="lc-type">Content Type</label>
                <select
                  id="lc-type"
                  value={newType}
                  onChange={(e) => setNewType(e.target.value as ContentType)}
                >
                  <option value="Video">Video Lesson</option>
                  <option value="Notes">Study Notes</option>
                  <option value="PDF">PDF Document</option>
                  <option value="External Link">External Link</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="lc-sub">Subject</label>
                <select
                  id="lc-sub"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                >
                  <option value="Physics">Physics</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="Chemistry">Chemistry</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="lc-title">Content Title *</label>
              <input
                id="lc-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="lc-ch">Chapter / Topic</label>
              <input
                id="lc-ch"
                type="text"
                value={newChapter}
                onChange={(e) => setNewChapter(e.target.value)}
                placeholder="e.g. Chapter 5: Laws of Motion"
              />
            </div>
            <div className="field">
              <label htmlFor="lc-cls">Target Classes</label>
              <input
                id="lc-cls"
                type="text"
                value={newClasses}
                onChange={(e) => setNewClasses(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="lc-desc">Description</label>
              <textarea
                id="lc-desc"
                rows={2}
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="lc-file" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Upload size={14} /> {newType === 'External Link' ? 'Resource URL' : 'Attach File (MP4, PDF, DOCX)'}
              </label>
              {newType === 'External Link' ? (
                <input id="lc-file" type="url" placeholder="https://..." />
              ) : (
                <input
                  id="lc-file"
                  type="file"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              )}
              {fileName && <small style={{ color: '#0f766e' }}>Selected: {fileName}</small>}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setUploadOpen(false)}>
                Cancel
              </button>
              <button type="button" className="sd-quick-btn" onClick={(e) => handleUpload(e, true)}>
                Save Draft
              </button>
              <button type="submit" className="sd-btn-teal">
                Publish Now
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Preview Modal */}
      {previewItem && (
        <div className="modal-backdrop" onClick={() => setPreviewItem(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            {previewItem.videoUrl ? (
              <video
                src={previewItem.videoUrl}
                poster={previewItem.cover}
                controls
                playsInline
                style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
              />
            ) : (
              <div className="sd-list-row" style={{ marginBottom: '12px' }}>
                <span><Link2 size={14} /> {previewItem.type} Document Preview</span>
                <span className="sd-pill-teal">{previewItem.subject}</span>
              </div>
            )}
            <h3>{previewItem.title}</h3>
            <p style={{ fontSize: '0.86rem', color: '#4d6664', margin: '6px 0 12px' }}>
              {previewItem.description}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="sd-btn-teal" onClick={() => setPreviewItem(null)}>
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
