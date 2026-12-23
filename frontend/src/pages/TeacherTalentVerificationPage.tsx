import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Award,
  CheckCircle2,
  Clock,
  Eye,
  FileText,
  History,
  Search,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

export type VerificationStatus =
  | 'Pending'
  | 'Under Review'
  | 'Verified'
  | 'Rejected'
  | 'Requires More Information';

export interface VerificationRequest {
  id: string;
  studentName: string;
  studentUsername: string;
  studentClass: string;
  achievementTitle: string;
  category: 'Competition' | 'Academic' | 'Project' | 'Leadership' | 'Certification';
  submittedDate: string;
  eventDate: string;
  issuingBody: string;
  description: string;
  evidenceTitle: string;
  evidenceType: 'Certificate PDF' | 'Project Link' | 'Photo Proof' | 'Official Letter';
  status: VerificationStatus;
  reviewedBy?: string;
  reviewedDate?: string;
  reviewNotes?: string;
}

const INITIAL_REQUESTS: VerificationRequest[] = [
  {
    id: 'tv-1',
    studentName: 'Aarav Sharma',
    studentUsername: '@aarav_sharma',
    studentClass: 'XI-A',
    achievementTitle: 'National Science Olympiad — Gold Medal',
    category: 'Competition',
    submittedDate: 'Dec 22, 2026',
    eventDate: 'Dec 15, 2026',
    issuingBody: 'Science Olympiad Foundation',
    description:
      'Secured 1st rank at the Zonal level and Gold Medal in the National Science Olympiad (Physics & Chemistry).',
    evidenceTitle: 'NSO_2026_Gold_Certificate_Aarav.pdf',
    evidenceType: 'Certificate PDF',
    status: 'Pending',
  },
  {
    id: 'tv-2',
    studentName: 'Diya Patel',
    studentUsername: '@diya_patel',
    studentClass: 'XII-A',
    achievementTitle: 'AI Attendance & Emotion Tracker Project',
    category: 'Project',
    submittedDate: 'Dec 21, 2026',
    eventDate: 'Dec 10, 2026',
    issuingBody: 'Skiilskuul Innovation Lab',
    description:
      'Built a working Python + OpenCV prototype for classroom engagement analytics, presented at the Inter-School Tech Fair.',
    evidenceTitle: 'GitHub Repository & Live Demo Video',
    evidenceType: 'Project Link',
    status: 'Under Review',
  },
  {
    id: 'tv-3',
    studentName: 'Rohan Verma',
    studentUsername: '@rohan_v',
    studentClass: 'XI-B',
    achievementTitle: 'State Robotics Challenge — Finalist',
    category: 'Competition',
    submittedDate: 'Dec 19, 2026',
    eventDate: 'Dec 08, 2026',
    issuingBody: 'Karnataka STEM Council',
    description:
      'Led a 3-member team to build an autonomous line-following rover and placed in the top 5 teams statewide.',
    evidenceTitle: 'State_Robotics_Finalist_Photo.jpg',
    evidenceType: 'Photo Proof',
    status: 'Requires More Information',
    reviewNotes: 'Please upload the official participation certificate with team member names.',
  },
  {
    id: 'tv-4',
    studentName: 'Ananya Iyer',
    studentUsername: '@ananya_iyer',
    studentClass: 'XII-A',
    achievementTitle: 'Python Data Science Bootcamp',
    category: 'Certification',
    submittedDate: 'Dec 16, 2026',
    eventDate: 'Dec 05, 2026',
    issuingBody: 'NPTEL / IIT Madras',
    description:
      'Completed 8-week certified coursework in Python for Data Science with 94% final assessment score.',
    evidenceTitle: 'NPTEL_Verified_Certificate_Ananya.pdf',
    evidenceType: 'Certificate PDF',
    status: 'Verified',
    reviewedBy: 'Ms. Priya Sharma',
    reviewedDate: 'Dec 17, 2026',
    reviewNotes: 'Verified against official NPTEL credential ID.',
  },
  {
    id: 'tv-5',
    studentName: 'Kabir Nair',
    studentUsername: '@kabir_nair',
    studentClass: 'X-A',
    achievementTitle: 'School Coding Club President',
    category: 'Leadership',
    submittedDate: 'Dec 14, 2026',
    eventDate: 'Nov 20, 2026',
    issuingBody: 'Delhi Public School',
    description:
      'Organised weekly peer-learning sessions and mentored 25 junior students in Scratch and Python.',
    evidenceTitle: 'Principal_Appointment_Letter.pdf',
    evidenceType: 'Official Letter',
    status: 'Verified',
    reviewedBy: 'Ms. Priya Sharma',
    reviewedDate: 'Dec 15, 2026',
    reviewNotes: 'Confirmed with school administration.',
  },
  {
    id: 'tv-6',
    studentName: 'Meera Krishnan',
    studentUsername: '@meera_k',
    studentClass: 'IX-B',
    achievementTitle: 'District Debate Competition',
    category: 'Academic',
    submittedDate: 'Dec 12, 2026',
    eventDate: 'Dec 01, 2026',
    issuingBody: 'Inter-School Literary Guild',
    description: 'Claimed 1st runner-up in the district-level English debate competition.',
    evidenceTitle: 'Unverified_Screenshot.png',
    evidenceType: 'Photo Proof',
    status: 'Rejected',
    reviewedBy: 'Ms. Priya Sharma',
    reviewedDate: 'Dec 13, 2026',
    reviewNotes: 'Submitted screenshot lacks issuing authority signature or event date.',
  },
];

const TABS: Array<'All Requests' | VerificationStatus> = [
  'All Requests',
  'Pending',
  'Under Review',
  'Verified',
  'Rejected',
  'Requires More Information',
];

const STATUS_BADGE_CLASS: Record<VerificationStatus, string> = {
  Pending: 'sd-pill-gold',
  'Under Review': 'sd-pill-teal',
  Verified: 'sd-pill-teal',
  Rejected: 'sd-pill-gold',
  'Requires More Information': 'sd-pill-gold',
};

export function TeacherTalentVerificationPage() {
  const [requests, setRequests] = useState<VerificationRequest[]>(INITIAL_REQUESTS);
  const [activeTab, setActiveTab] = useState<'All Requests' | VerificationStatus>('All Requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'requests' | 'history'>('requests');

  // Review form state
  const [checklist, setChecklist] = useState({
    authenticEvidence: true,
    matchesStudent: true,
    clearDateAndIssuer: true,
  });
  const [actionModal, setActionModal] = useState<{
    type: 'Reject' | 'MoreInfo';
    reason: string;
  } | null>(null);

  const stats = useMemo(() => {
    const total = requests.length;
    const pending = requests.filter((r) => r.status === 'Pending').length;
    const verified = requests.filter((r) => r.status === 'Verified').length;
    const rejected = requests.filter((r) => r.status === 'Rejected').length;
    const underReview = requests.filter((r) => r.status === 'Under Review').length;
    return { total, pending, verified, rejected, underReview };
  }, [requests]);

  const filteredRequests = useMemo(() => {
    return requests.filter((req) => {
      const matchesTab = activeTab === 'All Requests' || req.status === activeTab;
      const matchesCategory = categoryFilter === 'All' || req.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        req.studentName.toLowerCase().includes(q) ||
        req.achievementTitle.toLowerCase().includes(q) ||
        req.issuingBody.toLowerCase().includes(q) ||
        req.studentClass.toLowerCase().includes(q);
      return matchesTab && matchesCategory && matchesSearch;
    });
  }, [requests, activeTab, categoryFilter, searchQuery]);

  const historyRequests = useMemo(
    () =>
      requests.filter(
        (r) =>
          r.status === 'Verified' ||
          r.status === 'Rejected' ||
          r.status === 'Requires More Information'
      ),
    [requests]
  );

  const selectedRequest = useMemo(
    () => requests.find((r) => r.id === selectedRequestId) ?? null,
    [requests, selectedRequestId]
  );

  const updateRequestStatus = (
    id: string,
    status: VerificationStatus,
    notes?: string
  ) => {
    setRequests((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status,
              reviewedBy: 'Ms. Priya Sharma',
              reviewedDate: 'Dec 23, 2026',
              reviewNotes: notes ?? r.reviewNotes,
            }
          : r
      )
    );
  };

  const handleVerify = (id: string) => {
    updateRequestStatus(id, 'Verified', 'Verified by teacher after reviewing supporting evidence.');
    setSelectedRequestId(null);
  };

  const handleSubmitActionModal = () => {
    if (!selectedRequest || !actionModal || !actionModal.reason.trim()) return;
    if (actionModal.type === 'Reject') {
      updateRequestStatus(selectedRequest.id, 'Rejected', actionModal.reason.trim());
    } else {
      updateRequestStatus(
        selectedRequest.id,
        'Requires More Information',
        actionModal.reason.trim()
      );
    }
    setActionModal(null);
    setSelectedRequestId(null);
  };

  return (
    <div className="cm-page">
      {/* Breadcrumb */}
      <div
        style={{
          fontSize: '0.8rem',
          color: '#64748b',
          marginBottom: '6px',
          fontWeight: 500,
        }}
      >
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Talent Verification</span>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1 className="td-page-title">Talent Verification</h1>
          <p className="td-page-sub">
            Review, verify and recognize genuine student achievements and accomplishments.
          </p>
          <p style={{ fontSize: '0.82rem', color: '#0f766e', marginTop: '4px', fontWeight: 500 }}>
            Help students build a trusted Talent Passport by verifying their genuine achievements
            and accomplishments.
          </p>
        </div>
        <div className="td-header-controls">
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => {
              setViewMode('requests');
              setActiveTab('Pending');
              setSelectedRequestId(null);
            }}
          >
            <Clock size={15} />
            Pending Requests ({stats.pending})
          </button>
          <button
            type="button"
            className="sd-quick-btn"
            style={{ width: 'auto', padding: '8px 14px' }}
            onClick={() => {
              setViewMode((prev) => (prev === 'history' ? 'requests' : 'history'));
              setSelectedRequestId(null);
            }}
          >
            <History size={15} />
            {viewMode === 'history' ? 'Back to Requests' : 'Verification History'}
          </button>
        </div>
      </div>

      {/* 5 Summary Stat Cards */}
      <div
        className="td-stats-row"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}
      >
        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon">
            <FileText size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.total}</div>
            <div className="td-stat-label">Total Requests</div>
            <div className="td-stat-sub">All submissions</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-peach">
          <div className="td-stat-icon">
            <Clock size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.pending}</div>
            <div className="td-stat-label">Pending Verification</div>
            <div className="td-stat-sub">Awaiting teacher review</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-teal">
          <div className="td-stat-icon">
            <ShieldCheck size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.verified}</div>
            <div className="td-stat-label">Verified Achievements</div>
            <div className="td-stat-sub">Approved for Passport</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-lavender">
          <div className="td-stat-icon">
            <XCircle size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.rejected}</div>
            <div className="td-stat-label">Rejected Requests</div>
            <div className="td-stat-sub">Insufficient proof</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-blue">
          <div className="td-stat-icon">
            <Eye size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.underReview}</div>
            <div className="td-stat-label">Under Review</div>
            <div className="td-stat-sub">Currently inspecting</div>
          </div>
        </div>
      </div>

      {/* Detailed Review View */}
      {selectedRequest ? (
        <div className="td-card" style={{ padding: '22px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => setSelectedRequestId(null)}
            >
              <ArrowLeft size={15} />
              Back to List
            </button>
            <span className={STATUS_BADGE_CLASS[selectedRequest.status]}>
              {selectedRequest.status}
            </span>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {/* Left: Student & Achievement Details */}
            <div className="sd-stack">
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#0f172a', margin: 0 }}>
                  {selectedRequest.achievementTitle}
                </h2>
                <p style={{ fontSize: '0.86rem', color: '#475569', marginTop: '6px' }}>
                  {selectedRequest.description}
                </p>
              </div>

              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '14px',
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '10px',
                  fontSize: '0.84rem',
                }}
              >
                <div>
                  <div style={{ color: '#64748b' }}>Student</div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {selectedRequest.studentName} ({selectedRequest.studentClass})
                  </div>
                </div>
                <div>
                  <div style={{ color: '#64748b' }}>Username</div>
                  <div style={{ fontWeight: 600, color: '#0f766e' }}>
                    {selectedRequest.studentUsername}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#64748b' }}>Category</div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {selectedRequest.category}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#64748b' }}>Issuing Body</div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {selectedRequest.issuingBody}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#64748b' }}>Event Date</div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {selectedRequest.eventDate}
                  </div>
                </div>
                <div>
                  <div style={{ color: '#64748b' }}>Submitted On</div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>
                    {selectedRequest.submittedDate}
                  </div>
                </div>
              </div>

              {selectedRequest.reviewNotes && (
                <div
                  style={{
                    background: '#fffbeb',
                    border: '1px solid #fde68a',
                    borderRadius: '10px',
                    padding: '12px',
                    fontSize: '0.84rem',
                    color: '#92400e',
                  }}
                >
                  <strong>Review Note:</strong> {selectedRequest.reviewNotes}
                </div>
              )}
            </div>

            {/* Right: Supporting Evidence & Verification Checklist */}
            <div className="sd-stack">
              <div
                style={{
                  background: '#f0fdfa',
                  border: '1px solid #99f6e4',
                  borderRadius: '12px',
                  padding: '16px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    fontWeight: 600,
                    color: '#0f3d3e',
                    marginBottom: '6px',
                  }}
                >
                  <Award size={18} />
                  Supporting Evidence ({selectedRequest.evidenceType})
                </div>
                <div style={{ fontSize: '0.86rem', color: '#0f766e', wordBreak: 'break-all' }}>
                  {selectedRequest.evidenceTitle}
                </div>
              </div>

              <div
                style={{
                  background: '#ffffff',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '14px',
                }}
              >
                <div style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '10px' }}>
                  Verification Checklist
                </div>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.84rem',
                    marginBottom: '8px',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checklist.authenticEvidence}
                    onChange={(e) =>
                      setChecklist((prev) => ({ ...prev, authenticEvidence: e.target.checked }))
                    }
                  />
                  Supporting document/link appears authentic
                </label>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.84rem',
                    marginBottom: '8px',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checklist.matchesStudent}
                    onChange={(e) =>
                      setChecklist((prev) => ({ ...prev, matchesStudent: e.target.checked }))
                    }
                  />
                  Student name & class match school records
                </label>
                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={checklist.clearDateAndIssuer}
                    onChange={(e) =>
                      setChecklist((prev) => ({ ...prev, clearDateAndIssuer: e.target.checked }))
                    }
                  />
                  Issuing authority and event date are clearly visible
                </label>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '4px' }}>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() => handleVerify(selectedRequest.id)}
                >
                  <CheckCircle2 size={15} />
                  Verify Achievement
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() => setActionModal({ type: 'MoreInfo', reason: '' })}
                >
                  <AlertCircle size={15} />
                  Request More Information
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px', color: '#dc2626' }}
                  onClick={() => setActionModal({ type: 'Reject', reason: '' })}
                >
                  <XCircle size={15} />
                  Reject Achievement
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : viewMode === 'history' ? (
        /* Verification History View */
        <div className="td-card" style={{ padding: '20px' }}>
          <h2 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '14px' }}>
            Verification History
          </h2>
          <div className="sd-stack">
            {historyRequests.map((req) => (
              <div key={req.id} className="sd-list-row">
                <div>
                  <div style={{ fontWeight: 600, color: '#0f172a' }}>{req.achievementTitle}</div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                    {req.studentName} ({req.studentClass}) • Reviewed by{' '}
                    {req.reviewedBy ?? 'Ms. Priya Sharma'} on {req.reviewedDate ?? req.submittedDate}
                  </div>
                  {req.reviewNotes && (
                    <div style={{ fontSize: '0.8rem', color: '#475569', marginTop: '3px' }}>
                      Note: {req.reviewNotes}
                    </div>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className={STATUS_BADGE_CLASS[req.status]}>{req.status}</span>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    style={{ width: 'auto', padding: '6px 12px' }}
                    onClick={() => {
                      setViewMode('requests');
                      setSelectedRequestId(req.id);
                    }}
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Main Requests List View */
        <>
          <div className="sf-tabs-bar">
            <div className="sf-tabs-list">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`sf-tab ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="ex-filters-bar" style={{ marginBottom: '16px' }}>
            <div className="sf-search-pill" style={{ flex: 1, minWidth: '240px' }}>
              <Search size={15} />
              <input
                type="text"
                placeholder="Search by student, achievement, class or issuer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <select
              className="td-select"
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              <option value="Competition">Competition</option>
              <option value="Academic">Academic</option>
              <option value="Project">Project</option>
              <option value="Leadership">Leadership</option>
              <option value="Certification">Certification</option>
            </select>
          </div>

          <div className="td-card" style={{ padding: '16px' }}>
            {filteredRequests.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '32px', color: '#64748b' }}>
                No verification requests match your current filter.
              </div>
            ) : (
              <div className="sd-stack">
                {filteredRequests.map((req) => (
                  <div key={req.id} className="sd-list-row">
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a', fontSize: '0.95rem' }}>
                        {req.achievementTitle}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
                        {req.studentName} ({req.studentClass}) • {req.category} • {req.issuingBody} •
                        Submitted {req.submittedDate}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className={STATUS_BADGE_CLASS[req.status]}>{req.status}</span>
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setSelectedRequestId(req.id)}
                      >
                        <Eye size={14} />
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Reject / Request More Info Modal */}
      {actionModal && selectedRequest && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: '460px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 700 }}>
              {actionModal.type === 'Reject'
                ? 'Reject Achievement Verification'
                : 'Request More Information'}
            </h3>
            <p style={{ fontSize: '0.84rem', color: '#64748b', marginBottom: '12px' }}>
              Provide a clear reason for <strong>{selectedRequest.studentName}</strong> regarding{' '}
              <em>{selectedRequest.achievementTitle}</em>.
            </p>
            <textarea
              rows={4}
              style={{
                width: '100%',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                padding: '10px',
                fontSize: '0.88rem',
                fontFamily: 'inherit',
                marginBottom: '14px',
              }}
              placeholder={
                actionModal.type === 'Reject'
                  ? 'Explain why this achievement cannot be verified...'
                  : 'Specify what additional document or detail is needed...'
              }
              value={actionModal.reason}
              onChange={(e) =>
                setActionModal((prev) => (prev ? { ...prev, reason: e.target.value } : null))
              }
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                className="sd-quick-btn"
                style={{ width: 'auto', padding: '8px 14px' }}
                onClick={() => setActionModal(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sd-btn-teal"
                disabled={!actionModal.reason.trim()}
                onClick={handleSubmitActionModal}
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
