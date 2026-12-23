import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  FileText,
  Play,
  Plus,
  Search,
  Sparkles,
} from 'lucide-react';

interface LearningHubPageProps {
  userName: string;
}

type HubTab =
  | 'Overview'
  | 'Subjects'
  | 'Video Lessons'
  | 'Study Notes'
  | 'Quizzes & Tests'
  | 'My Progress'
  | 'Bookmarks';

const SUBJECTS = [
  {
    id: 'phy',
    name: 'Physics',
    stream: 'Science',
    chapters: 8,
    lessons: 24,
    completed: 15,
    progress: 62,
    cover: '/images/subjects/science.webp',
    chapterList: [
      '1. Physical World',
      '2. Units and Measurements',
      '3. Motion in a Straight Line',
      '4. Laws of Motion',
      '5. Work, Energy and Power',
    ],
  },
  {
    id: 'math',
    name: 'Mathematics',
    stream: 'Science',
    chapters: 10,
    lessons: 32,
    completed: 24,
    progress: 75,
    cover: '/images/subjects/mathematics.webp',
    chapterList: [
      '1. Relations and Functions',
      '2. Matrices & Determinants',
      '3. Continuity and Differentiability',
      '4. Integrals',
    ],
  },
  {
    id: 'cs',
    name: 'Computer Science',
    stream: 'Science',
    chapters: 6,
    lessons: 20,
    completed: 18,
    progress: 90,
    cover: '/images/subjects/computer-science.webp',
    chapterList: [
      '1. Python & Data Structures',
      '2. Algorithms & Complexity',
      '3. Database Management (SQL)',
      '4. Computer Networks',
    ],
  },
  {
    id: 'eng',
    name: 'English',
    stream: 'Common',
    chapters: 7,
    lessons: 18,
    completed: 14,
    progress: 78,
    cover: '/images/subjects/english.webp',
    chapterList: ['1. Reading Comprehension', '2. Creative Writing', '3. Literature Prose'],
  },
];

const VIDEOS = [
  {
    id: 'vid-1',
    title: 'Laws of Motion — Visual Intuition',
    subject: 'Physics',
    teacher: 'Dr. Meera Nair',
    duration: '12:40',
    poster: '/images/subjects/science.webp',
    video: '/videos/slide-1.mp4',
    bookmarked: true,
  },
  {
    id: 'vid-2',
    title: 'Python Data Structures in 15 Minutes',
    subject: 'Computer Science',
    teacher: 'Prof. Arjun Rao',
    duration: '15:00',
    poster: '/images/subjects/computer-science.webp',
    video: '/videos/inter-college-competition.mp4',
    bookmarked: false,
  },
];

const NOTES = [
  {
    id: 'n1',
    title: 'Calculus Formula Sheet (Class 12)',
    subject: 'Mathematics',
    category: 'Formula Sheets',
    pages: 8,
    bookmarked: true,
  },
  {
    id: 'n2',
    title: 'Electrostatics & Gauss Law Revision',
    subject: 'Physics',
    category: 'Revision Notes',
    pages: 14,
    bookmarked: false,
  },
];

const QUIZ_QUESTIONS = [
  {
    q: 'Which Python data structure follows LIFO (Last In, First Out)?',
    options: ['Queue', 'Stack', 'Dictionary', 'Set'],
    answer: 1,
  },
  {
    q: 'What is the SI unit of Force?',
    options: ['Joule', 'Watt', 'Newton', 'Pascal'],
    answer: 2,
  },
];

export function LearningHubPage({ userName }: LearningHubPageProps) {
  const [activeTab, setActiveTab] = useState<HubTab>('Overview');
  const [search, setSearch] = useState('');
  const [selectedClass, setSelectedClass] = useState('Class 12');
  const [selectedStream, setSelectedStream] = useState('Science');
  const [openSubjectId, setOpenSubjectId] = useState<string | null>(null);
  const [completedChapters, setCompletedChapters] = useState<string[]>(['1. Physical World']);
  const [videos, setVideos] = useState(VIDEOS);
  const [notes, setNotes] = useState(NOTES);
  const [activeVideo, setActiveVideo] = useState<(typeof VIDEOS)[number] | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [personalNote, setPersonalNote] = useState('');
  const [savedPersonalNotes, setSavedPersonalNotes] = useState<string[]>([
    'Revise Integration by Parts before Friday mock test.',
  ]);
  const [studyGoal, setStudyGoal] = useState('');
  const [studyGoals, setStudyGoals] = useState([
    'Mathematics – 45 minutes',
    'Physics – 60 minutes',
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const q = search.trim().toLowerCase();
  const filteredSubjects = SUBJECTS.filter(
    (s) =>
      (s.stream === selectedStream || s.stream === 'Common') &&
      (!q || s.name.toLowerCase().includes(q)),
  );

  const openSubject = SUBJECTS.find((s) => s.id === openSubjectId) ?? null;

  const quizScore = QUIZ_QUESTIONS.reduce(
    (acc, item, idx) => (quizAnswers[idx] === item.answer ? acc + 1 : acc),
    0,
  );

  const handleAddPersonalNote = (e: FormEvent) => {
    e.preventDefault();
    if (!personalNote.trim()) return;
    setSavedPersonalNotes((prev) => [personalNote.trim(), ...prev]);
    setPersonalNote('');
    notify('Personal note saved!');
  };

  const handleAddGoal = (e: FormEvent) => {
    e.preventDefault();
    if (!studyGoal.trim()) return;
    setStudyGoals((prev) => [...prev, studyGoal.trim()]);
    setStudyGoal('');
    notify('Study goal added to planner!');
  };

  if (openSubject) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setOpenSubjectId(null)}
        >
          <ArrowLeft size={15} /> Back to Learning Hub
        </button>

        <section className="cm-detail-hero">
          <img src={openSubject.cover} alt={openSubject.name} className="cm-detail-cover" />
          <div className="cm-detail-info">
            <div>
              <span className="sd-pill-teal">{selectedClass} • {openSubject.stream}</span>
              <h1>{openSubject.name}</h1>
              <p>{openSubject.chapters} Chapters • {openSubject.lessons} Lessons</p>
            </div>
            <span className="sd-pill-gold">{openSubject.progress}% Completed</span>
          </div>
        </section>

        <section className="sd-panel">
          <div className="sd-panel-title">Chapters</div>
          <div className="sd-stack">
            {openSubject.chapterList.map((ch) => {
              const done = completedChapters.includes(ch);
              return (
                <div key={ch} className="sd-list-row">
                  <div>
                    <strong>{ch}</strong>
                    <small>{done ? 'Completed' : 'In Progress'}</small>
                  </div>
                  <button
                    type="button"
                    className={done ? 'sd-pill-teal' : 'sd-quick-btn'}
                    onClick={() =>
                      setCompletedChapters((prev) =>
                        prev.includes(ch) ? prev.filter((x) => x !== ch) : [...prev, ch],
                      )
                    }
                  >
                    {done ? '✓ Completed' : 'Mark Completed'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Header */}
      <div className="sf-header">
        <div>
          <h1>Learning Hub</h1>
          <p>Learn something new every day. Build knowledge. Track your growth.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search subjects, chapters, lessons, notes and quizzes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveTab('Subjects')}
          >
            Browse Subjects
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(
            [
              'Overview',
              'Subjects',
              'Video Lessons',
              'Study Notes',
              'Quizzes & Tests',
              'My Progress',
              'Bookmarks',
            ] as HubTab[]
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

      {/* Tab 1: Overview */}
      {activeTab === 'Overview' && (
        <div className="sd-stack">
          <div className="ca-stats-row">
            <div className="sd-stat-box"><strong>{SUBJECTS.length}</strong><small>Subjects</small></div>
            <div className="sd-stat-box"><strong>71</strong><small>Lessons Done</small></div>
            <div className="sd-stat-box"><strong>42h</strong><small>Learning Hours</small></div>
            <div className="sd-stat-box"><strong>14</strong><small>Quizzes</small></div>
            <div className="sd-stat-box"><strong>86%</strong><small>Avg Score</small></div>
            <div className="sd-stat-box"><strong>7d</strong><small>Streak</small></div>
          </div>

          <section className="sd-panel">
            <div className="sd-panel-title">
              <span>Continue Learning ({userName || 'Aasif Khan'})</span>
              <span className="sd-pill-teal"><Sparkles size={12} /> Recommended</span>
            </div>
            <div className="ex-cards-grid">
              {videos.map((v) => (
                <article key={v.id} className="ex-project-card">
                  <img src={v.poster} alt={v.title} className="ex-proj-thumb" loading="lazy" />
                  <div className="ex-proj-body">
                    <span className="sd-pill-teal">{v.subject}</span>
                    <h3 style={{ marginTop: '6px' }}>{v.title}</h3>
                    <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                      {v.teacher} • {v.duration}
                    </small>
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() => setActiveVideo(v)}
                    >
                      <Play size={14} /> Continue Lesson
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 2: Subjects */}
      {activeTab === 'Subjects' && (
        <div className="sd-stack">
          <div className="ex-filters-bar">
            <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
              <option value="Class 9">Class 9</option>
              <option value="Class 10">Class 10</option>
              <option value="Class 11">Class 11</option>
              <option value="Class 12">Class 12</option>
            </select>
            <select value={selectedStream} onChange={(e) => setSelectedStream(e.target.value)}>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts / Humanities</option>
            </select>
          </div>

          <div className="sd-projects-grid">
            {filteredSubjects.map((sub) => (
              <article key={sub.id} className="ex-project-card">
                <img src={sub.cover} alt={sub.name} className="ex-proj-thumb" loading="lazy" />
                <div className="ex-proj-body">
                  <div className="sd-project-top">
                    <span className="sd-pill-teal">{sub.stream}</span>
                    <span className="sd-pill-gold">{sub.progress}%</span>
                  </div>
                  <h3>{sub.name}</h3>
                  <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                    {sub.chapters} Chapters • {sub.completed}/{sub.lessons} Lessons
                  </small>
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => setOpenSubjectId(sub.id)}
                  >
                    <BookOpen size={14} /> Open Subject
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Video Lessons */}
      {activeTab === 'Video Lessons' && (
        <div className="ex-cards-grid">
          {videos.map((v) => (
            <article key={v.id} className="ex-project-card">
              <img src={v.poster} alt={v.title} className="ex-proj-thumb" loading="lazy" />
              <div className="ex-proj-body">
                <span className="sd-pill-teal">{v.subject}</span>
                <h3 style={{ marginTop: '6px' }}>{v.title}</h3>
                <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                  {v.teacher} • {v.duration}
                </small>
                <div className="ex-card-actions">
                  <button type="button" className="sd-btn-teal" onClick={() => setActiveVideo(v)}>
                    <Play size={14} /> Watch Video
                  </button>
                  <button
                    type="button"
                    className={`sd-tag-btn ${v.bookmarked ? 'active' : ''}`}
                    onClick={() =>
                      setVideos((prev) =>
                        prev.map((x) => (x.id === v.id ? { ...x, bookmarked: !x.bookmarked } : x)),
                      )
                    }
                  >
                    <Bookmark size={13} /> {v.bookmarked ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Study Notes */}
      {activeTab === 'Study Notes' && (
        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">Study Notes Library</div>
            <div className="sd-stack">
              {notes.map((n) => (
                <div key={n.id} className="sd-list-row">
                  <div>
                    <strong><FileText size={14} /> {n.title}</strong>
                    <small>{n.subject} • {n.category} • {n.pages} pages</small>
                  </div>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() => notify(`Downloading ${n.title}.pdf`)}
                    >
                      <Download size={13} /> PDF
                    </button>
                    <button
                      type="button"
                      className={`sd-tag-btn ${n.bookmarked ? 'active' : ''}`}
                      onClick={() =>
                        setNotes((prev) =>
                          prev.map((x) => (x.id === n.id ? { ...x, bookmarked: !x.bookmarked } : x)),
                        )
                      }
                    >
                      <Bookmark size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Personal Notes (Private)</div>
            <form onSubmit={handleAddPersonalNote} className="sd-inline-form" style={{ marginBottom: '12px' }}>
              <input
                type="text"
                placeholder="Write a quick study note..."
                value={personalNote}
                onChange={(e) => setPersonalNote(e.target.value)}
              />
              <button type="submit" className="sd-btn-teal">
                <Plus size={14} /> Save
              </button>
            </form>
            <div className="sd-stack">
              {savedPersonalNotes.map((pn, i) => (
                <div key={i} className="sd-list-row">
                  <small style={{ color: '#163030' }}>{pn}</small>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 5: Quizzes & Tests */}
      {activeTab === 'Quizzes & Tests' && (
        <section className="sd-panel">
          <div className="sd-panel-title">
            <span>STEM Quick Practice Quiz</span>
            <button
              type="button"
              className="sd-btn-teal"
              onClick={() => {
                setQuizAnswers({});
                setQuizSubmitted(false);
                setQuizOpen(true);
              }}
            >
              Start Quiz
            </button>
          </div>
          <p style={{ fontSize: '0.88rem', color: '#4d6664' }}>
            2 Questions • Multiple Choice • Instant Score &amp; Answer Review
          </p>
        </section>
      )}

      {/* Tab 6: My Progress & Planner */}
      {activeTab === 'My Progress' && (
        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">Subject-wise Progress</div>
            <div className="sd-stack">
              {SUBJECTS.map((s) => (
                <div key={s.id}>
                  <div className="sd-skill-top">
                    <strong>{s.name}</strong>
                    <span className="sd-pill-teal">{s.progress}%</span>
                  </div>
                  <div className="sd-skill-bar">
                    <div className="sd-skill-fill" style={{ width: `${s.progress}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Learning Planner</div>
            <form onSubmit={handleAddGoal} className="sd-inline-form" style={{ marginBottom: '12px' }}>
              <input
                type="text"
                placeholder="e.g. Chemistry – 30 minutes"
                value={studyGoal}
                onChange={(e) => setStudyGoal(e.target.value)}
              />
              <button type="submit" className="sd-btn-teal">
                <Plus size={14} /> Add
              </button>
            </form>
            <div className="sd-stack">
              {studyGoals.map((g, i) => (
                <div key={i} className="sd-list-row">
                  <strong><Clock size={13} /> {g}</strong>
                  <CheckCircle2 size={15} color="#14b8a6" />
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 7: Bookmarks */}
      {activeTab === 'Bookmarks' && (
        <section className="sd-panel">
          <div className="sd-panel-title">Saved Learning Resources</div>
          <div className="sd-stack">
            {videos
              .filter((v) => v.bookmarked)
              .map((v) => (
                <div key={v.id} className="sd-list-row">
                  <div><strong>🎥 {v.title}</strong><small>{v.subject} • {v.duration}</small></div>
                  <button type="button" className="sd-btn-teal" onClick={() => setActiveVideo(v)}>
                    Watch
                  </button>
                </div>
              ))}
            {notes
              .filter((n) => n.bookmarked)
              .map((n) => (
                <div key={n.id} className="sd-list-row">
                  <div><strong>📄 {n.title}</strong><small>{n.subject} • {n.pages} pages</small></div>
                  <button type="button" className="sd-quick-btn" onClick={() => notify(`Opening ${n.title}`)}>
                    Read
                  </button>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Video Player Modal */}
      {activeVideo && (
        <div className="modal-backdrop" onClick={() => setActiveVideo(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <video
              src={activeVideo.video}
              poster={activeVideo.poster}
              controls
              playsInline
              style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
            />
            <h3>{activeVideo.title}</h3>
            <p style={{ fontSize: '0.84rem', color: '#5b7370' }}>
              {activeVideo.subject} • {activeVideo.teacher}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
              <button type="button" className="sd-btn-teal" onClick={() => setActiveVideo(null)}>
                Close Player
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quiz Modal */}
      {quizOpen && (
        <div className="modal-backdrop" onClick={() => setQuizOpen(false)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <h3>STEM Quick Practice Quiz</h3>
            {QUIZ_QUESTIONS.map((item, idx) => (
              <div key={idx} style={{ marginBottom: '14px' }}>
                <p style={{ fontSize: '0.88rem', fontWeight: 600, marginBottom: '6px' }}>
                  {idx + 1}. {item.q}
                </p>
                <div className="sf-filter-row">
                  {item.options.map((opt, oIdx) => (
                    <button
                      key={opt}
                      type="button"
                      className={`sd-tag-btn ${quizAnswers[idx] === oIdx ? 'active' : ''}`}
                      onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [idx]: oIdx })}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ))}
            {quizSubmitted && (
              <p className="sd-pill-teal" style={{ marginBottom: '12px' }}>
                Score: {quizScore} / {QUIZ_QUESTIONS.length} ({Math.round((quizScore / QUIZ_QUESTIONS.length) * 100)}%)
              </p>
            )}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setQuizOpen(false)}>
                Close
              </button>
              {!quizSubmitted && (
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setQuizSubmitted(true)}
                >
                  Submit Quiz
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
