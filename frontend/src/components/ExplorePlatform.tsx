import { SmartImage } from './SmartImage';

interface ExplorePlatformProps {
  onSelectModule: () => void;
}

const MODULES = [
  {
    title: 'Learning Hub',
    description: 'Explore subjects, knowledge and practical learning.',
    theme: 'purple',
    image: '/images/modules/learning-hub.webp',
    alt: 'Students studying together with books and laptops',
  },
  {
    title: 'Competitions',
    description: 'Participate in exciting student competitions.',
    theme: 'coral',
    image: '/images/modules/competitions.webp',
    alt: 'Students participating in academic competitions',
  },
  {
    title: 'Mystery Challenges',
    description: 'Solve creative and logical challenges.',
    theme: 'teal',
    image: '/images/modules/mystery-challenges.webp',
    alt: 'Students solving creative and logical puzzles together',
  },
  {
    title: 'Community',
    description: 'Connect with students and share ideas.',
    theme: 'purple',
    image: '/images/modules/community.webp',
    alt: 'Group of students interacting and sharing ideas',
  },
  {
    title: 'Talent Passport',
    description: 'Showcase skills, certificates and achievements.',
    theme: 'teal',
    image: '/images/modules/talent-passport.webp',
    alt: 'Student showcasing skills and achievement certificates',
  },
  {
    title: 'Leaderboard',
    description: 'Track your performance and celebrate success.',
    theme: 'coral',
    image: '/images/modules/leaderboard.webp',
    alt: 'Students celebrating winning and tracking performance',
  },
  {
    title: 'Social Feed',
    description: 'Share posts, projects and achievements.',
    theme: 'purple',
    image: '/images/modules/social-feed.webp',
    alt: 'Students sharing creative projects on social feed',
  },
  {
    title: 'Events',
    description: 'Discover upcoming activities and student events.',
    theme: 'teal',
    image: '/images/modules/events.webp',
    alt: 'School event with students participating',
  },
];

export function ExplorePlatform({ onSelectModule }: ExplorePlatformProps) {
  return (
    <section id="explore" className="sk-section">
      <div className="sk-container">
        <div className="sk-section-header">
          <span className="sk-section-tag">Explore Our Platform</span>
          <h2>One Platform. Endless Possibilities.</h2>
          <p>
            Everything you need to learn, compete, connect with peers, and build a standout student
            portfolio.
          </p>
        </div>

        <div className="sk-modules-grid">
          {MODULES.map((mod) => (
            <article key={mod.title} className={`sk-module-card sk-theme-${mod.theme}`}>
              <div className="sk-card-img-wrap sk-module-img-wrap">
                <SmartImage src={mod.image} alt={mod.alt} className="sk-card-img" />
              </div>
              <div className="sk-module-body">
                <h3>{mod.title}</h3>
                <p>{mod.description}</p>
                <button type="button" className="sk-module-link" onClick={onSelectModule}>
                  Explore
                  <span aria-hidden="true">→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
