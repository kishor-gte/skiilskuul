import { useState, type FormEvent } from 'react';
import {
  Award,
  BookOpen,
  Briefcase,
  Camera,
  CheckCircle2,
  Code2,
  Download,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Globe,
  MapPin,
  Plus,
  Share2,
  Trash2,
  Trophy,
  Video,
} from 'lucide-react';

interface StudentMyProfilePageProps {
  userName: string;
  userEmail: string;
  onBackHome: () => void;
}

type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced';

interface SkillItem {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
  verified: boolean;
}

interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  technologies: string[];
  projectUrl: string;
  githubUrl: string;
  completedAt: string;
  verified: boolean;
}

const INTEREST_CATEGORIES: Record<string, string[]> = {
  Technology: ['Artificial Intelligence', 'Coding', 'Robotics', 'Web Development', 'App Development'],
  Creative: ['Photography', 'Video Editing', 'Graphic Design', 'Content Creation'],
  Academic: ['Science', 'Mathematics', 'Physics', 'Chemistry', 'Research'],
  Other: ['Sports', 'Music', 'Entrepreneurship', 'Public Speaking', 'Leadership'],
};

const ACHIEVEMENTS = [
  {
    id: 'a1',
    title: 'National Science Olympiad Finalist',
    category: 'Academic Achievements',
    competition: 'NSO 2026',
    date: 'Nov 2026',
    rank: 'Top 5%',
    verified: true,
  },
  {
    id: 'a2',
    title: 'Inter-School Coding Champion',
    category: 'Competition Achievements',
    competition: 'CodeSprint 2026',
    date: 'Oct 2026',
    rank: '1st Place',
    verified: true,
  },
  {
    id: 'a3',
    title: 'Best Robotics Prototype',
    category: 'Creative Achievements',
    competition: 'TechFest Junior',
    date: 'Sep 2026',
    rank: 'Winner',
    verified: true,
  },
];

const CERTIFICATES = [
  {
    id: 'CERT-SK-2026-8841',
    name: 'Python & Data Structures Mastery',
    org: 'Skiilskuul Academy',
    date: 'Nov 2026',
    verified: true,
  },
  {
    id: 'CERT-SK-2026-7319',
    name: 'Science Innovation Challenge Winner',
    org: 'National STEM Council',
    date: 'Oct 2026',
    verified: true,
  },
];

export function StudentMyProfilePage({
  userName,
  userEmail,
  onBackHome,
}: StudentMyProfilePageProps) {
  const [profile, setProfile] = useState({
    fullName: userName || 'Aasif Khan',
    username: '@aasifkhan',
    dob: '2009-05-14',
    gender: 'Male',
    email: userEmail || 'aasif.khan@student.skiilskuul.com',
    phone: '+91 98765 43210',
    city: 'Bengaluru',
    state: 'Karnataka',
    country: 'India',
    languages: 'English, Hindi, Kannada',
    bio: 'Class 12 Science student passionate about AI, robotics, and building practical web apps.',
    avatarUrl: '/images/hero/students-collaborating.webp',
  });

  const [education, setEducation] = useState({
    schoolName: 'Delhi Public School',
    board: 'CBSE',
    currentClass: '12th Standard',
    academicYear: '2026–2027',
    stream: 'Science (PCM + CS)',
    subjects: 'Physics, Chemistry, Mathematics, Computer Science, English',
    previousSchool: 'National Public School',
    academicInterests: 'Computer Science, Applied Physics',
    favouriteSubject: 'Computer Science',
    academicGoals: 'Build an AI-assisted learning tool and qualify for national hackathons.',
  });

  const [selectedInterests, setSelectedInterests] = useState<string[]>([
    'Artificial Intelligence',
    'Coding',
    'Robotics',
    'Science',
    'Public Speaking',
  ]);
  const [customInterest, setCustomInterest] = useState('');

  const [skills, setSkills] = useState<SkillItem[]>([
    { id: '1', name: 'Java', category: 'Programming', level: 'Intermediate', verified: true },
    { id: '2', name: 'Python', category: 'Programming', level: 'Beginner', verified: true },
    { id: '3', name: 'HTML & CSS', category: 'Web', level: 'Advanced', verified: true },
    { id: '4', name: 'Communication', category: 'Soft Skill', level: 'Intermediate', verified: false },
    { id: '5', name: 'Problem Solving', category: 'Core', level: 'Advanced', verified: true },
  ]);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState<SkillLevel>('Intermediate');

  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      id: 'p1',
      title: 'Solar Water Purifier IoT',
      description: 'Smart sensor-based water quality monitor powered by solar energy.',
      category: 'Science & IoT',
      technologies: ['Arduino', 'Python', 'React'],
      projectUrl: 'https://skiilskuul.com/projects/solar-purifier',
      githubUrl: 'https://github.com/aasifkhan/solar-purifier',
      completedAt: 'Oct 2026',
      verified: true,
    },
    {
      id: 'p2',
      title: 'StudyBuddy Flashcards',
      description: 'Interactive spaced-repetition flashcard app for Class 12 Physics & Math.',
      category: 'Web Development',
      technologies: ['TypeScript', 'React', 'CSS'],
      projectUrl: 'https://skiilskuul.com/projects/studybuddy',
      githubUrl: 'https://github.com/aasifkhan/studybuddy',
      completedAt: 'Nov 2026',
      verified: true,
    },
  ]);

  const [socialLinks, setSocialLinks] = useState({
    linkedin: 'https://linkedin.com/in/aasifkhan',
    github: 'https://github.com/aasifkhan',
    instagram: 'https://instagram.com/aasifkhan',
    youtube: 'https://youtube.com/@aasifkhan',
    website: 'https://aasifkhan.dev',
  });

  const [showPrivate, setShowPrivate] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [editForm, setEditForm] = useState(profile);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3000);
  };

  const toggleInterest = (tag: string) => {
    setSelectedInterests((prev) =>
      prev.includes(tag) ? prev.filter((item) => item !== tag) : [...prev, tag],
    );
  };

  const handleAddCustomInterest = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = customInterest.trim();
    if (!trimmed) return;
    if (!selectedInterests.includes(trimmed)) {
      setSelectedInterests((prev) => [...prev, trimmed]);
    }
    setCustomInterest('');
  };

  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    setSkills((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        name: trimmed,
        category: 'General',
        level: newSkillLevel,
        verified: false,
      },
    ]);
    setNewSkillName('');
    notify('Skill added!');
  };

  const handleRemoveSkill = (id: string) => {
    setSkills((prev) => prev.filter((s) => s.id !== id));
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!editForm.fullName.trim() || !editForm.username.trim()) {
      notify('Full Name and Username are required.');
      return;
    }
    setProfile(editForm);
    setEditModalOpen(false);
    notify('Profile updated successfully!');
  };

  const completion = 88;

  return (
    <div className="sd-profile-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Breadcrumb */}
      <nav className="sd-breadcrumb" aria-label="Breadcrumb">
        <button type="button" onClick={onBackHome}>
          Home
        </button>
        <span>/</span>
        <strong>My Profile</strong>
      </nav>

      {/* Section 1: Profile Header */}
      <section className="sd-profile-header-card">
        <div className="sd-profile-top">
          <div className="sd-profile-identity">
            <img
              src={profile.avatarUrl}
              alt={profile.fullName}
              className="sd-profile-photo"
            />
            <div>
              <div className="sd-profile-name-row">
                <h1>{profile.fullName}</h1>
                <span className="sd-pill-teal">{profile.username}</span>
              </div>
              <p className="sd-profile-meta">
                {education.currentClass} • {education.stream} • {education.schoolName}
              </p>
              <p className="sd-profile-loc">
                <MapPin size={14} /> {profile.city}, {profile.state}, {profile.country}
              </p>
              <p className="sd-profile-bio">{profile.bio}</p>
            </div>
          </div>

          <div className="sd-profile-actions">
            <button
              type="button"
              className="sd-btn-teal"
              onClick={() => {
                setEditForm(profile);
                setEditModalOpen(true);
              }}
            >
              <Edit3 size={15} /> Edit Profile
            </button>
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => notify('Profile link copied to clipboard!')}
            >
              <Share2 size={15} /> Share Profile
            </button>
            <button
              type="button"
              className="sd-quick-btn"
              onClick={() => notify('Downloading Student Profile PDF...')}
            >
              <Download size={15} /> Download Profile
            </button>
          </div>
        </div>

        <div className="sd-completion-bar-wrap">
          <div className="sd-completion-label">
            <span>Profile Completion</span>
            <strong>{completion}%</strong>
          </div>
          <div className="sd-completion-track">
            <div className="sd-completion-fill" style={{ width: `${completion}%` }} />
          </div>
        </div>
      </section>

      {/* Main 2-Column Grid */}
      <div className="sd-profile-grid">
        {/* Left Column */}
        <div className="sd-stack">
          {/* Section 2: Basic Details */}
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span>Basic Details</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => setShowPrivate((p) => !p)}
                >
                  {showPrivate ? <EyeOff size={14} /> : <Eye size={14} />}{' '}
                  {showPrivate ? 'Hide Private' : 'Show Private'}
                </button>
                <button
                  type="button"
                  className="sd-quick-btn"
                  onClick={() => {
                    setEditForm(profile);
                    setEditModalOpen(true);
                  }}
                >
                  Edit Details
                </button>
              </div>
            </div>
            <div className="sd-kv-grid">
              <div><small>Full Name</small><strong>{profile.fullName}</strong></div>
              <div><small>Username</small><strong>{profile.username}</strong></div>
              <div>
                <small>Date of Birth</small>
                <strong>{showPrivate ? profile.dob : '••••-••-••'}</strong>
              </div>
              <div><small>Gender</small><strong>{profile.gender}</strong></div>
              <div>
                <small>Email Address</small>
                <strong>{showPrivate ? profile.email : '••••••@student.skiilskuul.com'}</strong>
              </div>
              <div>
                <small>Mobile Number</small>
                <strong>{showPrivate ? profile.phone : '+91 ••••• •3210'}</strong>
              </div>
              <div><small>Location</small><strong>{profile.city}, {profile.state}</strong></div>
              <div><small>Languages</small><strong>{profile.languages}</strong></div>
            </div>
          </section>

          {/* Section 3: Education */}
          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><BookOpen size={16} /> Education</span>
              <button
                type="button"
                className="sd-quick-btn"
                onClick={() => {
                  setEducation((prev) => ({ ...prev }));
                  notify('Education details are up to date.');
                }}
              >
                Edit Education
              </button>
            </div>
            <div className="sd-kv-grid">
              <div><small>School Name</small><strong>{education.schoolName}</strong></div>
              <div><small>Board</small><strong>{education.board}</strong></div>
              <div><small>Current Class</small><strong>{education.currentClass}</strong></div>
              <div><small>Academic Year</small><strong>{education.academicYear}</strong></div>
              <div><small>Stream</small><strong>{education.stream}</strong></div>
              <div><small>Favourite Subject</small><strong>{education.favouriteSubject}</strong></div>
            </div>
            <p className="sd-edu-note">
              <strong>Subjects:</strong> {education.subjects}
            </p>
            <p className="sd-edu-note">
              <strong>Academic Goals:</strong> {education.academicGoals}
            </p>
          </section>

          {/* Section 4: Interests */}
          <section className="sd-panel">
            <div className="sd-panel-title">Interests</div>
            {Object.entries(INTEREST_CATEGORIES).map(([cat, tags]) => (
              <div key={cat} className="sd-interest-group">
                <small className="sd-interest-cat">{cat}</small>
                <div className="sd-tags-wrap">
                  {tags.map((tag) => {
                    const active = selectedInterests.includes(tag);
                    return (
                      <button
                        key={tag}
                        type="button"
                        className={`sd-tag-btn ${active ? 'active' : ''}`}
                        onClick={() => toggleInterest(tag)}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <form onSubmit={handleAddCustomInterest} className="sd-inline-form">
              <input
                type="text"
                placeholder="Add custom interest..."
                value={customInterest}
                onChange={(e) => setCustomInterest(e.target.value)}
              />
              <button type="submit" className="sd-btn-teal">
                <Plus size={15} /> Add
              </button>
            </form>
          </section>
        </div>

        {/* Right Column */}
        <div className="sd-stack">
          {/* Section 5: Skills */}
          <section className="sd-panel">
            <div className="sd-panel-title">Skills</div>
            <div className="sd-stack">
              {skills.map((skill) => (
                <div key={skill.id} className="sd-skill-row">
                  <div style={{ flex: 1 }}>
                    <div className="sd-skill-top">
                      <strong>
                        {skill.name}{' '}
                        {skill.verified && (
                          <CheckCircle2 size={14} color="#14b8a6" style={{ verticalAlign: 'middle' }} />
                        )}
                      </strong>
                      <span className="sd-pill-teal">{skill.level}</span>
                    </div>
                    <div className="sd-skill-bar">
                      <div
                        className="sd-skill-fill"
                        style={{
                          width:
                            skill.level === 'Advanced'
                              ? '92%'
                              : skill.level === 'Intermediate'
                                ? '68%'
                                : '40%',
                        }}
                      />
                    </div>
                  </div>
                  <button
                    type="button"
                    className="sd-icon-del"
                    onClick={() => handleRemoveSkill(skill.id)}
                    aria-label={`Remove ${skill.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddSkill} className="sd-inline-form" style={{ marginTop: '14px' }}>
              <input
                type="text"
                placeholder="Add skill (e.g. React)"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
              />
              <select
                value={newSkillLevel}
                onChange={(e) => setNewSkillLevel(e.target.value as SkillLevel)}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <button type="submit" className="sd-btn-teal">
                <Plus size={15} /> Add
              </button>
            </form>
          </section>

          {/* Section 9: Profile Statistics */}
          <section className="sd-panel">
            <div className="sd-panel-title">Profile Statistics</div>
            <div className="sd-stats-grid">
              <div className="sd-stat-box"><strong>{projects.length}</strong><small>Total Projects</small></div>
              <div className="sd-stat-box"><strong>{skills.length}</strong><small>Total Skills</small></div>
              <div className="sd-stat-box"><strong>{ACHIEVEMENTS.length}</strong><small>Achievements</small></div>
              <div className="sd-stat-box"><strong>{CERTIFICATES.length}</strong><small>Certificates</small></div>
              <div className="sd-stat-box"><strong>12</strong><small>Competitions</small></div>
              <div className="sd-stat-box"><strong>5</strong><small>Communities</small></div>
              <div className="sd-stat-box"><strong>184</strong><small>Followers</small></div>
              <div className="sd-stat-box"><strong>96</strong><small>Following</small></div>
            </div>
          </section>
        </div>
      </div>

      {/* Section 6: Full-Width Projects */}
      <section className="sd-panel">
        <div className="sd-panel-title">
          <span>My Projects</span>
          <button
            type="button"
            className="sd-btn-teal"
            onClick={() => {
              setProjects((prev) => [
                ...prev,
                {
                  id: String(Date.now()),
                  title: 'New Student Project',
                  description: 'Describe your latest build or science experiment.',
                  category: 'Technology',
                  technologies: ['React', 'TypeScript'],
                  projectUrl: 'https://skiilskuul.com',
                  githubUrl: 'https://github.com',
                  completedAt: 'Dec 2026',
                  verified: false,
                },
              ]);
              notify('New project card added!');
            }}
          >
            <Plus size={15} /> Add Project
          </button>
        </div>
        <div className="sd-projects-grid">
          {projects.map((proj) => (
            <article key={proj.id} className="sd-project-card">
              <div className="sd-project-top">
                <span className="sd-pill-teal">{proj.category}</span>
                {proj.verified && <span className="sd-pill-gold">Verified</span>}
              </div>
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <div className="sd-tags-wrap" style={{ marginBottom: '12px' }}>
                {proj.technologies.map((tech) => (
                  <span key={tech} className="sd-tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
              <div className="sd-project-footer">
                <small>{proj.completedAt}</small>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <a href={proj.projectUrl} target="_blank" rel="noreferrer" className="sd-quick-btn">
                    <ExternalLink size={13} /> View
                  </a>
                  <a href={proj.githubUrl} target="_blank" rel="noreferrer" className="sd-quick-btn">
                    <Code2 size={13} /> Code
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 7 & 8: Achievements & Certificates */}
      <div className="sd-profile-grid">
        <section className="sd-panel">
          <div className="sd-panel-title">
            <span><Trophy size={16} /> Achievements</span>
          </div>
          <div className="sd-stack">
            {ACHIEVEMENTS.map((ach) => (
              <div key={ach.id} className="sd-list-row">
                <div>
                  <strong>{ach.title}</strong>
                  <small>
                    {ach.category} • {ach.competition} • {ach.date}
                  </small>
                </div>
                <span className="sd-pill-gold">{ach.rank}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="sd-panel">
          <div className="sd-panel-title">
            <span><Award size={16} /> Certificates</span>
          </div>
          <div className="sd-stack">
            {CERTIFICATES.map((cert) => (
              <div key={cert.id} className="sd-list-row">
                <div>
                  <strong>{cert.name}</strong>
                  <small>
                    {cert.org} • {cert.date} • ID: {cert.id}
                  </small>
                </div>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => notify(`Viewing ${cert.name}`)}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    className="sd-quick-btn"
                    onClick={() => notify(`Downloading ${cert.id}.pdf`)}
                  >
                    <Download size={13} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Section 10: Social Links */}
      <section className="sd-panel">
        <div className="sd-panel-title">Social Links</div>
        <div className="sd-social-grid">
          <label className="sd-social-field">
            <Briefcase size={16} />
            <input
              type="url"
              value={socialLinks.linkedin}
              onChange={(e) => setSocialLinks({ ...socialLinks, linkedin: e.target.value })}
            />
          </label>
          <label className="sd-social-field">
            <Code2 size={16} />
            <input
              type="url"
              value={socialLinks.github}
              onChange={(e) => setSocialLinks({ ...socialLinks, github: e.target.value })}
            />
          </label>
          <label className="sd-social-field">
            <Camera size={16} />
            <input
              type="url"
              value={socialLinks.instagram}
              onChange={(e) => setSocialLinks({ ...socialLinks, instagram: e.target.value })}
            />
          </label>
          <label className="sd-social-field">
            <Video size={16} />
            <input
              type="url"
              value={socialLinks.youtube}
              onChange={(e) => setSocialLinks({ ...socialLinks, youtube: e.target.value })}
            />
          </label>
          <label className="sd-social-field">
            <Globe size={16} />
            <input
              type="url"
              value={socialLinks.website}
              onChange={(e) => setSocialLinks({ ...socialLinks, website: e.target.value })}
            />
          </label>
        </div>
      </section>

      {/* Edit Profile Modal */}
      {editModalOpen && (
        <div className="modal-backdrop" onClick={() => setEditModalOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveProfile}
          >
            <h3>Edit Profile</h3>
            <div className="field">
              <label htmlFor="edit-fullname">Full Name *</label>
              <input
                id="edit-fullname"
                type="text"
                value={editForm.fullName}
                onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="edit-username">Username *</label>
              <input
                id="edit-username"
                type="text"
                value={editForm.username}
                onChange={(e) => setEditForm({ ...editForm, username: e.target.value })}
                required
              />
            </div>
            <div className="field">
              <label htmlFor="edit-city">City</label>
              <input
                id="edit-city"
                type="text"
                value={editForm.city}
                onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="edit-bio">Short Bio</label>
              <textarea
                id="edit-bio"
                rows={3}
                value={editForm.bio}
                onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor="edit-photo">Profile Photo</label>
              <input
                id="edit-photo"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setEditForm({ ...editForm, avatarUrl: URL.createObjectURL(file) });
                  }
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '16px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setEditModalOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Save Changes
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
