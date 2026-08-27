'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import { workData } from '@/data/workData';

export default function WorkDetailClient() {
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

  const caseStudySchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.fullDescription,
    image: {
      '@type': 'ImageObject',
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      width: '1200',
      height: '630',
      caption: `Code Minerals Case Study: ${project.title}`,
    },
    provider: {
      '@type': 'Organization',
      name: 'Code Minerals',
      url: 'https://www.codeminerals.com',
    },
    keywords: project.technologies.join(', '),
  };

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <StructuredData data={caseStudySchema} />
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
            <Chip label={project.category} sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 2 }} />
            <Typography variant="h2" component="h1" sx={{ mb: 2 }}>
              {project.title}
            </Typography>
            <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 500, maxW: '800px' }}>
              {project.shortDescription}
            </Typography>
          </Box>

          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ backgroundColor: '#ffffff', border: '4px solid #121212', boxShadow: '6px 6px 0px #121212', p: 5, mb: 6 }}>
                <Typography variant="h4" component="h2" sx={{ mb: 2, color: '#D02020' }}>
                  THE CHALLENGE
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#333333', mb: 5 }}>
                  {project.challenge}
                </Typography>

                <Typography variant="h4" component="h2" sx={{ mb: 2, color: '#1040C0' }}>
                  THE ENGINEERING SOLUTION
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.15rem', lineHeight: 1.7, color: '#333333' }}>
                  {project.solution}
                </Typography>
              </Box>

              <Typography variant="h4" component="h2" sx={{ mb: 3 }}>
                MEASURABLE BUSINESS IMPACT
              </Typography>
              <Grid container spacing={3}>
                {project.results.map((res, idx) => (
                  <Grid size={{ xs: 12 }} key={idx}>
                    <Card sx={{ backgroundColor: '#ffffff', border: '3px solid #121212', boxShadow: '4px 4px 0px #121212' }}>
                      <CardContent>
                        <Typography variant="h6" component="h3" sx={{ fontWeight: 800, color: '#121212' }}>
                          ⚡ {res}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4, position: 'sticky', top: 100 }}>
                <Box sx={{ backgroundColor: '#ffffff', border: '4px solid #121212', boxShadow: '6px 6px 0px #121212', p: 4 }}>
                  <Typography variant="subtitle2" sx={{ color: '#888888', fontWeight: 800, mb: 0.5 }}>
                    TECHNOLOGY STACK
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 1.5 }}>
                    {project.technologies.map((tech) => (
                      <Chip key={tech} label={tech} sx={{ backgroundColor: '#121212', color: '#F0C020', fontWeight: 900 }} />
                    ))}
                  </Box>

                  <Typography variant="subtitle2" sx={{ color: '#888888', fontWeight: 800, mt: 4, mb: 0.5 }}>
                    CLIENT INDUSTRY
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 800 }}>
                    {project.client}
                  </Typography>

                  <Typography variant="subtitle2" sx={{ color: '#888888', fontWeight: 800, mt: 3, mb: 0.5 }}>
                    DEPLOYMENT YEAR
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 800 }}>
                    {project.year}
                  </Typography>
                </Box>

                <Box sx={{ backgroundColor: '#1040C0', border: '5px solid #121212', boxShadow: '8px 8px 0px #121212', p: 4, color: '#ffffff' }}>
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 900, mb: 2 }}>
                    NEED CUSTOM SOFTWARE?
                  </Typography>
                  <Typography variant="body2" sx={{ mb: 3, opacity: 0.9 }}>
                    Let&apos;s build a high-performance system for your product.
                  </Typography>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="warning" fullWidth endIcon={<ArrowForwardIcon />}>
                      GET STARTED
                    </Button>
                  </Link>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
