import { useState } from 'react';
import {
  Bookmark,
  Building2,
  CheckCircle2,
  ExternalLink,
  Eye,
  Filter,
  Heart,
  MapPin,
  Play,
  RefreshCw,
  Search,
  Share2,
  Sparkles,
  TrendingUp,
  UserPlus,
  Users,
} from 'lucide-react';

type ExploreTab = 'For You' | 'Students' | 'Schools' | 'Clubs' | 'Projects' | 'Videos';

const STUDENTS = [
  {
    id: 's1',
    name: 'Ananya Patel',
    username: '@ananyapatel',
    classNum: '12',
    stream: 'Science',
    school: 'Delhi Public School',
    city: 'Bengaluru',
    skills: ['Python', 'AI/ML', 'Robotics'],
    interests: ['Science', 'Coding'],
    verified: true,
    followers: 312,
    following: false,
    photo: '/images/hero/students-collaborating.webp',
  },
  {
    id: 's2',
    name: 'Kabir Mehta',
    username: '@kabirmehta',
    classNum: '11',
    stream: 'Science',
    school: 'National Public School',
    city: 'Mumbai',
    skills: ['React', 'TypeScript', 'UI Design'],
    interests: ['Web Development', 'Photography'],
    verified: true,
    followers: 245,
    following: true,
    photo: '/images/community/coding-team.webp',
  },
  {
    id: 's3',
    name: 'Zoya Khan',
    username: '@zoyakhan',
    classNum: '10',
    stream: 'Commerce',
    school: 'Bishop Cotton Girls',
    city: 'Bengaluru',
    skills: ['Public Speaking', 'Finance', 'Leadership'],
    interests: ['Entrepreneurship', 'Debate'],
    verified: false,
    followers: 178,
    following: false,
    photo: '/images/community/writers-club.webp',
  },
];

const SCHOOLS = [
  {
    id: 'sc1',
    name: 'Delhi Public School',
    city: 'Bengaluru',
    board: 'CBSE',
    classes: 'Classes 1 – 12',
    members: '1,240+ students',
    verified: true,
    following: false,
    desc: 'Known for STEM innovation labs, robotics clubs, and national Olympiad winners.',
  },
  {
    id: 'sc2',
    name: 'National Public School',
    city: 'Mumbai',
    board: 'CBSE',
    classes: 'Classes 6 – 12',
    members: '980+ students',
    verified: true,
    following: true,
    desc: 'Empowering young creators through coding championships and science fairs.',
  },
];

const CLUBS = [
  {
    id: 'c1',
    name: 'Robotics Club',
    category: 'Technology',
    members: 420,
    scope: 'Public Community',
    desc: 'Build autonomous bots, Arduino prototypes, and compete in national arenas.',
    joined: false,
  },
  {
    id: 'c2',
    name: 'Coding Club',
    category: 'Technology',
    members: 680,
    scope: 'Public Community',
    desc: 'Weekly algorithmic sprints, web dev workshops, and open-source projects.',
    joined: true,
  },
  {
    id: 'c3',
    name: 'Science & Astronomy Club',
    category: 'Science',
    members: 310,
    scope: 'School-Based',
    desc: 'Explore astrophysics, hands-on chemistry, and science fair research.',
    joined: false,
  },
  {
    id: 'c4',
    name: 'Entrepreneurship Club',
    category: 'Leadership',
    members: 255,
    scope: 'Public Community',
    desc: 'Pitch startup ideas, learn product thinking, and connect with mentors.',
    joined: false,
  },
];

const PROJECTS = [
  {
    id: 'p1',
    title: 'Solar Water Purifier IoT',
    creator: 'Ananya Patel',
    school: 'Delhi Public School',
    category: 'Science Experiments',
    desc: 'Smart sensor-based water quality monitor powered by solar energy.',
    problem: 'Rural schools lack affordable real-time water quality monitoring.',
    solution: 'Low-cost Arduino + TDS sensor powered by a compact solar panel.',
    tech: ['Arduino', 'Python', 'React'],
    likes: 142,
    views: 890,
    liked: false,
    saved: false,
    verified: true,
    thumb: '/images/community/project-showcase.webp',
  },
  {
    id: 'p2',
    title: 'AI Study Buddy',
    creator: 'Kabir Mehta',
    school: 'National Public School',
    category: 'Artificial Intelligence',
    desc: 'Interactive flashcard & quiz generator for Class 11–12 Physics and Math.',
    problem: 'Students spend hours manually creating revision flashcards.',
    solution: 'Automated concept extractor with spaced-repetition quizzes.',
    tech: ['TypeScript', 'React', 'Python'],
    likes: 198,
    views: 1240,
    liked: true,
    saved: false,
    verified: true,
    thumb: '/images/competitions/coding-championship.webp',
  },
];

const VIDEOS = [
  {
    id: 'v1',
    title: 'Inter-College Robotics & Sports Highlights',
    creator: 'Skiilskuul Arena',
    category: 'Competition Highlights',
    duration: '0:15',
    views: '4.2K',
    likes: 340,
    video: '/videos/inter-college-competition.mp4',
    poster: '/images/competitions/coding-championship.webp',
  },
  {
    id: 'v2',
    title: 'Inside a Modern STEM Classroom',
    creator: 'DPS Innovators',
    category: 'Science Experiments',
    duration: '0:20',
    views: '2.9K',
    likes: 215,
    video: '/videos/slide-1.mp4',
    poster: '/images/hero/students-collaborating.webp',
  },
];

export function ExplorePage() {
  const [activeTab, setActiveTab] = useState<ExploreTab>('For You');
  const [search, setSearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [classFilter, setClassFilter] = useState('All');
  const [streamFilter, setStreamFilter] = useState('All');
  const [students, setStudents] = useState(STUDENTS);
  const [schools, setSchools] = useState(SCHOOLS);
  const [clubs, setClubs] = useState(CLUBS);
  const [projects, setProjects] = useState(PROJECTS);
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS)[number] | null>(null);
  const [selectedVideo, setSelectedVideo] = useState<(typeof VIDEOS)[number] | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const q = search.trim().toLowerCase();

  const filteredStudents = students.filter((s) => {
    if (classFilter !== 'All' && s.classNum !== classFilter) return false;
    if (streamFilter !== 'All' && s.stream !== streamFilter) return false;
    if (!q) return true;
    return (
      s.name.toLowerCase().includes(q) ||
      s.username.toLowerCase().includes(q) ||
      s.school.toLowerCase().includes(q) ||
      s.skills.some((sk) => sk.toLowerCase().includes(q))
    );
  });

  const filteredSchools = schools.filter(
    (sc) => !q || sc.name.toLowerCase().includes(q) || sc.city.toLowerCase().includes(q),
  );

  const filteredClubs = clubs.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q),
  );

  const filteredProjects = projects.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tech.some((t) => t.toLowerCase().includes(q)),
  );

  const filteredVideos = VIDEOS.filter(
    (v) => !q || v.title.toLowerCase().includes(q) || v.category.toLowerCase().includes(q),
  );

  const clearAll = () => {
    setSearch('');
    setClassFilter('All');
    setStreamFilter('All');
  };

  return (
    <div className="ex-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Explore Header */}
      <div className="sf-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h1>Explore Skiilskuul</h1>
            <span className="sd-pill-teal">
              <TrendingUp size={12} /> Trending
            </span>
          </div>
          <p>Discover talented students, inspiring schools, creative projects and new opportunities.</p>
        </div>

        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search students, schools, clubs, projects and videos..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => setShowFilters((f) => !f)}
          >
            <Filter size={14} /> Filters
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => notify('Recommendations refreshed!')}
          >
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      {showFilters && (
        <div className="ex-filters-bar">
          <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)}>
            <option value="All">All Classes</option>
            <option value="9">Class 9</option>
            <option value="10">Class 10</option>
            <option value="11">Class 11</option>
            <option value="12">Class 12</option>
          </select>
          <select value={streamFilter} onChange={(e) => setStreamFilter(e.target.value)}>
            <option value="All">All Streams</option>
            <option value="Science">Science</option>
            <option value="Commerce">Commerce</option>
            <option value="Arts">Arts</option>
          </select>
          <button type="button" className="sd-quick-btn" onClick={clearAll}>
            Clear All
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['For You', 'Students', 'Schools', 'Clubs', 'Projects', 'Videos'] as ExploreTab[]).map(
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

      {/* Main 2-Column Layout */}
      <div className="sf-grid">
        <div className="sf-main-col">
          {/* Students Section */}
          {(activeTab === 'For You' || activeTab === 'Students') && (
            <section className="sd-panel">
              <div className="sd-panel-title">
                <span>{activeTab === 'For You' ? 'Featured Students' : 'Discover Students'}</span>
                <span className="sd-pill-teal">{filteredStudents.length}</span>
              </div>
              {filteredStudents.length === 0 ? (
                <div className="ex-empty">
                  <p>No students found matching your filters.</p>
                  <button type="button" className="sd-btn-teal" onClick={clearAll}>
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="ex-cards-grid">
                  {filteredStudents.map((st) => (
                    <article key={st.id} className="ex-card">
                      <div className="ex-card-head">
                        <img src={st.photo} alt={st.name} className="ex-avatar-img" loading="lazy" />
                        <div>
                          <div className="sf-author-name">
                            <strong>{st.name}</strong>
                            {st.verified && <CheckCircle2 size={14} color="#14b8a6" />}
                          </div>
                          <small>{st.username} • Class {st.classNum} ({st.stream})</small>
                          <small style={{ display: 'block' }}>
                            <MapPin size={11} /> {st.school}, {st.city}
                          </small>
                        </div>
                      </div>
                      <div className="sf-post-tags" style={{ marginTop: '10px' }}>
                        {st.skills.map((sk) => (
                          <span key={sk} className="sd-tech-chip">{sk}</span>
                        ))}
                      </div>
                      <div className="ex-card-actions">
                        <button
                          type="button"
                          className={`sd-tag-btn ${st.following ? 'active' : ''}`}
                          onClick={() =>
                            setStudents((prev) =>
                              prev.map((item) =>
                                item.id === st.id ? { ...item, following: !item.following } : item,
                              ),
                            )
                          }
                        >
                          <UserPlus size={12} /> {st.following ? 'Following' : 'Follow'}
                        </button>
                        <button
                          type="button"
                          className="sd-quick-btn"
                          onClick={() => notify(`Opening ${st.name}'s profile`)}
                        >
                          View Profile
                        </button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Projects Section */}
          {(activeTab === 'For You' || activeTab === 'Projects') && (
            <section className="sd-panel">
              <div className="sd-panel-title">
                <span>{activeTab === 'For You' ? 'Trending Projects' : 'Project Gallery'}</span>
                <span className="sd-pill-teal">{filteredProjects.length}</span>
              </div>
              {filteredProjects.length === 0 ? (
                <div className="ex-empty">
                  <p>No projects found.</p>
                  <button type="button" className="sd-btn-teal" onClick={clearAll}>
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="sd-projects-grid">
                  {filteredProjects.map((proj) => (
                    <article key={proj.id} className="ex-project-card">
                      <img src={proj.thumb} alt={proj.title} className="ex-proj-thumb" loading="lazy" />
                      <div className="ex-proj-body">
                        <div className="sd-project-top">
                          <span className="sd-pill-teal">{proj.category}</span>
                          {proj.verified && <span className="sd-pill-gold">Verified</span>}
                        </div>
                        <h3>{proj.title}</h3>
                        <p>{proj.desc}</p>
                        <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                          By {proj.creator} • {proj.school}
                        </small>
                        <div className="ex-card-actions">
                          <button
                            type="button"
                            className={`sf-action-btn ${proj.liked ? 'liked' : ''}`}
                            onClick={() =>
                              setProjects((prev) =>
                                prev.map((p) =>
                                  p.id === proj.id
                                    ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) }
                                    : p,
                                ),
                              )
                            }
                          >
                            <Heart size={14} /> {proj.likes}
                          </button>
                          <button
                            type="button"
                            className={`sf-action-btn ${proj.saved ? 'saved' : ''}`}
                            onClick={() =>
                              setProjects((prev) =>
                                prev.map((p) => (p.id === proj.id ? { ...p, saved: !p.saved } : p)),
                              )
                            }
                          >
                            <Bookmark size={14} />
                          </button>
                          <button
                            type="button"
                            className="sd-btn-teal"
                            onClick={() => setSelectedProject(proj)}
                          >
                            <Eye size={14} /> View Project
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Schools Section */}
          {(activeTab === 'For You' || activeTab === 'Schools') && (
            <section className="sd-panel">
              <div className="sd-panel-title">
                <span>{activeTab === 'For You' ? 'Popular Schools' : 'Schools Directory'}</span>
                <span className="sd-pill-teal">{filteredSchools.length}</span>
              </div>
              <div className="ex-cards-grid">
                {filteredSchools.map((sc) => (
                  <article key={sc.id} className="ex-card">
                    <div className="sf-author-name">
                      <Building2 size={18} color="#0f3d3e" />
                      <strong>{sc.name}</strong>
                      {sc.verified && <CheckCircle2 size={14} color="#14b8a6" />}
                    </div>
                    <small style={{ color: '#5b7370', display: 'block', margin: '4px 0 8px' }}>
                      {sc.city} • {sc.board} • {sc.classes} • {sc.members}
                    </small>
                    <p style={{ fontSize: '0.84rem', color: '#4d6664', marginBottom: '12px' }}>
                      {sc.desc}
                    </p>
                    <div className="ex-card-actions">
                      <button
                        type="button"
                        className={`sd-tag-btn ${sc.following ? 'active' : ''}`}
                        onClick={() =>
                          setSchools((prev) =>
                            prev.map((item) =>
                              item.id === sc.id ? { ...item, following: !item.following } : item,
                            ),
                          )
                        }
                      >
                        {sc.following ? 'Following' : 'Follow School'}
                      </button>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        onClick={() => setActiveTab('Students')}
                      >
                        Explore Students
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Clubs Section */}
          {(activeTab === 'For You' || activeTab === 'Clubs') && (
            <section className="sd-panel">
              <div className="sd-panel-title">
                <span>{activeTab === 'For You' ? 'Trending Clubs' : 'Student Clubs'}</span>
                <span className="sd-pill-teal">{filteredClubs.length}</span>
              </div>
              <div className="ex-cards-grid">
                {filteredClubs.map((club) => (
                  <article key={club.id} className="ex-card">
                    <div className="sd-project-top">
                      <span className="sd-pill-teal">{club.category}</span>
                      <small style={{ color: '#5b7370' }}>{club.scope}</small>
                    </div>
                    <h3 style={{ fontSize: '1rem', color: '#0f3d3e', marginBottom: '6px' }}>
                      {club.name}
                    </h3>
                    <p style={{ fontSize: '0.84rem', color: '#4d6664', marginBottom: '10px' }}>
                      {club.desc}
                    </p>
                    <div className="ex-card-actions">
                      <small style={{ color: '#5b7370' }}>
                        <Users size={13} /> {club.members} members
                      </small>
                      <button
                        type="button"
                        className={`sd-tag-btn ${club.joined ? 'active' : ''}`}
                        onClick={() =>
                          setClubs((prev) =>
                            prev.map((c) =>
                              c.id === club.id ? { ...c, joined: !c.joined } : c,
                            ),
                          )
                        }
                      >
                        {club.joined ? 'Joined' : 'Join Club'}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}

          {/* Videos Section */}
          {(activeTab === 'For You' || activeTab === 'Videos') && (
            <section className="sd-panel">
              <div className="sd-panel-title">
                <span>{activeTab === 'For You' ? 'Trending Videos' : 'Educational Videos'}</span>
                <span className="sd-pill-teal">{filteredVideos.length}</span>
              </div>
              <div className="ex-cards-grid">
                {filteredVideos.map((vid) => (
                  <article key={vid.id} className="ex-project-card">
                    <div className="ex-video-thumb-wrap" onClick={() => setSelectedVideo(vid)}>
                      <img src={vid.poster} alt={vid.title} className="ex-proj-thumb" loading="lazy" />
                      <span className="ex-play-badge">
                        <Play size={18} />
                      </span>
                      <span className="ex-duration-badge">{vid.duration}</span>
                    </div>
                    <div className="ex-proj-body">
                      <span className="sd-pill-teal">{vid.category}</span>
                      <h3 style={{ marginTop: '8px' }}>{vid.title}</h3>
                      <small style={{ color: '#5b7370' }}>
                        {vid.creator} • {vid.views} views • {vid.likes} likes
                      </small>
                      <div className="ex-card-actions" style={{ marginTop: '10px' }}>
                        <button
                          type="button"
                          className="sd-btn-teal"
                          onClick={() => setSelectedVideo(vid)}
                        >
                          <Play size={13} /> Watch Video
                        </button>
                        <button
                          type="button"
                          className="sd-quick-btn"
                          onClick={() => notify('Video link copied!')}
                        >
                          <Share2 size={13} /> Share
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right Discovery Panel */}
        <aside className="sf-right-col" aria-label="Discovery Recommendations">
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><Sparkles size={15} /> Recommended For You</span>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#5b7370' }}>
              Based on your interest in <strong>Science &amp; Coding</strong> and Class 12 peers.
            </p>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><TrendingUp size={15} /> Trending Searches</span>
            </div>
            <div className="sf-post-tags">
              {['#ScienceProjects', '#YoungInnovators', '#CodingChallenge', '#StudentCreators', '#Robotics'].map(
                (tag) => (
                  <button
                    key={tag}
                    type="button"
                    className="sd-tag-btn"
                    onClick={() => setSearch(tag.replace('#', ''))}
                  >
                    {tag}
                  </button>
                ),
              )}
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Upcoming Opportunities</div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div>
                  <strong>National AI Hackathon</strong>
                  <small>Registration closes Dec 28</small>
                </div>
                <span className="sd-pill-gold">Open</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <strong>Robotics Workshop</strong>
                  <small>Live Webinar • Jan 04</small>
                </div>
                <span className="sd-pill-teal">Free</span>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={() => setSelectedProject(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <img
              src={selectedProject.thumb}
              alt={selectedProject.title}
              style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', marginBottom: '12px' }}
            />
            <h3>{selectedProject.title}</h3>
            <p style={{ fontSize: '0.86rem', color: '#4d6664', marginBottom: '10px' }}>
              By <strong>{selectedProject.creator}</strong> • {selectedProject.school}
            </p>
            <p style={{ fontSize: '0.86rem', marginBottom: '8px' }}>
              <strong>Problem:</strong> {selectedProject.problem}
            </p>
            <p style={{ fontSize: '0.86rem', marginBottom: '12px' }}>
              <strong>Solution:</strong> {selectedProject.solution}
            </p>
            <div className="sf-post-tags">
              {selectedProject.tech.map((t) => (
                <span key={t} className="sd-tech-chip">{t}</span>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setSelectedProject(null)}>
                Close
              </button>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="sd-btn-teal">
                <ExternalLink size={14} /> Open Repo
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Video Player Modal */}
      {selectedVideo && (
        <div className="modal-backdrop" onClick={() => setSelectedVideo(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <video
              src={selectedVideo.video}
              poster={selectedVideo.poster}
              controls
              autoPlay
              playsInline
              style={{ width: '100%', borderRadius: '12px', marginBottom: '12px' }}
            />
            <h3>{selectedVideo.title}</h3>
            <p style={{ fontSize: '0.84rem', color: '#5b7370' }}>
              {selectedVideo.creator} • {selectedVideo.category}
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
              <button type="button" className="sd-btn-teal" onClick={() => setSelectedVideo(null)}>
                Close Player
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
