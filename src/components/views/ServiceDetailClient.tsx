'use client';

import React from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import { servicesData } from '@/data/servicesData';

export default function ServiceDetailClient() {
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

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.fullDescription,
    image: {
      '@type': 'ImageObject',
      url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      width: '1200',
      height: '630',
      caption: `Code Minerals - ${service.title}`,
    },
    provider: {
      '@type': 'Organization',
      name: 'Code Minerals',
      url: 'https://www.codeminerals.com',
    },
    areaServed: 'Global',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: service.title,
      itemListElement: service.servicesIncluded.map((item) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: item,
        },
      })),
    },
  };

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <StructuredData data={serviceSchema} />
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
            <Typography variant="h6" sx={{ color: '#F0C020', fontWeight: 900, mb: 1 }}>
              SERVICE {service.number} // {service.category.toUpperCase()}
            </Typography>
            <Typography variant="h2" sx={{ mb: 2 }}>
              {service.title}
            </Typography>
            <Typography variant="h5" sx={{ opacity: 0.9, fontWeight: 500, maxW: '800px' }}>
              {service.subtitle}
            </Typography>
          </Box>

          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ backgroundColor: '#ffffff', border: '4px solid #121212', boxShadow: '6px 6px 0px #121212', p: 5, mb: 6 }}>
                <Typography variant="h4" sx={{ mb: 3, color: '#D02020' }}>
                  OVERVIEW
                </Typography>
                <Typography variant="body1" sx={{ fontSize: '1.2rem', lineHeight: 1.7, color: '#333333' }}>
                  {service.fullDescription}
                </Typography>
              </Box>

              <Typography variant="h4" sx={{ mb: 3 }}>
                CAPABILITIES INCLUDED
              </Typography>
              <Grid container spacing={3}>
                {service.servicesIncluded.map((item, idx) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={idx}>
                    <Card sx={{ height: '100%', backgroundColor: '#ffffff', border: '3px solid #121212', boxShadow: '4px 4px 0px #121212' }}>
                      <CardContent>
                        <Typography variant="h6" sx={{ fontWeight: 800 }}>
                          ✓ {item}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: '#F0C020',
                  border: '5px solid #121212',
                  boxShadow: '8px 8px 0px #121212',
                  p: 4,
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography variant="h4" sx={{ color: '#121212', mb: 2 }}>
                  READY TO BUILD?
                </Typography>
                <Typography variant="body1" sx={{ color: '#121212', mb: 4, fontWeight: 600 }}>
                  Let&apos;s discuss your engineering requirements and turn your vision into a production-ready application.
                </Typography>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button variant="contained" color="primary" fullWidth size="large" endIcon={<ArrowForwardIcon />}>
                    START A PROJECT →
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
