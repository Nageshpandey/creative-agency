'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { workData } from '@/data/workData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const categories = ['All', 'SaaS', 'Web Application', 'Mobile App', 'AI Solution', 'Dashboard'] as const;

export default function WorkPage() {
  const { heroRef } = useBauhausAnimation();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredProjects = activeCategory === 'All'
    ? workData
    : workData.filter((p) => p.category === activeCategory);

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Box sx={{ mb: 6, textAlign: 'center', maxWidth: '800px', mx: 'auto' }} data-gsap-section>
            <Typography className="gsap-hero-badge" variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em', mb: 1 }}>
              SELECTED WORK & CASE STUDIES
            </Typography>
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 3 }}>
              IDEAS TURNED INTO DIGITAL PRODUCTS
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', lineHeight: 1.6 }}>
              Explore how Code Minerals designs, builds, and deploys high-impact software systems for global clients.
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap', mb: 6 }}>
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={activeCategory === cat ? 'contained' : 'outlined'}
                color={activeCategory === cat ? 'primary' : 'inherit'}
                onClick={() => setActiveCategory(cat)}
                sx={{ px: 3, py: 1 }}
              >
                {cat}
              </Button>
            ))}
          </Box>

          <Grid container spacing={4} data-gsap-section>
            {filteredProjects.map((project) => (
              <Grid size={{ xs: 12, sm: 6 }} key={project.id} data-gsap-card>
                <Card sx={{ height: '100%', p: 1 }}>
                  <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                      <Chip
                        label={project.category}
                        sx={{
                          backgroundColor: '#1040C0',
                          color: '#ffffff',
                          border: '2px solid #121212',
                          fontWeight: 700,
                        }}
                      />
                      <Typography variant="caption" sx={{ fontWeight: 700, color: '#666666' }}>
                        {project.year}
                      </Typography>
                    </Box>

                    <Typography variant="h4" component="h2" sx={{ mb: 2, fontSize: '1.6rem' }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#444444', mb: 3 }}>
                      {project.shortDescription}
                    </Typography>

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                      {project.technologies.map((t) => (
                        <Chip key={t} label={t} size="small" variant="outlined" />
                      ))}
                    </Box>

                    <Link href={`/work/${project.slug}`} style={{ textDecoration: 'none', marginTop: 'auto' }}>
                      <Button variant="contained" color="warning" fullWidth endIcon={<ArrowForwardIcon />}>
                        VIEW CASE STUDY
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
