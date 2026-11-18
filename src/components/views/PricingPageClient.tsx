'use client';

import React, { useState } from 'react';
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
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpeedIcon from '@mui/icons-material/Speed';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

interface PricingTier {
  id: string;
  name: string;
  icon: React.ReactNode;
  timeline: string;
  priceInr: string;
  priceUsd: string;
  badge?: string;
  badgeColor?: string;
  description: string;
  deliverables: string[];
  guarantee: string;
  ctaText: string;
  popular?: boolean;
}

const pricingTiers: PricingTier[] = [
  {
    id: 'speed-sprint',
    name: '48-Hour Speed Sprint',
    icon: <SpeedIcon sx={{ fontSize: 32 }} />,
    timeline: '48 Hours Execution',
    priceInr: '₹25,000',
    priceUsd: '$350',
    badge: '100% PERFORMANCE GUARANTEE',
    badgeColor: '#D02020',
    description: 'We turn slow Next.js & React websites into 95+ PageSpeed machines with sub-second LCP and zero layout shift.',
    deliverables: [
      'Elimination of render-blocking CSS & JS',
      'Image optimization & responsive srcSet pipelines',
      'Third-party script deferral & Web Worker isolation',
      '95+ Mobile & Desktop PageSpeed score handover',
      'Detailed Core Web Vitals diagnostic audit report',
    ],
    guarantee: '95+ PageSpeed guaranteed or 100% sprint refund.',
    ctaText: 'BOOK SPEED SPRINT',
  },
  {
    id: 'saas-mvp',
    name: '3-Week SaaS MVP Launchpad',
    icon: <RocketLaunchIcon sx={{ fontSize: 32 }} />,
    timeline: '21 Days to Production',
    priceInr: '₹1,50,000',
    priceUsd: '$2,000',
    badge: 'MOST POPULAR FOR FOUNDERS',
    badgeColor: '#1040C0',
    popular: true,
    description: 'Go from concept to revenue-generating SaaS product in 21 days with clean TypeScript and 100% IP ownership.',
    deliverables: [
      'Interactive Figma UI/UX prototype & design system',
      'Next.js 16 App Router + TypeScript + Tailwind CSS',
      'Secure User Authentication & RBAC permissions',
      'Stripe or Razorpay payment subscription checkout',
      'PostgreSQL / Supabase schema & API architecture',
      'Admin command dashboard with live business metrics',
      'CI/CD production deployment on Vercel / AWS',
      '30-Day post-launch warranty & GitHub transfer',
    ],
    guarantee: '3-Week fixed delivery or remaining labor is free.',
    ctaText: 'START 3-WEEK MVP',
  },
  {
    id: 'ai-pilot',
    name: 'Custom AI Automation Pilot',
    icon: <SmartToyIcon sx={{ fontSize: 32 }} />,
    timeline: '2–4 Weeks Sprint',
    priceInr: '₹65,000',
    priceUsd: '$900',
    badge: 'HIGH ROI AUTOMATION',
    badgeColor: '#F0C020',
    description: 'Autonomous AI pipelines, private RAG chatbots, and workflow automation that eliminate 20+ hours of manual labor weekly.',
    deliverables: [
      'Custom RAG knowledge assistant with vector search',
      'Document OCR parsing (invoices, resumes, contracts)',
      'Automated lead qualification & CRM webhook routing',
      'n8n / Zapier / LangChain orchestration architecture',
      'Enterprise data privacy with zero public model training',
    ],
    guarantee: 'Working prototype demo verified against your data.',
    ctaText: 'DEPLOY AI PILOT',
  },
  {
    id: 'mobile-app',
    name: 'Cross-Platform Mobile App',
    icon: <PhoneIphoneIcon sx={{ fontSize: 32 }} />,
    timeline: '3–5 Weeks Sprint',
    priceInr: '₹95,000',
    priceUsd: '$1,400',
    badge: 'SINGLE CODEBASE',
    badgeColor: '#121212',
    description: 'Unified Next.js + Capacitor architecture running smoothly across Web, iOS, and Android without double development costs.',
    deliverables: [
      'Unified Next.js 16 + Capacitor native runtime',
      'Native camera, biometrics, and push notifications',
      'Offline data caching & auto-sync upon reconnection',
      'Google Play Console & Apple App Store readiness',
      '100% shared business logic between Web and Mobile',
    ],
    guarantee: 'Complete store approval guidance & bug-free build.',
    ctaText: 'BUILD MOBILE APP',
  },
  {
    id: 'monthly-retainer',
    name: 'Monthly Engineering Retainer',
    icon: <SupportAgentIcon sx={{ fontSize: 32 }} />,
    timeline: 'Monthly SLA Retainer',
    priceInr: '₹30,000 / mo',
    priceUsd: '$450 / mo',
    badge: 'CONTINUOUS SCALE',
    badgeColor: '#00E676',
    description: 'Dedicated senior engineers on demand for ongoing feature sprints, speed monitoring, and emergency server triage.',
    deliverables: [
      '20 Dedicated senior engineering hours per month',
      'Continuous 95+ PageSpeed & uptime monitoring',
      'Dependency upgrades & security vulnerability patching',
      'Under 2-hour P1 critical incident triage',
      'Direct Slack/Teams channel with lead developer',
    ],
    guarantee: 'Cancel anytime with 15 days written notice.',
    ctaText: 'SECURE A RETAINER',
  },
];

export default function PricingPageClient() {
  const { heroRef } = useBauhausAnimation();
  const [currency, setCurrency] = useState<'INR' | 'USD'>('INR');

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          {/* Header */}
          <Box sx={{ mb: 6, textAlign: 'center', maxWidth: 860, mx: 'auto' }} data-gsap-section>
            <Chip
              label="TRANSPARENT SPRINT PRICING • ZERO HIDDEN FEES"
              sx={{
                backgroundColor: '#D02020',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.85rem',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                borderRadius: 0,
                px: 1.5,
                py: 0.8,
                mb: 3,
              }}
            />
            <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.8rem' }, mb: 3 }}>
              FIXED PRICING. GUARANTEED TIMELINES.
            </Typography>
            <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', lineHeight: 1.7, mb: 4 }}>
              No vague hourly estimates. No surprise agency invoices. We work in fixed-scope sprints with defined deliverables, milestone payments, and written performance guarantees.
            </Typography>

            {/* Currency Toggle */}
            <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#121212' }}>
                SHOW CURRENCY:
              </Typography>
              <ToggleButtonGroup
                value={currency}
                exclusive
                onChange={(_, val) => val && setCurrency(val)}
                sx={{
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  backgroundColor: '#ffffff',
                  borderRadius: 0,
                  '& .MuiToggleButton-root': {
                    border: 'none',
                    borderRadius: 0,
                    fontWeight: 900,
                    px: 3,
                    py: 1,
                    color: '#121212',
                    '&.Mui-selected': {
                      backgroundColor: '#F0C020',
                      color: '#121212',
                    },
                  },
                }}
              >
                <ToggleButton value="INR">₹ INR (India)</ToggleButton>
                <ToggleButton value="USD">$ USD (Global)</ToggleButton>
              </ToggleButtonGroup>
            </Box>
          </Box>

          {/* Pricing Grid */}
          <Grid container spacing={3.5} sx={{ mb: 10 }} data-gsap-section>
            {pricingTiers.map((tier) => (
              <Grid size={{ xs: 12, md: tier.popular ? 4 : 4, lg: 4 }} key={tier.id} data-gsap-card>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    border: tier.popular ? '6px solid #1040C0' : '4px solid #121212',
                    boxShadow: tier.popular ? '10px 10px 0px #121212' : '6px 6px 0px #121212',
                    backgroundColor: '#ffffff',
                    position: 'relative',
                  }}
                >
                  {tier.badge && (
                    <Box
                      sx={{
                        backgroundColor: tier.badgeColor || '#121212',
                        color: tier.badgeColor === '#F0C020' ? '#121212' : '#ffffff',
                        px: 2,
                        py: 0.8,
                        fontWeight: 900,
                        fontSize: '0.75rem',
                        letterSpacing: '0.08em',
                        borderBottom: '3px solid #121212',
                        textAlign: 'center',
                      }}
                    >
                      {tier.badge}
                    </Box>
                  )}

                  <CardContent sx={{ p: { xs: 3, sm: 4 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                      <Box sx={{ color: '#D02020' }}>{tier.icon}</Box>
                      <Typography variant="h5" sx={{ fontWeight: 900, fontSize: '1.25rem' }}>
                        {tier.name}
                      </Typography>
                    </Box>

                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666', mb: 2, display: 'block' }}>
                      ⏱ {tier.timeline}
                    </Typography>

                    <Box sx={{ mb: 2 }}>
                      <Typography variant="h3" sx={{ fontWeight: 900, color: '#121212', fontSize: '2.4rem', lineHeight: 1 }}>
                        {currency === 'INR' ? tier.priceInr : tier.priceUsd}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#666666', fontWeight: 700, mt: 0.5, display: 'block' }}>
                        Fixed price • No surprise fees
                      </Typography>
                    </Box>

                    <Typography variant="body2" sx={{ color: '#444444', mb: 3, lineHeight: 1.6, minHeight: 48 }}>
                      {tier.description}
                    </Typography>

                    <Box sx={{ mb: 3, flexGrow: 1 }}>
                      <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', mb: 1.5, fontSize: '0.85rem' }}>
                        WHAT IS DELIVERED:
                      </Typography>
                      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                        {tier.deliverables.map((item) => (
                          <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                            <CheckCircleIcon sx={{ fontSize: 16, color: '#00E676', mt: 0.3 }} />
                            <Typography variant="caption" sx={{ fontWeight: 600, color: '#222222', lineHeight: 1.4 }}>
                              {item}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>

                    {/* Guarantee Box */}
                    <Box
                      sx={{
                        p: 1.5,
                        backgroundColor: '#F5F5F5',
                        border: '2px dashed #121212',
                        mb: 3,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                      }}
                    >
                      <VerifiedIcon sx={{ fontSize: 18, color: '#1040C0' }} />
                      <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212' }}>
                        {tier.guarantee}
                      </Typography>
                    </Box>

                    <Link href="/contact" style={{ textDecoration: 'none', marginTop: 'auto' }}>
                      <Button
                        variant="contained"
                        fullWidth
                        size="large"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                          backgroundColor: tier.popular ? '#1040C0' : '#D02020',
                          color: '#ffffff',
                          fontWeight: 900,
                          py: 1.6,
                          fontSize: '0.95rem',
                          border: '3px solid #121212',
                          boxShadow: '4px 4px 0px #121212',
                          '&:hover': {
                            backgroundColor: tier.popular ? '#D02020' : '#1040C0',
                            boxShadow: '6px 6px 0px #121212',
                          },
                        }}
                      >
                        {tier.ctaText}
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* 30-40-30 MILESTONE MODEL EXPLAINER */}
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '10px 10px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 10,
            }}
          >
            <Typography variant="overline" sx={{ color: '#D02020', fontWeight: 900, letterSpacing: '0.1em' }}>
              HOW MILESTONE PAYMENTS WORK
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, fontWeight: 900, mb: 2 }}>
              OUR 30–40–30 TRANSPARENT PAYMENT MODEL
            </Typography>
            <Typography variant="body1" sx={{ color: '#444444', fontSize: '1.1rem', maxWidth: 850, mb: 5, lineHeight: 1.7 }}>
              Unlike agencies that demand 50% or 100% upfront, we tie our invoices strictly to tangible, testable deliverables so you maintain full control of your investment.
            </Typography>

            <Grid container spacing={3}>
              {[
                {
                  phase: '30%',
                  title: 'PROJECT KICKOFF',
                  timing: 'Sprint Commencement',
                  desc: 'Covers technical architecture audit, data schema modeling, interactive Figma UI/UX prototype, and locked Statement of Work (SOW).',
                  color: '#D02020',
                },
                {
                  phase: '40%',
                  title: 'STAGING DEMO SIGN-OFF',
                  timing: 'Mid-Sprint Milestone',
                  desc: 'Invoiced ONLY after you interact with a live, functional staging deployment on a test domain and verify all core features working.',
                  color: '#1040C0',
                },
                {
                  phase: '30%',
                  title: 'PRODUCTION & HANDOVER',
                  timing: 'Day 21 Handover',
                  desc: 'Released upon live production deployment, verified 95+ PageSpeed audit, and complete GitHub repository & IP assignment transfer.',
                  color: '#00E676',
                },
              ].map((m) => (
                <Grid size={{ xs: 12, md: 4 }} key={m.phase}>
                  <Box
                    sx={{
                      p: 3.5,
                      border: '3px solid #121212',
                      backgroundColor: '#F9F9F9',
                      boxShadow: '4px 4px 0px #121212',
                      height: '100%',
                    }}
                  >
                    <Typography variant="h2" sx={{ fontWeight: 900, color: m.color, fontSize: '2.8rem', mb: 1 }}>
                      {m.phase}
                    </Typography>
                    <Typography variant="h5" sx={{ fontWeight: 900, mb: 0.5, fontSize: '1.15rem' }}>
                      {m.title}
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666', display: 'block', mb: 2 }}>
                      ⏱ {m.timing}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#444444', lineHeight: 1.6, fontWeight: 500 }}>
                      {m.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 5, pt: 4, borderTop: '2px dashed #CCCCCC', display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', alignItems: { sm: 'center' }, gap: 2 }}>
              <Typography variant="body2" sx={{ fontWeight: 700, color: '#333333' }}>
                Protected by our written <strong>Guarantee & Refund Policy</strong>.
              </Typography>
              <Link href="/guarantee-and-refund-policy" style={{ textDecoration: 'none' }}>
                <Button variant="outlined" sx={{ border: '2px solid #121212', color: '#121212', fontWeight: 900 }}>
                  READ GUARANTEE TERMS →
                </Button>
              </Link>
            </Box>
          </Paper>

          {/* BOTTOM CTA */}
          <Box
            sx={{
              backgroundColor: '#121212',
              color: '#ffffff',
              border: '6px solid #121212',
              boxShadow: '10px 10px 0px #D02020',
              p: { xs: 4, md: 6 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3rem' }, fontWeight: 900, mb: 2, color: '#ffffff' }}>
              NEED A CUSTOM SPRINT OR SCOPE AUDIT?
            </Typography>
            <Typography variant="body1" sx={{ color: '#E0E0E0', fontSize: '1.15rem', maxWidth: 700, mx: 'auto', mb: 4 }}>
              Speak directly with a senior engineer. We will review your current website URL or product concept and provide a fixed-price roadmap within 24 business hours.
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
                  '&:hover': {
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                  },
                }}
              >
                REQUEST FIXED-PRICE PROPOSAL
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
