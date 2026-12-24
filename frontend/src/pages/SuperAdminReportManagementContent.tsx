import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileWarning,
  Flag,
  Search,
  ShieldAlert,
  X,
} from 'lucide-react';

type ReportType = 'User Report' | 'Content Report' | 'Complaint';
type ReportPriority = 'Critical' | 'High' | 'Medium' | 'Low';
type ReportStatus = 'Pending' | 'Under Investigation' | 'Resolved' | 'Rejected';

interface ReportRecord {
  id: string;
  type: ReportType;
  reportedBy: string;
  target: string;
  category: string;
  description: string;
  priority: ReportPriority;
  submittedAt: string;
  status: ReportStatus;
  reviewer: string;
  resolutionNote?: string;
}

const INITIAL_REPORTS: ReportRecord[] = [
  {
    id: 'RPT-401',
    type: 'Content Report',
    reportedBy: 'Ananya Iyer',
    target: 'POST-8004 (Spam links)',
    category: 'Spam',
    description: 'Repeated promotional links to external paid courses.',
    priority: 'High',
    submittedAt: 'Dec 23, 2026',
    status: 'Pending',
    reviewer: 'Unassigned',
  },
  {
    id: 'RPT-402',
    type: 'User Report',
    reportedBy: 'Diya Patel',
    target: 'rohan_v (STU-2003)',
    category: 'Inappropriate Behaviour',
    description: 'Off-topic sarcastic replies in Science Club thread.',
    priority: 'Critical',
    submittedAt: 'Dec 22, 2026',
    status: 'Under Investigation',
    reviewer: 'Aasif Khan',
  },
  {
    id: 'RPT-403',
    type: 'Complaint',
    reportedBy: 'Vikram Sharma',
    target: 'Leaderboard Points Dispute',
    category: 'Points or Leaderboard Disputes',
    description: 'NSO participation points not reflected in monthly rank.',
    priority: 'Medium',
    submittedAt: 'Dec 21, 2026',
    status: 'Pending',
    reviewer: 'Unassigned',
  },
  {
    id: 'RPT-404',
    type: 'Content Report',
    reportedBy: 'Aarav Sharma',
    target: 'CNT-7004 (Lab Reel)',
    category: 'Safety Concern',
    description: 'Lab safety goggles not worn in chemistry demonstration.',
    priority: 'Low',
    submittedAt: 'Dec 20, 2026',
    status: 'Resolved',
    reviewer: 'Aasif Khan',
    resolutionNote: 'Added safety disclaimer note and notified creator.',
  },
];

const TABS = [
  'Overview',
  'All Reports',
  'User Reports',
  'Content Reports',
  'Complaints',
  'Moderation Actions',
  'Investigation Queue',
  'Report History',
  'Report Categories',
  'Settings',
] as const;

export function SuperAdminReportManagementContent() {
  const [reports, setReports] = useState<ReportRecord[]>(INITIAL_REPORTS);
  const [activeTab, setActiveTab] = useState<(typeof TABS)[number]>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [drawerReport, setDrawerReport] = useState<ReportRecord | null>(null);
  const [actionModal, setActionModal] = useState<{
    id: string;
    nextStatus: ReportStatus;
    label: string;
    reason: string;
  } | null>(null);

  const [historyLogs, setHistoryLogs] = useState<
    Array<{ id: string; text: string; actor: string; time: string }>
  >([
    {
      id: 'rlog-1',
      text: 'Resolved RPT-404 (CNT-7004) with safety disclaimer',
      actor: 'Aasif Khan',
      time: '2 hours ago',
    },
  ]);

  const stats = useMemo(() => {
    return {
      total: reports.length,
      pending: reports.filter((r) => r.status === 'Pending').length,
      investigating: reports.filter((r) => r.status === 'Under Investigation').length,
      resolved: reports.filter((r) => r.status === 'Resolved').length,
      critical: reports.filter((r) => r.priority === 'Critical').length,
      avgTime: '4.2 hrs',
    };
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((r) => {
      const matchesTab =
        activeTab === 'Overview' ||
        activeTab === 'All Reports' ||
        (activeTab === 'User Reports' && r.type === 'User Report') ||
        (activeTab === 'Content Reports' && r.type === 'Content Report') ||
        (activeTab === 'Complaints' && r.type === 'Complaint') ||
        (activeTab === 'Investigation Queue' &&
          (r.status === 'Pending' || r.status === 'Under Investigation'));

      const matchesPriority = priorityFilter === 'All' || r.priority === priorityFilter;
      const matchesStatus = statusFilter === 'All' || r.status === statusFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        r.id.toLowerCase().includes(q) ||
        r.target.toLowerCase().includes(q) ||
        r.reportedBy.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q);

      return matchesTab && matchesPriority && matchesStatus && matchesSearch;
    });
  }, [reports, activeTab, priorityFilter, statusFilter, searchQuery]);

  const handleExportCsv = () => {
    const rows = [
      ['Report ID', 'Type', 'Reported By', 'Target', 'Category', 'Priority', 'Date', 'Status', 'Reviewer'],
      ...filteredReports.map((r) => [
        r.id,
        r.type,
        r.reportedBy,
        r.target,
        r.category,
        r.priority,
        r.submittedAt,
        r.status,
        r.reviewer,
      ]),
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'skiilskuul-reports-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleActionSubmit = () => {
    if (!actionModal || !actionModal.reason.trim()) return;
    setReports((prev) =>
      prev.map((r) =>
        r.id === actionModal.id
          ? {
              ...r,
              status: actionModal.nextStatus,
              reviewer: 'Aasif Khan',
              resolutionNote: actionModal.reason.trim(),
            }
          : r
      )
    );
    setHistoryLogs((prev) => [
      {
        id: `rlog-${Date.now()}`,
        text: `${actionModal.label} for ${actionModal.id}: ${actionModal.reason.trim()}`,
        actor: 'Aasif Khan',
        time: 'Just now',
      },
      ...prev,
    ]);
    setActionModal(null);
    setDrawerReport(null);
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Report Management</span>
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
            Report Management
          </h1>
          <p style={{ margin: '2px 0 0', fontSize: '0.84rem', color: '#64748b' }}>
            Review user reports, content violations and complaints, and manage moderation actions
            across the Skiilskuul platform.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={() => setActiveTab('Investigation Queue')}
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
            <Flag size={15} />
            Review Pending Reports ({stats.pending})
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
            Export Reports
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
          { label: 'Total Reports', value: stats.total, bg: '#eff6ff', color: '#3b82f6', icon: FileWarning, tab: 'All Reports' as const },
          { label: 'Pending Reports', value: stats.pending, bg: '#fefce8', color: '#ca8a04', icon: Clock, tab: 'Investigation Queue' as const },
          { label: 'Under Investigation', value: stats.investigating, bg: '#f0fdfa', color: '#0f766e', icon: ShieldAlert, tab: 'Investigation Queue' as const },
          { label: 'Resolved Reports', value: stats.resolved, bg: '#ecfdf5', color: '#10b981', icon: CheckCircle2, tab: 'Report History' as const },
          { label: 'Critical Reports', value: stats.critical, bg: '#fef2f2', color: '#dc2626', icon: AlertTriangle, tab: 'Investigation Queue' as const },
          { label: 'Avg Resolution Time', value: stats.avgTime, bg: '#f5f3ff', color: '#8b5cf6', icon: Clock, tab: 'Overview' as const },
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

      {activeTab === 'Report History' || activeTab === 'Moderation Actions' ? (
        <div
          style={{
            background: '#ffffff',
            borderRadius: '14px',
            padding: '16px',
            border: '1px solid #e2e8f0',
          }}
        >
          <h2 style={{ margin: '0 0 10px', fontSize: '0.98rem', fontWeight: 700 }}>
            {activeTab}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.82rem' }}>
            {historyLogs.map((log) => (
              <div key={log.id} style={{ display: 'flex', justifyContent: 'space-between', color: '#334155' }}>
                <span>{log.text}</span>
                <span style={{ color: '#64748b' }}>
                  {log.actor} • {log.time}
                </span>
              </div>
            ))}
          </div>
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
                placeholder="Search by Report ID, target, reporter or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', outline: 'none', width: '100%', fontSize: '0.84rem' }}
              />
            </div>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Priorities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={{ padding: '7px 10px', borderRadius: '9px', border: '1px solid #cbd5e1', fontSize: '0.82rem' }}
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Under Investigation">Under Investigation</option>
              <option value="Resolved">Resolved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>

          {/* Reports Table */}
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
                  <th style={{ padding: '10px 8px' }}>Type</th>
                  <th style={{ padding: '10px 8px' }}>Reported By</th>
                  <th style={{ padding: '10px 8px' }}>Target</th>
                  <th style={{ padding: '10px 8px' }}>Category</th>
                  <th style={{ padding: '10px 8px' }}>Priority</th>
                  <th style={{ padding: '10px 8px' }}>Date</th>
                  <th style={{ padding: '10px 8px' }}>Status</th>
                  <th style={{ padding: '10px 12px' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredReports.map((r) => (
                  <tr key={r.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '10px 12px', color: '#64748b' }}>{r.id}</td>
                    <td style={{ padding: '10px 8px', fontWeight: 600 }}>{r.type}</td>
                    <td style={{ padding: '10px 8px' }}>{r.reportedBy}</td>
                    <td style={{ padding: '10px 8px' }}>{r.target}</td>
                    <td style={{ padding: '10px 8px' }}>{r.category}</td>
                    <td style={{ padding: '10px 8px' }}>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: '999px',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          background: r.priority === 'Critical' ? '#fee2e2' : '#fef3c7',
                          color: r.priority === 'Critical' ? '#991b1b' : '#92400e',
                        }}
                      >
                        {r.priority}
                      </span>
                    </td>
                    <td style={{ padding: '10px 8px', color: '#64748b' }}>{r.submittedAt}</td>
                    <td style={{ padding: '10px 8px' }}>{r.status}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <button
                        type="button"
                        onClick={() => setDrawerReport(r)}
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
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Report Details Drawer */}
      {drawerReport && (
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
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800 }}>Report Details</h3>
              <button
                type="button"
                onClick={() => setDrawerReport(null)}
                style={{ border: 'none', background: 'transparent', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            <div style={{ background: '#f8fafc', padding: '14px', borderRadius: '12px', fontSize: '0.84rem' }}>
              <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '4px' }}>
                {drawerReport.id} • {drawerReport.type} ({drawerReport.priority})
              </div>
              <div><strong>Target:</strong> {drawerReport.target}</div>
              <div><strong>Reported By:</strong> {drawerReport.reportedBy}</div>
              <p style={{ margin: '8px 0' }}>{drawerReport.description}</p>
              <div>Status: <strong>{drawerReport.status}</strong> • Reviewer: <strong>{drawerReport.reviewer}</strong></div>
              {drawerReport.resolutionNote && (
                <div style={{ marginTop: '6px', color: '#0f766e' }}>
                  Resolution: {drawerReport.resolutionNote}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                onClick={() =>
                  setActionModal({
                    id: drawerReport.id,
                    nextStatus: 'Resolved',
                    label: 'Resolve Report',
                    reason: '',
                  })
                }
                style={{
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
                Resolve Report
              </button>
              <button
                type="button"
                onClick={() =>
                  setActionModal({
                    id: drawerReport.id,
                    nextStatus: 'Rejected',
                    label: 'Dismiss Report',
                    reason: '',
                  })
                }
                style={{
                  padding: '8px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action Reason Modal */}
      {actionModal && (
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
            <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>
              {actionModal.label}
            </h3>
            <textarea
              rows={3}
              placeholder="Enter required moderation/resolution reason..."
              value={actionModal.reason}
              onChange={(e) =>
                setActionModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
              style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid #cbd5e1' }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={() => setActionModal(null)}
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
                disabled={!actionModal.reason.trim()}
                onClick={handleActionSubmit}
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
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
