import { SmartImage } from './SmartImage';

interface LearningHubSectionProps {
  onExploreHub: () => void;
}

const SUBJECTS = [
  {
    name: 'Mathematics',
    tag: 'Problem Solving & Logic',
    color: 'purple',
    lessons: '48 Modules',
    image: '/images/subjects/mathematics.webp',
    alt: 'Mathematical equations, geometry, and problem solving',
  },
  {
    name: 'Science',
    tag: 'Physics, Chem & Bio Labs',
    color: 'teal',
    lessons: '54 Modules',
    image: '/images/subjects/science.webp',
    alt: 'Science laboratory experiments and equipment',
  },
  {
    name: 'Computer Science',
    tag: 'Python, Web & AI Basics',
    color: 'purple',
    lessons: '62 Modules',
    image: '/images/subjects/computer-science.webp',
    alt: 'Student coding on a laptop in computer science',
  },
  {
    name: 'English',
    tag: 'Communication & Writing',
    color: 'coral',
    lessons: '36 Modules',
    image: '/images/subjects/english.webp',
    alt: 'Books, reading, and creative writing',
  },
  {
    name: 'General Knowledge',
    tag: 'World Affairs & History',
    color: 'teal',
    lessons: '40 Modules',
    image: '/images/subjects/general-knowledge.webp',
    alt: 'World map and global discovery',
  },
  {
    name: 'Creative Skills',
    tag: 'Design, Video & Thinking',
    color: 'coral',
    lessons: '32 Modules',
    image: '/images/subjects/creative-skills.webp',
    alt: 'Art, drawing, and creative design projects',
  },
];

export function LearningHubSection({ onExploreHub }: LearningHubSectionProps) {
  return (
    <section id="learning-hub" className="sk-section sk-section-alt">
      <div className="sk-container">
        <div className="sk-section-header">
          <span className="sk-section-tag sk-tag-teal">Learning Hub</span>
          <h2>Make Learning More Exciting.</h2>
          <p>
            Interactive lessons, visual concepts, and practical challenges tailored for Classes 9th
            to 12th.
          </p>
        </div>

        <div className="sk-subjects-grid">
          {SUBJECTS.map((subj) => (
            <article key={subj.name} className={`sk-subject-card sk-subj-${subj.color}`}>
              <div className="sk-card-img-wrap sk-subject-img-wrap">
                <SmartImage src={subj.image} alt={subj.alt} className="sk-card-img" />
              </div>
              <div className="sk-subject-body">
                <div className="sk-subject-header">
                  <span className="sk-subject-dot" />
                  <span className="sk-subject-count">{subj.lessons}</span>
                </div>
                <h3>{subj.name}</h3>
                <p>{subj.tag}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="sk-section-cta">
          <button type="button" className="sk-btn sk-btn-secondary sk-btn-lg" onClick={onExploreHub}>
            Explore Learning Hub
          </button>
        </div>
      </div>
    </section>
  );
}
