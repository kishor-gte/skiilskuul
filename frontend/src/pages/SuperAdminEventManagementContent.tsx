import { useMemo, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Plus,
  Search,
  Users,
  X,
  XCircle,
} from 'lucide-react';

type EventMode = 'Online' | 'Offline' | 'Hybrid';
type EventStatus = 'Draft' | 'Pending' | 'Upcoming' | 'Ongoing' | 'Completed' | 'Cancelled';

interface EventRecord {
  id: string;
  name: string;
  category: string;
  organiser: string;
  eventType: EventMode;
  startDate: string;
  endDate: string;
  regDeadline: string;
  venue: string;
  registrations: number;
  capacity: number;
  status: EventStatus;
  cancelReason?: string;
}

const INITIAL_EVENTS: EventRecord[] = [
  {
    id: 'EVT-201',
    name: 'Winter Science Exhibition 2026',
    category: 'Science and Technology',
    organiser: 'Ms. Priya Sharma',
    eventType: 'Offline',
    startDate: 'Dec 30, 2026',
    endDate: 'Dec 31, 2026',
    regDeadline: 'Dec 28, 2026',
    venue: 'DPS Bengaluru Auditorium',
    registrations: 310,
    capacity: 400,
    status: 'Upcoming',
  },
  {
    id: 'EVT-202',
    name: 'AI & Career Guidance Webinar',
    category: 'Career Guidance',
    organiser: 'National STEM Council',
    eventType: 'Online',
    startDate: 'Dec 23, 2026',
    endDate: 'Dec 23, 2026',
    regDeadline: 'Dec 22, 2026',
    venue: 'Skiilskuul Live Stream',
    registrations: 840,
    capacity: 1000,
    status: 'Ongoing',
  },
  {
    id: 'EVT-203',
    name: 'Python & Robotics Bootcamp',
    category: 'Workshops',
    organiser: 'CodeQuest Academy',
    eventType: 'Hybrid',
    startDate: 'Jan 12, 2027',
    endDate: 'Jan 14, 2027',
    regDeadline: 'Jan 08, 2027',
    venue: 'Greenwood Innovation Hub + Zoom',
    registrations: 45,
    capacity: 150,
    status: 'Pending',
  },
  {
    id: 'EVT-204',
    name: 'Inter-School Debate Finals',
    category: 'Educational',
    organiser: 'Arjun Menon',
    eventType: 'Offline',
    startDate: 'Nov 18, 2026',
    endDate: 'Nov 18, 2026',
    regDeadline: 'Nov 15, 2026',
    venue: 'National Public School',
    registrations: 120,
    capacity: 120,
    status: 'Completed',
  },
];

const TABS = [
  'All Events',
  'Upcoming',
  'Ongoing',
  'Completed',
  'Drafts',
  'Pending Approvals',
  'Registrations',
  'Participants',
  'Attendance',
  'Activity History',
] as const;

export function SuperAdminEventManagementContent() {
  const [events, setEvents] = useState<EventRecord[]>(INITIAL_EVENTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Events');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [drawerEvent, setDrawerEvent] = useState<EventRecord | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Form
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Workshops');
  const [newType, setNewType] = useState<EventMode>('Online');
  const [newOrganiser, setNewOrganiser] = useState('National STEM Council');
  const [newVenue, setNewVenue] = useState('Skiilskuul Live Stream');
  const [newCapacity, setNewCapacity] = useState('200');

  // Cancel modal
  const [cancelModal, setCancelModal] = useState<{ id: string; reason: string } | null>(null);

  const [auditLogs, setAuditLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'evtlog-1',
      text: 'Published Winter Science Exhibition 2026 (EVT-201)',
      actor: 'Aasif Khan',
      time: '1 hour ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: events.length,
      upcoming: events.filter((e) => e.status === 'Upcoming').length,
      ongoing: events.filter((e) => e.status === 'Ongoing').length,
      completed: events.filter((e) => e.status === 'Completed').length,
      registrations: events.reduce((acc, e) => acc + e.registrations, 0),
      pending: events.filter((e) => e.status === 'Pending').length,
    };
  }, [events]);

  const filteredEvents = useMemo(() => {
    return events.filter((e) => {
      const matchesTab =
        activeTab === 'All Events' ||
        (activeTab === 'Upcoming' && e.status === 'Upcoming') ||
        (activeTab === 'Ongoing' && e.status === 'Ongoing') ||
        (activeTab === 'Completed' && e.status === 'Completed') ||
        (activeTab === 'Drafts' && e.status === 'Draft') ||
        (activeTab === 'Pending Approvals' && e.status === 'Pending');

      const matchesCat = categoryFilter === 'All' || e.category === categoryFilter;
      const matchesType = typeFilter === 'All' || e.eventType === typeFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        e.name.toLowerCase().includes(q) ||
        e.id.toLowerCase().includes(q) ||
        e.organiser.toLowerCase().includes(q);

      return matchesTab && matchesCat && matchesType && matchesSearch;
    });
  }, [events, activeTab, categoryFilter, typeFilter, searchQuery]);

  const addAudit = (text: string) => {
    setAuditLogs((prev) => [
      { id: `evtlog-${Date.now()}`, text, actor: 'Aasif Khan', time: 'Just now' },
      ...prev,
    ]);
  };

  const handleExportCsv = () => {
    const rows = [
      ['Event ID', 'Name', 'Category', 'Organiser', 'Type', 'Start Date', 'Venue', 'Registrations', 'Capacity', 'Status'],
      ...filteredEvents.map((e) => [
        e.id,
        e.name,
        e.category,
        e.organiser,
        e.eventType,
        e.startDate,
        e.venue,
        String(e.registrations),
        String(e.capacity),
        e.status,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-events-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleApproveEvent = (e: EventRecord) => {
    setEvents((prev) =>
      prev.map((item) => (item.id === e.id ? { ...item, status: 'Upcoming' } : item))
    );
    addAudit(`Approved event ${e.name} (${e.id})`);
    if (drawerEvent?.id === e.id) {
      setDrawerEvent({ ...e, status: 'Upcoming' });
    }
  };

  const handleCreateEvent = (asDraft: boolean) => {
    if (!newName.trim()) return;
    const created: EventRecord = {
      id: `EVT-${Math.floor(205 + Math.random() * 790)}`,
      name: newName.trim(),
      category: newCategory,
      organiser: newOrganiser,
      eventType: newType,
      startDate: 'Jan 18, 2027',
      endDate: 'Jan 19, 2027',
      regDeadline: 'Jan 15, 2027',
      venue: newVenue.trim() || 'Online',
      registrations: 0,
      capacity: Math.max(10, Number(newCapacity) || 200),
      status: asDraft ? 'Draft' : 'Upcoming',
    };
    setEvents((prev) => [created, ...prev]);
    addAudit(`${asDraft ? 'Saved draft' : 'Published'} event: ${created.name} (${created.id})`);
    setNewName('');
    setShowCreateModal(false);
  };

  const handleCancelConfirm = () => {
    if (!cancelModal || !cancelModal.reason.trim()) return;
    setEvents((prev) =>
      prev.map((e) =>
        e.id === cancelModal.id
          ? { ...e, status: 'Cancelled', cancelReason: cancelModal.reason.trim() }
          : e
      )
    );
    addAudit(`Cancelled event ${cancelModal.id}: ${cancelModal.reason.trim()}`);
    setCancelModal(null);
    setDrawerEvent(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Event Management</span>
      </div>

      {/* Header */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: '1.45rem', fontWeight: 800, color: '#0f172a' }}>
            Event Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Create, schedule, approve and manage platform events, registrations and participants
            across Skiilskuul.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#059669',
              color: '#ffffff',
              border: 'none',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Plus size={15} />
            Create Event
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#ffffff',
              color: '#0f172a',
              border: '1px solid #cbd5e1',
              borderRadius: '9px',
              padding: '8px 14px',
              fontWeight: 600,
              fontSize: '0.84rem',
              cursor: 'pointer',
            }}
          >
            <Download size={15} />
            Export
          </button>
        </div>
      </div>

      {/* 6 Pastel Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Events', value: stats.total, bg: '#fff7ed', color: '#f59e0b', icon: Calendar, tab: 'All Events' as const },
          { label: 'Upcoming Events', value: stats.upcoming, bg: '#eff6ff', color: '#3b82f6', icon: Calendar, tab: 'Upcoming' as const },
          { label: 'Ongoing Events', value: stats.ongoing, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'Ongoing' as const },
          { label: 'Completed Events', value: stats.completed, bg: '#f0fdfa', color: '#14b8a6', icon: CheckCircle2, tab: 'Completed' as const },
          { label: 'Total Registrations', value: stats.registrations, bg: '#f5f3ff', color: '#8b5cf6', icon: Users, tab: 'Registrations' as const },
          { label: 'Pending Approvals', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Pending Approvals' as const },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setActiveTab(card.tab)}
              style={{
                background: card.bg,
                borderRadius: '12px',
                padding: '14px',
                border: '1px solid rgba(15, 23, 42, 0.05)',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <Icon size={16} color={card.color} />
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a' }}>
                {card.value}
              </div>
            </button>
          );
        })}
      </div>

      {/* Tabs */}
      <div
        style={{
          display: 'flex',
          gap: '6px',
          flexWrap: 'wrap',
          marginBottom: '14px',
          background: '#ffffff',
          padding: '8px',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
        }}
      >
        {TABS.map((tab) => {
          const active = activeTab === tab;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '6px 12px',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8rem',
                fontWeight: active ? 700 : 500,
                background: active ? '#10b981' : 'transparent',
                color: active ? '#ffffff' : '#475569',
              }}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {activeTab === 'Activity History' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            Event Activity &amp; Audit History
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {auditLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>{log.text}</span>
                <span style={{ color: '#64748b' }}>
                  {log.actor} • {log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : activeTab === 'Registrations' ||
        activeTab === 'Participants' ||
        activeTab === 'Attendance' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '18px',
            border: '1px solid #e2e8f0',
            fontSize: '0.85rem',
            color: '#475569',
          }}
        >
          <h2 style={{ margin: '0 0 8px', fontSize: '1rem', fontWeight: 700, color: '#0f172a' }}>
            {activeTab}
          </h2>
          <p style={{ margin: 0 }}>
            Managing {activeTab.toLowerCase()} across {events.length} platform events.
          </p>
        </div>
      ) : (
        <>
          {/* Search & Filters */}
          <div
            style={{
              display: 'flex',
              gap: '10px',
              flexWrap: 'wrap',
              marginBottom: '14px',
              alignItems: 'center',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                background: '#ffffff',
                border: '1px solid #cbd5e1',
                borderRadius: '9px',
                padding: '7px 12px',
                flex: 1,
                minWidth: '240px',
              }}
            >
              <Search size={15} color="#64748b" />
              <input
                type="text"
                placeholder="Search by event name, event ID or organiser..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Categories</option>
              <option value="Science and Technology">Science and Technology</option>
              <option value="Career Guidance">Career Guidance</option>
              <option value="Workshops">Workshops</option>
              <option value="Educational">Educational</option>
            </select>

            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Types</option>
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
              <option value="Hybrid">Hybrid</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('All');
                setTypeFilter('All');
              }}
              style={{
                padding: '7px 12px',
                borderRadius: '9px',
                border: '1px solid #cbd5e1',
                background: '#ffffff',
                fontSize: '0.82rem',
                cursor: 'pointer',
              }}
            >
              Clear Filters
            </button>
          </div>

          {/* Events Table */}
          <div
            style={{
              background: '#ffffff',
              borderRadius: '14px',
              border: '1px solid #e2e8f0',
              overflowX: 'auto',
            }}
          >
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.82rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #e2e8f0', background: '#f8fafc', textAlign: 'left', color: '#475569' }}>
                  <th style={{ padding: '10px 12px' }}>ID</th>
                  <th style={{ padding: '10px 8px' }}>Event</th>
                  <th style={{ padding: '10px 8px' }}>Category</th>
                  <th style={{ padding: '10px 8px' }}>Organiser</th>
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Start Date</th>
                  <th style={{ padding: '10px 8px' }}>Venue</th>
                  <th style={{ padding: '10px 8px' }}>Reg / Cap</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredEvents.map((e) => (
                  <tr key={e.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{e.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{e.name}</td>
                    <td style={{ padding: '10px 8px' }}>{e.category}</td>
                    <td style={{ padding: '10px 8px' }}>{e.organiser}</td>
                    <td style={{ padding: '10px 8px' }}>{e.eventType}</td>
                    <td style={{ padding: '10px 8px' }}>{e.startDate}</td>
                    <td style={{ padding: '10px 8px' }}>{e.venue}</td>
                    <td style={{ padding: '10px 8px' }}>
                      {e.registrations} / {e.capacity}
                    </td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background:
                            e.status === 'Ongoing' || e.status === 'Completed'
                              ? '#dcfce7'
                              : e.status === 'Upcoming'
                                ? '#dbeafe'
                                : e.status === 'Cancelled'
                                  ? '#fee2e2'
                                  : '#fef3c7',
                          color:
                            e.status === 'Ongoing' || e.status === 'Completed'
                              ? '#166534'
                              : e.status === 'Upcoming'
                                ? '#1d4ed8'
                                : e.status === 'Cancelled'
                                  ? '#991b1b'
                                  : '#92400e',
                        }}
                      >
                        {e.status}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <button
                          type="button"
                          onClick={() => setDrawerEvent(e)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 8px',
                            borderRadius: '6px',
                            border: '1px solid #cbd5e1',
                            background: '#ffffff',
                            fontSize: '0.76rem',
                            cursor: 'pointer',
                          }}
                        >
                          <Eye size={13} />
                          View
                        </button>
                        {e.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => handleApproveEvent(e)}
                            style={{
                              padding: '4px 8px',
                              borderRadius: '6px',
                              border: 'none',
                              background: '#059669',
                              color: '#ffffff',
                              fontSize: '0.76rem',
                              cursor: 'pointer',
                            }}
                          >
                            Approve
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Event Details Drawer */}
      {drawerEvent && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            justifyContent: 'flex-end',
            zIndex: 50,
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '430px',
              background: '#ffffff',
              height: '100%',
              padding: '22px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Event Details</h3>
              <button
                type="button"
                onClick={() => setDrawerEvent(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerEvent.name}
              </div>
              <div>{drawerEvent.id} • {drawerEvent.category} ({drawerEvent.eventType})</div>
              <div><strong>Organiser:</strong> {drawerEvent.organiser}</div>
              <div><strong>Venue:</strong> {drawerEvent.venue}</div>
              <div><strong>Schedule:</strong> {drawerEvent.startDate} – {drawerEvent.endDate} (Reg closes {drawerEvent.regDeadline})</div>
              <div style={{ marginTop: '6px' }}>
                Registrations: <strong>{drawerEvent.registrations}/{drawerEvent.capacity}</strong> •
                Status: <strong>{drawerEvent.status}</strong>
              </div>
              {drawerEvent.cancelReason && (
                <div style={{ marginTop: '6px', color: '#b91c1c' }}>
                  Cancellation Reason: {drawerEvent.cancelReason}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {drawerEvent.status === 'Pending' && (
                <button
                  type="button"
                  onClick={() => handleApproveEvent(drawerEvent)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#059669',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <CheckCircle2 size={14} />
                  Approve Event
                </button>
              )}
              {drawerEvent.status !== 'Cancelled' && drawerEvent.status !== 'Completed' && (
                <button
                  type="button"
                  onClick={() => setCancelModal({ id: drawerEvent.id, reason: '' })}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '8px 12px',
                    borderRadius: '8px',
                    border: '1px solid #fecaca',
                    background: '#fef2f2',
                    color: '#dc2626',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <XCircle size={14} />
                  Cancel Event
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Create Event Modal */}
      {showCreateModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 50,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '460px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>Create Event</h3>
            <input
              type="text"
              placeholder="Event Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Workshops">Workshops</option>
                <option value="Science and Technology">Science and Technology</option>
                <option value="Career Guidance">Career Guidance</option>
                <option value="Educational">Educational</option>
              </select>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as EventMode)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Organiser"
              value={newOrganiser}
              onChange={(e) => setNewOrganiser(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="Venue or Online Platform"
              value={newVenue}
              onChange={(e) => setNewVenue(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="number"
              placeholder="Capacity"
              value={newCapacity}
              onChange={(e) => setNewCapacity(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '4px' }}>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => handleCreateEvent(true)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#f8fafc',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Save Draft
              </button>
              <button
                type="button"
                onClick={() => handleCreateEvent(false)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#059669',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Publish
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Event Modal */}
      {cancelModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(15, 23, 42, 0.45)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 60,
            padding: '16px',
          }}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>Cancel Event</h3>
            <textarea
              rows={3}
              placeholder="Enter required cancellation reason..."
              value={cancelModal.reason}
              onChange={(e) =>
                setCancelModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setCancelModal(null)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              >
                Close
              </button>
              <button
                type="button"
                disabled={!cancelModal.reason.trim()}
                onClick={handleCancelConfirm}
                style={{
                  padding: '8px 14px',
                  borderRadius: '8px',
                  border: 'none',
                  background: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Confirm Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
