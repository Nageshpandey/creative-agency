'use client';

import React from 'react';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

export default function AboutPage() {
  const { heroRef } = useBauhausAnimation();

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 8, textAlign: 'center', maxWidth: '840px', mx: 'auto' }} data-gsap-section>
            <Box
              className="gsap-hero-badge"
              sx={{
                display: 'inline-block',
                backgroundColor: '#D02020',
                color: '#ffffff',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                px: 2,
                py: 0.8,
                mb: 3,
                fontWeight: 900,
              }}
            >
              ABOUT CODE MINERALS
            </Box>
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3 }}>
              WE TURN COMPLEX IDEAS INTO PRACTICAL DIGITAL PRODUCTS.
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', lineHeight: 1.7 }}>
              Code Minerals is a modern software development and AI solutions studio focused on building scalable digital products and solving real business problems. We bring together strategy, product design, engineering, AI, automation, and modern technology.
            </Typography>
          </Box>

          {/* Approach Banner */}
          <Box
            className="gsap-hero-artwork"
            sx={{
              backgroundColor: '#121212',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '10px 10px 0px #121212',
              p: { xs: 3, md: 5 },
              mb: 8,
            }}
          >
            <Typography variant="subtitle1" sx={{ color: '#F0C020', fontWeight: 900, mb: 3, letterSpacing: '0.15em', textAlign: 'center' }}>
              OUR 4-STEP PRODUCT METHODOLOGY
            </Typography>
            <Grid container spacing={3}>
              {[
                { step: '01', title: 'THINK', desc: 'Discovery & Strategy', bg: '#D02020', color: '#ffffff' },
                { step: '02', title: 'DESIGN', desc: 'UI/UX & Systems', bg: '#1040C0', color: '#ffffff' },
                { step: '03', title: 'BUILD', desc: 'Full-Stack Engineering', bg: '#F0C020', color: '#121212' },
                { step: '04', title: 'SCALE', desc: 'Cloud & Continuous Growth', bg: '#ffffff', color: '#121212' },
              ].map((item, idx) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.step}>
                  <Box
                    sx={{
                      backgroundColor: item.bg,
                      color: item.color,
                      border: '4px solid #121212',
                      boxShadow: '4px 4px 0px #ffffff',
                      p: 3,
                      height: '100%',
                      position: 'relative',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="caption" sx={{ fontWeight: 900, opacity: 0.85, color: 'inherit' }}>
                        STEP {item.step}
                      </Typography>
                      {idx < 3 && (
                        <Typography variant="h6" sx={{ fontWeight: 900, color: 'inherit' }}>
                          →
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="h4" sx={{ fontWeight: 900, color: 'inherit', mb: 0.5 }}>
                      {item.title}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 700, color: 'inherit', opacity: 0.9 }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Core Values */}
          <Box data-gsap-section>
            <Typography variant="h3" sx={{ mb: 4, textAlign: 'center' }} data-gsap-title>
              OUR CORE VALUES
            </Typography>

            <Grid container spacing={4} sx={{ mb: 10 }}>
              {[
                {
                  title: 'INNOVATION',
                  desc: 'We explore better, faster, and more efficient ways to solve difficult technical and operational problems.',
                  color: '#D02020',
                },
                {
                  title: 'ENGINEERING',
                  desc: 'We build clean, reliable, maintainable software architectures engineered for high concurrency and zero downtime.',
                  color: '#1040C0',
                },
                {
                  title: 'BUSINESS IMPACT',
                  desc: 'Technology must create measurable business value — driving speed, efficiency, customer retention, or revenue.',
                  color: '#F0C020',
                },
                {
                  title: 'SIMPLICITY',
                  desc: 'Complex backend technology should always result in simple, elegant, and intuitive user experiences.',
                  color: '#121212',
                },
              ].map((val) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={val.title} data-gsap-card>
                  <Card sx={{ height: '100%', p: 1 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          backgroundColor: val.color,
                          border: '2px solid #121212',
                          mb: 2,
                        }}
                      />
                      <Typography variant="h5" sx={{ mb: 1.5 }}>
                        {val.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', lineHeight: 1.6 }}>
                        {val.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>

          {/* Call to Action */}
          <Box
            sx={{
              backgroundColor: '#F0C020',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h3" sx={{ mb: 2 }}>
              READY TO BUILD WITH CODE MINERALS?
            </Typography>
            <Typography variant="body1" sx={{ color: '#121212', maxWidth: '640px', mx: 'auto', mb: 4, fontWeight: 500 }}>
              Let&apos;s turn your product roadmap or technical idea into a scalable digital reality.
            </Typography>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="primary" size="large" endIcon={<ArrowForwardIcon />}>
                START A PROJECT →
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
