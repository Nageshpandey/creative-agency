'use client';

import React from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
  Chip,
  Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedIcon from '@mui/icons-material/Verified';
import DescriptionIcon from '@mui/icons-material/Description';
import TuneIcon from '@mui/icons-material/Tune';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import SpeedIcon from '@mui/icons-material/Speed';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

interface SprintOffer {
  id: string;
  name: string;
  icon: React.ReactNode;
  timeline: string;
  description: string;
  deliverables: string[];
}

const sprintOffers: SprintOffer[] = [
  {
    id: 'speed-sprint',
    name: 'Next.js Speed Sprint',
    icon: <SpeedIcon sx={{ fontSize: 32 }} />,
    timeline: 'First delivery in 5 business days',
    description: 'We audit your Next.js application, eliminate render-blocking assets, optimize hydration, and keep working at no extra cost until target mobile performance is achieved.',
    deliverables: [
      'Lighthouse performance audit on agreed priority pages',
      'Removal of render-blocking CSS, fonts, and scripts',
      'Hydration optimization and image pipeline tuning',
      'Before-and-after lab audit report and verified fixes',
    ],
  },
  {
    id: 'saas-mvp',
    name: 'SaaS MVP Launchpad',
    icon: <RocketLaunchIcon sx={{ fontSize: 32 }} />,
    timeline: '4 Weeks (Fixed Scope)',
    description: 'Production-ready SaaS software scoped tightly and shipped in 4 weeks with authentication, Stripe/Razorpay billing, core database workflow, and admin dashboard.',
    deliverables: [
      'Interactive Figma UI/UX prototype & design system',
      'Next.js 16 App Router + TypeScript + database schema',
      'User authentication, role-based access control (RBAC)',
      'Payment checkout integration & transactional notifications',
      'Production deployment on Vercel / AWS with 30-day bug warranty',
    ],
  },
  {
    id: 'ai-pilot',
    name: 'AI Automation Pilot',
    icon: <SmartToyIcon sx={{ fontSize: 32 }} />,
    timeline: '3–6 Weeks',
    description: 'One high-impact AI use case connected live to your workflow (customer support agent, document extraction, or lead triage) with a human-in-the-loop review step.',
    deliverables: [
      'Custom knowledge-base RAG search or document parser',
      'Integration with your existing tools, CRM, or database',
      'Human review validation interface and safety guardrails',
      'Complete accuracy measurement report and handover',
    ],
  },
  {
    id: 'mobile-app',
    name: 'Cross-Platform Mobile App',
    icon: <PhoneIphoneIcon sx={{ fontSize: 32 }} />,
    timeline: '5–8 Weeks',
    description: 'iOS and Android applications built from one React Native + Expo codebase, sharing backend APIs and business logic with your web platform.',
    deliverables: [
      'Unified React Native + Expo mobile application',
      'Push notification infrastructure & offline sync',
      'Native camera, location, and hardware device access',
      'Google Play Console & Apple App Store submission setup',
    ],
  },
];

export default function PricingPageClient() {
  const { heroRef } = useBauhausAnimation();

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 5, sm: 8, md: 12 } }}>
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
          {/* Header */}
          <Box sx={{ mb: { xs: 5, md: 8 }, textAlign: 'center', maxWidth: 860, mx: 'auto' }} data-gsap-section>
            <Chip
              label="TRANSPARENT CONTRACTING • NO GUESSWORK"
              sx={{
                backgroundColor: '#1040C0',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: { xs: '0.7rem', sm: '0.85rem' },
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
              HOW OUR PRICING WORKS
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, color: '#444444', lineHeight: 1.65 }}>
              Every digital product has unique requirements. We don&apos;t publish generic price tags or surprise you with open-ended hourly billing. Every client receives a detailed written proposal with a fixed price, locked timeline, and milestone schedule.
            </Typography>
          </Box>

          {/* 3 Core Principles of Our Pricing */}
          <Grid container spacing={{ xs: 2.5, md: 3.5 }} sx={{ mb: { xs: 6, md: 10 } }} data-gsap-section>
            {[
              {
                icon: <DescriptionIcon sx={{ fontSize: 32, color: '#D02020' }} />,
                title: '1. Fixed-Price Written Proposals',
                desc: 'After a 20-minute technical scoping call, we evaluate your requirements and send a comprehensive proposal detailing exact scope boundaries, timeline, deliverables, exclusions, and a fixed price.',
              },
              {
                icon: <TuneIcon sx={{ fontSize: 32, color: '#1040C0' }} />,
                title: '2. What Drives Project Cost',
                desc: 'Pricing depends on system complexity, number of third-party integrations (Stripe, OpenAI, CRMs), database architecture, target deployment speed, and whether UI/UX design is included.',
              },
              {
                icon: <AccountBalanceIcon sx={{ fontSize: 32, color: '#F0C020' }} />,
                title: '3. Milestone Payments & Invoicing',
                desc: 'Payments are split across verifiable milestones: kickoff deposit, staging demo approval, and production launch. Official GST invoices for Indian firms and international commercial invoices in USD/EUR.',
              },
            ].map((card) => (
              <Grid size={{ xs: 12, md: 4 }} key={card.title} data-gsap-card>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    height: '100%',
                    backgroundColor: '#ffffff',
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                  }}
                >
                  <Box sx={{ mb: 2 }}>{card.icon}</Box>
                  <Typography variant="h5" sx={{ fontWeight: 900, mb: 1.5, fontSize: '1.25rem' }}>
                    {card.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#444444', lineHeight: 1.65 }}>
                    {card.desc}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          {/* SPRINT SCOPES & TIMELINES */}
          <Box sx={{ mb: 10 }}>
            <Box sx={{ mb: 5, textAlign: 'center' }}>
              <Typography variant="overline" sx={{ color: '#D02020', fontWeight: 900, letterSpacing: '0.1em' }}>
                SCOPED SPRINT OFFERS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, fontWeight: 900 }}>
                FOUR STANDARDIZED ENGAGEMENT MODELS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', maxWidth: 700, mx: 'auto', mt: 1 }}>
                All sprints follow defined scope boundaries and include direct engineer contact, weekly staging demos, and full IP handover.
              </Typography>
            </Box>

            <Grid container spacing={3.5}>
              {sprintOffers.map((offer) => (
                <Grid size={{ xs: 12, md: 6 }} key={offer.id}>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      backgroundColor: '#ffffff',
                      p: 1,
                    }}
                  >
                    <CardContent sx={{ p: 3.5, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <Box sx={{ color: '#D02020' }}>{offer.icon}</Box>
                          <Typography variant="h5" sx={{ fontWeight: 900, fontSize: '1.3rem' }}>
                            {offer.name}
                          </Typography>
                        </Box>
                        <Chip
                          label={offer.timeline}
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

                      <Typography variant="body2" sx={{ color: '#444444', mb: 3, lineHeight: 1.6 }}>
                        {offer.description}
                      </Typography>

                      <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', mb: 1.5 }}>
                        WHAT IS INCLUDED:
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3, flexGrow: 1 }}>
                        {offer.deliverables.map((d) => (
                          <Box key={d} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                            <CheckCircleIcon sx={{ fontSize: 16, color: '#00E676', mt: 0.3 }} />
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#222222', lineHeight: 1.4 }}>
                              {d}
                            </Typography>
                          </Box>
                        ))}
                      </Box>

                      <Link href="/contact" style={{ textDecoration: 'none', marginTop: 'auto' }}>
                        <Button
                          variant="contained"
                          fullWidth
                          endIcon={<ArrowForwardIcon />}
                          sx={{
                            backgroundColor: '#121212',
                            color: '#ffffff',
                            fontWeight: 900,
                            py: 1.4,
                            border: '2px solid #121212',
                            boxShadow: '3px 3px 0px #D02020',
                            '&:hover': {
                              backgroundColor: '#D02020',
                            },
                          }}
                        >
                          REQUEST SPRINT SCOPE PROPOSAL
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* Interactive Scope Planner Banner */}
            <Box
              sx={{
                mt: 6,
                p: { xs: 3, md: 4 },
                backgroundColor: '#1E1E1E',
                border: '4px solid #121212',
                boxShadow: '8px 8px 0px #F0C020',
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                gap: 3,
              }}
            >
              <Box>
                <Chip
                  label="NEW INTERACTIVE TOOL"
                  size="small"
                  sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 1 }}
                />
                <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff', fontSize: { xs: '1.4rem', md: '1.8rem' } }}>
                  Need a custom scope or specific module configuration?
                </Typography>
                <Typography variant="body2" sx={{ color: '#CCCCCC', mt: 0.5, maxWidth: 650 }}>
                  Select your platform and add modules (Auth, Payments, AI, Admin) to get an immediate estimated delivery timeline with our Scope &amp; Timeline Planner.
                </Typography>
              </Box>
              <Box sx={{ width: { xs: '100%', sm: 'auto' } }}>
                <Link href="/pricing/planner" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      fontWeight: 900,
                      px: 3.5,
                      py: 1.5,
                      border: '2px solid #ffffff',
                      boxShadow: '4px 4px 0px #F0C020',
                      width: { xs: '100%', sm: 'auto' },
                      '&:hover': { backgroundColor: '#1040C0' },
                    }}
                  >
                    OPEN SCOPE PLANNER
                  </Button>
                </Link>
              </Box>
            </Box>
          </Box>

          {/* WHAT IS INCLUDED VS NOT INCLUDED */}
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#ffffff',
              border: '5px solid #121212',
              boxShadow: { xs: '6px 6px 0px #121212', md: '10px 10px 0px #121212' },
              p: { xs: 2.5, sm: 4, md: 6 },
              mb: { xs: 6, md: 10 },
            }}
          >
            <Typography variant="overline" sx={{ color: '#1040C0', fontWeight: 900, letterSpacing: '0.1em' }}>
              TRANSPARENCY MANIFESTO
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '2.6rem' }, fontWeight: 900, mb: 4 }}>
              WHAT IS ALWAYS INCLUDED &amp; WHAT IS NOT
            </Typography>

            <Grid container spacing={{ xs: 2.5, md: 4 }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ p: { xs: 2.5, sm: 3 }, border: '3px solid #00E676', backgroundColor: '#F0FFF4', height: '100%' }}>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: '1.25rem' }}>
                    ✓ Included In Every Project:
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {[
                      'Written Statement of Work (SOW) with locked scope before kickoff',
                      'Weekly live staging demo link to click through and test',
                      '100% intellectual property & source code ownership after final payment',
                      '30-Day post-launch warranty covering any bugs in our code',
                      'Mutual Non-Disclosure Agreement (NDA) upon request',
                      'Direct Slack, Teams, or email contact with your lead engineer',
                    ].map((text) => (
                      <Box key={text} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <CheckCircleIcon sx={{ fontSize: 18, color: '#00E676', mt: 0.2 }} />
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#222222' }}>
                          {text}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Box sx={{ p: { xs: 2.5, sm: 3 }, border: '3px solid #D02020', backgroundColor: '#FFF5F5', height: '100%' }}>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: '1.25rem' }}>
                    ✕ Excluded (Billed Separately / Direct):
                  </Typography>
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {[
                      'Cloud infrastructure & hosting charges (Vercel, AWS paid directly on your card)',
                      'Third-party paid API keys (OpenAI tokens, Stripe fees, domain purchase)',
                      'App store developer account fees (Apple $99/yr, Google $25 one-time)',
                      'Copywriting and licensed stock photo purchases (unless requested in SOW)',
                      'Out-of-scope feature additions (managed via written Change Requests)',
                    ].map((text) => (
                      <Box key={text} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                        <Typography sx={{ color: '#D02020', fontWeight: 900, fontSize: 18, lineHeight: 1 }}>
                          ✕
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 600, color: '#444444' }}>
                          {text}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Paper>

          {/* BOTTOM CTA */}
          <Box
            sx={{
              backgroundColor: '#121212',
              color: '#ffffff',
              border: '6px solid #121212',
              boxShadow: { xs: '6px 6px 0px #D02020', md: '10px 10px 0px #D02020' },
              p: { xs: 3, sm: 5, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.4rem', md: '3rem' }, fontWeight: 900, mb: 2, color: '#ffffff' }}>
              WANT A FIXED-PRICE PROPOSAL FOR YOUR PROJECT?
            </Typography>
            <Typography variant="body1" sx={{ color: '#E0E0E0', fontSize: { xs: '1rem', md: '1.15rem' }, maxWidth: 700, mx: 'auto', mb: 4, lineHeight: 1.6 }}>
              Tell us about your website URL or product concept. We review technical requirements and reply within 1 business day with clear next steps.
            </Typography>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  fontSize: '1.05rem',
                  py: 1.8,
                  px: 4,
                  border: '3px solid #ffffff',
                  boxShadow: '4px 4px 0px #ffffff',
                  width: { xs: '100%', sm: 'auto' },
                  '&:hover': {
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                  },
                }}
              >
                REQUEST A SCOPING PROPOSAL
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
