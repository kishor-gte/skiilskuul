import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Calendar,
  FileText,
  Flag,
  MessageSquare,
  Plus,
  Search,
  Share2,
  ThumbsUp,
  Users,
} from 'lucide-react';

interface CommunitiesPageProps {
  userName: string;
}

type CommTab = 'My Communities' | 'Discover' | 'Discussions' | 'Activities' | 'Events';
type DetailTab = 'Overview' | 'Discussions' | 'Members' | 'Activities' | 'Resources';

interface Community {
  id: string;
  name: string;
  category: string;
  desc: string;
  members: number;
  scope: 'Public' | 'School-Based';
  admin: string;
  cover: string;
  joined: boolean;
  unread: number;
  latestDiscussion: string;
}

const INITIAL_COMMUNITIES: Community[] = [
  {
    id: 'comm-1',
    name: 'Coding Club',
    category: 'Technology & Coding',
    desc: 'Weekly algorithmic sprints, React/Python workshops, and open-source student builds.',
    members: 680,
    scope: 'Public',
    admin: 'Kabir Mehta',
    cover: '/images/competitions/coding-championship.webp',
    joined: true,
    unread: 4,
    latestDiscussion: 'Best resources for Dynamic Programming?',
  },
  {
    id: 'comm-2',
    name: 'Science Explorers',
    category: 'Science & Innovation',
    desc: 'Hands-on physics, chemistry, and sustainable engineering experiments for Classes 9–12.',
    members: 415,
    scope: 'School-Based',
    admin: 'Ananya Patel',
    cover: '/images/competitions/science-innovation.webp',
    joined: true,
    unread: 2,
    latestDiscussion: 'Solar water purifier sensor calibration tips',
  },
  {
    id: 'comm-3',
    name: 'Robotics & AI Lab',
    category: 'Technology & Coding',
    desc: 'Build autonomous bots, Arduino prototypes, and compete in national arenas.',
    members: 520,
    scope: 'Public',
    admin: 'Aarav Sharma',
    cover: '/images/community/project-showcase.webp',
    joined: false,
    unread: 0,
    latestDiscussion: 'Line follower PID tuning guide',
  },
  {
    id: 'comm-4',
    name: 'Entrepreneurship & Debate Society',
    category: 'Leadership & Communication',
    desc: 'Pitch startup ideas, practice public speaking, and sharpen critical thinking.',
    members: 290,
    scope: 'Public',
    admin: 'Zoya Khan',
    cover: '/images/community/writers-club.webp',
    joined: false,
    unread: 0,
    latestDiscussion: 'How to structure a 3-minute startup pitch',
  },
];

const INITIAL_DISCUSSIONS = [
  {
    id: 'd1',
    title: 'Best resources for Dynamic Programming in Class 11–12?',
    community: 'Coding Club',
    author: 'Kabir Mehta',
    category: 'Questions & Answers',
    time: '2h ago',
    upvotes: 34,
    upvoted: false,
    comments: 11,
  },
  {
    id: 'd2',
    title: 'Solar water purifier sensor calibration — our test results',
    community: 'Science Explorers',
    author: 'Ananya Patel',
    category: 'Project Ideas',
    time: '5h ago',
    upvotes: 52,
    upvoted: true,
    comments: 18,
  },
];

const INITIAL_ACTIVITIES = [
  {
    id: 'act-1',
    title: 'Weekend Algorithm Sprint #14',
    community: 'Coding Club',
    category: 'Coding Practice',
    status: 'Active',
    difficulty: 'Intermediate',
    participants: 145,
    joined: false,
  },
  {
    id: 'act-2',
    title: 'Eco-Innovation Prototype Challenge',
    community: 'Science Explorers',
    category: 'Science Experiments',
    status: 'Upcoming',
    difficulty: 'Beginner',
    participants: 89,
    joined: true,
  },
];

const INITIAL_EVENTS = [
  {
    id: 'ev-1',
    title: 'Intro to Generative AI for School Students',
    community: 'Robotics & AI Lab',
    date: 'Sat, Dec 27 • 5:00 PM',
    venue: 'Online Webinar',
    seats: '42 seats left',
    registered: false,
  },
  {
    id: 'ev-2',
    title: 'National Science Exhibition Meetup',
    community: 'Science Explorers',
    date: 'Sun, Jan 04 • 11:00 AM',
    venue: 'Bengaluru STEM Hub',
    seats: '18 seats left',
    registered: true,
  },
];

export function CommunitiesPage({ userName }: CommunitiesPageProps) {
  const [activeTab, setActiveTab] = useState<CommTab>('My Communities');
  const [communities, setCommunities] = useState<Community[]>(INITIAL_COMMUNITIES);
  const [discussions, setDiscussions] = useState(INITIAL_DISCUSSIONS);
  const [activities, setActivities] = useState(INITIAL_ACTIVITIES);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [selectedCommId, setSelectedCommId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>('Overview');
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newCommName, setNewCommName] = useState('');
  const [newCommCat, setNewCommCat] = useState('Technology & Coding');
  const [newCommDesc, setNewCommDesc] = useState('');
  const [discModalOpen, setDiscModalOpen] = useState(false);
  const [newDiscTitle, setNewDiscTitle] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2600);
  };

  const toggleJoinComm = (id: string) => {
    setCommunities((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, joined: !c.joined, members: c.members + (c.joined ? -1 : 1) }
          : c,
      ),
    );
  };

  const handleCreateCommunity = (e: FormEvent) => {
    e.preventDefault();
    if (!newCommName.trim()) return;
    const created: Community = {
      id: `comm-${Date.now()}`,
      name: newCommName.trim(),
      category: newCommCat,
      desc: newCommDesc.trim() || 'A new student-led community on Skiilskuul.',
      members: 1,
      scope: 'Public',
      admin: userName || 'Aasif Khan',
      cover: '/images/hero/students-collaborating.webp',
      joined: true,
      unread: 0,
      latestDiscussion: 'Welcome to the community!',
    };
    setCommunities((prev) => [created, ...prev]);
    setNewCommName('');
    setNewCommDesc('');
    setCreateModalOpen(false);
    setActiveTab('My Communities');
    notify('Community created!');
  };

  const handleCreateDiscussion = (e: FormEvent) => {
    e.preventDefault();
    if (!newDiscTitle.trim()) return;
    setDiscussions((prev) => [
      {
        id: `d-${Date.now()}`,
        title: newDiscTitle.trim(),
        community: 'Coding Club',
        author: userName || 'Aasif Khan',
        category: 'General Discussion',
        time: 'Just now',
        upvotes: 1,
        upvoted: true,
        comments: 0,
      },
      ...prev,
    ]);
    setNewDiscTitle('');
    setDiscModalOpen(false);
    notify('Discussion published!');
  };

  const q = search.trim().toLowerCase();
  const myCommunities = communities.filter((c) => c.joined && (!q || c.name.toLowerCase().includes(q)));
  const discoverList = communities.filter((c) => {
    if (catFilter !== 'All' && c.category !== catFilter) return false;
    if (!q) return true;
    return c.name.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q);
  });

  const selectedComm = communities.find((c) => c.id === selectedCommId) ?? null;

  // Community Details View
  if (selectedComm) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setSelectedCommId(null)}
        >
          <ArrowLeft size={15} /> Back to Communities
        </button>

        <section className="cm-detail-hero">
          <img src={selectedComm.cover} alt={selectedComm.name} className="cm-detail-cover" />
          <div className="cm-detail-info">
            <div>
              <span className="sd-pill-teal">{selectedComm.category}</span>
              <h1>{selectedComm.name}</h1>
              <p>{selectedComm.desc}</p>
              <small style={{ color: '#5b7370' }}>
                {selectedComm.members} members • {selectedComm.scope} • Admin: {selectedComm.admin}
              </small>
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => toggleJoinComm(selectedComm.id)}
              >
                {selectedComm.joined ? 'Leave Community' : 'Join Community'}
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => notify('Community link copied!')}
              >
                <Share2 size={14} /> Share
              </button>
            </div>
          </div>
        </section>

        <div className="sf-tabs-bar">
          <div className="sf-tabs-list">
            {(['Overview', 'Discussions', 'Members', 'Activities', 'Resources'] as DetailTab[]).map(
              (t) => (
                <button
                  key={t}
                  type="button"
                  className={`sf-tab ${detailTab === t ? 'active' : ''}`}
                  onClick={() => setDetailTab(t)}
                >
                  {t}
                </button>
              ),
            )}
          </div>
        </div>

        <section className="sd-panel">
          {detailTab === 'Overview' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div>
                  <strong>Latest Announcement</strong>
                  <small>Welcome to {selectedComm.name}! Check out this week’s activities.</small>
                </div>
                <span className="sd-pill-gold">Pinned</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <strong>Featured Discussion</strong>
                  <small>{selectedComm.latestDiscussion}</small>
                </div>
                <span className="sd-pill-teal">Active</span>
              </div>
            </div>
          )}
          {detailTab === 'Discussions' && (
            <p style={{ color: '#5b7370', fontSize: '0.9rem' }}>
              Active discussions for {selectedComm.name} appear here.
            </p>
          )}
          {detailTab === 'Members' && (
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>{selectedComm.admin}</strong><small>Community Owner</small></div>
                <span className="sd-pill-gold">Admin</span>
              </div>
              <div className="sd-list-row">
                <div><strong>{userName || 'Aasif Khan'}</strong><small>Class 12 • Member</small></div>
                <span className="sd-pill-teal">Member</span>
              </div>
            </div>
          )}
          {detailTab === 'Activities' && (
            <p style={{ color: '#5b7370', fontSize: '0.9rem' }}>
              Weekly challenges and group projects for {selectedComm.name}.
            </p>
          )}
          {detailTab === 'Resources' && (
            <div className="msg-attachment-chip">
              <FileText size={14} /> {selectedComm.name}-Starter-Guide.pdf
            </div>
          )}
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
          <h1>Communities</h1>
          <p>Find your people, share ideas and grow together.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search communities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            type="button"
            className="sd-quick-btn"
            onClick={() => setActiveTab('Discover')}
          >
            Explore Communities
          </button>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => setCreateModalOpen(true)}
          >
            <Plus size={15} /> Create Community
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['My Communities', 'Discover', 'Discussions', 'Activities', 'Events'] as CommTab[]).map(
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

      {/* Tab 1: My Communities */}
      {activeTab === 'My Communities' && (
        <section className="sd-panel">
          {myCommunities.length === 0 ? (
            <div className="ex-empty">
              <p>You haven&apos;t joined any communities yet. Discover communities that match your interests.</p>
              <button type="button" className="sd-btn-teal" onClick={() => setActiveTab('Discover')}>
                Explore Communities
              </button>
            </div>
          ) : (
            <div className="sd-projects-grid">
              {myCommunities.map((c) => (
                <article key={c.id} className="ex-project-card">
                  <img src={c.cover} alt={c.name} className="ex-proj-thumb" loading="lazy" />
                  <div className="ex-proj-body">
                    <div className="sd-project-top">
                      <span className="sd-pill-teal">{c.category}</span>
                      {c.unread > 0 && <span className="sd-pill-gold">{c.unread} new</span>}
                    </div>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                    <small style={{ color: '#5b7370', marginBottom: '10px', display: 'block' }}>
                      <Users size={12} /> {c.members} members • {c.scope} • Admin: {c.admin}
                    </small>
                    <div className="ex-card-actions">
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setSelectedCommId(c.id)}
                      >
                        Open Community
                      </button>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        onClick={() => toggleJoinComm(c.id)}
                      >
                        Leave
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Tab 2: Discover */}
      {activeTab === 'Discover' && (
        <div className="sd-stack">
          <div className="sf-filter-row">
            {['All', 'Technology & Coding', 'Science & Innovation', 'Leadership & Communication'].map(
              (cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sd-tag-btn ${catFilter === cat ? 'active' : ''}`}
                  onClick={() => setCatFilter(cat)}
                >
                  {cat}
                </button>
              ),
            )}
          </div>
          <div className="sd-projects-grid">
            {discoverList.map((c) => (
              <article key={c.id} className="ex-project-card">
                <img src={c.cover} alt={c.name} className="ex-proj-thumb" loading="lazy" />
                <div className="ex-proj-body">
                  <div className="sd-project-top">
                    <span className="sd-pill-teal">{c.category}</span>
                    <small style={{ color: '#5b7370' }}>{c.scope}</small>
                  </div>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                  <div className="ex-card-actions">
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() => setSelectedCommId(c.id)}
                    >
                      View Community
                    </button>
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() => toggleJoinComm(c.id)}
                    >
                      {c.joined ? 'Joined' : 'Join Community'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Discussions */}
      {activeTab === 'Discussions' && (
        <div className="sd-stack">
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="button" className="sd-btn-teal" onClick={() => setDiscModalOpen(true)}>
              <Plus size={15} /> Start Discussion
            </button>
          </div>
          {discussions.map((d) => (
            <article key={d.id} className="sf-post-card">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{d.community}</span>
                <small style={{ color: '#5b7370' }}>{d.category} • {d.time}</small>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', margin: '6px 0' }}>{d.title}</h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                Started by {d.author}
              </small>
              <div className="sf-post-actions">
                <button
                  type="button"
                  className={`sf-action-btn ${d.upvoted ? 'saved' : ''}`}
                  onClick={() =>
                    setDiscussions((prev) =>
                      prev.map((item) =>
                        item.id === d.id
                          ? { ...item, upvoted: !item.upvoted, upvotes: item.upvotes + (item.upvoted ? -1 : 1) }
                          : item,
                      ),
                    )
                  }
                >
                  <ThumbsUp size={15} /> {d.upvotes}
                </button>
                <span className="sf-action-btn">
                  <MessageSquare size={15} /> {d.comments} replies
                </span>
                <button
                  type="button"
                  className="sf-action-btn"
                  onClick={() => notify('Discussion reported.')}
                >
                  <Flag size={14} /> Report
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Activities */}
      {activeTab === 'Activities' && (
        <div className="ex-cards-grid">
          {activities.map((act) => (
            <article key={act.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{act.category}</span>
                <span className="sd-pill-gold">{act.status}</span>
              </div>
              <h3 style={{ fontSize: '1rem', color: '#0f3d3e', margin: '8px 0 4px' }}>{act.title}</h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                {act.community} • {act.difficulty} • {act.participants} participants
              </small>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() =>
                  setActivities((prev) =>
                    prev.map((a) => (a.id === act.id ? { ...a, joined: !a.joined } : a)),
                  )
                }
              >
                {act.joined ? 'Joined Activity' : 'Join Activity'}
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Tab 5: Events */}
      {activeTab === 'Events' && (
        <div className="ex-cards-grid">
          {events.map((ev) => (
            <article key={ev.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{ev.community}</span>
                <small style={{ color: '#5b7370' }}>{ev.seats}</small>
              </div>
              <h3 style={{ fontSize: '1rem', color: '#0f3d3e', margin: '8px 0 4px' }}>{ev.title}</h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                <Calendar size={12} /> {ev.date} • {ev.venue}
              </small>
              <button
                type="button"
                className={ev.registered ? 'sd-quick-btn' : 'sd-btn-teal'}
                onClick={() =>
                  setEvents((prev) =>
                    prev.map((item) =>
                      item.id === ev.id ? { ...item, registered: !item.registered } : item,
                    ),
                  )
                }
              >
                {ev.registered ? 'Cancel Registration' : 'Register'}
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Create Community Modal */}
      {createModalOpen && (
        <div className="modal-backdrop" onClick={() => setCreateModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateCommunity}
          >
            <h3>Create Community</h3>
            <div className="field">
              <label htmlFor="cm-name">Community Name *</label>
              <input
                id="cm-name"
                type="text"
                value={newCommName}
                onChange={(e) => setNewCommName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="cm-cat">Category</label>
              <select
                id="cm-cat"
                value={newCommCat}
                onChange={(e) => setNewCommCat(e.target.value)}
              >
                <option value="Technology & Coding">Technology &amp; Coding</option>
                <option value="Science & Innovation">Science &amp; Innovation</option>
                <option value="Mathematics & Academics">Mathematics &amp; Academics</option>
                <option value="Art & Creativity">Art &amp; Creativity</option>
                <option value="Leadership & Communication">Leadership &amp; Communication</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="cm-desc">Description</label>
              <textarea
                id="cm-desc"
                rows={3}
                value={newCommDesc}
                onChange={(e) => setNewCommDesc(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setCreateModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Create Community
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Start Discussion Modal */}
      {discModalOpen && (
        <div className="modal-backdrop" onClick={() => setDiscModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleCreateDiscussion}
          >
            <h3>Start Discussion</h3>
            <div className="field">
              <label htmlFor="disc-title">Discussion Title *</label>
              <input
                id="disc-title"
                type="text"
                value={newDiscTitle}
                onChange={(e) => setNewDiscTitle(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setDiscModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Publish Discussion
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
