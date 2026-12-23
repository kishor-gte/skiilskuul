export interface FloatingCard {
  icon: string;
  title: string;
  subtitle: string;
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}

export interface HeroSlide {
  id: string;
  badge: string;
  titleStart: string;
  titleHighlight: string;
  description: string;
  primaryCta: {
    label: string;
    action: 'explore' | 'learning-hub' | 'competitions' | 'community' | 'register';
  };
  secondaryCta: {
    label: string;
    action: 'register' | 'learning-hub' | 'leaderboard' | 'explore';
  };
  image: string;
  video?: string;
  durationMs?: number;
  alt: string;
  floatingCards: FloatingCard[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'discover-talent',
    badge: 'Modern Classroom Experience',
    titleStart: 'Learn Together.',
    titleHighlight: 'Grow Together.',
    description:
      'Step into an interactive classroom built for Classes 9th–12th. Master subjects, collaborate with peers, and unlock your true potential.',
    primaryCta: { label: 'Explore Now', action: 'explore' },
    secondaryCta: { label: 'Join Skiilskuul', action: 'register' },
    image: '/images/hero/students-collaborating.webp',
    video: '/videos/slide-1.mp4',
    alt: 'Students learning and collaborating in a modern classroom',
    floatingCards: [
      { icon: '🏆', title: 'Competition Winner', subtitle: 'Coding Championship', position: 'top-left' },
      { icon: '🚀', title: 'New Achievement', subtitle: 'Logic Master', position: 'top-right' },
      { icon: '📚', title: 'Learning Progress', subtitle: '88% Completed', position: 'bottom-left' },
      { icon: '⭐', title: 'Top Performer', subtitle: 'Class 11 · Rank #3', position: 'bottom-right' },
    ],
  },
  {
    id: 'learn-beyond',
    badge: 'Learning Made Exciting',
    titleStart: 'Learning Today.',
    titleHighlight: 'Leading Tomorrow.',
    description:
      'Explore new subjects, develop practical knowledge and discover exciting ways to learn beyond traditional classrooms.',
    primaryCta: { label: 'Explore Learning Hub', action: 'learning-hub' },
    secondaryCta: { label: 'Start Learning', action: 'register' },
    image: '/images/hero/slide-2-learning.webp',
    alt: 'Students studying together with books, laptops and educational materials',
    floatingCards: [
      { icon: '📚', title: 'New Learning Path', subtitle: 'STEM & Logic', position: 'top-left' },
      { icon: '💡', title: 'Knowledge Explorer', subtitle: '24 Concepts Mastered', position: 'top-right' },
      { icon: '🎯', title: 'Learning Goals', subtitle: 'Weekly Streak: 7d', position: 'bottom-left' },
      { icon: '⭐', title: 'Skill Builder', subtitle: 'Level 4 Unlocked', position: 'bottom-right' },
    ],
  },
  {
    id: 'compete-win',
    badge: 'Your Talent. Your Competition.',
    titleStart: 'Challenge Yourself.',
    titleHighlight: 'Become a Champion.',
    description:
      'Participate in exciting competitions, solve challenges and showcase your abilities to the world.',
    primaryCta: { label: 'Explore Competitions', action: 'competitions' },
    secondaryCta: { label: 'View Leaderboard', action: 'leaderboard' },
    image: '/images/hero/slide-3-compete.webp',
    alt: 'Students participating in a science or coding competition',
    floatingCards: [
      { icon: '🏆', title: 'Competition Winner', subtitle: 'Science Arena', position: 'top-left' },
      { icon: '🥇', title: 'First Position', subtitle: 'National Qualifier', position: 'top-right' },
      { icon: '⚡', title: 'Challenge Completed', subtitle: 'Speed Round #12', position: 'bottom-left' },
      { icon: '🎯', title: 'New Challenge', subtitle: 'Quiz Battle Live', position: 'bottom-right' },
    ],
  },
  {
    id: 'inter-college-arena',
    badge: 'Inter-College Championship',
    titleStart: 'Inter-College Arena.',
    titleHighlight: 'Compete at the Top.',
    description:
      'Experience live inter-college hackathons, science fairs, and team battles where top students showcase their talent.',
    primaryCta: { label: 'Explore Competitions', action: 'competitions' },
    secondaryCta: { label: 'Join Skiilskuul', action: 'register' },
    image: '/images/hero/slide-3-compete.webp',
    video: '/videos/inter-college-competition.mp4',
    durationMs: 15000,
    alt: 'Students competing in an inter-college competition',
    floatingCards: [],
  },
  {
    id: 'build-skills',
    badge: 'Skills for Your Future',
    titleStart: 'Create Skills.',
    titleHighlight: 'Build Confidence.',
    description:
      'Discover your interests, develop real-world skills and turn your ideas into meaningful projects.',
    primaryCta: { label: 'Explore Skills', action: 'explore' },
    secondaryCta: { label: 'Get Started', action: 'register' },
    image: '/images/hero/slide-4-skills.webp',
    alt: 'Students working on creative technology projects, robotics or coding',
    floatingCards: [
      { icon: '🚀', title: 'Project Completed', subtitle: 'Solar Purifier v2', position: 'top-left' },
      { icon: '💻', title: 'Coding Explorer', subtitle: 'Python & Web', position: 'top-right' },
      { icon: '💡', title: 'Creative Mind', subtitle: 'Design Thinking', position: 'bottom-left' },
      { icon: '⭐', title: 'New Skill Unlocked', subtitle: 'Robotics Basics', position: 'bottom-right' },
    ],
  },
  {
    id: 'join-community',
    badge: 'Together We Grow',
    titleStart: 'Connect. Share.',
    titleHighlight: 'Inspire.',
    description:
      'Meet talented students, share your achievements, exchange ideas and become part of a growing student community.',
    primaryCta: { label: 'Explore Community', action: 'community' },
    secondaryCta: { label: 'Join Now', action: 'register' },
    image: '/images/hero/slide-5-community.webp',
    alt: 'Diverse group of Indian school students interacting and collaborating',
    floatingCards: [
      { icon: '👥', title: 'New Connections', subtitle: '18 Peers Joined', position: 'top-left' },
      { icon: '❤️', title: 'Community Member', subtitle: 'STEM & Writers', position: 'top-right' },
      { icon: '🌟', title: 'Student Creator', subtitle: 'Featured Project', position: 'bottom-left' },
      { icon: '🎉', title: 'Achievement Shared', subtitle: '42 Likes Today', position: 'bottom-right' },
    ],
  },
];
