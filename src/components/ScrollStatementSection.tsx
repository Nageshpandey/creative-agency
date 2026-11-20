'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Box, Typography, Container } from '@mui/material';

const WORDS = [
  'RESEARCHED',
  'ARCHITECTED',
  'ENGINEERED',
  'TESTED',
  'PERFECTED',
] as const;

export default function ScrollStatementSection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const scrollableDist = rect.height - window.innerHeight;
      if (scrollableDist <= 0) return;

      const progress = Math.max(0, Math.min(1, -rect.top / scrollableDist));
      const nextIndex = Math.min(
        WORDS.length - 1,
        Math.floor(progress * WORDS.length)
      );
      setActiveIndex(nextIndex);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Box
      ref={containerRef}
      component="section"
      sx={{
        position: 'relative',
        height: { xs: '200vh', md: '250vh' },
        backgroundColor: '#FAFAFA',
        borderTop: '4px solid #121212',
        borderBottom: '4px solid #121212',
      }}
    >
      {/* PINNED STICKY VIEWPORT */}
      <Box
        sx={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          backgroundColor: '#FAFAFA',
        }}
      >
        {/* FAINT GHOST WATERMARK WORD STACK THAT SHIFTS ON SCROLL */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: '100%',
            textAlign: 'center',
            pointerEvents: 'none',
            userSelect: 'none',
            zIndex: 1,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: {
                xs: `translateY(calc((${2 - activeIndex}) * 58px))`,
                sm: `translateY(calc((${2 - activeIndex}) * 80px))`,
                md: `translateY(calc((${2 - activeIndex}) * 104px))`,
              },
            }}
          >
            {WORDS.map((word, i) => {
              const isCurrent = i === activeIndex;
              return (
                <Typography
                  key={word}
                  component="div"
                  sx={{
                    height: { xs: '58px', sm: '80px', md: '104px' },
                    lineHeight: { xs: '58px', sm: '80px', md: '104px' },
                    fontWeight: 900,
                    fontSize: { xs: '2.1rem', sm: '3.4rem', md: '4.8rem', lg: '5.8rem' },
                    color: isCurrent ? 'transparent' : 'rgba(18, 18, 18, 0.12)',
                    letterSpacing: { xs: '0.04em', md: '0.08em' },
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    transition: 'color 0.35s ease',
                  }}
                >
                  {word}
                </Typography>
              );
            })}
          </Box>
        </Box>

        {/* FOREGROUND STATEMENT: 100% [ACTIVE WORD TAPE] IN INDIA */}
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 5, textAlign: 'center', px: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'inline-flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: { xs: 1.2, sm: 2, md: 2.8 },
            }}
          >
            <Typography
              component="span"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '2.1rem', sm: '3.4rem', md: '4.6rem', lg: '5.4rem' },
                color: '#D02020',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              100%
            </Typography>

            {/* TILTED BAUHAUS RED TAPE BADGE */}
            <Box
              component="span"
              sx={{
                display: 'inline-block',
                backgroundColor: '#D02020',
                color: '#121212',
                px: { xs: 2.2, sm: 3.5, md: 4.8 },
                py: { xs: 0.6, sm: 1.1, md: 1.5 },
                transform: { xs: 'rotate(-2deg)', md: 'rotate(-2.5deg)' },
                boxShadow: '5px 5px 0px #121212',
                border: '3px solid #121212',
                minWidth: { xs: '190px', sm: '290px', md: '380px' },
                textAlign: 'center',
                transition: 'transform 0.25s ease',
              }}
            >
              <Typography
                component="span"
                key={WORDS[activeIndex]}
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '1.8rem', sm: '2.9rem', md: '4.2rem', lg: '4.9rem' },
                  letterSpacing: '0.02em',
                  lineHeight: 1,
                  display: 'block',
                  color: '#121212',
                  animation: 'popIn 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  '@keyframes popIn': {
                    from: { opacity: 0, transform: 'scale(0.94)' },
                    to: { opacity: 1, transform: 'scale(1)' },
                  },
                }}
              >
                {WORDS[activeIndex]}
              </Typography>
            </Box>

            <Typography
              component="span"
              sx={{
                fontWeight: 900,
                fontSize: { xs: '2.1rem', sm: '3.4rem', md: '4.6rem', lg: '5.4rem' },
                color: '#D02020',
                letterSpacing: '-0.02em',
                lineHeight: 1,
              }}
            >
              IN INDIA
            </Typography>
          </Box>

          {/* PROGRESS STEPPER DOTS */}
          <Box sx={{ mt: { xs: 3.5, md: 5 }, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1.5 }}>
            {WORDS.map((w, i) => (
              <Box
                key={w}
                sx={{
                  width: i === activeIndex ? 32 : 10,
                  height: 8,
                  backgroundColor: i === activeIndex ? '#D02020' : 'rgba(18, 18, 18, 0.2)',
                  border: '1.5px solid #121212',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              />
            ))}
          </Box>

          <Typography
            variant="body2"
            sx={{
              mt: 2,
              fontWeight: 800,
              fontSize: { xs: '0.8rem', sm: '0.95rem', md: '1.05rem' },
              letterSpacing: { xs: '0.06em', sm: '0.12em' },
              color: '#121212',
              textTransform: 'uppercase',
            }}
          >
            Handcrafted In-House • Zero Outsourcing • World-Class Standards
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}
