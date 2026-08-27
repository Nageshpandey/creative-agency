'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Container, Box, Typography, Grid, Button, Card, CardContent } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { servicesData } from '@/data/servicesData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const serviceCategories = ['ALL', 'Development', 'Design & Branding', 'Marketing & SEO'] as const;

export default function ServicesPage() {
  const { heroRef } = useBauhausAnimation();
  const [activeTab, setActiveTab] = useState<string>('ALL');

  const filteredServices = activeTab === 'ALL'
    ? servicesData
    : servicesData.filter((s) => s.category === activeTab);

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 6, textAlign: 'center', maxWidth: '840px', mx: 'auto' }} data-gsap-section>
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
                mb: 2,
                fontWeight: 900,
              }}
            >
              10 CORE SERVICES • CODE MINERALS
            </Box>
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '3.75rem' }, mb: 3 }}>
              OUR SPECIALIZED SERVICES
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', lineHeight: 1.6 }}>
              From web engineering and mobile apps to graphic design, UED, logo design, SEO, and SaaS platforms — we deliver end-to-end digital excellence.
            </Typography>
          </Box>

          {/* Interactive Filter Tabs */}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap', mb: 8 }}>
            {serviceCategories.map((cat) => (
              <Button
                key={cat}
                variant={activeTab === cat ? 'contained' : 'outlined'}
                color={activeTab === cat ? 'primary' : 'inherit'}
                onClick={() => setActiveTab(cat)}
                sx={{
                  px: 3,
                  py: 1,
                  fontSize: '0.85rem',
                  fontWeight: 800,
                  backgroundColor: activeTab === cat ? '#D02020' : '#ffffff',
                }}
              >
                {cat === 'ALL' ? 'ALL SERVICES (10)' : cat.toUpperCase()}
              </Button>
            ))}
          </Box>

          {/* Services Grid */}
          <Grid container spacing={4} data-gsap-section>
            {filteredServices.map((service) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={service.id} data-gsap-card>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    p: 1,
                    position: 'relative',
                  }}
                >
                  <CardContent sx={{ p: 4, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Typography variant="h3" component="span" sx={{ color: '#D02020', mb: 1, display: 'block' }}>
                      {service.number}
                    </Typography>

                    <Typography variant="h4" component="h2" sx={{ mb: 1, fontSize: '1.4rem', lineHeight: 1.25 }}>
                      {service.title}
                    </Typography>

                    <Typography variant="subtitle2" sx={{ color: '#1040C0', fontWeight: 700, mb: 2 }}>
                      {service.subtitle}
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#444444', mb: 3, flexGrow: 1 }}>
                      {service.shortDescription}
                    </Typography>

                    <Box sx={{ mb: 4, backgroundColor: '#F0F0F0', border: '2px solid #121212', p: 2 }}>
                      <Typography variant="caption" sx={{ fontWeight: 900, display: 'block', mb: 1, color: '#121212' }}>
                        WHAT IS INCLUDED:
                      </Typography>
                      <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                        {service.servicesIncluded.slice(0, 4).map((inc) => (
                          <Box component="li" key={inc}>
                            <Typography variant="caption" sx={{ display: 'block', fontWeight: 600, color: '#555555' }}>
                              ✓ {inc}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>

                    <Link href={`/services/${service.slug}`} style={{ textDecoration: 'none', marginTop: 'auto' }}>
                      <Button
                        variant="contained"
                        color="primary"
                        fullWidth
                        endIcon={<ArrowForwardIcon />}
                        sx={{ px: 2, py: 1.2, fontSize: '0.85rem', fontWeight: 800, whiteSpace: 'nowrap' }}
                      >
                        {service.ctaText}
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
