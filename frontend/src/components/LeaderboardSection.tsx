import { SmartImage } from './SmartImage';

const TOP_STUDENTS = [
  { rank: 1, name: 'Ananya Patel', grade: 'Class 12', points: '2,840 XP', badge: '🥇 Gold Champion' },
  { rank: 2, name: 'Kabir Mehta', grade: 'Class 11', points: '2,690 XP', badge: '🥈 Silver Innovator' },
  { rank: 3, name: 'Zoya Khan', grade: 'Class 10', points: '2,510 XP', badge: '🥉 Bronze Strategist' },
  { rank: 4, name: 'Devansh Rao', grade: 'Class 9', points: '2,340 XP', badge: '⭐ Rising Star' },
];

const RECOGNITION_CARDS = [
  {
    title: 'Achievement Badges & Trophies',
    detail: 'Unlock skill badges and trophies as you master subjects and win weekly challenges.',
    accent: 'purple',
    image: '/images/achievements/trophy-winner.webp',
    alt: 'Student holding a golden achievement trophy',
  },
  {
    title: 'Verified Certificates',
    detail: 'Earn shareable certificates for your Talent Passport and school portfolio.',
    accent: 'teal',
    image: '/images/achievements/certificate.webp',
    alt: 'Student receiving an academic achievement certificate',
  },
  {
    title: 'Competition Winners',
    detail: 'Get featured on the national spotlight when you top live arenas.',
    accent: 'coral',
    image: '/images/achievements/celebration.webp',
    alt: 'Students celebrating competition success together',
  },
];

export function LeaderboardSection() {
  return (
    <section id="leaderboard" className="sk-section sk-section-alt">
      <div className="sk-container">
        <div className="sk-section-header">
          <span className="sk-section-tag sk-tag-coral">Achievements &amp; Leaderboard</span>
          <h2>Every Achievement Deserves Recognition.</h2>
          <p>
            Climb the leaderboard, collect verified badges, and build a Talent Passport that
            showcases your growth.
          </p>
        </div>

        <div className="sk-leaderboard-layout">
          <div className="sk-leaderboard-card">
            <div className="sk-lb-header">
              <h3>Top Student Leaderboard</h3>
              <span className="sk-lb-pill">This Week</span>
            </div>
            <div className="sk-lb-list">
              {TOP_STUDENTS.map((student) => (
                <div key={student.rank} className="sk-lb-row">
                  <div className="sk-lb-left">
                    <span className={`sk-lb-rank rank-${student.rank}`}>#{student.rank}</span>
                    <div>
                      <strong>{student.name}</strong>
                      <small>{student.grade}</small>
                    </div>
                  </div>
                  <div className="sk-lb-right">
                    <span className="sk-lb-badge">{student.badge}</span>
                    <strong className="sk-lb-xp">{student.points}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="sk-recognition-stack">
            {RECOGNITION_CARDS.map((card) => (
              <article key={card.title} className={`sk-recog-card sk-recog-${card.accent}`}>
                <div className="sk-card-img-wrap sk-recog-img-wrap">
                  <SmartImage src={card.image} alt={card.alt} className="sk-card-img" />
                </div>
                <div>
                  <h3>{card.title}</h3>
                  <p>{card.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
