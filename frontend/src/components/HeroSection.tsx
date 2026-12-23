import { AnimatePresence, motion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '../data/heroSlides';
import { SmartImage } from './SmartImage';

interface HeroSectionProps {
  onJoinClick: () => void;
  onExploreClick: () => void;
}

const AUTOPLAY_MS = 5000;

export function HeroSection({ onJoinClick, onExploreClick }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  }, [slideCount]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  }, [slideCount]);

  useEffect(() => {
    if (isPaused) return;
    const delay = activeSlide.durationMs ?? AUTOPLAY_MS;
    const timer = window.setTimeout(goNext, delay);
    return () => window.clearTimeout(timer);
  }, [isPaused, goNext, activeIndex, activeSlide.durationMs]);

  // Preload remaining hero slide images so slide transitions are instant
  useEffect(() => {
    HERO_SLIDES.slice(1).forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  const handleAction = (
    action: 'explore' | 'learning-hub' | 'competitions' | 'community' | 'leaderboard' | 'register',
  ) => {
    if (action === 'register') {
      onJoinClick();
      return;
    }
    if (action === 'explore') {
      onExploreClick();
      return;
    }
    const target = document.querySelector(`#${action}`);
    target?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) goNext();
      else goPrev();
    }
    touchStartX.current = null;
  };

  return (
    <section
      id="hero"
      className="sk-hero-full"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      aria-roledescription="carousel"
      aria-label="Skiilskuul Highlights"
    >
      {/* Full-screen Background Image with Instant Framer Motion Crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={`bg-${activeSlide.id}`}
          className="sk-hero-bg-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          {activeSlide.video ? (
            <video
              src={activeSlide.video}
              poster={activeSlide.image}
              autoPlay
              muted
              loop
              playsInline
              className="sk-hero-bg-img"
              aria-label={activeSlide.alt}
            />
          ) : (
            <SmartImage
              src={activeSlide.image}
              alt={activeSlide.alt}
              className="sk-hero-bg-img"
              eager
            />
          )}
          <div className="sk-hero-bg-overlay" aria-hidden="true" />
        </motion.div>
      </AnimatePresence>

      {/* Foreground Content */}
      <div className="sk-container sk-hero-full-inner">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeSlide.id}
            className="sk-hero-overlay-content"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="sk-hero-pill sk-hero-pill-glass">
              <span className="sk-pill-dot" />
              {activeSlide.badge}
            </div>

            <h1 className="sk-hero-title sk-hero-title-light">
              {activeSlide.titleStart}{' '}
              <span className="sk-text-gradient-light">{activeSlide.titleHighlight}</span>
            </h1>

            <p className="sk-hero-subtitle sk-hero-subtitle-light">{activeSlide.description}</p>

            <div className="sk-hero-ctas">
              <motion.button
                type="button"
                className="sk-btn sk-btn-primary sk-btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleAction(activeSlide.primaryCta.action)}
              >
                {activeSlide.primaryCta.label}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5 12H19M19 12L12 5M19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </motion.button>
              <motion.button
                type="button"
                className="sk-btn sk-btn-outline-white sk-btn-lg"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => handleAction(activeSlide.secondaryCta.action)}
              >
                {activeSlide.secondaryCta.label}
              </motion.button>
            </div>

            <div className="sk-hero-stats sk-hero-stats-light">
              <div className="sk-stat-item">
                <strong>50K+</strong>
                <span>Active Students</span>
              </div>
              <div className="sk-stat-divider" />
              <div className="sk-stat-item">
                <strong>120+</strong>
                <span>Live Competitions</span>
              </div>
              <div className="sk-stat-divider" />
              <div className="sk-stat-item">
                <strong>98%</strong>
                <span>Skill Growth</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Side Arrow Controls */}
      <button
        type="button"
        className="sk-carousel-arrow sk-carousel-arrow-left"
        onClick={goPrev}
        aria-label="Previous slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M15 18L9 12L15 6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <button
        type="button"
        className="sk-carousel-arrow sk-carousel-arrow-right"
        onClick={goNext}
        aria-label="Next slide"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M9 18L15 12L9 6"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Bottom Slide Indicator Dots */}
      <div className="sk-container sk-carousel-controls sk-carousel-controls-overlay">
        <div className="sk-carousel-dots" role="tablist" aria-label="Slide indicators">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Go to slide ${idx + 1}: ${slide.titleStart}`}
              className={`sk-carousel-dot ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
