'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { servicesData } from '@/data/servicesData';

export default function ServiceDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 12, textAlign: 'center', flexGrow: 1 }}>
          <Typography variant="h2" sx={{ mb: 2 }}>
            SERVICE NOT FOUND
          </Typography>
          <Typography variant="body1" sx={{ mb: 4 }}>
            The requested service page does not exist or has been moved.
          </Typography>
          <Link href="/services" style={{ textDecoration: 'none' }}>
            <Button variant="contained" color="primary">
              BACK TO SERVICES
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
          <Link href="/services" style={{ textDecoration: 'none' }}>
            <Button variant="outlined" startIcon={<ArrowBackIcon />} sx={{ mb: 4 }}>
              BACK TO ALL SERVICES
            </Button>
          </Link>

          <Box
            sx={{
              backgroundColor: '#1040C0',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 8,
            }}
          >
            <Typography variant="h3" sx={{ color: '#F0C020', mb: 1 }}>
              {service.number} // SERVICE DETAILS
            </Typography>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.2rem', md: '3.5rem' }, color: '#ffffff', mb: 2 }}>
              {service.title}
            </Typography>
            <Typography variant="h5" sx={{ color: '#E0E0E0', fontWeight: 500 }}>
              {service.subtitle}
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
                  mb: 6,
                }}
              >
                <Typography variant="h4" sx={{ mb: 2, color: '#D02020' }}>
                  OVERVIEW
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.15rem', color: '#333333', lineHeight: 1.8, mb: 4 }}>
                  {service.fullDescription}
                </Typography>

                <Typography variant="h5" sx={{ mb: 2 }}>
                  INCLUDED CAPABILITIES & DELIVERABLES:
                </Typography>
                <Grid container spacing={2}>
                  {service.servicesIncluded.map((inc) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={inc}>
                      <Box
                        sx={{
                          border: '2px solid #121212',
                          p: 1.5,
                          backgroundColor: '#F0F0F0',
                          boxShadow: '2px 2px 0px #121212',
                        }}
                      >
                        <Typography variant="body2" sx={{ fontWeight: 700 }}>
                          ✓ {inc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Card sx={{ p: 1, backgroundColor: '#F0C020' }}>
                <CardContent sx={{ p: 4, textAlign: 'center' }}>
                  <Typography variant="h4" sx={{ mb: 2 }}>
                    NEED THIS SERVICE?
                  </Typography>
                  <Typography variant="body1" sx={{ mb: 4, fontWeight: 500 }}>
                    Discuss your technical requirements with Code Minerals software engineers.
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
