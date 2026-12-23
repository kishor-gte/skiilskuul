import { useState, type FormEvent } from 'react';
import {
  Archive,
  ArrowLeft,
  BarChart2,
  CheckCircle2,
  Copy,
  Download,
  Eye,
  HelpCircle,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';

type QuizTab = 'All Quizzes' | 'Published' | 'Drafts' | 'Scheduled' | 'Completed' | 'Archived';
type QuizStatus = 'Published' | 'Draft' | 'Scheduled' | 'Completed' | 'Archived';

interface QuizQuestion {
  id: string;
  text: string;
  type: 'MCQ' | 'True/False';
  options: string[];
  correctIdx: number;
  marks: number;
}

interface QuizItem {
  id: string;
  title: string;
  subject: string;
  classCode: string;
  durationMin: number;
  totalMarks: number;
  attempts: number;
  avgScore: number;
  status: QuizStatus;
  questions: QuizQuestion[];
}

const INITIAL_QUIZZES: QuizItem[] = [
  {
    id: 'qz-1',
    title: 'Physics: Laws of Motion Quiz',
    subject: 'Physics',
    classCode: 'XI-A',
    durationMin: 20,
    totalMarks: 20,
    attempts: 38,
    avgScore: 86,
    status: 'Published',
    questions: [
      {
        id: 'q1',
        text: 'What is the SI unit of Force?',
        type: 'MCQ',
        options: ['Joule', 'Watt', 'Newton', 'Pascal'],
        correctIdx: 2,
        marks: 5,
      },
    ],
  },
  {
    id: 'qz-2',
    title: 'Python Data Structures Assessment',
    subject: 'Computer Science',
    classCode: 'XII-A',
    durationMin: 30,
    totalMarks: 30,
    attempts: 34,
    avgScore: 91,
    status: 'Published',
    questions: [],
  },
  {
    id: 'qz-3',
    title: 'Trigonometry & Calculus Mock Quiz (Draft)',
    subject: 'Mathematics',
    classCode: 'X-A',
    durationMin: 25,
    totalMarks: 25,
    attempts: 0,
    avgScore: 0,
    status: 'Draft',
    questions: [],
  },
];

const ATTEMPTS = [
  { student: 'Ananya Patel', classCode: 'XI-A', attempt: 1, date: 'Today, 10:05 AM', score: '19/20', pct: '95%', status: 'Evaluated' },
  { student: 'Kabir Mehta', classCode: 'XI-A', attempt: 1, date: 'Yesterday', score: '17/20', pct: '85%', status: 'Evaluated' },
  { student: 'Devansh Rao', classCode: 'XI-A', attempt: 1, date: 'Yesterday', score: 'Pending', pct: '–', status: 'Pending' },
];

export function TeacherQuizManagerPage() {
  const [quizzes, setQuizzes] = useState<QuizItem[]>(INITIAL_QUIZZES);
  const [activeTab, setActiveTab] = useState<QuizTab>('All Quizzes');
  const [search, setSearch] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [viewResults, setViewResults] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Physics');
  const [newClass, setNewClass] = useState('XI-A');
  const [newDuration, setNewDuration] = useState('20');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qCorrect, setQCorrect] = useState(0);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const handleAddQuestion = () => {
    if (!qText.trim() || !qOptA.trim() || !qOptB.trim()) {
      notify('Enter question text and at least 2 options.');
      return;
    }
    setQuestions((prev) => [
      ...prev,
      {
        id: `q-${Date.now()}`,
        text: qText.trim(),
        type: 'MCQ',
        options: [qOptA.trim(), qOptB.trim()],
        correctIdx: qCorrect,
        marks: 5,
      },
    ]);
    setQText('');
    setQOptA('');
    setQOptB('');
  };

  const handleSaveQuiz = (e: FormEvent, asDraft = false) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      notify('Quiz title is required.');
      return;
    }
    const totalMarks = questions.reduce((acc, q) => acc + q.marks, 0) || 20;
    setQuizzes((prev) => [
      {
        id: `qz-${Date.now()}`,
        title: newTitle.trim(),
        subject: newSubject,
        classCode: newClass,
        durationMin: Number(newDuration) || 20,
        totalMarks,
        attempts: 0,
        avgScore: 0,
        status: asDraft ? 'Draft' : 'Published',
        questions,
      },
      ...prev,
    ]);
    setNewTitle('');
    setQuestions([]);
    setStep(1);
    setCreateOpen(false);
    notify(asDraft ? 'Quiz saved as draft!' : 'Quiz published to students!');
  };

  const q = search.trim().toLowerCase();
  const filtered = quizzes.filter((qz) => {
    if (activeTab === 'Published' && qz.status !== 'Published') return false;
    if (activeTab === 'Drafts' && qz.status !== 'Draft') return false;
    if (activeTab === 'Scheduled' && qz.status !== 'Scheduled') return false;
    if (activeTab === 'Completed' && qz.status !== 'Completed') return false;
    if (activeTab === 'Archived' && qz.status !== 'Archived') return false;
    if (subjectFilter !== 'All' && qz.subject !== subjectFilter) return false;
    if (!q) return true;
    return qz.title.toLowerCase().includes(q) || qz.subject.toLowerCase().includes(q);
  });

  if (viewResults) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setViewResults(false)}
        >
          <ArrowLeft size={15} /> Back to Quiz Manager
        </button>

        <div className="td-header-row">
          <div>
            <h1>Quiz Results &amp; Attempts</h1>
            <p>Physics: Laws of Motion Quiz • XI-A</p>
          </div>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify('Exported quiz results (CSV).')}
          >
            <Download size={14} /> Export CSV
          </button>
        </div>

        <section className="td-card" style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.86rem' }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid #e4ebe8', color: '#5b7370' }}>
                <th style={{ padding: '10px 8px' }}>Student</th>
                <th style={{ padding: '10px 8px' }}>Class</th>
                <th style={{ padding: '10px 8px' }}>Submitted</th>
                <th style={{ padding: '10px 8px' }}>Score</th>
                <th style={{ padding: '10px 8px' }}>Percentage</th>
                <th style={{ padding: '10px 8px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {ATTEMPTS.map((a) => (
                <tr key={a.student} style={{ borderBottom: '1px solid #f1f5f3' }}>
                  <td style={{ padding: '10px 8px', fontWeight: 600 }}>{a.student}</td>
                  <td style={{ padding: '10px 8px' }}>{a.classCode}</td>
                  <td style={{ padding: '10px 8px' }}>{a.date}</td>
                  <td style={{ padding: '10px 8px' }}>{a.score}</td>
                  <td style={{ padding: '10px 8px' }}>{a.pct}</td>
                  <td style={{ padding: '10px 8px' }}>
                    <span className={a.status === 'Evaluated' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    );
  }

  const pubCount = quizzes.filter((x) => x.status === 'Published').length;
  const totalAttempts = quizzes.reduce((acc, x) => acc + x.attempts, 0);

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      <div style={{ fontSize: '0.82rem', color: '#5b7370' }}>
        Dashboard / <strong style={{ color: '#0f3d3e' }}>Quiz Manager</strong>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1>Quiz Manager</h1>
          <p>Create interactive quizzes, assess student knowledge and track learning performance.</p>
        </div>
        <div className="td-header-controls">
          <button type="button" className="sd-quick-btn" onClick={() => setViewResults(true)}>
            View Results
          </button>
          <button type="button" className="sd-btn-teal" onClick={() => setCreateOpen(true)}>
            <Plus size={15} /> Create Quiz
          </button>
        </div>
      </div>

      {/* 4 Summary Cards */}
      <div className="ev-stats-grid">
        <article className="td-stat-card td-stat-blue">
          <div className="td-stat-icon"><HelpCircle size={19} color="#2563eb" /></div>
          <div><strong>{quizzes.length}</strong><span>Total Quizzes</span></div>
        </article>
        <article className="td-stat-card td-stat-green">
          <div className="td-stat-icon"><CheckCircle2 size={19} color="#0f766e" /></div>
          <div><strong>{pubCount}</strong><span>Published Quizzes</span></div>
        </article>
        <article className="td-stat-card td-stat-orange">
          <div className="td-stat-icon"><Users size={19} color="#ea580c" /></div>
          <div><strong>{totalAttempts}</strong><span>Total Attempts</span></div>
        </article>
        <article className="td-stat-card td-stat-purple">
          <div className="td-stat-icon"><BarChart2 size={19} color="#7c3aed" /></div>
          <div><strong>88%</strong><span>Average Score</span></div>
        </article>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['All Quizzes', 'Published', 'Drafts', 'Scheduled', 'Completed', 'Archived'] as QuizTab[]).map(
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
            placeholder="Search quizzes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="All">All Subjects</option>
          <option value="Physics">Physics</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mathematics">Mathematics</option>
        </select>
      </div>

      {/* Quiz List */}
      <div className="sd-stack">
        {filtered.map((qz) => (
          <article key={qz.id} className="td-card">
            <div className="sd-project-top">
              <span className="sd-pill-teal">{qz.subject} • {qz.classCode}</span>
              <span className="sd-pill-gold">{qz.status}</span>
            </div>
            <h3 style={{ fontSize: '1.06rem', color: '#0f3d3e', margin: '8px 0 4px' }}>{qz.title}</h3>
            <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
              {qz.questions.length || 10} Questions • {qz.totalMarks} Marks • {qz.durationMin} mins •{' '}
              {qz.attempts} Attempts {qz.avgScore > 0 ? `• Avg: ${qz.avgScore}%` : ''}
            </small>
            <div className="ex-card-actions">
              <button type="button" className="sd-btn-teal" onClick={() => setViewResults(true)}>
                <Eye size={13} /> View Results
              </button>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() =>
                    setQuizzes((prev) => [
                      { ...qz, id: `qz-${Date.now()}`, title: `${qz.title} (Copy)`, status: 'Draft' },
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
                    setQuizzes((prev) =>
                      prev.map((x) => (x.id === qz.id ? { ...x, status: 'Archived' } : x)),
                    )
                  }
                >
                  <Archive size={13} />
                </button>
                <button
                  type="button"
                  className="sd-icon-del"
                  onClick={() => setQuizzes((prev) => prev.filter((x) => x.id !== qz.id))}
                  aria-label="Delete quiz"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Create Quiz Modal */}
      {createOpen && (
        <div className="modal-backdrop" onClick={() => setCreateOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={(e) => handleSaveQuiz(e, false)}
          >
            <h3>Create Quiz (Step {step} of 3)</h3>
            {step === 1 && (
              <>
                <div className="field">
                  <label htmlFor="qz-title">Quiz Title *</label>
                  <input
                    id="qz-title"
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    required
                  />
                </div>
                <div className="sf-modal-row">
                  <div className="field" style={{ flex: 1 }}>
                    <label htmlFor="qz-sub">Subject</label>
                    <select id="qz-sub" value={newSubject} onChange={(e) => setNewSubject(e.target.value)}>
                      <option value="Physics">Physics</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Computer Science">Computer Science</option>
                    </select>
                  </div>
                  <div className="field" style={{ flex: 1 }}>
                    <label htmlFor="qz-cls">Class</label>
                    <select id="qz-cls" value={newClass} onChange={(e) => setNewClass(e.target.value)}>
                      <option value="XI-A">XI-A</option>
                      <option value="XII-A">XII-A</option>
                      <option value="X-A">X-A</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="qz-dur">Duration (minutes)</label>
                  <input
                    id="qz-dur"
                    type="number"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <p style={{ fontSize: '0.84rem', color: '#0f766e', marginBottom: '8px' }}>
                  Questions Added: <strong>{questions.length}</strong>
                </p>
                <div className="field">
                  <label htmlFor="q-txt">Question Text</label>
                  <input
                    id="q-txt"
                    type="text"
                    value={qText}
                    onChange={(e) => setQText(e.target.value)}
                    placeholder="Enter MCQ question..."
                  />
                </div>
                <div className="sf-modal-row">
                  <div className="field" style={{ flex: 1 }}>
                    <label htmlFor="q-a">Option A</label>
                    <input id="q-a" type="text" value={qOptA} onChange={(e) => setQOptA(e.target.value)} />
                  </div>
                  <div className="field" style={{ flex: 1 }}>
                    <label htmlFor="q-b">Option B</label>
                    <input id="q-b" type="text" value={qOptB} onChange={(e) => setQOptB(e.target.value)} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="q-cor">Correct Option</label>
                  <select
                    id="q-cor"
                    value={qCorrect}
                    onChange={(e) => setQCorrect(Number(e.target.value))}
                  >
                    <option value={0}>Option A</option>
                    <option value={1}>Option B</option>
                  </select>
                </div>
                <button type="button" className="sd-quick-btn" onClick={handleAddQuestion}>
                  + Add Question
                </button>
              </>
            )}

            {step === 3 && (
              <div className="sd-stack">
                <p><strong>Title:</strong> {newTitle || 'Untitled Quiz'}</p>
                <p><strong>Subject &amp; Class:</strong> {newSubject} • {newClass}</p>
                <p><strong>Questions:</strong> {questions.length} • <strong>Duration:</strong> {newDuration} mins</p>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', marginTop: '16px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setCreateOpen(false)}>
                Cancel
              </button>
              <div style={{ display: 'flex', gap: '8px' }}>
                {step > 1 && (
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                  >
                    Back
                  </button>
                )}
                {step < 3 ? (
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                  >
                    Next
                  </button>
                ) : (
                  <>
                    <button type="button" className="sd-quick-btn" onClick={(e) => handleSaveQuiz(e, true)}>
                      Save Draft
                    </button>
                    <button type="submit" className="sd-btn-teal">
                      Publish Quiz
                    </button>
                  </>
                )}
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
