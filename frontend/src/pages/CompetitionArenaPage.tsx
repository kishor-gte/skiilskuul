import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  CheckCircle2,
  Download,
  ExternalLink,
  FileUp,
  MessageSquare,
  Plus,
  Search,
  Trophy,
  Users,
} from 'lucide-react';

interface CompetitionArenaPageProps {
  userName: string;
  userEmail: string;
  onOpenMessages: () => void;
}

type ArenaTab =
  | 'Discover'
  | 'My Competitions'
  | 'My Teams'
  | 'Submissions'
  | 'Results'
  | 'Certificates';

interface Competition {
  id: string;
  title: string;
  category: string;
  organiser: string;
  mode: 'Online' | 'Offline' | 'Hybrid';
  participation: 'Individual' | 'Team' | 'Both';
  classes: string;
  deadline: string;
  date: string;
  status: 'Registration Open' | 'Ongoing' | 'Completed';
  prize: string;
  desc: string;
  cover: string;
  registered: boolean;
  regId?: string;
}

interface Team {
  id: string;
  name: string;
  competition: string;
  leader: string;
  members: string[];
  status: string;
}

interface Submission {
  id: string;
  competition: string;
  title: string;
  date: string;
  status: 'Submitted' | 'Under Review' | 'Accepted';
  url: string;
}

const INITIAL_COMPETITIONS: Competition[] = [
  {
    id: 'comp-1',
    title: 'Coding Championship 2026',
    category: 'Technology',
    organiser: 'Skiilskuul Tech Council',
    mode: 'Online',
    participation: 'Individual',
    classes: 'Classes 9–12',
    deadline: 'Dec 30, 2026',
    date: 'Jan 05, 2027',
    status: 'Registration Open',
    prize: '₹25,000 + Gold Trophy',
    desc: 'Solve algorithmic puzzles and build fast, clean solutions against top school coders.',
    cover: '/images/competitions/coding-championship.webp',
    registered: true,
    regId: 'REG-CC-2026-412',
  },
  {
    id: 'comp-2',
    title: 'Science Innovation Challenge',
    category: 'Science',
    organiser: 'National STEM Council',
    mode: 'Hybrid',
    participation: 'Team',
    classes: 'Classes 9–12',
    deadline: 'Jan 08, 2027',
    date: 'Jan 18, 2027',
    status: 'Registration Open',
    prize: '₹40,000 + National Certificate',
    desc: 'Design a practical science solution for sustainability and present your prototype.',
    cover: '/images/competitions/science-innovation.webp',
    registered: false,
  },
  {
    id: 'comp-3',
    title: 'Creative Writing Challenge',
    category: 'Creative',
    organiser: 'Writers Guild India',
    mode: 'Online',
    participation: 'Individual',
    classes: 'Classes 9–12',
    deadline: 'Dec 28, 2026',
    date: 'Jan 02, 2027',
    status: 'Ongoing',
    prize: 'Published Anthology + Medal',
    desc: 'Craft compelling short stories and essays evaluated by published authors.',
    cover: '/images/competitions/creative-writing.webp',
    registered: false,
  },
  {
    id: 'comp-4',
    title: 'National Quiz Battle',
    category: 'Academic',
    organiser: 'Skiilskuul Arena',
    mode: 'Online',
    participation: 'Both',
    classes: 'Classes 9–12',
    deadline: 'Nov 20, 2026',
    date: 'Nov 28, 2026',
    status: 'Completed',
    prize: 'Gold Medal + Merit Certificate',
    desc: 'Fast-paced head-to-head trivia across science, history, tech, and current affairs.',
    cover: '/images/competitions/quiz-battle.webp',
    registered: true,
    regId: 'REG-QB-2026-109',
  },
];

const INITIAL_TEAMS: Team[] = [
  {
    id: 't1',
    name: 'Solar Purifier Team',
    competition: 'Science Innovation Challenge',
    leader: 'Aasif Khan',
    members: ['Aasif Khan', 'Ananya Patel', 'Kabir Mehta', 'Zoya Khan'],
    status: 'Active',
  },
];

const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: 'SUB-2026-881',
    competition: 'National Quiz Battle',
    title: 'Final Round Solution Deck',
    date: 'Nov 28, 2026',
    status: 'Accepted',
    url: 'https://github.com/aasifkhan/quiz-finals',
  },
];

const RESULTS = [
  {
    competition: 'National Quiz Battle',
    rank: '1st Place (Winner)',
    score: '96 / 100',
    feedback: 'Outstanding speed and accuracy in the rapid-fire STEM round.',
    date: 'Dec 02, 2026',
  },
];

const CERTIFICATES = [
  {
    id: 'CERT-ARENA-2026-991',
    competition: 'National Quiz Battle',
    award: 'Winner — Gold Medal',
    date: 'Dec 02, 2026',
  },
];

export function CompetitionArenaPage({
  userName,
  userEmail,
  onOpenMessages,
}: CompetitionArenaPageProps) {
  const [activeTab, setActiveTab] = useState<ArenaTab>('Discover');
  const [competitions, setCompetitions] = useState<Competition[]>(INITIAL_COMPETITIONS);
  const [teams, setTeams] = useState<Team[]>(INITIAL_TEAMS);
  const [submissions, setSubmissions] = useState<Submission[]>(INITIAL_SUBMISSIONS);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [detailCompId, setDetailCompId] = useState<string | null>(null);
  const [registerComp, setRegisterComp] = useState<Competition | null>(null);
  const [regType, setRegType] = useState<'Individual' | 'Team'>('Individual');
  const [regIdea, setRegIdea] = useState('');
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [newTeamName, setNewTeamName] = useState('');
  const [subTitle, setSubTitle] = useState('');
  const [subUrl, setSubUrl] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!registerComp) return;
    if (registerComp.registered) {
      notify('You are already registered for this competition.');
      return;
    }
    const regId = `REG-${Date.now().toString().slice(-5)}`;
    setCompetitions((prev) =>
      prev.map((c) => (c.id === registerComp.id ? { ...c, registered: true, regId } : c)),
    );
    setRegisterComp(null);
    setRegIdea('');
    setActiveTab('My Competitions');
    notify(`Registered! Confirmation ID: ${regId}`);
  };

  const handleCreateTeam = (e: FormEvent) => {
    e.preventDefault();
    if (!newTeamName.trim()) return;
    setTeams((prev) => [
      ...prev,
      {
        id: `t-${Date.now()}`,
        name: newTeamName.trim(),
        competition: 'Science Innovation Challenge',
        leader: userName || 'Aasif Khan',
        members: [userName || 'Aasif Khan'],
        status: 'Forming',
      },
    ]);
    setNewTeamName('');
    setTeamModalOpen(false);
    setActiveTab('My Teams');
    notify('Competition team created!');
  };

  const handleSubmitWork = (e: FormEvent) => {
    e.preventDefault();
    if (!subTitle.trim()) return;
    setSubmissions((prev) => [
      {
        id: `SUB-${Date.now().toString().slice(-5)}`,
        competition: 'Coding Championship 2026',
        title: subTitle.trim(),
        date: 'Today',
        status: 'Submitted',
        url: subUrl.trim() || 'https://github.com',
      },
      ...prev,
    ]);
    setSubTitle('');
    setSubUrl('');
    notify('Submission uploaded successfully!');
  };

  const q = search.trim().toLowerCase();
  const filteredComps = competitions.filter((c) => {
    if (catFilter !== 'All' && c.category !== catFilter) return false;
    if (!q) return true;
    return (
      c.title.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.organiser.toLowerCase().includes(q)
    );
  });

  const myComps = competitions.filter((c) => c.registered);
  const detailComp = competitions.find((c) => c.id === detailCompId) ?? null;

  // Competition Details View
  if (detailComp) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setDetailCompId(null)}
        >
          <ArrowLeft size={15} /> Back to Competition Arena
        </button>

        <section className="cm-detail-hero">
          <img src={detailComp.cover} alt={detailComp.title} className="cm-detail-cover" />
          <div className="cm-detail-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="sd-pill-teal">{detailComp.category}</span>
                <span className="sd-pill-gold">{detailComp.status}</span>
              </div>
              <h1>{detailComp.title}</h1>
              <p>{detailComp.desc}</p>
              <small style={{ color: '#5b7370' }}>
                Organiser: {detailComp.organiser} • {detailComp.mode} • {detailComp.participation} •
                Deadline: {detailComp.deadline}
              </small>
            </div>
            <div>
              {detailComp.registered ? (
                <span className="sd-pill-teal">Registered ({detailComp.regId})</span>
              ) : (
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setRegisterComp(detailComp)}
                >
                  Register Now
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">About &amp; Eligibility</div>
            <p style={{ fontSize: '0.88rem', color: '#4d6664', marginBottom: '10px' }}>
              {detailComp.desc}
            </p>
            <div className="sd-kv-grid">
              <div><small>Eligible Classes</small><strong>{detailComp.classes}</strong></div>
              <div><small>Mode</small><strong>{detailComp.mode}</strong></div>
              <div><small>Participation</small><strong>{detailComp.participation}</strong></div>
              <div><small>Rewards</small><strong>{detailComp.prize}</strong></div>
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Timeline &amp; Rules</div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Registration Deadline</strong><small>{detailComp.deadline}</small></div>
                <span className="sd-pill-gold">Deadline</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Competition Date</strong><small>{detailComp.date}</small></div>
                <span className="sd-pill-teal">Live</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    );
  }

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Header */}
      <div className="sf-header">
        <div>
          <h1>Competition Arena</h1>
          <p>Discover challenges. Showcase your talent. Compete and achieve.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search competitions..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="button" className="sd-quick-btn" onClick={() => setTeamModalOpen(true)}>
            <Plus size={14} /> Create Team
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setActiveTab('My Competitions')}
          >
            My Competitions
          </button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="ca-stats-row">
        <div className="sd-stat-box"><strong>{myComps.length}</strong><small>Participated</small></div>
        <div className="sd-stat-box"><strong>1</strong><small>Active</small></div>
        <div className="sd-stat-box"><strong>2</strong><small>Upcoming</small></div>
        <div className="sd-stat-box"><strong>1</strong><small>Completed</small></div>
        <div className="sd-stat-box"><strong>1</strong><small>Total Awards</small></div>
        <div className="sd-stat-box"><strong>{CERTIFICATES.length}</strong><small>Certificates</small></div>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['Discover', 'My Competitions', 'My Teams', 'Submissions', 'Results', 'Certificates'] as ArenaTab[]).map(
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

      {/* Tab 1: Discover */}
      {activeTab === 'Discover' && (
        <div className="sd-stack">
          <div className="sf-filter-row">
            {['All', 'Technology', 'Science', 'Creative', 'Academic'].map((cat) => (
              <button
                key={cat}
                type="button"
                className={`sd-tag-btn ${catFilter === cat ? 'active' : ''}`}
                onClick={() => setCatFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
          <div className="sd-projects-grid">
            {filteredComps.map((comp) => (
              <article key={comp.id} className="ex-project-card">
                <img src={comp.cover} alt={comp.title} className="ex-proj-thumb" loading="lazy" />
                <div className="ex-proj-body">
                  <div className="sd-project-top">
                    <span className="sd-pill-teal">{comp.category}</span>
                    <span className="sd-pill-gold">{comp.status}</span>
                  </div>
                  <h3>{comp.title}</h3>
                  <p>{comp.desc}</p>
                  <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                    {comp.organiser} • {comp.mode} • {comp.participation} • Deadline: {comp.deadline}
                  </small>
                  <div className="ex-card-actions">
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() => setDetailCompId(comp.id)}
                    >
                      View Details
                    </button>
                    {comp.status === 'Completed' ? (
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setActiveTab('Results')}
                      >
                        View Results
                      </button>
                    ) : comp.registered ? (
                      <span className="sd-pill-teal">Registered</span>
                    ) : (
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setRegisterComp(comp)}
                      >
                        Register Now
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: My Competitions */}
      {activeTab === 'My Competitions' && (
        <div className="sd-projects-grid">
          {myComps.map((comp) => (
            <article key={comp.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{comp.regId}</span>
                <span className="sd-pill-gold">{comp.status}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {comp.title}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                <Calendar size={12} /> Date: {comp.date} • Deadline: {comp.deadline}
              </small>
              <div className="ex-card-actions">
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => setDetailCompId(comp.id)}
                >
                  View Competition
                </button>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setActiveTab('Submissions')}
                >
                  Open Submission
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 3: My Teams */}
      {activeTab === 'My Teams' && (
        <div className="ex-cards-grid">
          {teams.map((team) => (
            <article key={team.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{team.competition}</span>
                <span className="sd-pill-gold">{team.status}</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {team.name}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                Leader: {team.leader} • <Users size={12} /> {team.members.length} members
              </small>
              <button type="button" className="sd-btn-teal" onClick={onOpenMessages}>
                <MessageSquare size={14} /> Open Team Chat
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Submissions */}
      {activeTab === 'Submissions' && (
        <div className="sd-profile-grid">
          <form className="sd-panel" onSubmit={handleSubmitWork}>
            <div className="sd-panel-title">Submit Competition Work</div>
            <div className="field">
              <label htmlFor="sub-title">Submission Title *</label>
              <input
                id="sub-title"
                type="text"
                value={subTitle}
                onChange={(e) => setSubTitle(e.target.value)}
                placeholder="e.g. Solar Purifier Prototype v2"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="sub-url">GitHub / Demo URL</label>
              <input
                id="sub-url"
                type="url"
                value={subUrl}
                onChange={(e) => setSubUrl(e.target.value)}
                placeholder="https://github.com/..."
              />
            </div>
            <button type="submit" className="sd-btn-teal">
              <FileUp size={15} /> Submit Final Work
            </button>
          </form>

          <section className="sd-panel">
            <div className="sd-panel-title">Submission History</div>
            <div className="sd-stack">
              {submissions.map((s) => (
                <div key={s.id} className="sd-list-row">
                  <div>
                    <strong>{s.title}</strong>
                    <small>{s.competition} • {s.id} • {s.date}</small>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="sd-pill-teal">{s.status}</span>
                    <a href={s.url} target="_blank" rel="noreferrer" className="sd-quick-btn">
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 5: Results */}
      {activeTab === 'Results' && (
        <div className="sd-stack">
          {RESULTS.map((r) => (
            <article key={r.competition} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-gold"><Trophy size={13} /> {r.rank}</span>
                <span className="sd-pill-teal">Score: {r.score}</span>
              </div>
              <h3 style={{ fontSize: '1.08rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {r.competition}
              </h3>
              <p style={{ fontSize: '0.88rem', color: '#4d6664' }}>{r.feedback}</p>
              <small style={{ color: '#5b7370' }}>Announced: {r.date}</small>
            </article>
          ))}
        </div>
      )}

      {/* Tab 6: Certificates */}
      {activeTab === 'Certificates' && (
        <div className="ex-cards-grid">
          {CERTIFICATES.map((cert) => (
            <article key={cert.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-gold"><Award size={13} /> {cert.award}</span>
                <CheckCircle2 size={16} color="#14b8a6" />
              </div>
              <h3 style={{ fontSize: '1.02rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {cert.competition}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                ID: {cert.id} • Issued: {cert.date}
              </small>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => notify(`Downloading ${cert.id}.pdf`)}
              >
                <Download size={14} /> Download PDF
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Registration Modal */}
      {registerComp && (
        <div className="modal-backdrop" onClick={() => setRegisterComp(null)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleRegister}
          >
            <h3>Register: {registerComp.title}</h3>
            <p style={{ fontSize: '0.84rem', color: '#5b7370', marginBottom: '12px' }}>
              Student: <strong>{userName}</strong> ({userEmail})
            </p>
            <div className="field">
              <label htmlFor="reg-type">Participation Type</label>
              <select
                id="reg-type"
                value={regType}
                onChange={(e) => setRegType(e.target.value as 'Individual' | 'Team')}
              >
                <option value="Individual">Individual Participation</option>
                <option value="Team">Team Participation</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="reg-idea">Project Idea / Notes</label>
              <textarea
                id="reg-idea"
                rows={2}
                value={regIdea}
                onChange={(e) => setRegIdea(e.target.value)}
                placeholder="Briefly describe your approach..."
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setRegisterComp(null)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Confirm Registration
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Create Team Modal */}
      {teamModalOpen && (
        <div className="modal-backdrop" onClick={() => setTeamModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateTeam}
          >
            <h3>Create Competition Team</h3>
            <div className="field">
              <label htmlFor="team-name">Team Name *</label>
              <input
                id="team-name"
                type="text"
                value={newTeamName}
                onChange={(e) => setNewTeamName(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setTeamModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Create Team
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
