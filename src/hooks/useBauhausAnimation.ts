'use client';

import { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsapConfig';

export function useBauhausAnimation() {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const ctx = gsap.context(() => {
      // 1. Hero Load Sequence
      const heroBadge = document.querySelectorAll('.gsap-hero-badge');
      const heroTitle = document.querySelectorAll('.gsap-hero-title');
      const heroText = document.querySelectorAll('.gsap-hero-text');
      const heroButtons = document.querySelectorAll('.gsap-hero-buttons');
      const heroArtwork = document.querySelectorAll('.gsap-hero-artwork');

      if (heroTitle.length) {
        const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

        if (heroBadge.length) tl.from(heroBadge, { y: -30, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' });
        tl.from(heroTitle, { y: 40, opacity: 0, duration: 0.7 }, '-=0.2');
        if (heroText.length) tl.from(heroText, { y: 30, opacity: 0, duration: 0.5 }, '-=0.3');
        if (heroButtons.length) tl.from(heroButtons, { y: 20, opacity: 0, duration: 0.5 }, '-=0.2');
        if (heroArtwork.length) tl.from(heroArtwork, { scale: 0.85, opacity: 0, duration: 0.8, ease: 'back.out(1.5)' }, '-=0.5');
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
            x: -40,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
          });
        }

        if (cards.length) {
          gsap.from(cards, {
            scrollTrigger: {
              trigger: section,
              start: 'top 80%',
            },
            y: 50,
            opacity: 0,
            duration: 0.6,
            stagger: 0.1,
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
          scale: 0.9,
          opacity: 0,
          duration: 0.5,
          stagger: 0.06,
          ease: 'back.out(1.4)',
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return { heroRef };
}
