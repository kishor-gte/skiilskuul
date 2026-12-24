import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  HelpCircle,
  MessageSquare,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';

type TicketStatus = 'Open' | 'In Progress' | 'Waiting for User' | 'Resolved' | 'Closed';
type TicketPriority = 'Low' | 'Medium' | 'High' | 'Urgent';

interface SupportTicket {
  id: string;
  subject: string;
  userName: string;
  userType: 'Student' | 'Teacher' | 'Parent' | 'School Administrator' | 'Organiser';
  category: string;
  priority: TicketPriority;
  status: TicketStatus;
  assignedAgent: string;
  createdAt: string;
  messages: Array<{ sender: string; text: string; time: string; internal?: boolean }>;
}

const INITIAL_TICKETS: SupportTicket[] = [
  {
    id: 'TKT-7001',
    subject: 'Unable to upload Science Olympiad certificate PDF',
    userName: 'Aarav Sharma',
    userType: 'Student',
    category: 'Talent Passport Issues',
    priority: 'High',
    status: 'Open',
    assignedAgent: 'Aasif Khan',
    createdAt: 'Dec 23, 2026',
    messages: [
      {
        sender: 'Aarav Sharma',
        text: 'Getting a file size error when uploading my 2MB PDF certificate.',
        time: '10:15 AM',
      },
    ],
  },
  {
    id: 'TKT-7002',
    subject: 'School seat limit upgrade request for Class 11',
    userName: 'Dr. Meenakshi Rao',
    userType: 'School Administrator',
    category: 'Subscription Issues',
    priority: 'Urgent',
    status: 'In Progress',
    assignedAgent: 'Aasif Khan',
    createdAt: 'Dec 22, 2026',
    messages: [
      {
        sender: 'Dr. Meenakshi Rao',
        text: 'We need 150 additional student seats for our new batch.',
        time: 'Yesterday',
      },
    ],
  },
  {
    id: 'TKT-7003',
    subject: 'Payment deducted but subscription still pending',
    userName: 'Rohan Verma',
    userType: 'Student',
    category: 'Payment & Refund Issues',
    priority: 'High',
    status: 'Waiting for User',
    assignedAgent: 'Support Team',
    createdAt: 'Dec 21, 2026',
    messages: [
      {
        sender: 'Rohan Verma',
        text: 'UPI payment was debited but plan is not active.',
        time: 'Dec 21',
      },
    ],
  },
  {
    id: 'TKT-7004',
    subject: 'How to download attendance report for seminar',
    userName: 'Ms. Priya Sharma',
    userType: 'Teacher',
    category: 'Event Issues',
    priority: 'Low',
    status: 'Resolved',
    assignedAgent: 'Aasif Khan',
    createdAt: 'Dec 20, 2026',
    messages: [
      {
        sender: 'Ms. Priya Sharma',
        text: 'Where can I export the attendance CSV?',
        time: 'Dec 20',
      },
    ],
  },
];

const TABS = [
  'All Support Tickets',
  'Complaints',
  'Support Agents',
  'User Queries',
  'Resolutions',
  'Support Categories',
  'Support Analytics',
  'Support Settings',
] as const;

export function SuperAdminSupportManagementContent() {
  const [tickets, setTickets] = useState<SupportTicket[]>(INITIAL_TICKETS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('All Support Tickets');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [drawerTicket, setDrawerTicket] = useState<SupportTicket | null>(null);
  const [replyText, setReplyText] = useState('');
  const [isInternalNote, setIsInternalNote] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Create Ticket Form
  const [newSubject, setNewSubject] = useState('');
  const [newUser, setNewUser] = useState('');
  const [newCategory, setNewCategory] = useState('Account & Login Issues');
  const [newPriority, setNewPriority] = useState<TicketPriority>('Medium');

  const stats = useMemo(() => {
    return {
      total: tickets.length,
      open: tickets.filter((t) => t.status === 'Open').length,
      inProgress: tickets.filter((t) => t.status === 'In Progress').length,
      waiting: tickets.filter((t) => t.status === 'Waiting for User').length,
      resolved: tickets.filter((t) => t.status === 'Resolved').length,
      closed: tickets.filter((t) => t.status === 'Closed').length,
      highPriority: tickets.filter((t) => t.priority === 'High' || t.priority === 'Urgent').length,
      avgTime: '3.5 hrs',
    };
  }, [tickets]);

  const filteredTickets = useMemo(() => {
    return tickets.filter((t) => {
      const matchesStatus = statusFilter === 'All' || t.status === statusFilter;
      const matchesPriority = priorityFilter === 'All' || t.priority === priorityFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.subject.toLowerCase().includes(q) ||
        t.userName.toLowerCase().includes(q);
      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [tickets, statusFilter, priorityFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Ticket ID', 'Subject', 'User', 'User Type', 'Category', 'Priority', 'Status', 'Agent', 'Created'],
      ...filteredTickets.map((t) => [
        t.id,
        t.subject,
        t.userName,
        t.userType,
        t.category,
        t.priority,
        t.status,
        t.assignedAgent,
        t.createdAt,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-support-tickets-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSendReply = () => {
    if (!drawerTicket || !replyText.trim()) return;
    const msg = {
      sender: isInternalNote ? 'Internal Note (Aasif Khan)' : 'Aasif Khan',
      text: replyText.trim(),
      time: 'Just now',
      internal: isInternalNote,
    };
    setTickets((prev) =>
      prev.map((t) =>
        t.id === drawerTicket.id ? { ...t, messages: [...t.messages, msg] } : t
      )
    );
    setDrawerTicket((prev) => (prev ? { ...prev, messages: [...prev.messages, msg] } : null));
    setReplyText('');
  };

  const handleUpdateStatus = (id: string, status: TicketStatus) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));
    setDrawerTicket((prev) => (prev && prev.id === id ? { ...prev, status } : prev));
  };

  const handleCreateTicket = () => {
    if (!newSubject.trim() || !newUser.trim()) return;
    const created: SupportTicket = {
      id: `TKT-${Math.floor(7005 + Math.random() * 2900)}`,
      subject: newSubject.trim(),
      userName: newUser.trim(),
      userType: 'Student',
      category: newCategory,
      priority: newPriority,
      status: 'Open',
      assignedAgent: 'Aasif Khan',
      createdAt: 'Dec 23, 2026',
      messages: [
        { sender: newUser.trim(), text: newSubject.trim(), time: 'Just now' },
      ],
    };
    setTickets((prev) => [created, ...prev]);
    setNewSubject('');
    setNewUser('');
    setShowCreateModal(false);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Support Management</span>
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
            Support Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Manage user support requests, complaints, technical issues and resolutions.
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
            Create Ticket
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

      {/* 8 Summary Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(165px, 1fr))',
          gap: '12px',
          marginBottom: '18px',
        }}
      >
        {[
          { label: 'Total Tickets', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: HelpCircle, status: 'All' },
          { label: 'Open Tickets', value: stats.open, bg: '#fefce8', color: '#ca8a04', icon: MessageSquare, status: 'Open' },
          { label: 'In Progress', value: stats.inProgress, bg: '#f0fdfa', color: '#0f766e', icon: Clock, status: 'In Progress' },
          { label: 'Waiting Response', value: stats.waiting, bg: '#fff7ed', color: '#f59e0b', icon: Clock, status: 'Waiting for User' },
          { label: 'Resolved Tickets', value: stats.resolved, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, status: 'Resolved' },
          { label: 'Closed Tickets', value: stats.closed, bg: '#f8fafc', color: '#64748b', icon: CheckCircle2, status: 'Closed' },
          { label: 'High Priority', value: stats.highPriority, bg: '#fef2f2', color: '#dc2626', icon: AlertTriangle, status: 'All' },
          { label: 'Avg Resolution', value: stats.avgTime, bg: '#f5f3ff', color: '#8b5cf6', icon: Clock, status: 'All' },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setStatusFilter(card.status)}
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
                <Icon size={15} color={card.color} />
                <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#1e293b' }}>
                  {card.label}
                </span>
              </div>
              <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a' }}>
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
            placeholder="Search by Ticket ID, subject or user name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Statuses</option>
          <option value="Open">Open</option>
          <option value="In Progress">In Progress</option>
          <option value="Waiting for User">Waiting for User</option>
          <option value="Resolved">Resolved</option>
          <option value="Closed">Closed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
        >
          <option value="All">All Priorities</option>
          <option value="Urgent">Urgent</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>
      </div>

      {/* Tickets Table */}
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
              <th style={{ padding: '10px 12px' }}>Ticket ID</th>
              <th style={{ padding: '10px 8px' }}>Subject</th>
              <th style={{ padding: '10px 8px' }}>User</th>
              <th style={{ padding: '10px 8px' }}>Category</th>
              <th style={{ padding: '10px 8px' }}>Priority</th>
              <th style={{ padding: '10px 8px' }}>Status</th>
              <th style={{ padding: '10px 8px' }}>Agent</th>
              <th style={{ padding: '10px 8px' }}>Created</th>
              <th style={{ padding: '10px 12px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map((t) => (
              <tr key={t.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                <td style={{ padding: '10px 12px', color: '#64748b' }}>{t.id}</td>
                <td style={{ padding: '10px 8px', fontWeight: 600 }}>{t.subject}</td>
                <td style={{ padding: '10px 8px' }}>
                  {t.userName} ({t.userType})
                </td>
                <td style={{ padding: '10px 8px' }}>{t.category}</td>
                <td style={{ padding: '10px 8px' }}>{t.priority}</td>
                <td style={{ padding: '10px 8px' }}>{t.status}</td>
                <td style={{ padding: '10px 8px' }}>{t.assignedAgent}</td>
                <td style={{ padding: '10px 8px', color: '#64748b' }}>{t.createdAt}</td>
                <td style={{ padding: '10px 12px' }}>
                  <button
                    type="button"
                    onClick={() => setDrawerTicket(t)}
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
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Ticket Details Drawer */}
      {drawerTicket && (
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
              maxWidth: '440px',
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
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>
                {drawerTicket.id} — Support Ticket
              </h3>
              <button
                type="button"
                onClick={() => setDrawerTicket(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerTicket.subject}
              </div>
              <div>{drawerTicket.userName} ({drawerTicket.userType}) • {drawerTicket.category}</div>
              <div>Priority: <strong>{drawerTicket.priority}</strong> • Status: <strong>{drawerTicket.status}</strong></div>
            </div>

            {/* Conversation */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              {drawerTicket.messages.map((m, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: '10px',
                    borderRadius: '10px',
                    background: m.internal ? '#fffbeb' : '#f1f5f9',
                    fontSize: '0.82rem',
                  }}
                >
                  <div style={{ fontWeight: 700, marginBottom: '2px' }}>
                    {m.sender} <span style={{ fontWeight: 400, color: '#64748b' }}>• {m.time}</span>
                  </div>
                  <div>{m.text}</div>
                </div>
              ))}
            </div>

            {/* Reply Box */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem' }}>
                <input
                  type="checkbox"
                  checked={isInternalNote}
                  onChange={(e) => setIsInternalNote(e.target.checked)}
                />
                Internal Note (private to staff)
              </label>
              <textarea
                rows={3}
                placeholder="Write a reply or internal note..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              />
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {drawerTicket.status !== 'Resolved' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(drawerTicket.id, 'Resolved')}
                      style={{
                        padding: '7px 10px',
                        borderRadius: '8px',
                        border: '1px solid #cbd5e1',
                        background: '#ffffff',
                        fontSize: '0.78rem',
                        cursor: 'pointer',
                      }}
                    >
                      Mark Resolved
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleSendReply}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '7px 14px',
                    borderRadius: '8px',
                    border: 'none',
                    background: '#059669',
                    color: '#ffffff',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <Send size={14} />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Ticket Modal */}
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
              maxWidth: '440px',
              background: '#ffffff',
              borderRadius: '14px',
              padding: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}
          >
            <h3 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 700 }}>
              Create Support Ticket
            </h3>
            <input
              type="text"
              placeholder="Ticket Subject"
              value={newSubject}
              onChange={(e) => setNewSubject(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <input
              type="text"
              placeholder="User Name"
              value={newUser}
              onChange={(e) => setNewUser(e.target.value)}
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Account & Login Issues">Account &amp; Login Issues</option>
                <option value="Talent Passport Issues">Talent Passport Issues</option>
                <option value="Subscription Issues">Subscription Issues</option>
                <option value="Payment & Refund Issues">Payment &amp; Refund Issues</option>
              </select>
              <select
                value={newPriority}
                onChange={(e) => setNewPriority(e.target.value as TicketPriority)}
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
                <option value="Urgent">Urgent</option>
              </select>
            </div>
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
                onClick={handleCreateTicket}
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
                Create Ticket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
