'use client';

import { useEffect, useRef } from 'react';

export function useBauhausAnimation() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.innerWidth < 768) return; // Skip on mobile for 0ms blocking, zero unused JS, and maximum LCP speed

    let ctx: any = null;
    let cancelled = false;

    // Defer animation initialization until after browser has painted and main thread is idle
    const timer = setTimeout(async () => {
      if (cancelled) return;
      try {
        const { gsap } = await import('@/lib/gsapConfig');
        if (cancelled) return;

        ctx = gsap.context(() => {
          const heroTitle = document.querySelectorAll('.gsap-hero-title');

          if (heroTitle.length) {
            const heroBadge = document.querySelectorAll('.gsap-hero-badge');
            const heroText = document.querySelectorAll('.gsap-hero-text');
            const heroButtons = document.querySelectorAll('.gsap-hero-buttons');
            const heroArtwork = document.querySelectorAll('.gsap-hero-artwork');

            const tl = gsap.timeline({ defaults: { ease: 'power2.out', force3D: true } });

            if (heroBadge.length) tl.from(heroBadge, { y: -15, opacity: 0, duration: 0.35, ease: 'back.out(1.5)' });
            tl.from(heroTitle, { y: 15, duration: 0.4 }, '-=0.2');
            if (heroText.length) tl.from(heroText, { y: 12, opacity: 0, duration: 0.35 }, '-=0.2');
            if (heroButtons.length) tl.from(heroButtons, { y: 12, opacity: 0, duration: 0.35 }, '-=0.2');
            if (heroArtwork.length) tl.from(heroArtwork, { scale: 0.92, opacity: 0, duration: 0.5, ease: 'back.out(1.5)' }, '-=0.2');
          }

          // 2. ScrollTrigger Staggered Card Reveals
          const scrollSections = document.querySelectorAll('[data-gsap-section]');
          scrollSections.forEach((section) => {
            const cards = section.querySelectorAll('[data-gsap-card]');
            const title = section.querySelector('[data-gsap-title]');

            if (title) {
              gsap.from(title, {
                scrollTrigger: {
                  trigger: section,
                  start: 'top 85%',
                },
                x: -30,
                opacity: 0,
                duration: 0.5,
                force3D: true,
                ease: 'power2.out',
              });
            }

            if (cards.length) {
              gsap.from(cards, {
                scrollTrigger: {
                  trigger: section,
                  start: 'top 80%',
                },
                y: 40,
                opacity: 0,
                duration: 0.5,
                stagger: 0.08,
                force3D: true,
                ease: 'power2.out',
              });
            }
          });

          // 3. Expertise Blocks Asymmetric Reveal
          const expBlocks = document.querySelectorAll('[data-gsap-block]');
          if (expBlocks.length) {
            gsap.from(expBlocks, {
              scrollTrigger: {
                trigger: expBlocks[0].parentElement,
                start: 'top 85%',
              },
              scale: 0.92,
              opacity: 0,
              duration: 0.45,
              stagger: 0.05,
              force3D: true,
              ease: 'back.out(1.4)',
            });
          }
        }, heroRef);
      } catch (err) {
        console.error('Failed to load GSAP:', err);
      }
    }, 250);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return { heroRef };
}
