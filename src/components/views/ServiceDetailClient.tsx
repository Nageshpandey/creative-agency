'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent, Chip } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import StructuredData from '@/components/StructuredData';
import BookingModal from '@/components/BookingModal';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import { servicesData } from '@/data/servicesData';

export default function ServiceDetailClient() {
  const params = useParams();
  const slug = params?.slug as string;
  const [bookingOpen, setBookingOpen] = useState(false);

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
    provider: {
      '@type': 'Organization',
      name: 'Code Minerals',
      url: 'https://www.codeminerals.com',
    },
    areaServed: 'Global',
    offers: {
      '@type': 'Offer',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'USD',
        description: service.pricingHint,
      },
    },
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
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              sx={{
                mb: 4,
                borderColor: '#121212',
                color: '#121212',
                backgroundColor: '#ffffff',
                '&:hover': {
                  backgroundColor: '#121212',
                  color: '#ffffff',
                  borderColor: '#121212',
                },
              }}
            >
              BACK TO ALL SERVICES
            </Button>
          </Link>

          {/* Hero Banner Header */}
          <Box
            sx={{
              backgroundColor: '#1040C0',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 6,
            }}
          >
            <Box
              sx={{
                display: 'inline-block',
                backgroundColor: '#F0C020',
                color: '#121212',
                border: '2px solid #121212',
                px: 2,
                py: 0.5,
                fontWeight: 900,
                fontSize: '0.85rem',
                letterSpacing: '0.05em',
                mb: 2,
              }}
            >
              SERVICE {service.number} // {service.category.toUpperCase()}
            </Box>
            <Typography variant="h2" component="h1" sx={{ color: '#ffffff', fontWeight: 900, mb: 2, textShadow: '2px 2px 0px #121212' }}>
              {service.title}
            </Typography>
            <Typography variant="h5" component="p" sx={{ color: '#ffffff', opacity: 0.95, fontWeight: 500, maxWidth: '800px', lineHeight: 1.5, mb: 3 }}>
              {service.subtitle}
            </Typography>

            {/* Quick Badges: Pricing & Timeline */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Chip
                label={service.pricingHint}
                sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, fontSize: '0.85rem', border: '2px solid #121212' }}
              />
              <Chip
                label={`Timeline: ${service.typicalTimeline}`}
                sx={{ backgroundColor: '#ffffff', color: '#121212', fontWeight: 900, fontSize: '0.85rem', border: '2px solid #121212' }}
              />
            </Box>
          </Box>

          <Grid container spacing={6}>
            <Grid size={{ xs: 12, md: 8 }}>
              {/* Overview Box */}
              <Box sx={{ backgroundColor: '#ffffff', border: '4px solid #121212', boxShadow: '6px 6px 0px #121212', p: { xs: 4, md: 5 }, mb: 6 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                  <Box sx={{ width: 10, height: 32, backgroundColor: '#D02020' }} />
                  <Typography variant="h4" component="h2" sx={{ color: '#121212', fontWeight: 900 }}>
                    EXECUTIVE OVERVIEW
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{ fontSize: '1.2rem', lineHeight: 1.75, color: '#222222', fontWeight: 500, mb: 4 }}>
                  {service.fullDescription}
                </Typography>

                {/* Tech Stack Icons/Chips */}
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', mb: 1.5, letterSpacing: '0.05em' }}>
                  TECHNOLOGY STACK USED
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {service.techStack.map((tech) => (
                    <Chip
                      key={tech}
                      label={tech}
                      sx={{
                        backgroundColor: '#121212',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.8rem',
                        border: '2px solid #121212',
                      }}
                    />
                  ))}
                </Box>
              </Box>

              {/* Target Use Cases */}
              <Box sx={{ mb: 6 }}>
                <Typography variant="h4" component="h2" sx={{ mb: 3, color: '#121212', fontWeight: 900 }}>
                  PRIMARY USE CASES
                </Typography>
                <Grid container spacing={2}>
                  {service.useCases.map((uc, i) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={i}>
                      <Box
                        sx={{
                          p: 2.5,
                          backgroundColor: '#ffffff',
                          border: '3px solid #121212',
                          boxShadow: '4px 4px 0px #121212',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                        }}
                      >
                        <CheckCircleIcon sx={{ color: '#D02020' }} />
                        <Typography variant="body2" sx={{ fontWeight: 800, color: '#121212' }}>
                          {uc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>

              {/* Capabilities Included */}
              <Typography variant="h4" component="h2" sx={{ mb: 3, color: '#121212', fontWeight: 900 }}>
                KEY DELIVERABLES & CAPABILITIES
              </Typography>
              <Grid container spacing={3} component="ul" sx={{ p: 0, m: 0, listStyle: 'none' }}>
                {service.servicesIncluded.map((item, idx) => (
                  <Grid size={{ xs: 12, sm: 6 }} key={idx} component="li">
                    <Card
                      sx={{
                        height: '100%',
                        backgroundColor: '#ffffff',
                        border: '3px solid #121212',
                        boxShadow: '4px 4px 0px #121212',
                        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                        '&:hover': {
                          transform: 'translate(-2px, -2px)',
                          boxShadow: '6px 6px 0px #121212',
                        },
                      }}
                    >
                      <CardContent sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Typography variant="h6" component="span" sx={{ color: '#D02020', fontWeight: 900 }}>
                          ✓
                        </Typography>
                        <Typography variant="h6" component="h3" sx={{ color: '#121212', fontWeight: 800, fontSize: '1.05rem' }}>
                          {item}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>

            {/* Sidebar CTA Card */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: '#F0C020',
                  border: '5px solid #121212',
                  boxShadow: '8px 8px 0px #121212',
                  p: 4,
                  position: 'sticky',
                  top: 100,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 2,
                }}
              >
                <Typography variant="h4" component="h2" sx={{ color: '#121212', fontWeight: 900 }}>
                  READY TO BUILD?
                </Typography>
                <Typography variant="body1" sx={{ color: '#121212', fontWeight: 600, lineHeight: 1.6 }}>
                  Discuss your project scope directly with our lead software architects.
                </Typography>

                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      fontWeight: 800,
                      border: '3px solid #121212',
                      boxShadow: '4px 4px 0px #121212',
                      '&:hover': {
                        backgroundColor: '#121212',
                        color: '#ffffff',
                      },
                    }}
                  >
                    START A PROJECT
                  </Button>
                </Link>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
      <WhatsAppWidget />
      <Footer />
    </Box>
  );
}
