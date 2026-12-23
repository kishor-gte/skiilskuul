import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Flag,
  Lock,
  MessageSquare,
  Pin,
  Plus,
  Search,
  Settings,
  ShieldAlert,
  Trash2,
  Unlock,
  UserCheck,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react';

type CommunityStatus = 'Active' | 'Pending Approval' | 'Archived' | 'Draft';
type CommunityVisibility = 'Public' | 'Private';
type MembershipRule = 'Open Membership' | 'Teacher Approval Required' | 'Invitation Only';
type ReportStatus = 'Pending Review' | 'Under Review' | 'Resolved' | 'Dismissed';

interface CommunityItem {
  id: string;
  name: string;
  description: string;
  category: string;
  type: 'School Club' | 'Subject Group' | 'Interest Community';
  moderator: string;
  membersCount: number;
  discussionsCount: number;
  lastActivity: string;
  status: CommunityStatus;
  visibility: CommunityVisibility;
  membershipRule: MembershipRule;
  targetClasses: string[];
  rules: string;
  isMine: boolean;
}

interface CommunityMember {
  id: string;
  communityId: string;
  name: string;
  studentClass: string;
  joinedOn: string;
  activity: string;
  postsCount: number;
  status: 'Active' | 'Pending' | 'Removed';
}

interface CommunityPost {
  id: string;
  communityId: string;
  title: string;
  preview: string;
  author: string;
  authorClass: string;
  type: 'Discussion' | 'Question' | 'Educational Resource' | 'Project Sharing' | 'Announcement';
  publishedAt: string;
  likes: number;
  comments: number;
  pinned: boolean;
  locked: boolean;
  moderationStatus: 'Visible' | 'Hidden' | 'Removed';
}

interface ModerationReport {
  id: string;
  communityId: string;
  communityName: string;
  contentPreview: string;
  reportedBy: string;
  contentAuthor: string;
  category: string;
  reportedAt: string;
  status: ReportStatus;
  resolutionNote?: string;
}

const CATEGORIES = [
  'Science Club',
  'Coding Club',
  'Mathematics Club',
  'Innovation & Projects',
  'Creative Writing',
  'Art & Design',
  'Environmental Awareness',
  'General Knowledge',
  'Career Guidance',
  'Debate & Communication',
];

const INITIAL_COMMUNITIES: CommunityItem[] = [
  {
    id: 'cm-1',
    name: 'Physics & Astronomy Explorers',
    description: 'Deep-dive discussions on astrophysics, mechanics, and Olympiad problem solving.',
    category: 'Science Club',
    type: 'Subject Group',
    moderator: 'Ms. Priya Sharma',
    membersCount: 68,
    discussionsCount: 24,
    lastActivity: '12 mins ago',
    status: 'Active',
    visibility: 'Public',
    membershipRule: 'Open Membership',
    targetClasses: ['XI', 'XII'],
    rules: 'Be respectful, cite sources for scientific claims, and stay on topic.',
    isMine: true,
  },
  {
    id: 'cm-2',
    name: 'Full-Stack & AI Builders',
    description: 'Collaborate on Python, React, and AI/ML student projects and hackathons.',
    category: 'Coding Club',
    type: 'Interest Community',
    moderator: 'Ms. Priya Sharma',
    membersCount: 94,
    discussionsCount: 41,
    lastActivity: '1 hour ago',
    status: 'Active',
    visibility: 'Public',
    membershipRule: 'Teacher Approval Required',
    targetClasses: ['IX', 'X', 'XI', 'XII'],
    rules: 'Share original code, credit collaborators, and provide constructive feedback.',
    isMine: true,
  },
  {
    id: 'cm-3',
    name: 'Mathematics Olympiad Circle',
    description: 'Weekly number theory, combinatorics, and geometry challenge threads.',
    category: 'Mathematics Club',
    type: 'School Club',
    moderator: 'Mr. Arvind Rao',
    membersCount: 52,
    discussionsCount: 19,
    lastActivity: 'Yesterday',
    status: 'Pending Approval',
    visibility: 'Private',
    membershipRule: 'Teacher Approval Required',
    targetClasses: ['X', 'XI', 'XII'],
    rules: 'Post step-by-step reasoning rather than final answers only.',
    isMine: false,
  },
  {
    id: 'cm-4',
    name: 'Green Campus Initiative',
    description: 'Student-led sustainability projects, recycling drives, and eco-awareness.',
    category: 'Environmental Awareness',
    type: 'School Club',
    moderator: 'Ms. Priya Sharma',
    membersCount: 43,
    discussionsCount: 11,
    lastActivity: '3 days ago',
    status: 'Archived',
    visibility: 'Public',
    membershipRule: 'Open Membership',
    targetClasses: ['IX', 'X'],
    rules: 'Keep event proposals actionable and inclusive.',
    isMine: true,
  },
];

const INITIAL_MEMBERS: CommunityMember[] = [
  {
    id: 'm-1',
    communityId: 'cm-1',
    name: 'Aarav Sharma',
    studentClass: 'XI-A',
    joinedOn: 'Nov 12, 2026',
    activity: 'Posted 2h ago',
    postsCount: 8,
    status: 'Active',
  },
  {
    id: 'm-2',
    communityId: 'cm-1',
    name: 'Diya Patel',
    studentClass: 'XII-A',
    joinedOn: 'Nov 18, 2026',
    activity: 'Commented today',
    postsCount: 14,
    status: 'Active',
  },
  {
    id: 'm-3',
    communityId: 'cm-2',
    name: 'Rohan Verma',
    studentClass: 'XI-B',
    joinedOn: 'Dec 22, 2026',
    activity: 'Requested to join',
    postsCount: 0,
    status: 'Pending',
  },
  {
    id: 'm-4',
    communityId: 'cm-2',
    name: 'Ananya Iyer',
    studentClass: 'XII-A',
    joinedOn: 'Oct 05, 2026',
    activity: 'Shared project yesterday',
    postsCount: 19,
    status: 'Active',
  },
];

const INITIAL_POSTS: CommunityPost[] = [
  {
    id: 'p-1',
    communityId: 'cm-1',
    title: 'Welcome to Winter Science Exhibition Prep!',
    preview: 'Please share your team topic and required lab apparatus by Friday.',
    author: 'Ms. Priya Sharma',
    authorClass: 'Teacher',
    type: 'Announcement',
    publishedAt: '2 hours ago',
    likes: 28,
    comments: 9,
    pinned: true,
    locked: false,
    moderationStatus: 'Visible',
  },
  {
    id: 'p-2',
    communityId: 'cm-1',
    title: 'Doubt in Rotational Inertia of Hollow Sphere',
    preview: 'Can someone explain why the parallel axis theorem applies differently here?',
    author: 'Aarav Sharma',
    authorClass: 'XI-A',
    type: 'Question',
    publishedAt: '5 hours ago',
    likes: 12,
    comments: 6,
    pinned: false,
    locked: false,
    moderationStatus: 'Visible',
  },
  {
    id: 'p-3',
    communityId: 'cm-2',
    title: 'Open-Source Student Study Planner Repo',
    preview: 'Built with React + TypeScript. Looking for 2 contributors for UI polish.',
    author: 'Ananya Iyer',
    authorClass: 'XII-A',
    type: 'Project Sharing',
    publishedAt: 'Yesterday',
    likes: 34,
    comments: 11,
    pinned: false,
    locked: false,
    moderationStatus: 'Visible',
  },
];

const INITIAL_REPORTS: ModerationReport[] = [
  {
    id: 'REP-104',
    communityId: 'cm-2',
    communityName: 'Full-Stack & AI Builders',
    contentPreview: 'Repeated promotional links to external paid courses in discussion thread.',
    reportedBy: 'Ananya Iyer (XII-A)',
    contentAuthor: 'Karan Mehta (XI-B)',
    category: 'Spam',
    reportedAt: 'Dec 23, 2026',
    status: 'Pending Review',
  },
  {
    id: 'REP-103',
    communityId: 'cm-1',
    communityName: 'Physics & Astronomy Explorers',
    contentPreview: 'Off-topic sarcastic reply on a student question thread.',
    reportedBy: 'Diya Patel (XII-A)',
    contentAuthor: 'Siddharth Roy (XI-A)',
    category: 'Inappropriate language',
    reportedAt: 'Dec 22, 2026',
    status: 'Under Review',
  },
  {
    id: 'REP-101',
    communityId: 'cm-2',
    communityName: 'Full-Stack & AI Builders',
    contentPreview: 'Shared unverified third-party API key in public snippet.',
    reportedBy: 'Aarav Sharma (XI-A)',
    contentAuthor: 'Rohan Verma (XI-B)',
    category: 'Personal information exposure',
    reportedAt: 'Dec 20, 2026',
    status: 'Resolved',
    resolutionNote: 'Content hidden and student advised to rotate credentials.',
  },
];

type PageView = 'list' | 'create' | 'details' | 'moderation';
type DetailTab = 'Overview' | 'Posts' | 'Members' | 'Settings';

export function TeacherCommunityManagementPage() {
  const [communities, setCommunities] = useState<CommunityItem[]>(INITIAL_COMMUNITIES);
  const [members, setMembers] = useState<CommunityMember[]>(INITIAL_MEMBERS);
  const [posts, setPosts] = useState<CommunityPost[]>(INITIAL_POSTS);
  const [reports, setReports] = useState<ModerationReport[]>(INITIAL_REPORTS);

  const [view, setView] = useState<PageView>('list');
  const [activeTab, setActiveTab] = useState<
    'All Communities' | 'My Communities' | 'Active' | 'Pending Approval' | 'Archived'
  >('All Communities');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  // Selected community & detail tab
  const [selectedCommunityId, setSelectedCommunityId] = useState<string | null>(null);
  const [detailTab, setDetailTab] = useState<DetailTab>('Overview');

  // Moderation queue state
  const [reportTab, setReportTab] = useState<'All Reports' | ReportStatus>('All Reports');
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);
  const [moderationNote, setModerationNote] = useState('');

  // Create Community 3-step wizard
  const [createStep, setCreateStep] = useState<1 | 2 | 3>(1);
  const [newName, setNewName] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState(CATEGORIES[0]);
  const [newRules, setNewRules] = useState('Be respectful, stay on topic, and support peers.');
  const [newVisibility, setNewVisibility] = useState<CommunityVisibility>('Public');
  const [newMembershipRule, setNewMembershipRule] = useState<MembershipRule>(
    'Teacher Approval Required'
  );
  const [newTargetClasses, setNewTargetClasses] = useState<string[]>(['XI', 'XII']);

  // Delete confirmation modal
  const [deleteTarget, setDeleteTarget] = useState<CommunityItem | null>(null);

  const stats = useMemo(() => {
    return {
      total: communities.length,
      active: communities.filter((c) => c.status === 'Active').length,
      totalMembers: communities.reduce((acc, c) => acc + c.membersCount, 0),
      pendingRequests: members.filter((m) => m.status === 'Pending').length,
      reportedPosts: reports.filter(
        (r) => r.status === 'Pending Review' || r.status === 'Under Review'
      ).length,
      activeDiscussions: communities.reduce((acc, c) => acc + c.discussionsCount, 0),
    };
  }, [communities, members, reports]);

  const filteredCommunities = useMemo(() => {
    return communities.filter((c) => {
      const matchesTab =
        activeTab === 'All Communities' ||
        (activeTab === 'My Communities' && c.isMine) ||
        c.status === activeTab;
      const matchesCat = categoryFilter === 'All' || c.category === categoryFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
      return matchesTab && matchesCat && matchesSearch;
    });
  }, [communities, activeTab, categoryFilter, searchQuery]);

  const selectedCommunity = useMemo(
    () => communities.find((c) => c.id === selectedCommunityId) ?? null,
    [communities, selectedCommunityId]
  );

  const selectedReport = useMemo(
    () => reports.find((r) => r.id === selectedReportId) ?? null,
    [reports, selectedReportId]
  );

  const filteredReports = useMemo(() => {
    return reports.filter((r) => reportTab === 'All Reports' || r.status === reportTab);
  }, [reports, reportTab]);

  const handlePublishCommunity = (asDraft: boolean) => {
    if (!newName.trim()) return;
    const created: CommunityItem = {
      id: `cm-${Date.now()}`,
      name: newName.trim(),
      description: newDesc.trim() || 'Student learning community.',
      category: newCategory,
      type: 'School Club',
      moderator: 'Ms. Priya Sharma',
      membersCount: 1,
      discussionsCount: 0,
      lastActivity: 'Just now',
      status: asDraft ? 'Draft' : 'Active',
      visibility: newVisibility,
      membershipRule: newMembershipRule,
      targetClasses: newTargetClasses,
      rules: newRules.trim(),
      isMine: true,
    };
    setCommunities((prev) => [created, ...prev]);
    setNewName('');
    setNewDesc('');
    setCreateStep(1);
    setView('list');
  };

  const handleToggleClass = (cls: string) => {
    setNewTargetClasses((prev) =>
      prev.includes(cls) ? prev.filter((c) => c !== cls) : [...prev, cls]
    );
  };

  const handleResolveReport = (status: ReportStatus, defaultNote: string) => {
    if (!selectedReport) return;
    const note = moderationNote.trim() || defaultNote;
    setReports((prev) =>
      prev.map((r) =>
        r.id === selectedReport.id ? { ...r, status, resolutionNote: note } : r
      )
    );
    setModerationNote('');
    setSelectedReportId(null);
  };

  const handleMemberAction = (memberId: string, status: 'Active' | 'Removed') => {
    setMembers((prev) => prev.map((m) => (m.id === memberId ? { ...m, status } : m)));
  };

  const handleTogglePostPin = (postId: string) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, pinned: !p.pinned } : p)));
  };

  const handleTogglePostLock = (postId: string) => {
    setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, locked: !p.locked } : p)));
  };

  const handleHidePost = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              moderationStatus: p.moderationStatus === 'Hidden' ? 'Visible' : 'Hidden',
            }
          : p
      )
    );
  };

  return (
    <div className="cm-page">
      {/* Breadcrumb */}
      <div style={{ fontSize: '0.8rem', color: '#64748b', marginBottom: '6px', fontWeight: 500 }}>
        Dashboard / <span style={{ color: '#0f766e', fontWeight: 600 }}>Community Management</span>
      </div>

      {/* Header */}
      <div className="td-header-row">
        <div>
          <h1 className="td-page-title">Community Management</h1>
          <p className="td-page-sub">
            Create educational communities, guide student discussions and maintain a safe learning
            environment.
          </p>
        </div>
        <div className="td-header-controls">
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => {
              setCreateStep(1);
              setView('create');
            }}
          >
            <Plus size={15} />
            Create Community
          </button>
          <button
            type="button"
            className="sd-quick-btn"
            style={{ width: 'auto', padding: '8px 14px' }}
            onClick={() => {
              setSelectedReportId(null);
              setView(view === 'moderation' ? 'list' : 'moderation');
            }}
          >
            <ShieldAlert size={15} />
            Moderation Queue ({stats.reportedPosts})
          </button>
        </div>
      </div>

      {/* 6 Summary Stat Cards */}
      <div
        className="td-stats-row"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))' }}
      >
        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon">
            <Users size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.total}</div>
            <div className="td-stat-label">Total Communities</div>
            <div className="td-stat-sub">Managed groups</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-teal">
          <div className="td-stat-icon">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.active}</div>
            <div className="td-stat-label">Active Communities</div>
            <div className="td-stat-sub">Open for students</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-blue">
          <div className="td-stat-icon">
            <UserCheck size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.totalMembers}</div>
            <div className="td-stat-label">Total Members</div>
            <div className="td-stat-sub">Enrolled students</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-peach">
          <div className="td-stat-icon">
            <UserPlus size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.pendingRequests}</div>
            <div className="td-stat-label">Pending Requests</div>
            <div className="td-stat-sub">Awaiting approval</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-lavender">
          <div className="td-stat-icon">
            <Flag size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.reportedPosts}</div>
            <div className="td-stat-label">Reported Posts</div>
            <div className="td-stat-sub">Needs moderation</div>
          </div>
        </div>

        <div className="td-stat-card td-stat-mint">
          <div className="td-stat-icon">
            <MessageSquare size={20} />
          </div>
          <div>
            <div className="td-stat-val">{stats.activeDiscussions}</div>
            <div className="td-stat-label">Active Discussions</div>
            <div className="td-stat-sub">Ongoing threads</div>
          </div>
        </div>
      </div>

      {/* VIEW: CREATE COMMUNITY */}
      {view === 'create' && (
        <div className="td-card" style={{ padding: '22px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '16px',
            }}
          >
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => setView('list')}
            >
              <ArrowLeft size={15} />
              Back to Communities
            </button>
            <span className="sd-pill-teal">Step {createStep} of 3</span>
          </div>

          {createStep === 1 && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Step 1: Basic Information
              </h2>
              <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Community Name
                <input
                  type="text"
                  className="td-select"
                  style={{ width: '100%', marginTop: '6px' }}
                  placeholder="e.g., Robotics & Automation Club"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                />
              </label>
              <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Community Description
                <textarea
                  rows={3}
                  className="td-select"
                  style={{ width: '100%', marginTop: '6px' }}
                  placeholder="Describe learning objectives and activities..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                />
              </label>
              <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Category
                <select
                  className="td-select"
                  style={{ width: '100%', marginTop: '6px' }}
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </label>
              <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                Community Rules
                <textarea
                  rows={2}
                  className="td-select"
                  style={{ width: '100%', marginTop: '6px' }}
                  value={newRules}
                  onChange={(e) => setNewRules(e.target.value)}
                />
              </label>
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="sd-btn-teal"
                  disabled={!newName.trim()}
                  onClick={() => setCreateStep(2)}
                >
                  Next: Community Settings
                </button>
              </div>
            </div>
          )}

          {createStep === 2 && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Step 2: Community Settings
              </h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  Visibility
                  <select
                    className="td-select"
                    style={{ width: '100%', marginTop: '6px' }}
                    value={newVisibility}
                    onChange={(e) => setNewVisibility(e.target.value as CommunityVisibility)}
                  >
                    <option value="Public">Public – Visible to eligible users</option>
                    <option value="Private">Private – Requires approval or invitation</option>
                  </select>
                </label>
                <label style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                  Membership Settings
                  <select
                    className="td-select"
                    style={{ width: '100%', marginTop: '6px' }}
                    value={newMembershipRule}
                    onChange={(e) => setNewMembershipRule(e.target.value as MembershipRule)}
                  >
                    <option value="Open Membership">Open Membership</option>
                    <option value="Teacher Approval Required">Teacher Approval Required</option>
                    <option value="Invitation Only">Invitation Only</option>
                  </select>
                </label>
              </div>
              <div>
                <div style={{ fontSize: '0.86rem', fontWeight: 600, marginBottom: '8px' }}>
                  Target Classes
                </div>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {['IX', 'X', 'XI', 'XII'].map((cls) => (
                    <button
                      key={cls}
                      type="button"
                      className={
                        newTargetClasses.includes(cls) ? 'sd-btn-teal' : 'sd-quick-btn'
                      }
                      style={{ width: 'auto', padding: '6px 14px' }}
                      onClick={() => handleToggleClass(cls)}
                    >
                      Class {cls}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() => setCreateStep(1)}
                >
                  Back
                </button>
                <button type="button" className="sd-btn-teal" onClick={() => setCreateStep(3)}>
                  Next: Review & Publish
                </button>
              </div>
            </div>
          )}

          {createStep === 3 && (
            <div className="sd-stack">
              <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
                Step 3: Review & Publish
              </h2>
              <div
                style={{
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                  borderRadius: '12px',
                  padding: '16px',
                  fontSize: '0.88rem',
                }}
              >
                <div>
                  <strong>Name:</strong> {newName}
                </div>
                <div>
                  <strong>Category:</strong> {newCategory}
                </div>
                <div>
                  <strong>Visibility:</strong> {newVisibility} • {newMembershipRule}
                </div>
                <div>
                  <strong>Target Classes:</strong> {newTargetClasses.join(', ') || 'All'}
                </div>
                <div style={{ marginTop: '6px' }}>
                  <strong>Description:</strong> {newDesc || 'Student learning community.'}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() => setCreateStep(2)}
                >
                  Back
                </button>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    style={{ width: 'auto', padding: '8px 14px' }}
                    onClick={() => handlePublishCommunity(true)}
                  >
                    Save as Draft
                  </button>
                  <button
                    type="button"
                    className="sd-btn-teal"
                    onClick={() => handlePublishCommunity(false)}
                  >
                    Publish Community
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW: MODERATION QUEUE */}
      {view === 'moderation' && (
        <div className="td-card" style={{ padding: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700 }}>
              Moderation Queue
            </h2>
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => {
                setSelectedReportId(null);
                setView('list');
              }}
            >
              <ArrowLeft size={15} />
              Back to Communities
            </button>
          </div>

          {selectedReport ? (
            <div className="sd-stack">
              <div
                style={{
                  background: '#fff7ed',
                  border: '1px solid #fed7aa',
                  borderRadius: '12px',
                  padding: '16px',
                }}
              >
                <div style={{ fontWeight: 700, color: '#9a3412', marginBottom: '6px' }}>
                  {selectedReport.id} • {selectedReport.category} ({selectedReport.status})
                </div>
                <div style={{ fontSize: '0.88rem', color: '#0f172a', marginBottom: '6px' }}>
                  <strong>Reported Content:</strong> &ldquo;{selectedReport.contentPreview}&rdquo;
                </div>
                <div style={{ fontSize: '0.82rem', color: '#64748b' }}>
                  Community: {selectedReport.communityName} • Author: {selectedReport.contentAuthor}{' '}
                  • Reported by: {selectedReport.reportedBy}
                </div>
              </div>

              <textarea
                rows={3}
                className="td-select"
                style={{ width: '100%' }}
                placeholder="Enter moderation note or reason (required for removal/warning)..."
                value={moderationNote}
                onChange={(e) => setModerationNote(e.target.value)}
              />

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() =>
                    handleResolveReport('Dismissed', 'Report dismissed after teacher review.')
                  }
                >
                  Keep Content (Dismiss)
                </button>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() =>
                    handleResolveReport('Resolved', 'Content hidden from community feed.')
                  }
                >
                  Hide Content
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px', color: '#dc2626' }}
                  onClick={() =>
                    handleResolveReport('Resolved', 'Content removed & warning issued to student.')
                  }
                >
                  Remove & Warn Student
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  style={{ width: 'auto', padding: '8px 14px' }}
                  onClick={() => setSelectedReportId(null)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="sf-tabs-bar" style={{ marginBottom: '14px' }}>
                <div className="sf-tabs-list">
                  {(
                    [
                      'All Reports',
                      'Pending Review',
                      'Under Review',
                      'Resolved',
                      'Dismissed',
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      className={`sf-tab ${reportTab === tab ? 'active' : ''}`}
                      onClick={() => setReportTab(tab)}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="sd-stack">
                {filteredReports.map((rep) => (
                  <div key={rep.id} className="sd-list-row">
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>
                        {rep.id} • {rep.category} — {rep.communityName}
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '2px' }}>
                        {rep.contentPreview} (Author: {rep.contentAuthor})
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <span className="sd-pill-gold">{rep.status}</span>
                      <button
                        type="button"
                        className="sd-btn-teal"
                        onClick={() => setSelectedReportId(rep.id)}
                      >
                        Review Report
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* VIEW: COMMUNITY DETAILS */}
      {view === 'details' && selectedCommunity && (
        <div className="td-card" style={{ padding: '20px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '14px',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <button
              type="button"
              className="sd-quick-btn"
              style={{ width: 'auto', padding: '7px 12px' }}
              onClick={() => setView('list')}
            >
              <ArrowLeft size={15} />
              Back to Communities
            </button>
            <span className="sd-pill-teal">{selectedCommunity.status}</span>
          </div>

          <h2 style={{ margin: '0 0 4px', fontSize: '1.2rem', fontWeight: 700 }}>
            {selectedCommunity.name}
          </h2>
          <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '14px' }}>
            {selectedCommunity.description}
          </p>

          <div className="sf-tabs-bar" style={{ marginBottom: '16px' }}>
            <div className="sf-tabs-list">
              {(['Overview', 'Posts', 'Members', 'Settings'] as DetailTab[]).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`sf-tab ${detailTab === tab ? 'active' : ''}`}
                  onClick={() => setDetailTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {detailTab === 'Overview' && (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '12px',
                fontSize: '0.86rem',
              }}
            >
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b' }}>Category</div>
                  <strong>{selectedCommunity.category}</strong>
                </div>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b' }}>Visibility</div>
                  <strong>
                    {selectedCommunity.visibility} ({selectedCommunity.membershipRule})
                  </strong>
                </div>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b' }}>Target Classes</div>
                  <strong>{selectedCommunity.targetClasses.join(', ')}</strong>
                </div>
              </div>
              <div className="sd-list-row">
                <div>
                  <div style={{ color: '#64748b' }}>Rules</div>
                  <strong>{selectedCommunity.rules}</strong>
                </div>
              </div>
            </div>
          )}

          {detailTab === 'Posts' && (
            <div className="sd-stack">
              {posts
                .filter((p) => p.communityId === selectedCommunity.id)
                .map((post) => (
                  <div key={post.id} className="sd-list-row">
                    <div>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>
                        {post.pinned ? '📌 ' : ''}
                        {post.title}{' '}
                        <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                          ({post.type} • {post.moderationStatus})
                        </span>
                      </div>
                      <div style={{ fontSize: '0.82rem', color: '#475569', marginTop: '2px' }}>
                        {post.preview}
                      </div>
                      <div style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
                        By {post.author} ({post.authorClass}) • {post.publishedAt}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        style={{ width: 'auto', padding: '6px 10px' }}
                        onClick={() => handleTogglePostPin(post.id)}
                      >
                        <Pin size={14} />
                        {post.pinned ? 'Unpin' : 'Pin'}
                      </button>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        style={{ width: 'auto', padding: '6px 10px' }}
                        onClick={() => handleTogglePostLock(post.id)}
                      >
                        {post.locked ? <Unlock size={14} /> : <Lock size={14} />}
                        {post.locked ? 'Unlock' : 'Lock'}
                      </button>
                      <button
                        type="button"
                        className="sd-quick-btn"
                        style={{ width: 'auto', padding: '6px 10px', color: '#dc2626' }}
                        onClick={() => handleHidePost(post.id)}
                      >
                        <AlertTriangle size={14} />
                        {post.moderationStatus === 'Hidden' ? 'Restore' : 'Hide'}
                      </button>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {detailTab === 'Members' && (
            <div className="sd-stack">
              {members
                .filter((m) => m.communityId === selectedCommunity.id)
                .map((m) => (
                  <div key={m.id} className="sd-list-row">
                    <div>
                      <div style={{ fontWeight: 600 }}>
                        {m.name} ({m.studentClass})
                      </div>
                      <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                        Joined {m.joinedOn} • {m.activity} • {m.postsCount} posts
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="sd-pill-teal">{m.status}</span>
                      {m.status === 'Pending' && (
                        <button
                          type="button"
                          className="sd-btn-teal"
                          onClick={() => handleMemberAction(m.id, 'Active')}
                        >
                          Approve
                        </button>
                      )}
                      {m.status !== 'Removed' && (
                        <button
                          type="button"
                          className="sd-quick-btn"
                          style={{ width: 'auto', padding: '6px 10px', color: '#dc2626' }}
                          onClick={() => handleMemberAction(m.id, 'Removed')}
                        >
                          Remove
                        </button>
                      )}
                    </div>
                  </div>
                ))}
            </div>
          )}

          {detailTab === 'Settings' && (
            <div className="sd-stack" style={{ fontSize: '0.88rem' }}>
              <div>
                <strong>Community Status:</strong> {selectedCommunity.status}
              </div>
              <div>
                <strong>Visibility:</strong> {selectedCommunity.visibility}
              </div>
              <div>
                <strong>Membership Rule:</strong> {selectedCommunity.membershipRule}
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
                <button
                  type="button"
                  className="sd-btn-teal"
                  onClick={() =>
                    setCommunities((prev) =>
                      prev.map((c) =>
                        c.id === selectedCommunity.id
                          ? { ...c, status: c.status === 'Archived' ? 'Active' : 'Archived' }
                          : c
                      )
                    )
                  }
                >
                  <Archive size={15} />
                  {selectedCommunity.status === 'Archived'
                    ? 'Restore Community'
                    : 'Archive Community'}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW: COMMUNITY LIST */}
      {view === 'list' && (
        <>
          <div className="sf-tabs-bar">
            <div className="sf-tabs-list">
              {(
                [
                  'All Communities',
                  'My Communities',
                  'Active',
                  'Pending Approval',
                  'Archived',
                ] as const
              ).map((tab) => (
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
                placeholder="Search communities by name, description or category..."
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
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="sd-stack">
            {filteredCommunities.map((comm) => (
              <div key={comm.id} className="td-card" style={{ padding: '18px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '12px',
                    flexWrap: 'wrap',
                  }}
                >
                  <div style={{ flex: 1, minWidth: '240px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h3 style={{ margin: 0, fontSize: '1.02rem', fontWeight: 700 }}>
                        {comm.name}
                      </h3>
                      <span className="sd-pill-teal">{comm.status}</span>
                    </div>
                    <p style={{ fontSize: '0.84rem', color: '#475569', margin: '6px 0' }}>
                      {comm.description}
                    </p>
                    <div style={{ fontSize: '0.8rem', color: '#64748b' }}>
                      {comm.category} • {comm.type} • Moderator: {comm.moderator} •{' '}
                      {comm.membersCount} members • {comm.discussionsCount} discussions • Active{' '}
                      {comm.lastActivity}
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() => {
                        setSelectedCommunityId(comm.id);
                        setDetailTab('Overview');
                        setView('details');
                      }}
                    >
                      <Eye size={14} />
                      View Community
                    </button>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      style={{ width: 'auto', padding: '7px 12px' }}
                      onClick={() => {
                        setSelectedCommunityId(comm.id);
                        setDetailTab('Members');
                        setView('details');
                      }}
                    >
                      <Users size={14} />
                      Members
                    </button>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      style={{ width: 'auto', padding: '7px 12px' }}
                      onClick={() => {
                        setSelectedCommunityId(comm.id);
                        setDetailTab('Settings');
                        setView('details');
                      }}
                    >
                      <Settings size={14} />
                      Settings
                    </button>
                    <button
                      type="button"
                      className="sd-quick-btn"
                      style={{ width: 'auto', padding: '7px 12px', color: '#dc2626' }}
                      onClick={() => setDeleteTarget(comm)}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal-card" style={{ maxWidth: '420px' }}>
            <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 700 }}>
              Delete Community?
            </h3>
            <p style={{ fontSize: '0.86rem', color: '#64748b', marginBottom: '16px' }}>
              Are you sure you want to delete <strong>{deleteTarget.name}</strong>? This action
              cannot be undone.
            </p>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                className="sd-quick-btn"
                style={{ width: 'auto', padding: '8px 14px' }}
                onClick={() => setDeleteTarget(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="sd-btn-teal"
                style={{ background: '#dc2626' }}
                onClick={() => {
                  setCommunities((prev) => prev.filter((c) => c.id !== deleteTarget.id));
                  setDeleteTarget(null);
                }}
              >
                <XCircle size={15} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
