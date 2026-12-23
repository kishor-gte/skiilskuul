import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Award,
  Bookmark,
  CheckCircle2,
  Film,
  Flag,
  FolderKanban,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  MoreHorizontal,
  Plus,
  Search,
  Send,
  Share2,
  Trash2,
  TrendingUp,
  UserPlus,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface SocialFeedPageProps {
  userName: string;
}

type FeedTab = 'For You' | 'Following' | 'School Updates' | 'Communities' | 'Trending' | 'Saved';
type ViewMode = 'feed' | 'reels' | 'gallery';

interface CommentItem {
  id: string;
  author: string;
  username: string;
  text: string;
  time: string;
  likes: number;
  isOwn?: boolean;
}

interface FeedPost {
  id: string;
  author: string;
  username: string;
  classAndSchool: string;
  verified: boolean;
  time: string;
  category: string;
  visibility: string;
  content: string;
  hashtags: string[];
  location?: string;
  image?: string;
  likes: number;
  liked: boolean;
  saved: boolean;
  shares: number;
  following: boolean;
  isOwn?: boolean;
  comments: CommentItem[];
}

const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post-1',
    author: 'Rahul Sharma',
    username: '@rahulsharma',
    classAndSchool: '11th Science • Delhi Public School',
    verified: true,
    time: '2h ago',
    category: 'Projects',
    visibility: 'Public',
    content:
      'Finally completed my first AI-powered science project! Excited to share my journey with the Skiilskuul community.',
    hashtags: ['#AI', '#Science', '#StudentProjects'],
    location: 'Bengaluru',
    image: '/images/community/project-showcase.webp',
    likes: 128,
    liked: false,
    saved: false,
    shares: 19,
    following: false,
    comments: [
      {
        id: 'c1',
        author: 'Ananya Patel',
        username: '@ananyapatel',
        text: 'This looks awesome Rahul! Would love to see the code.',
        time: '1h ago',
        likes: 6,
      },
    ],
  },
  {
    id: 'post-2',
    author: 'Maya Lin',
    username: '@mayalin',
    classAndSchool: '10th Standard • National Public School',
    verified: true,
    time: '5h ago',
    category: 'Achievements',
    visibility: 'Public',
    content:
      'Qualified for the National Coding Championship finals! Grateful to my study group for the late-night problem solving.',
    hashtags: ['#CodingChallenge', '#YoungCreators', '#Skiilskuul'],
    image: '/images/community/coding-team.webp',
    likes: 214,
    liked: true,
    saved: true,
    shares: 34,
    following: true,
    comments: [],
  },
  {
    id: 'post-3',
    author: 'Rohan Verma',
    username: '@rohanverma',
    classAndSchool: '12th Humanities • St. Xavier High',
    verified: false,
    time: '1d ago',
    category: 'Creativity',
    visibility: 'School Community',
    content:
      'Our Writers Guild just published the winter student anthology. Drop your thoughts if you love sci-fi!',
    hashtags: ['#CreativeWriting', '#StudentLife'],
    image: '/images/community/writers-club.webp',
    likes: 76,
    liked: false,
    saved: false,
    shares: 8,
    following: false,
    comments: [],
  },
];

const REELS = [
  {
    id: 'r1',
    creator: 'Aarav & Team',
    username: '@aarav_stem',
    caption: 'Behind the scenes of our inter-college robotics & sports fest!',
    audio: 'Original Audio • Campus Vibes',
    video: '/videos/inter-college-competition.mp4',
    poster: '/images/competitions/coding-championship.webp',
    views: '4.2K',
    likes: 340,
  },
  {
    id: 'r2',
    creator: 'Class 12 Lab',
    username: '@dps_innovators',
    caption: '60-second classroom prototype demo — solar water purifier.',
    audio: 'Original Audio • Science Lab',
    video: '/videos/slide-1.mp4',
    poster: '/images/hero/students-collaborating.webp',
    views: '2.9K',
    likes: 215,
  },
];

const SUGGESTED_STUDENTS = [
  { name: 'Ananya Patel', school: 'DPS Bengaluru • Class 12', following: false },
  { name: 'Kabir Mehta', school: 'NPS Indiranagar • Class 11', following: false },
  { name: 'Zoya Khan', school: 'Bishop Cotton • Class 10', following: false },
];

const TRENDING_HASHTAGS = [
  '#ScienceInnovation',
  '#CodingChallenge',
  '#YoungCreators',
  '#StudentLife',
  '#FutureEngineers',
];

function ReelPlayer({
  reel,
}: {
  reel: (typeof REELS)[number];
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [muted, setMuted] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void el.play().catch(() => {});
        } else {
          el.pause();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="sf-reel-card">
      <div className="sf-reel-video-wrap">
        <video
          ref={videoRef}
          src={reel.video}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload="metadata"
          className="sf-reel-video"
        />
        <button
          type="button"
          className="sf-reel-mute"
          onClick={() => setMuted((m) => !m)}
          aria-label={muted ? 'Unmute reel' : 'Mute reel'}
        >
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
      <div className="sf-reel-info">
        <strong>{reel.creator}</strong>
        <small>{reel.username} • {reel.views} views</small>
        <p>{reel.caption}</p>
        <div className="sf-reel-actions">
          <button
            type="button"
            className={`sf-action-btn ${liked ? 'liked' : ''}`}
            onClick={() => setLiked((l) => !l)}
          >
            <Heart size={15} /> {reel.likes + (liked ? 1 : 0)}
          </button>
          <span className="sf-audio-tag">{reel.audio}</span>
        </div>
      </div>
    </article>
  );
}

export function SocialFeedPage({ userName }: SocialFeedPageProps) {
  const [activeTab, setActiveTab] = useState<FeedTab>('For You');
  const [viewMode, setViewMode] = useState<ViewMode>('feed');
  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [composerOpen, setComposerOpen] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [newCategory, setNewCategory] = useState('Education');
  const [newVisibility, setNewVisibility] = useState('Public');
  const [newHashtags, setNewHashtags] = useState('#Skiilskuul #Learning');
  const [newImage, setNewImage] = useState<string | undefined>(undefined);
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');
  const [suggested, setSuggested] = useState(SUGGESTED_STUDENTS);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 3000);
  };

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) {
      notify('Please write something before publishing.');
      return;
    }
    const tags = newHashtags
      .split(/\s+/)
      .map((t) => (t.startsWith('#') ? t : `#${t}`))
      .filter((t) => t.length > 1);

    const created: FeedPost = {
      id: `post-${Date.now()}`,
      author: userName || 'Aasif Khan',
      username: `@${(userName || 'aasifkhan').toLowerCase().replace(/\s+/g, '')}`,
      classAndSchool: '12th Science • Delhi Public School',
      verified: true,
      time: 'Just now',
      category: newCategory,
      visibility: newVisibility,
      content: newContent.trim(),
      hashtags: tags,
      image: newImage,
      likes: 0,
      liked: false,
      saved: false,
      shares: 0,
      following: false,
      isOwn: true,
      comments: [],
    };
    setPosts((prev) => [created, ...prev]);
    setNewContent('');
    setNewImage(undefined);
    setComposerOpen(false);
    notify('Post published to Social Feed!');
  };

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, liked: !p.liked, likes: p.likes + (p.liked ? -1 : 1) } : p,
      ),
    );
  };

  const toggleSave = (id: string) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p)));
    notify('Updated Saved Posts');
  };

  const toggleFollow = (id: string) => {
    setPosts((prev) => prev.map((p) => (p.id === id ? { ...p, following: !p.following } : p)));
  };

  const handleDeletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
    notify('Post deleted.');
  };

  const handleAddComment = (e: FormEvent, postId: string) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  author: userName || 'Aasif Khan',
                  username: '@aasifkhan',
                  text: commentText.trim(),
                  time: 'Just now',
                  likes: 0,
                  isOwn: true,
                },
              ],
            }
          : p,
      ),
    );
    setCommentText('');
  };

  const filteredPosts = posts.filter((p) => {
    if (activeTab === 'Following' && !p.following) return false;
    if (activeTab === 'Saved' && !p.saved) return false;
    if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        p.content.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q) ||
        p.hashtags.some((h) => h.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const activeCommentPost = posts.find((p) => p.id === activeCommentPostId);

  return (
    <div className="sf-page">
      {toast && <div className="sd-toast">{toast}</div>}

      {/* Feed Header */}
      <div className="sf-header">
        <div>
          <h1>Social Feed</h1>
          <p>Discover, share and connect with young achievers.</p>
        </div>
        <div className="sf-header-actions">
          <div className="sf-search-pill">
            <Search size={15} />
            <input
              type="search"
              placeholder="Search posts, students, #tags..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button type="button" className="sd-btn-teal" onClick={() => setComposerOpen(true)}>
            <Plus size={16} /> Create Post
          </button>
        </div>
      </div>

      {/* Feed Tabs + View Mode */}
      <div className="sf-tabs-bar">
        <div className="sf-tabs-list" role="tablist">
          {(['For You', 'Following', 'School Updates', 'Communities', 'Trending', 'Saved'] as FeedTab[]).map(
            (tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab && viewMode === 'feed'}
                className={`sf-tab ${activeTab === tab && viewMode === 'feed' ? 'active' : ''}`}
                onClick={() => {
                  setActiveTab(tab);
                  setViewMode('feed');
                }}
              >
                {tab}
              </button>
            ),
          )}
        </div>

        <div className="sf-mode-switch">
          <button
            type="button"
            className={`sf-mode-btn ${viewMode === 'reels' ? 'active' : ''}`}
            onClick={() => setViewMode(viewMode === 'reels' ? 'feed' : 'reels')}
          >
            <Film size={15} /> Reels
          </button>
          <button
            type="button"
            className={`sf-mode-btn ${viewMode === 'gallery' ? 'active' : ''}`}
            onClick={() => setViewMode(viewMode === 'gallery' ? 'feed' : 'gallery')}
          >
            <ImageIcon size={15} /> Media Gallery
          </button>
        </div>
      </div>

      {/* Main 2-Column Layout */}
      <div className="sf-grid">
        <div className="sf-main-col">
          {/* Post Composer Bar */}
          <section className="sf-composer-card">
            <div className="sf-composer-top">
              <div className="sd-avatar">{(userName || 'AK').slice(0, 2).toUpperCase()}</div>
              <button
                type="button"
                className="sf-composer-trigger"
                onClick={() => setComposerOpen(true)}
              >
                What&apos;s happening in your learning journey?
              </button>
            </div>
            <div className="sf-composer-actions">
              <button type="button" onClick={() => setComposerOpen(true)}>
                <ImageIcon size={15} /> Add Photo
              </button>
              <button type="button" onClick={() => setComposerOpen(true)}>
                <Video size={15} /> Add Video
              </button>
              <button type="button" onClick={() => setViewMode('reels')}>
                <Film size={15} /> Reels
              </button>
              <button
                type="button"
                onClick={() => {
                  setNewCategory('Projects');
                  setComposerOpen(true);
                }}
              >
                <FolderKanban size={15} /> Add Project
              </button>
              <button
                type="button"
                onClick={() => {
                  setNewCategory('Achievements');
                  setComposerOpen(true);
                }}
              >
                <Award size={15} /> Add Achievement
              </button>
            </div>
          </section>

          {/* Category Filter */}
          {viewMode === 'feed' && (
            <div className="sf-filter-row">
              {['All', 'Education', 'Technology', 'Science', 'Achievements', 'Projects', 'Creativity'].map(
                (cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`sd-tag-btn ${categoryFilter === cat ? 'active' : ''}`}
                    onClick={() => setCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ),
              )}
            </div>
          )}

          {/* Reels View */}
          {viewMode === 'reels' && (
            <section className="sf-reels-grid" aria-label="Student Reels">
              {REELS.map((reel) => (
                <ReelPlayer key={reel.id} reel={reel} />
              ))}
            </section>
          )}

          {/* Media Gallery View */}
          {viewMode === 'gallery' && (
            <section className="sf-gallery-grid" aria-label="Media Gallery">
              {posts
                .filter((p) => p.image)
                .map((p) => (
                  <article key={p.id} className="sf-gallery-item">
                    <img src={p.image} alt={p.content} loading="lazy" />
                    <div className="sf-gallery-caption">
                      <strong>{p.author}</strong>
                      <small>{p.category}</small>
                    </div>
                  </article>
                ))}
            </section>
          )}

          {/* Posts Feed */}
          {viewMode === 'feed' && (
            <div className="sd-stack">
              {filteredPosts.length === 0 ? (
                <div className="sd-panel" style={{ textAlign: 'center', padding: '36px' }}>
                  <p style={{ color: '#5b7370' }}>No posts match this filter yet.</p>
                </div>
              ) : (
                filteredPosts.map((post) => (
                  <article key={post.id} className="sf-post-card">
                    <div className="sf-post-header">
                      <div className="sf-post-author">
                        <div className="sd-avatar">{post.author.slice(0, 2).toUpperCase()}</div>
                        <div>
                          <div className="sf-author-name">
                            <strong>{post.author}</strong>
                            {post.verified && <CheckCircle2 size={14} color="#14b8a6" />}
                            <span>{post.username}</span>
                          </div>
                          <small>
                            {post.classAndSchool} • {post.time}
                            {post.location ? ` • ${post.location}` : ''}
                          </small>
                        </div>
                      </div>
                      <div className="sf-post-header-right">
                        {!post.isOwn && (
                          <button
                            type="button"
                            className={`sd-tag-btn ${post.following ? 'active' : ''}`}
                            onClick={() => toggleFollow(post.id)}
                          >
                            {post.following ? 'Following' : 'Follow'}
                          </button>
                        )}
                        {post.isOwn ? (
                          <button
                            type="button"
                            className="sd-icon-del"
                            onClick={() => handleDeletePost(post.id)}
                            aria-label="Delete post"
                          >
                            <Trash2 size={16} />
                          </button>
                        ) : (
                          <button
                            type="button"
                            className="sd-icon-del"
                            onClick={() => notify('Post reported for moderation review.')}
                            aria-label="Report post"
                          >
                            <MoreHorizontal size={16} />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="sf-post-body">{post.content}</p>
                    <div className="sf-post-tags">
                      <span className="sd-pill-teal">{post.category}</span>
                      {post.hashtags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
                          className="sf-hashtag-link"
                          onClick={() => setSearch(tag)}
                        >
                          {tag}
                        </button>
                      ))}
                    </div>

                    {post.image && (
                      <div className="sf-post-media">
                        <img src={post.image} alt={post.content} loading="lazy" />
                      </div>
                    )}

                    <div className="sf-post-actions">
                      <button
                        type="button"
                        className={`sf-action-btn ${post.liked ? 'liked' : ''}`}
                        onClick={() => toggleLike(post.id)}
                      >
                        <Heart size={16} /> {post.likes}
                      </button>
                      <button
                        type="button"
                        className="sf-action-btn"
                        onClick={() => setActiveCommentPostId(post.id)}
                      >
                        <MessageCircle size={16} /> {post.comments.length}
                      </button>
                      <button
                        type="button"
                        className="sf-action-btn"
                        onClick={() => notify('Post link copied to share!')}
                      >
                        <Share2 size={16} /> {post.shares}
                      </button>
                      <button
                        type="button"
                        className={`sf-action-btn ${post.saved ? 'saved' : ''}`}
                        onClick={() => toggleSave(post.id)}
                      >
                        <Bookmark size={16} /> {post.saved ? 'Saved' : 'Save'}
                      </button>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}
        </div>

        {/* Right Discovery Sidebar */}
        <aside className="sf-right-col" aria-label="Discovery Widgets">
          <section className="sd-panel">
            <div className="sd-panel-title">Suggested Students</div>
            <div className="sd-stack">
              {suggested.map((st, idx) => (
                <div key={st.name} className="sd-list-row">
                  <div>
                    <strong>{st.name}</strong>
                    <small>{st.school}</small>
                  </div>
                  <button
                    type="button"
                    className={`sd-tag-btn ${st.following ? 'active' : ''}`}
                    onClick={() =>
                      setSuggested((prev) =>
                        prev.map((item, i) =>
                          i === idx ? { ...item, following: !item.following } : item,
                        ),
                      )
                    }
                  >
                    <UserPlus size={12} /> {st.following ? 'Following' : 'Follow'}
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">
              <span><TrendingUp size={16} /> Trending Hashtags</span>
            </div>
            <div className="sf-post-tags">
              {TRENDING_HASHTAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className="sd-tag-btn"
                  onClick={() => setSearch(tag)}
                >
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className="sd-panel">
            <div className="sd-panel-title">Upcoming Competitions</div>
            <div className="sd-stack">
              <div className="sd-list-row">
                <div>
                  <strong>Coding Championship</strong>
                  <small>Deadline: Dec 30</small>
                </div>
                <span className="sd-pill-gold">Open</span>
              </div>
              <div className="sd-list-row">
                <div>
                  <strong>Science Innovation</strong>
                  <small>Deadline: Jan 05</small>
                </div>
                <span className="sd-pill-teal">Live</span>
              </div>
            </div>
          </section>
        </aside>
      </div>

      {/* Create Post Modal */}
      {composerOpen && (
        <div className="modal-backdrop" onClick={() => setComposerOpen(false)}>
          <form
            className="modal-card sd-edit-modal"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handlePublish}
          >
            <h3>Create Post</h3>
            <div className="field">
              <label htmlFor="post-desc">What&apos;s happening in your learning journey?</label>
              <textarea
                id="post-desc"
                rows={3}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Share a project, milestone, or question..."
                required
              />
            </div>
            <div className="sf-modal-row">
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="post-cat">Category</label>
                <select
                  id="post-cat"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                >
                  {['Education', 'Technology', 'Science', 'Achievements', 'Projects', 'Sports', 'Creativity', 'General'].map(
                    (c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ),
                  )}
                </select>
              </div>
              <div className="field" style={{ flex: 1 }}>
                <label htmlFor="post-vis">Visibility</label>
                <select
                  id="post-vis"
                  value={newVisibility}
                  onChange={(e) => setNewVisibility(e.target.value)}
                >
                  <option value="Public">Public</option>
                  <option value="Followers">Followers</option>
                  <option value="School Community">School Community</option>
                  <option value="Private">Private</option>
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor="post-tags">Hashtags</label>
              <input
                id="post-tags"
                type="text"
                value={newHashtags}
                onChange={(e) => setNewHashtags(e.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="post-img">Upload Photo (optional)</label>
              <input
                id="post-img"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setNewImage(URL.createObjectURL(file));
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '14px' }}>
              <button type="button" className="sd-quick-btn" onClick={() => setComposerOpen(false)}>
                Cancel
              </button>
              <button type="submit" className="sd-btn-teal">
                Publish Post
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Comments Modal */}
      {activeCommentPost && (
        <div className="modal-backdrop" onClick={() => setActiveCommentPostId(null)}>
          <div className="modal-card sd-edit-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Comments ({activeCommentPost.comments.length})</h3>
            <div className="sd-stack" style={{ maxHeight: '240px', overflowY: 'auto', marginBottom: '14px' }}>
              {activeCommentPost.comments.length === 0 ? (
                <p style={{ fontSize: '0.86rem', color: '#5b7370' }}>Be the first to comment!</p>
              ) : (
                activeCommentPost.comments.map((c) => (
                  <div key={c.id} className="sd-list-row">
                    <div>
                      <strong>{c.author} <small>{c.username} • {c.time}</small></strong>
                      <p style={{ fontSize: '0.84rem', marginTop: '3px' }}>{c.text}</p>
                    </div>
                    <button
                      type="button"
                      className="sd-icon-del"
                      onClick={() => notify('Comment reported.')}
                      aria-label="Report comment"
                    >
                      <Flag size={13} />
                    </button>
                  </div>
                ))
              )}
            </div>
            <form onSubmit={(e) => handleAddComment(e, activeCommentPost.id)} className="sd-inline-form">
              <input
                type="text"
                placeholder="Write a comment..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
              />
              <button type="submit" className="sd-btn-teal">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
