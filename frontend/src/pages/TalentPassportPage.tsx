import { useState, type FormEvent } from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  FileCheck2,
  MapPin,
  Plus,
  Share2,
  ShieldCheck,
  Trash2,
  Trophy,
} from 'lucide-react';

interface TalentPassportPageProps {
  userName: string;
}

type PassportTab =
  | 'Skills'
  | 'Projects'
  | 'Certificates'
  | 'Achievements'
  | 'Timeline'
  | 'Verification';

type VerificationStatus = 'Verified' | 'Verification Pending' | 'Not Verified';

interface PassportSkill {
  id: string;
  name: string;
  category: 'Technical' | 'Creative' | 'Soft';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';
  status: VerificationStatus;
  verifiedBy?: string;
}

interface PassportProject {
  id: string;
  title: string;
  category: string;
  desc: string;
  tech: string[];
  date: string;
  status: VerificationStatus;
  cover: string;
}

interface PassportCert {
  id: string;
  title: string;
  org: string;
  date: string;
  status: VerificationStatus;
  external?: boolean;
}

const INITIAL_SKILLS: PassportSkill[] = [
  { id: 'sk1', name: 'Python', category: 'Technical', level: 'Advanced', status: 'Verified', verifiedBy: 'Skiilskuul Coding Arena' },
  { id: 'sk2', name: 'React & TypeScript', category: 'Technical', level: 'Intermediate', status: 'Verified', verifiedBy: 'Project Review Board' },
  { id: 'sk3', name: 'Robotics & Arduino', category: 'Technical', level: 'Intermediate', status: 'Verification Pending' },
  { id: 'sk4', name: 'Public Speaking', category: 'Soft', level: 'Advanced', status: 'Verified', verifiedBy: 'Dr. Meera Nair (Mentor)' },
  { id: 'sk5', name: 'Graphic Design', category: 'Creative', level: 'Beginner', status: 'Not Verified' },
];

const INITIAL_PROJECTS: PassportProject[] = [
  {
    id: 'pp1',
    title: 'Solar Water Purifier IoT',
    category: 'Environmental Innovation',
    desc: 'Smart sensor-based water quality monitor powered by solar energy.',
    tech: ['Arduino', 'Python', 'React'],
    date: 'Oct 2026',
    status: 'Verified',
    cover: '/images/community/project-showcase.webp',
  },
  {
    id: 'pp2',
    title: 'AI Study Buddy',
    category: 'Artificial Intelligence',
    desc: 'Interactive flashcard & quiz generator for Class 12 Physics and Math.',
    tech: ['TypeScript', 'React', 'Python'],
    date: 'Nov 2026',
    status: 'Verification Pending',
    cover: '/images/competitions/coding-championship.webp',
  },
];

const INITIAL_CERTS: PassportCert[] = [
  { id: 'CERT-ARENA-2026-991', title: 'National Quiz Battle — Winner', org: 'Skiilskuul Arena', date: 'Dec 2026', status: 'Verified' },
  { id: 'CERT-SK-2026-8841', title: 'Python & Data Structures Mastery', org: 'Skiilskuul Academy', date: 'Nov 2026', status: 'Verified' },
];

const TIMELINE = [
  { month: 'January 2026', title: 'Completed Python Fundamentals', tag: 'Skill' },
  { month: 'February 2026', title: 'Created First Robotics Prototype', tag: 'Project' },
  { month: 'March 2026', title: 'Participated in Science Innovation Challenge', tag: 'Competition' },
  { month: 'November 2026', title: 'Earned Python Mastery Certificate', tag: 'Certificate' },
];

const ENDORSEMENTS = [
  {
    id: 'e1',
    name: 'Dr. Meera Nair',
    role: 'Senior STEM Mentor • Delhi Public School',
    skill: 'Python & Problem Solving',
    quote: 'Aasif consistently demonstrates strong analytical thinking and clean engineering.',
    date: 'Nov 2026',
  },
];

export function TalentPassportPage({ userName }: TalentPassportPageProps) {
  const [activeTab, setActiveTab] = useState<PassportTab>('Skills');
  const [skills, setSkills] = useState<PassportSkill[]>(INITIAL_SKILLS);
  const [projects, setProjects] = useState<PassportProject[]>(INITIAL_PROJECTS);
  const [certs, setCerts] = useState<PassportCert[]>(INITIAL_CERTS);
  const [skillCat, setSkillCat] = useState<'All' | 'Technical' | 'Creative' | 'Soft'>('All');
  const [visibility, setVisibility] = useState<'Public' | 'Members Only' | 'Private'>('Public');
  const [skillModal, setSkillModal] = useState(false);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<'Technical' | 'Creative' | 'Soft'>('Technical');
  const [newSkillLevel, setNewSkillLevel] = useState<PassportSkill['level']>('Intermediate');
  const [certModal, setCertModal] = useState(false);
  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertOrg, setNewCertOrg] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2800);
  };

  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    setSkills((prev) => [
      ...prev,
      {
        id: `sk-${Date.now()}`,
        name: newSkillName.trim(),
        category: newSkillCat,
        level: newSkillLevel,
        status: 'Not Verified',
      },
    ]);
    setNewSkillName('');
    setSkillModal(false);
    notify('Skill added! Request verification to earn a verified badge.');
  };

  const handleAddCert = (e: FormEvent) => {
    e.preventDefault();
    if (!newCertTitle.trim() || !newCertOrg.trim()) return;
    setCerts((prev) => [
      ...prev,
      {
        id: `EXT-${Date.now().toString().slice(-5)}`,
        title: newCertTitle.trim(),
        org: newCertOrg.trim(),
        date: 'Dec 2026',
        status: 'Verification Pending',
        external: true,
      },
    ]);
    setNewCertTitle('');
    setNewCertOrg('');
    setCertModal(false);
    notify('External certificate submitted for verification.');
  };

  const verifiedSkillsCount = skills.filter((s) => s.status === 'Verified').length;
  const filteredSkills = skills.filter((s) => skillCat === 'All' || s.category === skillCat);

  return (
    <div className="cm-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Passport Header */}
      <section className="sd-profile-header-card">
        <div className="sd-profile-top">
          <div className="sd-profile-identity">
            <img
              src="/images/hero/students-collaborating.webp"
              alt={userName}
              className="sd-profile-photo"
            />
            <div>
              <div className="sd-profile-name-row">
                <h1>My Talent Passport</h1>
                <span className="sd-pill-teal">
                  <ShieldCheck size={13} /> Level 3 – Verified Talent
                </span>
              </div>
              <p className="sd-profile-meta">
                {userName || 'Aasif Khan'} • Class 12 Science • Delhi Public School
              </p>
              <p className="sd-profile-loc">
                <MapPin size={14} /> Bengaluru, India • Passport ID: <strong>PASS-SK-2026-0891</strong>
              </p>
              <p className="sd-profile-bio">
                Your skills, achievements and projects. Your journey, verified.
              </p>
            </div>
          </div>

          <div className="sd-profile-actions">
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => notify(`Public Passport URL: /passport/${(userName || 'aasifkhan').toLowerCase().replace(/\s+/g, '')}`)}
            >
              <Eye size={14} /> Preview Public
            </button>
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => notify('Public Talent Passport link copied!')}
            >
              <Share2 size={14} /> Share
            </button>
            <button
              type="button"
              className="sd-btn-teal"
              onClick={() => window.print()}
            >
              <Download size={14} /> Download PDF
            </button>
          </div>
        </div>

        <div className="sd-completion-bar-wrap">
          <div className="sd-completion-label">
            <span>Passport Completion</span>
            <strong>90%</strong>
          </div>
          <div className="sd-completion-track">
            <div className="sd-completion-fill" style={{ width: '90%' }} />
          </div>
        </div>
      </section>

      {/* Overview Stats */}
      <div className="ca-stats-row">
        <div className="sd-stat-box"><strong>{skills.length}</strong><small>Total Skills</small></div>
        <div className="sd-stat-box"><strong>{verifiedSkillsCount}</strong><small>Verified Skills</small></div>
        <div className="sd-stat-box"><strong>{projects.length}</strong><small>Total Projects</small></div>
        <div className="sd-stat-box"><strong>{certs.length}</strong><small>Certificates</small></div>
        <div className="sd-stat-box"><strong>3</strong><small>Achievements</small></div>
        <div className="sd-stat-box"><strong>{ENDORSEMENTS.length}</strong><small>Endorsements</small></div>
      </div>

      {/* Tabs */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['Skills', 'Projects', 'Certificates', 'Achievements', 'Timeline', 'Verification'] as PassportTab[]).map(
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

      {/* Tab 1: Skills Portfolio */}
      {activeTab === 'Skills' && (
        <section className="sd-panel">
          <div className="sd-panel-title">
            <div className="sf-filter-row">
              {(['All', 'Technical', 'Creative', 'Soft'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sd-tag-btn ${skillCat === cat ? 'active' : ''}`}
                  onClick={() => setSkillCat(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button type="button" className="sd-btn-teal" onClick={() => setSkillModal(true)}>
              <Plus size={14} /> Add Skill
            </button>
          </div>

          <div className="ex-cards-grid">
            {filteredSkills.map((sk) => (
              <article key={sk.id} className="ex-card">
                <div className="sd-project-top">
                  <span className="sd-pill-teal">{sk.category} • {sk.level}</span>
                  <span className={sk.status === 'Verified' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                    {sk.status}
                  </span>
                </div>
                <h3 style={{ fontSize: '1rem', color: '#0f3d3e', margin: '6px 0' }}>{sk.name}</h3>
                {sk.verifiedBy && (
                  <small style={{ color: '#5b7370', display: 'block', marginBottom: '8px' }}>
                    <CheckCircle2 size={12} color="#14b8a6" /> Verified by {sk.verifiedBy}
                  </small>
                )}
                <div className="ex-card-actions">
                  {sk.status === 'Not Verified' ? (
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() => {
                        setSkills((prev) =>
                          prev.map((item) =>
                            item.id === sk.id ? { ...item, status: 'Verification Pending' } : item,
                          ),
                        );
                        notify(`Verification requested for ${sk.name}`);
                      }}
                    >
                      Request Verification
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.78rem', color: '#5b7370' }}>
                      {sk.status === 'Verified' ? 'Evidence verified' : 'Under review'}
                    </span>
                  )}
                  <button
                    type="button"
                    className="sd-icon-del"
                    onClick={() => setSkills((prev) => prev.filter((item) => item.id !== sk.id))}
                    aria-label={`Remove ${sk.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab 2: Projects Portfolio */}
      {activeTab === 'Projects' && (
        <div className="sd-projects-grid">
          {projects.map((proj) => (
            <article key={proj.id} className="ex-project-card">
              <img src={proj.cover} alt={proj.title} className="ex-proj-thumb" loading="lazy" />
              <div className="ex-proj-body">
                <div className="sd-project-top">
                  <span className="sd-pill-teal">{proj.category}</span>
                  <span className={proj.status === 'Verified' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                    {proj.status}
                  </span>
                </div>
                <h3>{proj.title}</h3>
                <p>{proj.desc}</p>
                <div className="sf-post-tags">
                  {proj.tech.map((t) => (
                    <span key={t} className="sd-tech-chip">{t}</span>
                  ))}
                </div>
                <div className="ex-card-actions">
                  <small style={{ color: '#5b7370' }}>{proj.date}</small>
                  {proj.status === 'Not Verified' && (
                    <button
                      type="button"
                      className="sd-btn-teal"
                      onClick={() =>
                        setProjects((prev) =>
                          prev.map((p) =>
                            p.id === proj.id ? { ...p, status: 'Verification Pending' } : p,
                          ),
                        )
                      }
                    >
                      Request Verification
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Tab 3: Certificates Wallet */}
      {activeTab === 'Certificates' && (
        <section className="sd-panel">
          <div className="sd-panel-title">
            <span>Certificates Wallet</span>
            <button type="button" className="sd-btn-teal" onClick={() => setCertModal(true)}>
              <Plus size={14} /> Add External Certificate
            </button>
          </div>
          <div className="ex-cards-grid">
            {certs.map((c) => (
              <article key={c.id} className="ex-card">
                <div className="sd-project-top">
                  <span className="sd-pill-gold"><Award size={12} /> {c.org}</span>
                  <span className={c.status === 'Verified' ? 'sd-pill-teal' : 'sd-pill-gold'}>
                    {c.status}
                  </span>
                </div>
                <h3 style={{ fontSize: '1rem', color: '#0f3d3e', margin: '8px 0 4px' }}>{c.title}</h3>
                <small style={{ color: '#5b7370', display: 'block', marginBottom: '10px' }}>
                  ID: {c.id} • {c.date} {c.external ? '• External' : ''}
                </small>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => notify(`Downloading ${c.id}.pdf`)}
                >
                  <Download size={13} /> Download PDF
                </button>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Tab 4: Achievements & Endorsements */}
      {activeTab === 'Achievements' && (
        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><Trophy size={16} /> Verified Achievements</span>
            </div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>1st Place — National Quiz Battle</strong><small>Competition • Dec 2026</small></div>
                <span className="sd-pill-gold">Verified</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Finalist — Science Innovation Challenge</strong><small>STEM • Nov 2026</small></div>
                <span className="sd-pill-teal">Verified</span>
              </div>
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Endorsements</div>
            <div className="sd-stack">
              {ENDORSEMENTS.map((end) => (
                <div key={end.id} className="ex-card">
                  <strong>{end.name}</strong>
                  <small style={{ display: 'block', color: '#5b7370', marginBottom: '6px' }}>
                    {end.role} • {end.date}
                  </small>
                  <p style={{ fontSize: '0.84rem', color: '#163030' }}>&ldquo;{end.quote}&rdquo;</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab 5: Learning Journey Timeline */}
      {activeTab === 'Timeline' && (
        <section className="sd-panel">
          <div className="sd-panel-title">Learning Journey &amp; Milestones</div>
          <div className="sd-stack">
            {TIMELINE.map((item) => (
              <div key={item.title} className="sd-list-row">
                <div>
                  <strong>{item.title}</strong>
                  <small><Clock size={12} /> {item.month}</small>
                </div>
                <span className="sd-pill-teal">{item.tag}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tab 6: Verification & Privacy */}
      {activeTab === 'Verification' && (
        <div className="sd-profile-grid">
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><FileCheck2 size={16} /> Verification Levels</span>
            </div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div><strong>Level 1 – Student Profile</strong><small>Basic profile completed</small></div>
                <span className="sd-pill-teal">Completed</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Level 2 – Evidence Added</strong><small>Skills, projects &amp; certificates</small></div>
                <span className="sd-pill-teal">Completed</span>
              </div>
              <div className="sd-list-row">
                <div><strong>Level 3 – Verified Talent</strong><small>Authorised organiser verification</small></div>
                <span className="sd-pill-gold">Active</span>
              </div>
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Public Passport Privacy</div>
            <div className="field">
              <label htmlFor="pp-vis">Who can view your Public Passport?</label>
              <select
                id="pp-vis"
                value={visibility}
                onChange={(e) => {
                  setVisibility(e.target.value as typeof visibility);
                  notify(`Passport visibility set to ${e.target.value}`);
                }}
              >
                <option value="Public">Public (Anyone with link)</option>
                <option value="Members Only">Only logged-in Skiilskuul members</option>
                <option value="Private">Private (Only you)</option>
              </select>
            </div>
          </section>
        </div>
      )}

      {/* Add Skill Modal */}
      {skillModal && (
        <div className="modal-backdrop" onClick={() => setSkillModal(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddSkill}
          >
            <h3>Add Skill</h3>
            <div className="field">
              <label htmlFor="sk-name">Skill Name *</label>
              <input
                id="sk-name"
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                required
              />
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="sk-cat">Category</label>
                <select
                  id="sk-cat"
                  value={newSkillCat}
                  onChange={(e) => setNewSkillCat(e.target.value as typeof newSkillCat)}
                >
                  <option value="Technical">Technical</option>
                  <option value="Creative">Creative</option>
                  <option value="Soft">Soft</option>
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="sk-lvl">Level</label>
                <select
                  id="sk-lvl"
                  value={newSkillLevel}
                  onChange={(e) => setNewSkillLevel(e.target.value as typeof newSkillLevel)}
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Expert">Expert</option>
                </select>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setSkillModal(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Add Skill
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Add External Certificate Modal */}
      {certModal && (
        <div className="modal-backdrop" onClick={() => setCertModal(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddCert}
          >
            <h3>Add External Certificate</h3>
            <div className="field">
              <label htmlFor="ct-title">Certificate Title *</label>
              <input
                id="ct-title"
                type="text"
                value={newCertTitle}
                onChange={(e) => setNewCertTitle(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="ct-org">Issuing Organisation *</label>
              <input
                id="ct-org"
                type="text"
                value={newCertOrg}
                onChange={(e) => setNewCertOrg(e.target.value)}
                required
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setCertModal(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Submit for Verification
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
