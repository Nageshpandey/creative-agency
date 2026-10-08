'use client';

import React from 'react';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { solutionsData } from '@/data/solutionsData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';
import ProjectCostEstimator from '@/components/ProjectCostEstimator';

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

          {/* Interactive Project Cost & Timeline Estimator */}
          <Box id="estimator" sx={{ mt: { xs: 8, md: 12 }, mb: { xs: 8, md: 12 } }}>
            <ProjectCostEstimator />
          </Box>

          {/* Architectural Comparison & Capabilities Banner */}
          <Box sx={{ mt: 10, p: { xs: 4, md: 6 }, backgroundColor: '#121212', color: '#ffffff', border: '5px solid #121212', boxShadow: '8px 8px 0px #F0C020' }}>
            <Grid container spacing={4} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 8 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.12em', mb: 1 }}>
                  ENTERPRISE-GRADE ARCHITECTURE STANDARDS
                </Typography>
                <Typography variant="h3" sx={{ color: '#ffffff', fontWeight: 900, mb: 2, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
                  ENGINEERED FOR SCALE, CONCURRENCY & ZERO TECHNICAL DEBT
                </Typography>
                <Typography variant="body1" sx={{ color: '#CCCCCC', lineHeight: 1.7, maxWidth: '750px' }}>
                  Every solution we engineer includes strict TypeScript type safety, automated CI/CD deployments, role-based access control (RBAC), multi-region database redundancy, and sub-second response times.
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, md: 4 }} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      fontWeight: 900,
                      px: 4,
                      py: 1.8,
                      fontSize: '1rem',
                      border: '3px solid #ffffff',
                      boxShadow: '4px 4px 0px #F0C020',
                      '&:hover': {
                        backgroundColor: '#F0C020',
                        color: '#121212',
                      },
                    }}
                  >
                    DISCUSS YOUR ARCHITECTURE
                  </Button>
                </Link>
              </Grid>
            </Grid>
          </Box>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
