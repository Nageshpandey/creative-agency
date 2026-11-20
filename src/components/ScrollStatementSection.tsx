'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography } from '@mui/material';

const WORDS = [
  'Researched',
  'Architected',
  'Engineered',
  'Tested',
  'Perfected',
] as const;

export default function ScrollStatementSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let rafId: number | null = null;

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => {
        rafId = null;
        const rect = section.getBoundingClientRect();
        const stickyH = window.innerHeight;
        const scrollable = rect.height - stickyH;
        if (scrollable <= 0) return;

        const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
        const pos = progress * (WORDS.length - 1);
        section.style.setProperty('--rw-pos', pos.toFixed(4));
        setActiveStep(Math.min(WORDS.length - 1, Math.round(pos)));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <Box
      ref={sectionRef}
      component="section"
      className="rw"
      sx={{
        '--rw-count': WORDS.length,
        '--rw-pos': 0,
        '--rw-orange': '#D02020',
        '--rw-dark': '#121212',
        '--rw-visible': 2,
        '--rw-lh': '1.2em',
        position: 'relative',
        width: '100%',
        backgroundColor: '#FAFAFA',
        height: 'calc(var(--rw-count) * 80vh)',
        borderTop: '4px solid #121212',
        borderBottom: '4px solid #121212',
        fontFamily: "'Space Grotesk', sans-serif",
      }}
    >
      <Box
        className="rw__sticky"
        sx={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 16px',
          overflow: 'hidden',
        }}
      >
        <Box
          className="rw__inner"
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: 'auto', md: 'auto auto auto' },
            gridTemplateAreas: {
              xs: "'first' 'wheel' 'second'",
              md: "'first wheel second'",
            },
            columnGap: { md: '0.35em' },
            rowGap: { xs: '8px', md: 0 },
            justifyItems: 'center',
            alignItems: 'center',
            textAlign: 'center',
            fontSize: { xs: 'clamp(2.1rem, 8.5vw, 3.6rem)', md: 'clamp(3.2rem, 5.4vw, 5.6rem)' },
            lineHeight: 1,
            textTransform: 'uppercase',
            letterSpacing: { xs: '-0.02em', md: '-0.03em' },
          }}
        >
          {/* 100% */}
          <Typography
            component="p"
            className="rw__text"
            sx={{
              gridArea: 'first',
              margin: 0,
              color: 'var(--rw-orange)',
              whiteSpace: 'nowrap',
              lineHeight: 1,
              fontWeight: 900,
              fontSize: 'inherit',
              fontFamily: 'inherit',
            }}
          >
            100%
          </Typography>

          {/* WHEEL CONTAINER */}
          <Box
            className="rw__wheel"
            aria-hidden="true"
            sx={{
              gridArea: 'wheel',
              position: 'relative',
              display: 'grid',
              justifyItems: 'center',
              height: {
                xs: 'calc(var(--rw-count) * var(--rw-lh))',
                md: 'calc((var(--rw-visible) * 2 + 1) * var(--rw-lh))',
              },
              padding: '0 0.5em',
              whiteSpace: 'nowrap',
            }}
          >
            {/* SIZER FOR COMPUTED WIDTH */}
            <Box
              className="rw__sizer"
              sx={{
                display: 'grid',
                visibility: 'hidden',
                height: 'var(--rw-lh)',
                lineHeight: 'var(--rw-lh)',
                alignSelf: 'start',
                mt: { md: 'calc(var(--rw-visible) * var(--rw-lh))' },
                '& span': {
                  gridArea: '1 / 1',
                  fontWeight: 900,
                  fontFamily: 'inherit',
                },
              }}
            >
              {WORDS.map((w) => (
                <span key={w}>{w}</span>
              ))}
            </Box>

            {/* FADED BACKGROUND LIST */}
            <Box
              className="rw__clip"
              sx={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                color: 'var(--rw-dark)',
                opacity: 0.12,
              }}
            >
              <Box
                component="ul"
                className="rw__list"
                sx={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  width: '100%',
                  textAlign: 'center',
                  position: 'absolute',
                  left: 0,
                  top: { xs: 0, md: 'calc(var(--rw-visible) * var(--rw-lh))' },
                  transform: {
                    xs: 'none',
                    md: 'translate3d(0, calc(var(--rw-pos) * var(--rw-lh) * -1), 0)',
                  },
                  willChange: 'transform',
                  '& li': {
                    margin: 0,
                    padding: 0,
                    height: 'var(--rw-lh)',
                    lineHeight: 'var(--rw-lh)',
                    fontWeight: 900,
                    fontFamily: 'inherit',
                  },
                }}
              >
                {WORDS.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </Box>
            </Box>

            {/* TILTED BOX / APERTURE WINDOW */}
            <Box
              className="rw__box"
              sx={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: {
                  xs: '-0.1em',
                  md: 'calc(var(--rw-visible) * var(--rw-lh) - 0.1em)',
                },
                height: 'calc(var(--rw-lh) + 0.2em)',
                backgroundColor: 'var(--rw-orange)',
                color: 'var(--rw-dark)',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                overflow: 'hidden',
                willChange: 'transform',
                transform: {
                  xs: 'translate3d(0, calc(var(--rw-pos) * var(--rw-lh)), 0) rotate(-2.5deg)',
                  md: 'rotate(-2.5deg)',
                },
              }}
            >
              <Box
                component="ul"
                className="rw__list"
                sx={{
                  listStyle: 'none',
                  margin: 0,
                  padding: 0,
                  width: '100%',
                  textAlign: 'center',
                  position: 'absolute',
                  left: 0,
                  top: '0.1em',
                  transform: 'translate3d(0, calc(var(--rw-pos) * var(--rw-lh) * -1), 0)',
                  willChange: 'transform',
                  '& li': {
                    margin: 0,
                    padding: 0,
                    height: 'var(--rw-lh)',
                    lineHeight: 'var(--rw-lh)',
                    fontWeight: 900,
                    fontFamily: 'inherit',
                    color: '#121212',
                  },
                }}
              >
                {WORDS.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </Box>
            </Box>
          </Box>

          {/* IN INDIA */}
          <Typography
            component="p"
            className="rw__text"
            sx={{
              gridArea: 'second',
              margin: 0,
              color: 'var(--rw-orange)',
              whiteSpace: 'nowrap',
              lineHeight: 1,
              fontWeight: 900,
              fontSize: 'inherit',
              fontFamily: 'inherit',
            }}
          >
            In India
          </Typography>
        </Box>

        {/* PROGRESS STEPPER DOTS */}
        <Box sx={{ mt: { xs: 3.5, md: 5 }, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
          {WORDS.map((w, i) => (
            <Box
              key={w}
              sx={{
                width: i === activeStep ? 30 : 10,
                height: 8,
                backgroundColor: i === activeStep ? '#D02020' : 'rgba(18, 18, 18, 0.2)',
                border: '1.5px solid #121212',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            />
          ))}
        </Box>

        {/* SUBTITLE */}
        <Typography
          variant="body2"
          sx={{
            mt: 2,
            fontWeight: 800,
            fontSize: { xs: '0.8rem', sm: '0.95rem', md: '1.05rem' },
            letterSpacing: { xs: '0.06em', sm: '0.12em' },
            color: '#121212',
            textTransform: 'uppercase',
            textAlign: 'center',
          }}
        >
          Handcrafted In-House • Zero Outsourcing • Global Engineering Standards
        </Typography>
      </Box>
    </Box>
  );
}
