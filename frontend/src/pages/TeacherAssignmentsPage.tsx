import { useState, type FormEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Copy,
  FileText,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';

type AssignTab = 'All Assignments' | 'Active' | 'Drafts' | 'Scheduled' | 'Completed' | 'Archived';
type AssignStatus = 'Active' | 'Draft' | 'Scheduled' | 'Completed' | 'Archived';

interface SubmissionRecord {
  id: string;
  student: string;
  classCode: string;
  submittedAt: string;
  answer: string;
  status: 'Pending Review' | 'Reviewed';
  marks?: number;
  feedback?: string;
}

interface AssignmentItem {
  id: string;
  title: string;
  subject: string;
  classCode: string;
  dueDate: string;
  maxMarks: number;
  totalStudents: number;
  submitted: number;
  pending: number;
  status: AssignStatus;
  description: string;
  submissions: SubmissionRecord[];
}

const INITIAL_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'asg-1',
    title: 'Chapter 5: Laws of Motion Problem Set',
    subject: 'Physics',
    classCode: 'XI-A',
    dueDate: 'Dec 26, 2026',
    maxMarks: 50,
    totalStudents: 42,
    submitted: 37,
    pending: 5,
    status: 'Active',
    description: 'Solve numerical problems 1–15 from Chapter 5 and show free-body diagrams.',
    submissions: [
      {
        id: 'sub-1',
        student: 'Kabir Mehta',
        classCode: 'XI-A',
        submittedAt: 'Today, 10:15 AM',
        answer: 'Attached PDF with all 15 free-body diagrams and step-by-step derivations.',
        status: 'Pending Review',
      },
      {
        id: 'sub-2',
        student: 'Ananya Patel',
        classCode: 'XI-A',
        submittedAt: 'Yesterday, 6:40 PM',
        answer: 'Completed all 15 problems with verification.',
        status: 'Reviewed',
        marks: 48,
        feedback: 'Excellent diagrams and clear derivations!',
      },
    ],
  },
  {
    id: 'asg-2',
    title: 'Python Stack & Queue Implementation',
    subject: 'Computer Science',
    classCode: 'XII-A',
    dueDate: 'Dec 28, 2026',
    maxMarks: 100,
    totalStudents: 36,
    submitted: 30,
    pending: 0,
    status: 'Active',
    description: 'Implement Stack and Queue classes in Python with unit tests.',
    submissions: [],
  },
  {
    id: 'asg-3',
    title: 'Calculus Integrals Worksheet (Draft)',
    subject: 'Mathematics',
    classCode: 'X-A',
    dueDate: 'Jan 05, 2027',
    maxMarks: 40,
    totalStudents: 34,
    submitted: 0,
    pending: 0,
    status: 'Draft',
    description: 'Practice worksheet for definite integrals.',
    submissions: [],
  },
];

export function TeacherAssignmentsPage() {
  const [assignments, setAssignments] = useState<AssignmentItem[]>(INITIAL_ASSIGNMENTS);
  const [activeTab, setActiveTab] = useState<AssignTab>('All Assignments');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [detailId, setDetailId] = useState<string | null>(null);
  const [reviewSub, setReviewSub] = useState<SubmissionRecord | null>(null);
  const [marksInput, setMarksInput] = useState('');
  const [feedbackInput, setFeedbackInput] = useState('');

  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Physics');
  const [newClass, setNewClass] = useState('XI-A');
  const [newDue, setNewDue] = useState('2026-12-30');
  const [newMarks, setNewMarks] = useState('50');
  const [newDesc, setNewDesc] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleCreate = (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      notify('Assignment title is required.');
      return;
    }
    const created: AssignmentItem = {
      id: `asg-${Date.now()}`,
      title: newTitle.trim(),
      subject: newSubject,
      classCode: newClass,
      dueDate: newDue,
      maxMarks: Number(newMarks) || 50,
      totalStudents: 38,
      submitted: 0,
      pending: 0,
      status: asDraft ? 'Draft' : 'Active',
      description: newDesc.trim() || 'Complete the assigned learning task.',
      submissions: [],
    };
    setAssignments((prev) => [created, ...prev]);
    setNewTitle('');
    setNewDesc('');
    setCreateOpen(false);
    notify(asDraft ? 'Saved as draft!' : 'Assignment published!');
  };

  const handleSaveEvaluation = (e: FormEvent) => {
    e.preventDefault();
    if (!detailId || !reviewSub) return;
    const detail = assignments.find((a) => a.id === detailId);
    const max = detail?.maxMarks ?? 100;
    const numMarks = Number(marksInput);
    if (Number.isNaN(numMarks) || numMarks < 0 || numMarks > max) {
      notify(`Marks must be between 0 and ${max}.`);
      return;
    }
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === detailId
          ? {
              ...a,
              pending: Math.max(0, a.pending - (reviewSub.status === 'Pending Review' ? 1 : 0)),
              submissions: a.submissions.map((s) =>
                s.id === reviewSub.id
                  ? { ...s, status: 'Reviewed', marks: numMarks, feedback: feedbackInput }
                  : s,
              ),
            }
          : a,
      ),
    );
    setReviewSub(null);
    setMarksInput('');
    setFeedbackInput('');
    notify('Evaluation saved and student notified!');
  };

  const q = search.trim().toLowerCase();
  const filtered = assignments.filter((a) => {
    if (activeTab === 'Active' && a.status !== 'Active') return false;
    if (activeTab === 'Drafts' && a.status !== 'Draft') return false;
    if (activeTab === 'Scheduled' && a.status !== 'Scheduled') return false;
    if (activeTab === 'Completed' && a.status !== 'Completed') return false;
    if (activeTab === 'Archived' && a.status !== 'Archived') return false;
    if (subjectFilter !== 'All' && a.subject !== subjectFilter) return false;
    if (!q) return true;
    return (
      a.title.toLowerCase().includes(q) ||
      a.subject.toLowerCase().includes(q) ||
      a.classCode.toLowerCase().includes(q)
    );
  });

  const detail = assignments.find((a) => a.id === detailId) ?? null;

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
          <ArrowLeft size={15} /> Back to Assignments
        </button>

        <section className="td-card">
          <div className="td-card-head">
            <div>
              <span className="sd-pill-teal">{detail.subject} • {detail.classCode}</span>
              <h1 style={{ fontSize: '1.4rem', color: '#0f3d3e', marginTop: '6px' }}>
                {detail.title}
              </h1>
              <p style={{ fontSize: '0.88rem', color: '#4d6664', marginTop: '4px' }}>
                {detail.description}
              </p>
              <small style={{ color: '#5b7370' }}>
                Due: {detail.dueDate} • Max Marks: {detail.maxMarks} • Submitted: {detail.submitted}/
                {detail.totalStudents}
              </small>
            </div>
            <span className="sd-pill-gold">{detail.pending} Pending Review</span>
          </div>
        </section>

        <section className="td-card">
          <div className="td-card-head"><h2>Student Submissions</h2></div>
          {detail.submissions.length === 0 ? (
            <div className="ex-empty">
              <p>No student submissions have been received yet.</p>
            </div>
          ) : (
            <div className="sd-stack">
              {detail.submissions.map((s) => (
                <div key={s.id} className="sd-list-row">
                  <div>
                    <strong>{s.student} ({s.classCode})</strong>
                    <small>{s.submittedAt} • {s.answer}</small>
                    {s.marks !== undefined && (
                      <small style={{ display: 'block', color: '#0f766e', fontWeight: 600 }}>
                        Marks: {s.marks}/{detail.maxMarks} • {s.feedback}
                      </small>
                    )}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <span className={s.status === 'Reviewed' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                      {s.status}
                    </span>
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() => {
                        setReviewSub(s);
                        setMarksInput(s.marks !== undefined ? String(s.marks) : '');
                        setFeedbackInput(s.feedback ?? '');
                      }}
                    >
                      Review
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {reviewSub && (
          <div className="modal-backdrop" onClick={() => setReviewSub(null)}>
            <form
              className="modal-card sd-edit-modal"
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleSaveEvaluation}
            >
              <h3>Review: {reviewSub.student}</h3>
              <p style={{ fontSize: '0.84rem', color: '#4d6664', marginBottom: '12px' }}>
                {reviewSub.answer}
              </p>
              <div className="field">
                <label htmlFor="ev-marks">Marks (Max {detail.maxMarks}) *</label>
                <input
                  id="ev-marks"
                  type="number"
                  min={0}
                  max={detail.maxMarks}
                  value={marksInput}
                  onChange={(e) => setMarksInput(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="ev-fb">Feedback</label>
                <textarea
                  id="ev-fb"
                  rows={3}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder="Write constructive feedback..."
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '14px' }}>
                <button type="button" className="sd-quick-btn" onClick={() => setReviewSub(null)}>
                  Cancel
                </button>
                <button type="submit" className="sd-btn-teal">
                  Save Evaluation
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  const activeCount = assignments.filter((a) => a.status === 'Active').length;
  const totalSubs = assignments.reduce((acc, a) => acc + a.submitted, 0);
  const pendingCount = assignments.reduce((acc, a) => acc + a.pending, 0);

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Assignments</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Assignments</h1>
          <p>Create learning tasks, track student submissions and review academic performance.</p>
        </div>
        <button type="button" className="sd-btn-teal" onClick={() => setCreateOpen(true)}>
          <Plus size={15} /> Create Assignment
        </button>
      </div>

      {/* 5 Statistics Cards */}
      <div className="td-stats-row">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><FileText size={19} color="#2563eb" /></div>
          <div><strong>{assignments.length}</strong><span>Total Assignments</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>{activeCount}</strong><span>Active</span></div>
        </article>
        <article className="td-stat-card td-stat-mint">
          <div className="td-stat-icon"><ClipboardCheck size={19} color="#059669" /></div>
          <div><strong>{totalSubs}</strong><span>Total Submissions</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><Clock size={19} color="#7c3aed" /></div>
          <div><strong>{pendingCount}</strong><span>Pending Reviews</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><Clock size={19} color="#ea580c" /></div>
          <div><strong>2</strong><span>Overdue</span></div>
        </article>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['All Assignments', 'Active', 'Drafts', 'Scheduled', 'Completed', 'Archived'] as AssignTab[]).map(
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
            placeholder="Search assignment, subject, class..."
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

      {/* Assignment List */}
      <div className="sd-stack">
        {filtered.map((a) => (
          <article key={a.id} className="td-card">
            <div className="sd-project-top">
              <span className="sd-pill-teal">{a.subject} • {a.classCode}</span>
              <span className="sd-pill-gold">{a.status}</span>
            </div>
            <h3 style={{ fontSize: '1.06rem', color: '#0f3d3e', margin: '8px 0 4px' }}>{a.title}</h3>
            <p style={{ fontSize: '0.86rem', color: '#4d6664', marginBottom: '10px' }}>
              {a.description}
            </p>
            <div className="ex-card-actions">
              <small style={{ color: '#5b7370' }}>
                Due: {a.dueDate} • Marks: {a.maxMarks} • Submitted: {a.submitted}/{a.totalStudents} •
                Pending: {a.pending}
              </small>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setDetailId(a.id)}
                >
                  View Details
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => {
                    setAssignments((prev) => [
                      { ...a, id: `asg-${Date.now()}`, title: `${a.title} (Copy)`, status: 'Draft' },
                      ...prev,
                    ]);
                    notify('Assignment duplicated as draft.');
                  }}
                >
                  <Copy size={13} />
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() =>
                    setAssignments((prev) =>
                      prev.map((x) => (x.id === a.id ? { ...x, status: 'Archived' } : x)),
                    )
                  }
                >
                  <Archive size={13} />
                </button>
                <button
                  type="button"
                  className="sd-icon-del"
                  onClick={() => setAssignments((prev) => prev.filter((x) => x.id !== a.id))}
                  aria-label="Delete assignment"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Create Assignment Modal */}
      {createOpen && (
        <div className="modal-backdrop" onClick={() => setCreateOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => handleCreate(e, false)}
          >
            <h3>Create Assignment</h3>
            <div className="field">
              <label htmlFor="as-title">Assignment Title *</label>
              <input
                id="as-title"
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="as-sub">Subject</label>
                <select id="as-sub" value={newSubject} onChange={(e) => setNewSubject(e.target.value)}>
                  <option value="Physics">Physics</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Computer Science">Computer Science</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="as-cls">Class</label>
                <select id="as-cls" value={newClass} onChange={(e) => setNewClass(e.target.value)}>
                  <option value="XI-A">XI-A</option>
                  <option value="XI-B">XI-B</option>
                  <option value="XII-A">XII-A</option>
                  <option value="X-A">X-A</option>
                </select>
              </div>
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="as-due">Due Date</label>
                <input
                  id="as-due"
                  type="date"
                  value={newDue}
                  onChange={(e) => setNewDue(e.target.value)}
                />
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="as-marks">Max Marks</label>
                <input
                  id="as-marks"
                  type="number"
                  value={newMarks}
                  onChange={(e) => setNewMarks(e.target.value)}
                />
              </div>
            </div>
            <div className="field">
              <label htmlFor="as-desc">Instructions</label>
              <textarea
                id="as-desc"
                rows={3}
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
                Publish Assignment
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
