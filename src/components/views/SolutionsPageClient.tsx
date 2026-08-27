'use client';

import React from 'react';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { solutionsData } from '@/data/solutionsData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

export default function SolutionsPage() {
  const { heroRef } = useBauhausAnimation();

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: 8, textAlign: 'center', maxWidth: '800px', mx: 'auto' }} data-gsap-section>
            <Typography className="gsap-hero-badge" variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em', mb: 1 }}>
              CODE MINERALS DIGITAL SOLUTIONS
            </Typography>
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 3 }}>
              SOLUTIONS FOR REAL BUSINESS NEEDS
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', lineHeight: 1.6 }}>
              We build purpose-engineered software platforms, internal tooling, and digital transformation architectures that solve core operational challenges.
            </Typography>
          </Box>

          <Grid container spacing={4} data-gsap-section>
            {solutionsData.map((sol) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={sol.id} data-gsap-card>
                <Card sx={{ height: '100%', p: 1 }}>
                  <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Typography variant="h5" component="h2" sx={{ color: '#1040C0', mb: 0.5 }}>
                      {sol.title}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ color: '#D02020', mb: 2, fontWeight: 700 }}>
                      {sol.subtitle}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#444444', mb: 3, flexGrow: 1 }}>
                      {sol.description}
                    </Typography>
                    <Box sx={{ mb: 3 }}>
                      {sol.features.map((f) => (
                        <Typography key={f} variant="caption" sx={{ display: 'block', fontWeight: 600, color: '#121212' }}>
                          ✓ {f}
                        </Typography>
                      ))}
                    </Box>
                    <Link href="/contact" style={{ textDecoration: 'none', marginTop: 'auto' }}>
                      <Button variant="outlined" size="small" fullWidth endIcon={<ArrowForwardIcon />}>
                        REQUEST SOLUTION
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
