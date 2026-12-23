import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  Award,
  Bookmark,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  MapPin,
  Search,
  Share2,
} from 'lucide-react';

interface EventsPageProps {
  userName: string;
  userEmail: string;
}

type EventsTab = 'Discover' | 'My Registrations' | 'Upcoming' | 'Completed' | 'Calendar';

interface StudentEvent {
  id: string;
  title: string;
  category: string;
  organiser: string;
  date: string;
  dayOfMonth: number;
  time: string;
  format: 'Online' | 'Offline' | 'Hybrid';
  location: string;
  deadline: string;
  status: 'Registration Open' | 'Closing Soon' | 'Completed';
  desc: string;
  cover: string;
  featured?: boolean;
  registered: boolean;
  regId?: string;
  saved: boolean;
  certificateIssued?: boolean;
}

const INITIAL_EVENTS: StudentEvent[] = [
  {
    id: 'ev-1',
    title: 'National AI & Robotics Youth Summit',
    category: 'Science & Technology',
    organiser: 'Skiilskuul Innovation Council',
    date: 'Jan 12, 2027',
    dayOfMonth: 12,
    time: '10:00 AM – 4:00 PM',
    format: 'Hybrid',
    location: 'Bengaluru STEM Hub & Live Stream',
    deadline: 'Jan 06, 2027',
    status: 'Registration Open',
    desc: 'Hands-on AI workshops, live robotics demos, and mentor Q&A for Classes 9–12.',
    cover: '/images/modules/events.webp',
    featured: true,
    registered: true,
    regId: 'EV-REG-2027-104',
    saved: true,
  },
  {
    id: 'ev-2',
    title: 'Weekend Python & Web Bootcamp',
    category: 'Coding & Hackathons',
    organiser: 'Coding Club India',
    date: 'Dec 28, 2026',
    dayOfMonth: 28,
    time: '4:00 PM – 6:30 PM',
    format: 'Online',
    location: 'Zoom Live Classroom',
    deadline: 'Dec 26, 2026',
    status: 'Closing Soon',
    desc: 'Build and deploy your first interactive web app in one weekend.',
    cover: '/images/competitions/coding-championship.webp',
    registered: false,
    saved: false,
  },
  {
    id: 'ev-3',
    title: 'Inter-School Science Exhibition',
    category: 'Science & Technology',
    organiser: 'Delhi Public School',
    date: 'Jan 20, 2027',
    dayOfMonth: 20,
    time: '9:30 AM – 3:00 PM',
    format: 'Offline',
    location: 'DPS Main Auditorium, Bengaluru',
    deadline: 'Jan 14, 2027',
    status: 'Registration Open',
    desc: 'Showcase working science models and sustainability prototypes.',
    cover: '/images/competitions/science-innovation.webp',
    registered: false,
    saved: false,
  },
  {
    id: 'ev-4',
    title: 'Winter Creative Writing Workshop',
    category: 'Arts & Creativity',
    organiser: 'Writers Guild',
    date: 'Nov 22, 2026',
    dayOfMonth: 22,
    time: '5:00 PM – 7:00 PM',
    format: 'Online',
    location: 'Skiilskuul Live',
    deadline: 'Nov 18, 2026',
    status: 'Completed',
    desc: 'Master storytelling structure and character building.',
    cover: '/images/competitions/creative-writing.webp',
    registered: true,
    regId: 'EV-REG-2026-882',
    saved: false,
    certificateIssued: true,
  },
];

export function EventsPage({ userName, userEmail }: EventsPageProps) {
  const [activeTab, setActiveTab] = useState<EventsTab>('Discover');
  const [events, setEvents] = useState<StudentEvent[]>(INITIAL_EVENTS);
  const [search, setSearch] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [formatFilter, setFormatFilter] = useState('All');
  const [detailEventId, setDetailEventId] = useState<string | null>(null);
  const [registerEvent, setRegisterEvent] = useState<StudentEvent | null>(null);
  const [regType, setRegType] = useState<'Individual' | 'Team'>('Individual');
  const [calMonth, setCalMonth] = useState('January 2027');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (!registerEvent) return;
    if (registerEvent.registered) {
      notify('You are already registered for this event.');
      return;
    }
    const regId = `EV-REG-${Date.now().toString().slice(-5)}`;
    setEvents((prev) =>
      prev.map((ev) => (ev.id === registerEvent.id ? { ...ev, registered: true, regId } : ev)),
    );
    setRegisterEvent(null);
    setActiveTab('My Registrations');
    notify(`Registered! Confirmation ID: ${regId}`);
  };

  const toggleSave = (id: string) => {
    setEvents((prev) => prev.map((ev) => (ev.id === id ? { ...ev, saved: !ev.saved } : ev)));
  };

  const cancelRegistration = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, registered: false, regId: undefined } : ev)),
    );
    notify('Registration cancelled.');
  };

  const q = search.trim().toLowerCase();
  const filteredEvents = events.filter((ev) => {
    if (catFilter !== 'All' && ev.category !== catFilter) return false;
    if (formatFilter !== 'All' && ev.format !== formatFilter) return false;
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q) ||
      ev.organiser.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q)
    );
  });

  const registeredEvents = events.filter((ev) => ev.registered);
  const upcomingRegistered = registeredEvents.filter((ev) => ev.status !== 'Completed');
  const completedEvents = registeredEvents.filter((ev) => ev.status === 'Completed');
  const certsEarned = completedEvents.filter((ev) => ev.certificateIssued).length;
  const featuredEvent = events.find((ev) => ev.featured) ?? events[0];
  const detailEvent = events.find((ev) => ev.id === detailEventId) ?? null;

  // Event Details View
  if (detailEvent) {
    return (
      <div className="cm-page">
        {toast && <div className="sd-toast">{toast}</div>}
        <button
          type="button"
          className="sd-quick-btn"
          style={{ alignSelf: 'flex-start' }}
          onClick={() => setDetailEventId(null)}
        >
          <ArrowLeft size={15} /> Back to My Events
        </button>

        <section className="cm-detail-hero">
          <img src={detailEvent.cover} alt={detailEvent.title} className="cm-detail-cover" />
          <div className="cm-detail-info">
            <div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <span className="sd-pill-teal">{detailEvent.category}</span>
                <span className="sd-pill-gold">{detailEvent.status}</span>
              </div>
              <h1>{detailEvent.title}</h1>
              <p>{detailEvent.desc}</p>
              <small style={{ color: '#5b7370' }}>
                {detailEvent.organiser} • {detailEvent.date} ({detailEvent.time}) •{' '}
                {detailEvent.format} • {detailEvent.location}
              </small>
            </div>
            <div>
              {detailEvent.status === 'Completed' ? (
                <span className="sd-pill-teal">Completed</span>
              ) : detailEvent.registered ? (
                <span className="sd-pill-teal">Registered ({detailEvent.regId})</span>
              ) : (
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setRegisterEvent(detailEvent)}
                >
                  Register Now
                </button>
              )}
            </div>
          </div>
        </section>

        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">What Students Will Experience</div>
            <p style={{ fontSize: '0.88rem', color: '#4d6664', marginBottom: '10px' }}>
              {detailEvent.desc}
            </p>
            <div className="sd-kv-grid">
              <div><small>Eligible Classes</small><strong>Classes 9th – 12th</strong></div>
              <div><small>Format</small><strong>{detailEvent.format}</strong></div>
              <div><small>Registration Deadline</small><strong>{detailEvent.deadline}</strong></div>
              <div><small>Location</small><strong>{detailEvent.location}</strong></div>
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Schedule &amp; Agenda</div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Opening &amp; Welcome</strong><small>10:00 AM • Keynote</small></div>
                <span className="sd-pill-teal">Session 1</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Hands-on Activity &amp; Q&amp;A</strong><small>11:30 AM • Interactive</small></div>
                <span className="sd-pill-gold">Session 2</span>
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
          <h1>Discover Events</h1>
          <p>Explore competitions, workshops, webinars and exciting opportunities happening around you.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search events, organizers, locations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {(search || catFilter !== 'All' || formatFilter !== 'All') && (
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => {
                setSearch('');
                setCatFilter('All');
                setFormatFilter('All');
              }}
            >
              Clear Filters
            </button>
          )}
        </div>
      </div>

      {/* 4 Event Statistics */}
      <div className="ev-stats-grid">
        <div className="sd-stat-box">
          <CalendarIcon size={18} color="#14b8a6" style={{ margin: '0 auto 4px' }} />
          <strong>{registeredEvents.length}</strong>
          <small>Registered Events</small>
        </div>
        <div className="sd-stat-box">
          <Clock size={18} color="#f59e0b" style={{ margin: '0 auto 4px' }} />
          <strong>{upcomingRegistered.length}</strong>
          <small>Upcoming Events</small>
        </div>
        <div className="sd-stat-box">
          <CheckCircle2 size={18} color="#10b981" style={{ margin: '0 auto 4px' }} />
          <strong>{completedEvents.length}</strong>
          <small>Completed Events</small>
        </div>
        <div className="sd-stat-box">
          <Award size={18} color="#0f3d3e" style={{ margin: '0 auto 4px' }} />
          <strong>{certsEarned}</strong>
          <small>Certificates Earned</small>
        </div>
      </div>

      {/* 5 Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['Discover', 'My Registrations', 'Upcoming', 'Completed', 'Calendar'] as EventsTab[]).map(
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
          {/* Featured Event */}
          <section className="ev-featured-card">
            <img src={featuredEvent.cover} alt={featuredEvent.title} className="ev-featured-img" />
            <div className="ev-featured-body">
              <span className="sd-pill-gold">Featured Event</span>
              <h2>{featuredEvent.title}</h2>
              <p>{featuredEvent.desc}</p>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '14px' }}>
                <MapPin size={13} /> {featuredEvent.location} • {featuredEvent.date} •{' '}
                {featuredEvent.time}
              </small>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => setDetailEventId(featuredEvent.id)}
                >
                  View Details
                </button>
                {!featuredEvent.registered && (
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => setRegisterEvent(featuredEvent)}
                  >
                    Register Now
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* Filters */}
          <div className="ex-filters-bar">
            <select value={catFilter} onChange={(e) => setCatFilter(e.target.value)}>
              <option value="All">All Categories</option>
              <option value="Science & Technology">Science &amp; Technology</option>
              <option value="Coding & Hackathons">Coding &amp; Hackathons</option>
              <option value="Arts & Creativity">Arts &amp; Creativity</option>
            </select>
            <select value={formatFilter} onChange={(e) => setFormatFilter(e.target.value)}>
              <option value="All">All Formats</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          {/* Event Grid */}
          <div className="sd-projects-grid">
            {filteredEvents.map((ev) => (
              <article key={ev.id} className="ex-project-card">
                <img src={ev.cover} alt={ev.title} className="ex-proj-thumb" loading="lazy" />
                <div className="ex-proj-body">
                  <div className="sd-project-top">
                    <span className="sd-pill-teal">{ev.category}</span>
                    <span className="sd-pill-gold">{ev.status}</span>
                  </div>
                  <h3>{ev.title}</h3>
                  <p>{ev.desc}</p>
                  <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                    {ev.date} • {ev.format} • {ev.organiser}
                  </small>
                  <div className="ex-card-actions">
                    <button
                      type="button"
                      className="sd-quick-btn"
                      onClick={() => setDetailEventId(ev.id)}
                    >
                      View Details
                    </button>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                      <button
                        type="button"
                        className={`sf-action-btn ${ev.saved ? 'saved' : ''}`}
                        onClick={() => toggleSave(ev.id)}
                        aria-label="Save event"
                      >
                        <Bookmark size={14} />
                      </button>
                      <button
                        type="button"
                        className="sf-action-btn"
                        onClick={() => notify('Event link copied!')}
                        aria-label="Share event"
                      >
                        <Share2 size={14} />
                      </button>
                      {ev.status !== 'Completed' &&
                        (ev.registered ? (
                          <span className="sd-pill-teal">Registered</span>
                        ) : (
                          <button
                            type="button"
                            className="sd-btn-teal"
                            onClick={() => setRegisterEvent(ev)}
                          >
                            Register Now
                          </button>
                        ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: My Registrations */}
      {activeTab === 'My Registrations' && (
        <div className="sd-projects-grid">
          {registeredEvents.map((ev) => (
            <article key={ev.id} className="sd-panel">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{ev.regId}</span>
                <span className="sd-pill-gold">Confirmed</span>
              </div>
              <h3 style={{ fontSize: '1.05rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {ev.title}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                {ev.date} • {ev.time} • {ev.location}
              </small>
              <div className="ex-card-actions">
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => setDetailEventId(ev.id)}
                >
                  View Event
                </button>
                {ev.status !== 'Completed' && (
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => cancelRegistration(ev.id)}
                  >
                    Cancel Registration
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 3: Upcoming */}
      {activeTab === 'Upcoming' && (
        <div className="ex-cards-grid">
          {upcomingRegistered.map((ev) => (
            <article key={ev.id} className="sd-panel">
              <span className="sd-pill-gold">Approaching</span>
              <h3 style={{ fontSize: '1.02rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {ev.title}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                {ev.date} • {ev.time} • {ev.location}
              </small>
              <button
                type="button"
                className="sd-btn-teal"
                onClick={() => setDetailEventId(ev.id)}
              >
                View Details
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Tab 4: Completed */}
      {activeTab === 'Completed' && (
        <div className="ex-cards-grid">
          {completedEvents.map((ev) => (
            <article key={ev.id} className="sd-panel">
              <span className="sd-pill-teal">Completed</span>
              <h3 style={{ fontSize: '1.02rem', color: '#0f3d3e', margin: '8px 0 4px' }}>
                {ev.title}
              </h3>
              <small style={{ color: '#5b7370', display: 'block', marginBottom: '12px' }}>
                {ev.date} • {ev.organiser}
              </small>
              {ev.certificateIssued && (
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => notify(`Downloading certificate for ${ev.title}`)}
                >
                  <Download size={14} /> View Certificate
                </button>
              )}
            </article>
          ))}
        </div>
      )}

      {/* Tab 5: Calendar */}
      {activeTab === 'Calendar' && (
        <section className="sd-panel">
          <div className="sd-panel-title">
            <span>{calMonth}</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className="sd-icon-btn"
                onClick={() => setCalMonth('December 2026')}
                aria-label="Previous month"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => setCalMonth('January 2027')}
              >
                Today
              </button>
              <button
                type="button"
                className="sd-icon-btn"
                onClick={() => setCalMonth('February 2027')}
                aria-label="Next month"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="sd-stack">
            {registeredEvents.map((ev) => (
              <div key={ev.id} className="sd-list-row">
                <div>
                  <strong>{ev.date} — {ev.title}</strong>
                  <small>{ev.time} • {ev.location}</small>
                </div>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => setDetailEventId(ev.id)}
                >
                  View
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Registration Modal */}
      {registerEvent && (
        <div className="modal-backdrop" onClick={() => setRegisterEvent(null)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleRegister}
          >
            <h3>Register: {registerEvent.title}</h3>
            <p style={{ fontSize: '0.84rem', color: '#5b7370', marginBottom: '12px' }}>
              Student: <strong>{userName}</strong> ({userEmail})
            </p>
            <div className="field">
              <label htmlFor="ev-reg-type">Participation Type</label>
              <select
                id="ev-reg-type"
                value={regType}
                onChange={(e) => setRegType(e.target.value as 'Individual' | 'Team')}
              >
                <option value="Individual">Individual</option>
                <option value="Team">Team</option>
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setRegisterEvent(null)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Confirm Registration
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
