'use client';

import React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ForumIcon from '@mui/icons-material/Forum';
import LaptopMacIcon from '@mui/icons-material/LaptopMac';
import CodeIcon from '@mui/icons-material/Code';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

interface ProcessStep {
  step: string;
  name: string;
  timing: string;
  icon: React.ReactNode;
  color: string;
  badge: string;
  description: string;
  deliverables: string[];
  clientCommitment: string;
}

const steps: ProcessStep[] = [
  {
    step: '01',
    name: 'Discover: Technical Architecture & Scope',
    timing: 'Step 1 • Discovery',
    icon: <ForumIcon sx={{ fontSize: 32 }} />,
    color: '#D02020',
    badge: 'PHASE 1 • SPECIFICATION',
    description:
      'We eliminate ambiguity before writing code. We audit your existing stack, model database schemas, define strict feature boundaries, and provide a written fixed-price proposal.',
    deliverables: [
      'Written Statement of Work (SOW) & feature boundary checklist',
      'Database entity-relationship schema (PostgreSQL / Supabase / MongoDB)',
      'API integration matrix (Stripe, OpenAI, Auth, third-party webhooks)',
      'Fixed delivery timeline and milestone schedule',
    ],
    clientCommitment: '20–30 minutes for technical discovery call and scope alignment.',
  },
  {
    step: '02',
    name: 'Design: Interactive UI/UX Prototype',
    timing: 'Step 2 • Prototype',
    icon: <LaptopMacIcon sx={{ fontSize: 32 }} />,
    color: '#1040C0',
    badge: 'PHASE 2 • DESIGN TOKENS',
    description:
      'Experience your digital product before development starts. We design high-fidelity clickable Figma prototypes, define design system tokens, and refine user flows with structured revision rounds.',
    deliverables: [
      'Clickable interactive Figma prototype with all key user journeys',
      'Atomic design system components (buttons, typography, theme tokens)',
      'Responsive mobile, tablet, and desktop layout specifications',
      'Formal client prototype sign-off before coding begins',
    ],
    clientCommitment: 'Review clickable prototype and provide structured feedback.',
  },
  {
    step: '03',
    name: 'Build: Sprint Engineering & Weekly Demos',
    timing: 'Step 3 • Engineering',
    icon: <CodeIcon sx={{ fontSize: 32 }} />,
    color: '#F0C020',
    badge: 'PHASE 3 • BUILD & DEMO',
    description:
      'Production-grade coding with Next.js 16 App Router or React Native + Expo. You receive a private staging URL with weekly live demos as each feature is completed.',
    deliverables: [
      'Clean TypeScript codebase adhering to strict type safety (zero any)',
      'Secure User Authentication & Role-Based Access Control (RBAC)',
      'Payment checkout integration (Stripe / Razorpay) & database APIs',
      'Live staging environment preview with continuous CI/CD updates',
      'Automated integration tests and cross-device responsiveness',
    ],
    clientCommitment: 'Attend weekly 20-minute staging demo to verify milestone progress.',
  },
  {
    step: '04',
    name: 'Launch: Deployment & IP Handover',
    timing: 'Step 4 • Production',
    icon: <RocketLaunchIcon sx={{ fontSize: 32 }} />,
    color: '#121212',
    badge: 'PHASE 4 • LAUNCH',
    description:
      'We launch your product live on production edge infrastructure (Vercel, AWS), run performance tests to verify sub-second loading, and transfer 100% of the repository and IP to your team.',
    deliverables: [
      'Live production deployment on your custom domain with SSL',
      'Verified performance audit (zero layout shift, sub-second LCP)',
      '100% GitHub repository ownership transfer & environment docs',
      'Complete intellectual property assignment to your company',
    ],
    clientCommitment: 'Final launch verification and receiving repository transfer.',
  },
  {
    step: '05',
    name: 'Support: 30-Day Warranty & Growth Retainer',
    timing: 'Step 5 • Ongoing Care',
    icon: <SupportAgentIcon sx={{ fontSize: 32 }} />,
    color: '#00E676',
    badge: 'PHASE 5 • WARRANTY',
    description:
      'Every completed project includes a complimentary 30-day bug warranty. Any bug attributable to our code is fixed free of charge. Optional monthly retainers available for ongoing scaling.',
    deliverables: [
      'Complimentary 30-day post-launch bug warranty',
      'Priority triage for critical server and dependency issues',
      'Direct developer access via Slack, Teams, or email',
      'Optional monthly SLA retainer for continuous feature sprints',
    ],
    clientCommitment: 'Report any post-launch findings directly to your engineer.',
  },
];

export default function ProcessPageClient() {
  const { heroRef } = useBauhausAnimation();

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 5, sm: 8, md: 12 } }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
          {/* Header */}
          <Box sx={{ mb: { xs: 5, md: 8 }, textAlign: 'center', maxWidth: 860, mx: 'auto' }} data-gsap-section>
            <Chip
              label="TRANSPARENT ENGINEERING WORKFLOW"
              sx={{
                backgroundColor: '#1040C0',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: { xs: '0.72rem', sm: '0.85rem' },
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                borderRadius: 0,
                px: { xs: 1, sm: 1.5 },
                py: 0.8,
                mb: { xs: 2, md: 3 },
                maxWidth: '100%',
              }}
            />
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '1.85rem', sm: '2.6rem', md: '3.6rem' }, mb: { xs: 2, md: 3 } }}>
              HOW WE DELIVER: 5 PREDICTABLE STEPS
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, color: '#444444', lineHeight: 1.65, mb: 4 }}>
              How we take your digital product from initial technical architecture to live production handover on Day 21 with zero scope creep.
            </Typography>
          </Box>

          {/* Steps Timeline */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5, mb: 10 }}>
            {steps.map((step) => (
              <Paper
                key={step.step}
                elevation={0}
                sx={{
                  backgroundColor: '#ffffff',
                  border: '5px solid #121212',
                  boxShadow: '10px 10px 0px #121212',
                  p: { xs: 3.5, sm: 5 },
                }}
              >
                <Grid container spacing={4} sx={{ alignItems: 'flex-start' }}>
                  {/* Left Column: Number, Title, Timing */}
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                      <Box
                        sx={{
                          width: 56,
                          height: 56,
                          backgroundColor: step.color,
                          color: step.color === '#F0C020' ? '#121212' : '#ffffff',
                          border: '3px solid #121212',
                          boxShadow: '4px 4px 0px #121212',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontWeight: 900,
                          fontSize: '1.4rem',
                        }}
                      >
                        {step.step}
                      </Box>
                      <Box>
                        <Chip
                          label={step.timing}
                          sx={{
                            backgroundColor: '#F0C020',
                            color: '#121212',
                            fontWeight: 900,
                            borderRadius: 0,
                            border: '2px solid #121212',
                            fontSize: '0.75rem',
                          }}
                        />
                      </Box>
                    </Box>

                    <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 900, mb: 1.5, lineHeight: 1.2 }}>
                      {step.name}
                    </Typography>

                    <Typography variant="body2" sx={{ color: '#555555', lineHeight: 1.6, mb: 3 }}>
                      {step.description}
                    </Typography>

                    <Box
                      sx={{
                        p: 2,
                        backgroundColor: '#F7F7F7',
                        border: '2px dashed #121212',
                      }}
                    >
                      <Typography variant="caption" sx={{ fontWeight: 900, color: '#D02020', display: 'block', mb: 0.5 }}>
                        YOUR INVOLVEMENT:
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, color: '#333333', lineHeight: 1.4, display: 'block' }}>
                        {step.clientCommitment}
                      </Typography>
                    </Box>
                  </Grid>

                  {/* Right Column: Tangible Deliverables */}
                  <Grid size={{ xs: 12, md: 8 }}>
                    <Box
                      sx={{
                        p: { xs: 2.5, sm: 4 },
                        backgroundColor: '#FBFBFB',
                        border: '3px solid #121212',
                        boxShadow: '4px 4px 0px #121212',
                      }}
                    >
                      <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#121212', mb: 2.5, letterSpacing: '0.05em' }}>
                        TANGIBLE DELIVERABLES FOR STEP {step.step}:
                      </Typography>

                      <Grid container spacing={2}>
                        {step.deliverables.map((item) => (
                          <Grid size={{ xs: 12, sm: 6 }} key={item}>
                            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5, p: 1.5, backgroundColor: '#ffffff', border: '2px solid #E0E0E0', height: '100%' }}>
                              <CheckCircleIcon sx={{ fontSize: 18, color: '#00E676', mt: 0.2 }} />
                              <Typography variant="body2" sx={{ fontWeight: 700, color: '#222222', fontSize: '0.875rem', lineHeight: 1.4 }}>
                                {item}
                              </Typography>
                            </Box>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Grid>
                </Grid>
              </Paper>
            ))}
          </Box>

          {/* COMMUNICATION & TRANSPARENCY STANDARDS */}
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#121212',
              color: '#ffffff',
              border: '6px solid #121212',
              boxShadow: '10px 10px 0px #1040C0',
              p: { xs: 4, md: 6 },
              mb: 10,
            }}
          >
            <Typography variant="overline" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.1em' }}>
              COLLABORATION CHANNELS
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, fontWeight: 900, mb: 3, color: '#ffffff' }}>
              HOW WE COMMUNICATE DURING SPRINTS
            </Typography>
            <Grid container spacing={3}>
              {[
                { title: 'Direct Slack / Teams Channel', desc: 'No gatekeeper account managers. Chat directly with your lead full-stack engineer and UI designer.' },
                { title: 'Weekly Video Staging Demos', desc: 'Every 7 days we walk you through working, click-tested staging features deployed on your private test URL.' },
                { title: 'Transparent GitHub Pull Requests', desc: 'Review every commit, automated test run, and architecture decision in real time with 100% repository visibility.' },
                { title: 'Under 24h Response Standard', desc: 'All sprint inquiries answered in under 24 business hours (or instant on WhatsApp during IST working hours).' },
              ].map((c) => (
                <Grid size={{ xs: 12, sm: 6 }} key={c.title}>
                  <Box sx={{ p: 3, border: '3px solid #333333', backgroundColor: '#1E1E1E', height: '100%' }}>
                    <Typography variant="h6" sx={{ color: '#F0C020', fontWeight: 900, mb: 1 }}>
                      {c.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#CCCCCC', lineHeight: 1.6 }}>
                      {c.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Paper>

          {/* CTA */}
          <Box
            sx={{
              backgroundColor: '#F0C020',
              color: '#121212',
              border: '6px solid #121212',
              boxShadow: '10px 10px 0px #121212',
              p: { xs: 4, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 900, mb: 2 }}>
              READY TO KICK OFF STEP 1?
            </Typography>
            <Typography variant="body1" sx={{ color: '#333333', fontSize: '1.15rem', maxWidth: 700, mx: 'auto', mb: 4, fontWeight: 600 }}>
              Schedule a 20-minute architecture scoping call. We will review your requirements and provide a locked Day-21 milestone timeline.
            </Typography>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '1.05rem',
                  py: 1.8,
                  px: 4,
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  '&:hover': {
                    backgroundColor: '#1040C0',
                  },
                }}
              >
                SCHEDULE ARCHITECTURE AUDIT
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
