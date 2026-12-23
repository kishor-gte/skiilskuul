import { useRef } from 'react';
import { CommunitySection } from '../components/CommunitySection';
import { ExplorePlatform } from '../components/ExplorePlatform';
import { FinalCta } from '../components/FinalCta';
import { HeroSection } from '../components/HeroSection';
import { LeaderboardSection } from '../components/LeaderboardSection';
import { LearningHubSection } from '../components/LearningHubSection';
import { useCinematicScroll } from '../hooks/useCinematicScroll';

interface HomePageProps {
  onNavigateSignIn: () => void;
  onNavigateRegister: () => void;
}

export function HomePage({ onNavigateSignIn: _onNavigateSignIn, onNavigateRegister }: HomePageProps) {
  const homeRef = useRef<HTMLDivElement>(null);
  useCinematicScroll(homeRef);

  const scrollToExplore = () => {
    document.querySelector('#explore')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div ref={homeRef} className="sk-home">
      <HeroSection onJoinClick={onNavigateRegister} onExploreClick={scrollToExplore} />
      <ExplorePlatform onSelectModule={onNavigateRegister} />
      <LearningHubSection onExploreHub={onNavigateRegister} />
      <CommunitySection />
      <LeaderboardSection />
      <FinalCta onJoinClick={onNavigateRegister} onExploreClick={scrollToExplore} />
    </div>
  );
}
