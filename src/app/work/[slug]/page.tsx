'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { workData } from '@/data/workData';

export default function CaseStudyDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const project = workData.find((p) => p.slug === slug);

  if (!project) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 12, textAlign: 'center', flexGrow: 1 }}>
          <Typography variant="h2" sx={{ mb: 2 }}>
            CASE STUDY NOT FOUND
          </Typography>
          <Typography variant="body1" sx={{ mb: 4 }}>
            The requested case study does not exist or has been updated.
          </Typography>
          <Link href="/work" style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="primary">
              BACK TO SELECTED WORK
            </Button>
          </Link>
        </Container>
        <Footer />
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          <Link href="/work" style={{ textDecoration: 'none' }}>
            <Button variant="outlined" startIcon={<ArrowBackIcon />} sx={{ mb: 4 }}>
              BACK TO ALL CASE STUDIES
            </Button>
          </Link>

          <Box
            sx={{
              backgroundColor: '#D02020',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 8,
            }}
          >
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
              <Chip label={project.category} sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900 }} />
              <Typography variant="subtitle2" sx={{ color: '#ffffff', fontWeight: 700 }}>
                {project.client} • {project.year}
              </Typography>
            </Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, color: '#ffffff', mb: 2 }}>
              {project.title}
            </Typography>
            <Typography variant="h5" sx={{ color: '#F0F0F0', fontWeight: 500 }}>
              {project.shortDescription}
            </Typography>
          </Box>

          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box
                sx={{
                  backgroundColor: '#ffffff',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  p: 4,
                  mb: 4,
                }}
              >
                <Typography variant="h4" sx={{ color: '#D02020', mb: 2 }}>
                  THE CHALLENGE
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#333333', lineHeight: 1.7, mb: 4 }}>
                  {project.challenge}
                </Typography>

                <Typography variant="h4" sx={{ color: '#1040C0', mb: 2 }}>
                  THE CODE MINERALS SOLUTION
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.1rem', color: '#333333', lineHeight: 1.7, mb: 4 }}>
                  {project.solution}
                </Typography>

                <Typography variant="h5" sx={{ mb: 2 }}>
                  MEASURABLE RESULTS & BUSINESS IMPACT:
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {project.results.map((res) => (
                    <Box
                      key={res}
                      sx={{
                        border: '3px solid #121212',
                        backgroundColor: '#F0C020',
                        p: 2,
                        boxShadow: '3px 3px 0px #121212',
                      }}
                    >
                      <Typography variant="body1" sx={{ fontWeight: 800, color: '#121212' }}>
                        ★ {res}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ p: 1, mb: 4 }}>
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" sx={{ mb: 2, color: '#1040C0' }}>
                    TECHNOLOGY STACK
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                    {project.technologies.map((t) => (
                      <Chip key={t} label={t} sx={{ border: '2px solid #121212', fontWeight: 700, borderRadius: 0 }} />
                    ))}
                  </Box>

                  <Typography variant="h5" sx={{ mb: 2, color: '#D02020' }}>
                    WANT SIMILAR RESULTS?
                  </Typography>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" fullWidth size="large" endIcon={<ArrowForwardIcon />}>
                      START A PROJECT →
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
