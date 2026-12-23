import { useState } from 'react';
import { SmartImage } from './SmartImage';

const INITIAL_POSTS = [
  {
    id: 1,
    author: 'Aarav Sharma',
    grade: 'Class 11 · STEM Club',
    avatarBg: '#5546E8',
    initials: 'AS',
    badge: '🚀 Project Showcase',
    image: '/images/community/project-showcase.webp',
    alt: 'Students collaborating on a STEM project showcase',
    content:
      'Just built a solar-powered water purifier prototype for the Science Innovation Challenge! Excited to share our test results with everyone.',
    likes: 42,
    comments: 9,
  },
  {
    id: 2,
    author: 'Maya Lin',
    grade: 'Class 10 · Code Ninjas',
    avatarBg: '#13B8A6',
    initials: 'ML',
    badge: '🏆 Achievement Unlocked',
    image: '/images/community/coding-team.webp',
    alt: 'Students discussing coding solutions together',
    content:
      'Reached Top 5 in this week’s Coding Championship! Solving dynamic programming problems with friends made it so much fun.',
    likes: 67,
    comments: 14,
  },
  {
    id: 3,
    author: 'Rohan Verma',
    grade: 'Class 12 · Writers Guild',
    avatarBg: '#FF8066',
    initials: 'RV',
    badge: '✨ Creative Post',
    image: '/images/community/writers-club.webp',
    alt: 'Students working together on creative writing and ideas',
    content:
      'Published my first sci-fi short story in the Creative Writing arena. Would love feedback from fellow storytellers!',
    likes: 31,
    comments: 7,
  },
];

export function CommunitySection() {
  const [likedIds, setLikedIds] = useState<number[]>([]);

  const toggleLike = (id: number) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <section id="community" className="sk-section">
      <div className="sk-container">
        <div className="sk-section-header">
          <span className="sk-section-tag">Student Community</span>
          <h2>Your Ideas. Your Community. Your Space.</h2>
          <p>
            Share your projects, celebrate milestones, and collaborate with ambitious students
            across the country.
          </p>
        </div>

        <div className="sk-feed-grid">
          {INITIAL_POSTS.map((post) => {
            const isLiked = likedIds.includes(post.id);
            const likeCount = post.likes + (isLiked ? 1 : 0);

            return (
              <article key={post.id} className="sk-feed-card">
                <div className="sk-card-img-wrap sk-feed-img-wrap">
                  <SmartImage src={post.image} alt={post.alt} className="sk-card-img" />
                </div>

                <div className="sk-feed-content">
                  <div className="sk-feed-header">
                    <div className="sk-avatar" style={{ backgroundColor: post.avatarBg }}>
                      {post.initials}
                    </div>
                    <div>
                      <h4>{post.author}</h4>
                      <span>{post.grade}</span>
                    </div>
                  </div>

                  <span className="sk-feed-badge">{post.badge}</span>
                  <p className="sk-feed-body">{post.content}</p>

                  <div className="sk-feed-actions">
                    <button
                      type="button"
                      className={`sk-feed-btn ${isLiked ? 'liked' : ''}`}
                      onClick={() => toggleLike(post.id)}
                    >
                      <span aria-hidden="true">{isLiked ? '❤️' : '🤍'}</span> {likeCount} Likes
                    </button>
                    <span className="sk-feed-comments">💬 {post.comments} Comments</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
