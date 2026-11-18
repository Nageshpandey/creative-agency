import React from 'react';
import type { Metadata } from 'next';
import { Container, Box, Typography, Button } from '@mui/material';
import Link from 'next/link';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProjectCostEstimator from '@/components/ProjectCostEstimator';

export const metadata: Metadata = {
  title: 'Project Scope & Timeline Planner • Code Minerals',
  description:
    'Plan your web application, SaaS MVP, mobile app, or AI automation scope. Get an instant estimated sprint timeline with zero vague pricing.',
  alternates: {
    canonical: 'https://www.codeminerals.com/pricing/planner',
  },
  openGraph: {
    title: 'Project Scope & Timeline Planner • Code Minerals',
    description:
      'Plan your engineering scope and estimate sprint timelines for Next.js web applications, SaaS MVPs, and mobile apps.',
    url: 'https://www.codeminerals.com/pricing/planner',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function ProjectPlannerPage() {
  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 6, md: 10 } }}>
        <Container maxWidth="xl">
          {/* Breadcrumb / Back Link */}
          <Box sx={{ mb: 4 }}>
            <Link href="/pricing" style={{ textDecoration: 'none' }}>
              <Button
                startIcon={<ArrowBackIcon />}
                sx={{
                  color: '#121212',
                  fontWeight: 800,
                  border: '2px solid #121212',
                  backgroundColor: '#ffffff',
                  boxShadow: '3px 3px 0px #121212',
                  '&:hover': { backgroundColor: '#F0C020' },
                }}
              >
                Back to How Pricing Works
              </Button>
            </Link>
          </Box>

          {/* Heading */}
          <Box sx={{ mb: 6, maxWidth: 850 }}>
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 0.75, backgroundColor: '#1040C0', color: '#ffffff', fontWeight: 900, fontSize: '0.8rem', border: '2px solid #121212', mb: 2 }}>
              <span>⚙️</span> TECHNICAL SCOPING & SPRINT ESTIMATION
            </Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, fontWeight: 900, color: '#121212', letterSpacing: '-0.02em', mb: 2 }}>
              PLAN YOUR PROJECT SCOPE & SPRINT TIMELINE
            </Typography>
            <Typography variant="body1" sx={{ fontSize: { xs: '1.05rem', md: '1.25rem' }, color: '#444444', fontWeight: 500, lineHeight: 1.6 }}>
              Select your target platform and core architectural modules. See realistic sprint durations, engineering inclusions, and request an itemized, fixed-price proposal.
            </Typography>
          </Box>

          {/* The Planner Component */}
          <ProjectCostEstimator />
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
