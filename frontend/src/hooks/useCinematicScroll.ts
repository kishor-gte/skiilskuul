import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export function useCinematicScroll(containerRef: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let ctx: gsap.Context | null = null;
    let handleLoad: (() => void) | null = null;

    const initTimer = window.setTimeout(() => {
      // Initialize Lenis smooth scrolling synchronized with GSAP ScrollTrigger
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      lenis.on('scroll', ScrollTrigger.update);

      tick = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Full cinematic scroll experience
      mm.add('(min-width: 901px)', () => {
        // 1. Hero parallax & scale on scroll
        gsap.to('.sk-hero-bg-img', {
          scale: 1.12,
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.sk-hero-overlay-content', {
          y: -45,
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.sk-hero-floating-grid', {
          y: -80,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // 2. Section headings mask reveal & description fade
        gsap.utils.toArray<HTMLElement>('.sk-section-header').forEach((header) => {
          const heading = header.querySelector('h2');
          const desc = header.querySelector('p');

          if (heading) {
            gsap.from(heading, {
              y: 36,
              opacity: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
              duration: 0.8,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: header,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            });
          }

          if (desc) {
            gsap.from(desc, {
              y: 20,
              opacity: 0,
              duration: 0.7,
              delay: 0.12,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: header,
                start: 'top 84%',
                toggleActions: 'play none none reverse',
              },
            });
          }
        });

        // 3. Selective Pinned Section: How It Works timeline
        const timelineSteps = gsap.utils.toArray<HTMLElement>('#how-it-works .sk-timeline-step');
        if (timelineSteps.length > 0) {
          gsap.from(timelineSteps, {
            y: 50,
            opacity: 0,
            scale: 0.92,
            stagger: 0.25,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '#how-it-works',
              start: 'top 12%',
              end: '+=550',
              pin: true,
              scrub: 0.8,
              anticipatePin: 1,
            },
          });
        }

        // 4. Image clip-path & scale reveals across cards
        gsap.utils.toArray<HTMLElement>('.sk-card-img-wrap').forEach((wrap) => {
          const img = wrap.querySelector('img');
          if (!img) return;

          gsap.fromTo(
            wrap,
            { clipPath: 'inset(12% 0% 0% 0% round 12px)' },
            {
              clipPath: 'inset(0% 0% 0% 0% round 12px)',
              ease: 'power2.out',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 88%',
                end: 'top 55%',
                scrub: 0.6,
              },
            },
          );

          gsap.fromTo(
            img,
            { scale: 1.15 },
            {
              scale: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: wrap,
                start: 'top 88%',
                end: 'top 50%',
                scrub: 0.6,
              },
            },
          );
        });

        // 5. Staggered card entrances per grid
        const grids = [
          '.sk-modules-grid .sk-module-card',
          '.sk-comp-grid .sk-comp-card',
          '.sk-subjects-grid .sk-subject-card',
          '.sk-feed-grid .sk-feed-card',
          '.sk-why-grid .sk-why-card',
        ];

        grids.forEach((selector) => {
          const items = gsap.utils.toArray<HTMLElement>(selector);
          if (items.length === 0) return;
          gsap.from(items, {
            y: 36,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: items[0],
              start: 'top 86%',
              toggleActions: 'play none none reverse',
            },
          });
        });

        // 6. Final CTA scale-in
        gsap.from('.sk-cta-box', {
          scale: 0.93,
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.sk-cta-box',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        });
      });

      // Mobile & Tablet: Lightweight reveals without pinning
      mm.add('(max-width: 900px)', () => {
        gsap.utils.toArray<HTMLElement>('.sk-section-header').forEach((header) => {
          gsap.from(header, {
            y: 22,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 88%',
              toggleActions: 'play none none none',
            },
          });
        });
      });
      }, container);

      handleLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', handleLoad);
    }, 350);

    return () => {
      window.clearTimeout(initTimer);
      if (handleLoad) window.removeEventListener('load', handleLoad);
      ctx?.revert();
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, [containerRef]);
}
