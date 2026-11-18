'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Card,
  CardContent,
  Chip,
  TextField,
  MenuItem,
  Snackbar,
  Alert,
  Checkbox,
  ListItemText,
  Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SendIcon from '@mui/icons-material/Send';
import SpeedIcon from '@mui/icons-material/Speed';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PhoneIphoneIcon from '@mui/icons-material/PhoneIphone';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BauhausAccordion from '@/components/BauhausAccordion';
import IntegrationHubGraphic from '@/components/IntegrationHubGraphic';
import { servicesData } from '@/data/servicesData';
import { workData } from '@/data/workData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const projectTypeOptions = [
  '⚡ Next.js Speed Sprint (5 business days)',
  '🚀 SaaS MVP Launchpad (4 Weeks - Fixed Scope)',
  '🤖 AI Automation Pilot (3–6 Weeks)',
  '📱 Mobile App (React Native + Expo)',
  '🌐 Custom Web Development & API Architecture',
  '🎨 UI/UX & High-Converting Product Design',
  '🔍 Technical SEO & GEO Search Visibility',
];

const budgetOptions = [
  'Under $2,000 (₹1.5 Lakhs)',
  '$2,000 – $5,000 (₹1.5L – ₹4 Lakhs)',
  '$5,000 – $10,000 (₹4L – ₹8 Lakhs)',
  '$10,000+ (₹8 Lakhs+)',
  'Not sure (Let’s discuss in scoping call)',
];

export interface HomePageBlogItem {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  category?: string;
  coverImage?: string;
  readTime?: string;
  author?: string;
  publishedAt?: string;
}

export interface HomePageClientProps {
  latestBlogs?: HomePageBlogItem[];
}

export default function Home({ latestBlogs = [] }: HomePageClientProps) {
  const router = useRouter();
  const { heroRef } = useBauhausAnimation();
  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    websiteUrl: '',
    projectType: [projectTypeOptions[0]] as string[],
    budget: budgetOptions[1],
    message: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          projectType: Array.isArray(formData.projectType)
            ? formData.projectType.join(', ')
            : formData.projectType,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setFormData({
          name: '',
          email: '',
          websiteUrl: '',
          projectType: [projectTypeOptions[0]],
          budget: budgetOptions[1],
          message: '',
        });
        router.push('/thank-you');
      } else {
        setSnackbar({ open: true, message: data.message || 'Submission failed.', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Server error. Please try again.', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* 1. HERO SECTION */}
        <Box
          component="section"
          sx={{
            py: { xs: 4, sm: 6, md: 8 },
            position: 'relative',
            borderBottom: '6px solid #121212',
            backgroundColor: '#ffffff',
          }}
          className="bauhaus-grid-pattern"
        >
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Grid container spacing={{ xs: 3.5, md: 4, lg: 6 }} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 7 }}>
                <Box sx={{ mb: 1.5 }}>
                  <Box
                    className="gsap-hero-badge"
                    sx={{
                      display: 'inline-block',
                      backgroundColor: '#1040C0',
                      color: '#ffffff',
                      border: '2.5px solid #121212',
                      boxShadow: '3px 3px 0px #121212',
                      px: { xs: 1.2, sm: 1.6 },
                      py: 0.5,
                      fontWeight: 900,
                      fontSize: { xs: '0.68rem', sm: '0.78rem' },
                      letterSpacing: '0.06em',
                    }}
                  >
                    SOFTWARE STUDIO • DELHI NCR &amp; GLOBAL
                  </Box>
                </Box>

                <Typography
                  className="gsap-hero-title"
                  variant="h1"
                  sx={{
                    fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3.1rem', lg: '3.5rem' },
                    lineHeight: { xs: 1.15, sm: 1.12, md: 1.05 },
                    letterSpacing: '-0.025em',
                    mb: { xs: 2, md: 2.5 },
                  }}
                >
                  Fast Next.js websites, SaaS MVPs and AI automation for growing businesses.
                </Typography>

                <Typography
                  className="gsap-hero-text"
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.98rem', sm: '1.1rem', md: '1.2rem' },
                    color: '#333333',
                    mb: { xs: 3, md: 3.5 },
                    maxWidth: '680px',
                    fontWeight: 500,
                    lineHeight: { xs: 1.5, md: 1.6 },
                  }}
                >
                  Fixed scope, fixed-price proposals, weekly demos. You own 100% of the code after final payment.
                </Typography>

                <Box
                  className="gsap-hero-buttons"
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    gap: 1.5,
                    mb: { xs: 3, md: 3.5 },
                  }}
                >
                  <Button
                    variant="contained"
                    color="primary"
                    size="large"
                    onClick={() => scrollToSection('contact')}
                    sx={{
                      py: { xs: 1.5, md: 1.4 },
                      px: 3.5,
                      fontWeight: 900,
                      fontSize: { xs: '0.95rem', md: '0.95rem' },
                      width: { xs: '100%', sm: 'auto' },
                      textAlign: 'center',
                    }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    GET A FREE AUDIT
                  </Button>
                  <Button
                    component={Link}
                    href="/pricing"
                    variant="outlined"
                    size="large"
                    sx={{
                      py: { xs: 1.5, md: 1.4 },
                      px: 3.2,
                      fontWeight: 900,
                      fontSize: { xs: '0.95rem', md: '0.95rem' },
                      width: { xs: '100%', sm: 'auto' },
                      textAlign: 'center',
                    }}
                  >
                    SEE HOW PRICING WORKS
                  </Button>
                </Box>

                {/* TRUST STRIP (2x2 Grid on Mobile, 4 in row on Desktop) */}
                <Box
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, auto)' },
                    gap: 1.2,
                  }}
                >
                  {[
                    'Written fixed-price proposals',
                    '100% code ownership',
                    '30-day bug warranty',
                    'NDA on request',
                  ].map((label, idx) => (
                    <Box
                      key={label}
                      sx={{
                        backgroundColor: idx === 0 ? '#F0C020' : idx === 1 ? '#D02020' : idx === 2 ? '#1040C0' : '#121212',
                        color: idx === 0 ? '#121212' : '#ffffff',
                        border: '2.5px solid #121212',
                        boxShadow: '2.5px 2.5px 0px #121212',
                        px: { xs: 1, sm: 1.4 },
                        py: { xs: 0.6, sm: 0.45 },
                        fontWeight: 900,
                        fontSize: { xs: '0.72rem', sm: '0.75rem' },
                        letterSpacing: '0.02em',
                        textAlign: 'center',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      ✓ {label}
                    </Box>
                  ))}
                </Box>
              </Grid>

              {/* Right Column: Interactive Graphic on Desktop, Clean Sprint Card on Mobile */}
              <Grid size={{ xs: 12, md: 5 }}>
                {/* Desktop View */}
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                  <IntegrationHubGraphic />
                </Box>

                {/* Mobile View: High-Impact Sprint Snapshot */}
                <Box sx={{ display: { xs: 'block', md: 'none' }, mt: { xs: 1, sm: 2 } }}>
                  <Paper
                    elevation={0}
                    sx={{
                      backgroundColor: '#1E1E1E',
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #F0C020',
                      p: 2.5,
                      color: '#ffffff',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Box sx={{ width: 9, height: 9, borderRadius: '50%', backgroundColor: '#00E676', boxShadow: '0 0 8px #00E676' }} />
                        <Typography variant="caption" sx={{ color: '#00E676', fontWeight: 900, letterSpacing: '0.08em', fontSize: '0.72rem' }}>
                          Q4 SPRINT CAPACITY READY
                        </Typography>
                      </Box>
                      <Chip
                        label="FIXED SCOPE"
                        size="small"
                        sx={{ height: 20, fontSize: '0.65rem', fontWeight: 900, backgroundColor: '#D02020', color: '#ffffff', borderRadius: 0 }}
                      />
                    </Box>

                    <Typography variant="h5" sx={{ fontWeight: 900, color: '#ffffff', mb: 2, fontSize: '1.25rem' }}>
                      OUR 4 FLAGSHIP SPRINTS
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 2.5 }}>
                      {[
                        { icon: '⚡', name: 'Speed Sprint', time: '5 Days', note: '95+ Mobile PageSpeed or free rework', border: '#D02020' },
                        { icon: '🚀', name: 'MVP Launchpad', time: '4 Weeks', note: 'Next.js 16 + Auth + Stripe + Admin', border: '#1040C0' },
                        { icon: '🤖', name: 'AI Automation', time: '3–6 Wks', note: 'Custom RAG agents & workflows', border: '#F0C020' },
                        { icon: '📱', name: 'Mobile App', time: '5–8 Wks', note: 'React Native + Expo (iOS & Android)', border: '#00E676' },
                      ].map((sprint) => (
                        <Box
                          key={sprint.name}
                          sx={{
                            p: 1.5,
                            backgroundColor: '#121212',
                            border: '2px solid #333333',
                            borderLeft: `5px solid ${sprint.border}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <Box sx={{ pr: 1 }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#ffffff', fontSize: '0.88rem' }}>
                              {sprint.icon} {sprint.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'block', fontSize: '0.7rem', lineHeight: 1.3, mt: 0.3 }}>
                              {sprint.note}
                            </Typography>
                          </Box>
                          <Chip
                            label={sprint.time}
                            size="small"
                            sx={{
                              backgroundColor: '#262626',
                              color: '#F0C020',
                              fontWeight: 900,
                              fontSize: '0.7rem',
                              border: '1px solid #444444',
                              borderRadius: 0,
                              flexShrink: 0,
                            }}
                          />
                        </Box>
                      ))}
                    </Box>

                    <Box sx={{ pt: 1.5, borderTop: '1px solid #333333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#AAAAAA', fontWeight: 600, fontSize: '0.72rem' }}>
                        100% Code Handover • Weekly Demos
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#00E676', fontWeight: 900, fontSize: '0.72rem' }}>
                        Under 1 Day Reply
                      </Typography>
                    </Box>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* 2. PROBLEMS WE FIX */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#F0F0F0' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                01 / TARGETED SOLUTIONS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                PROBLEMS WE SOLVE FOR FOUNDERS &amp; BUSINESSES
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2.5, md: 4 }}>
              {[
                {
                  title: 'Your site is slow.',
                  desc: 'Slow pages cost you visitors, paid ad conversions, and search rankings. We fix the causes and show you the measured before and after.',
                  border: '#D02020',
                  badge: 'SPEED & CWV',
                },
                {
                  title: 'Your product idea is stuck.',
                  desc: 'We scope it tightly and ship a working production MVP in 4 weeks, with authentication, Stripe/Razorpay billing, and an admin command panel.',
                  border: '#1040C0',
                  badge: '4-WEEK MVP',
                },
                {
                  title: 'Your team repeats manual work.',
                  desc: 'We add custom AI assistants, document parsers, and workflow automations directly to the tools and databases you already use.',
                  border: '#F0C020',
                  badge: 'AI AUTOMATION',
                },
              ].map((p) => (
                <Grid size={{ xs: 12, md: 4 }} key={p.title} data-gsap-card>
                  <Paper
                    elevation={0}
                    sx={{
                      p: { xs: 3, sm: 4 },
                      height: '100%',
                      backgroundColor: '#ffffff',
                      border: '4px solid #121212',
                      borderTop: `8px solid ${p.border}`,
                      boxShadow: '6px 6px 0px #121212',
                    }}
                  >
                    <Chip
                      label={p.badge}
                      size="small"
                      sx={{
                        backgroundColor: '#121212',
                        color: '#ffffff',
                        fontWeight: 900,
                        fontSize: '0.7rem',
                        mb: 2,
                        borderRadius: 0,
                      }}
                    />
                    <Typography variant="h4" sx={{ fontWeight: 900, color: '#121212', mb: 1.5, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
                      {p.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.6, fontWeight: 500, fontSize: { xs: '0.92rem', md: '1rem' } }}>
                      {p.desc}
                    </Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 3. FOUR WAYS TO START (SPRINT PACKAGES) */}
        <Box id="sprints" component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                02 / FOUR WAYS TO START
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                FIXED-SCOPE SPRINT OFFERS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', fontSize: { xs: '1rem', md: '1.15rem' }, mt: 1 }}>
                Choose a structured sprint to get working software quickly with predictable delivery.
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }} sx={{ mb: 4 }}>
              {[
                {
                  offer: 'Speed Sprint',
                  oneLine: 'Faster Next.js pages with a measured before and after.',
                  timeline: '5 business days',
                  icon: <SpeedIcon sx={{ fontSize: 28 }} />,
                  color: '#D02020',
                },
                {
                  offer: 'MVP Launchpad',
                  oneLine: 'Production-ready SaaS MVP with auth, billing & admin.',
                  timeline: '4 weeks',
                  icon: <RocketLaunchIcon sx={{ fontSize: 28 }} />,
                  color: '#1040C0',
                },
                {
                  offer: 'AI Automation Pilot',
                  oneLine: 'One targeted AI use case, live in your workflow and measured.',
                  timeline: '3–6 weeks',
                  icon: <SmartToyIcon sx={{ fontSize: 28 }} />,
                  color: '#F0C020',
                },
                {
                  offer: 'Mobile App',
                  oneLine: 'iOS and Android from one high-performance React Native codebase.',
                  timeline: '5–8 weeks',
                  icon: <PhoneIphoneIcon sx={{ fontSize: 28 }} />,
                  color: '#121212',
                },
              ].map((s) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={s.offer} data-gsap-card>
                  <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 0.5, border: '4px solid #121212', boxShadow: '6px 6px 0px #121212' }}>
                    <CardContent sx={{ p: { xs: 2.5, sm: 3 }, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                        <Box sx={{ color: s.color }}>{s.icon}</Box>
                        <Chip
                          label={s.timeline}
                          size="small"
                          sx={{
                            backgroundColor: '#F0C020',
                            color: '#121212',
                            fontWeight: 900,
                            borderRadius: 0,
                            border: '1.5px solid #121212',
                            fontSize: '0.72rem',
                          }}
                        />
                      </Box>
                      <Typography variant="h5" sx={{ fontWeight: 900, mb: 1, fontSize: '1.2rem' }}>
                        {s.offer}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', lineHeight: 1.55, flexGrow: 1, mb: 2.5, fontSize: '0.9rem' }}>
                        {s.oneLine}
                      </Typography>
                      <Button
                        variant="contained"
                        size="medium"
                        fullWidth
                        onClick={() => scrollToSection('contact')}
                        sx={{
                          backgroundColor: '#121212',
                          color: '#ffffff',
                          fontWeight: 900,
                          py: 1.2,
                          fontSize: '0.85rem',
                          '&:hover': {
                            backgroundColor: '#D02020',
                          },
                        }}
                      >
                        SCOPE THIS SPRINT
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, sm: 3 },
                backgroundColor: '#F9F9F9',
                border: '3px dashed #121212',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                justifyContent: 'space-between',
                alignItems: { sm: 'center' },
                gap: 2,
              }}
            >
              <Typography variant="body1" sx={{ fontWeight: 700, color: '#222222', fontSize: { xs: '0.9rem', md: '1rem' } }}>
                Need something else? We also build websites, native Android apps, UI/UX, SEO, and branding.
              </Typography>
              <Link href="/services" style={{ textDecoration: 'none' }}>
                <Button variant="outlined" sx={{ fontWeight: 900, border: '2px solid #121212', color: '#121212', whiteSpace: 'nowrap', width: { xs: '100%', sm: 'auto' } }}>
                  SEE ALL SERVICES →
                </Button>
              </Link>
            </Paper>
          </Container>
        </Box>

        {/* 4. WHAT YOU GET WITH EVERY PROJECT */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#121212', color: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em', mb: 1 }}>
              03 / THE CODE MINERALS STANDARD
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mb: { xs: 3.5, md: 5 }, color: '#ffffff' }}>
              WHAT YOU GET WITH EVERY PROJECT
            </Typography>

            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {[
                'A written proposal with scope, timeline, fixed price and milestones before we start.',
                'A live staging link and a short walkthrough demo every week.',
                '100% ownership of code, designs, and database schemas after final payment.',
                'A complimentary 30-day warranty on bugs in our code.',
                'A mutual Non-Disclosure Agreement (NDA) on request.',
                'Direct contact with the engineer building your project, via dedicated Slack or email updates.',
              ].map((item, idx) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={idx}>
                  <Box sx={{ p: { xs: 2.5, sm: 3 }, border: '3px solid #333333', backgroundColor: '#1E1E1E', height: '100%', display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <CheckCircleIcon sx={{ fontSize: 20, color: '#00E676', mt: 0.3 }} />
                    <Typography variant="body1" sx={{ color: '#E0E0E0', fontWeight: 600, lineHeight: 1.55, fontSize: { xs: '0.9rem', md: '1rem' } }}>
                      {item}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 5. HOW WE WORK (5 STEPS) */}
        <Box id="process" component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                04 / OUR PROCESS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                HOW WE DELIVER: 5 PREDICTABLE STEPS
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {[
                { step: '01', title: 'DISCOVER', desc: 'Requirements analysis, database schema modeling, and a written fixed-price proposal.', bg: '#D02020', color: '#ffffff' },
                { step: '02', title: 'DESIGN', desc: 'Clickable interactive Figma prototype, user flows, and design system tokens.', bg: '#1040C0', color: '#ffffff' },
                { step: '03', title: 'BUILD', desc: 'Next.js 16 or React Native engineering with weekly live staging demonstrations.', bg: '#F0C020', color: '#121212' },
                { step: '04', title: 'LAUNCH', desc: 'Production deployment, performance verification, and complete GitHub repository handover.', bg: '#121212', color: '#ffffff' },
                { step: '05', title: 'SUPPORT', desc: '30-Day complimentary bug-fix warranty and optional ongoing SLA maintenance.', bg: '#00E676', color: '#121212' },
              ].map((s) => (
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={s.step} data-gsap-card>
                  <Box
                    sx={{
                      p: { xs: 2.5, sm: 3 },
                      backgroundColor: s.bg,
                      color: s.color,
                      border: '4px solid #121212',
                      boxShadow: '5px 5px 0px #121212',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Box sx={{ mb: 1.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 900, letterSpacing: '0.1em', opacity: 0.9, fontSize: '0.72rem' }}>
                        STEP {s.step}
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 900, mt: 0.5, fontSize: '1.25rem' }}>
                        {s.title}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.5, opacity: 0.95, fontSize: '0.88rem' }}>
                      {s.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ mt: 5, textAlign: 'center' }}>
              <Link href="/process" style={{ textDecoration: 'none' }}>
                <Button variant="outlined" sx={{ fontWeight: 900, border: '2px solid #121212', color: '#121212', py: 1.2, px: 3, width: { xs: '100%', sm: 'auto' } }}>
                  EXPLORE DETAILED PROCESS &amp; DELIVERABLES →
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>

        {/* 6. SELECTED WORK (REFERENCE BUILDS) */}
        <Box id="work" component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#F0F0F0' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                05 / SELECTED WORK
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                REFERENCE BUILDS &amp; CLIENT PROJECTS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', fontSize: { xs: '1rem', md: '1.15rem' }, mt: 1 }}>
                Explore production-grade architectures and engineering concepts delivered by our studio.
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2.5, md: 4 }} sx={{ mb: 4 }}>
              {workData.slice(0, 3).map((project) => (
                <Grid size={{ xs: 12, md: 4 }} key={project.id} data-gsap-card>
                  <Card sx={{ height: '100%', p: 0.5, border: '4px solid #121212', boxShadow: '6px 6px 0px #121212' }}>
                    <CardContent sx={{ p: { xs: 2.5, sm: 3.5 }, display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, alignItems: 'center' }}>
                        <Chip
                          label="Reference build"
                          size="small"
                          sx={{
                            backgroundColor: '#F0C020',
                            color: '#121212',
                            fontWeight: 900,
                            borderRadius: 0,
                            border: '1.5px solid #121212',
                            fontSize: '0.7rem',
                          }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666' }}>
                          {project.category}
                        </Typography>
                      </Box>

                      <Typography variant="h5" sx={{ fontWeight: 900, mb: 1, fontSize: '1.25rem' }}>
                        {project.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', mb: 2.5, flexGrow: 1, lineHeight: 1.6, fontSize: '0.9rem' }}>
                        {project.shortDescription}
                      </Typography>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, mb: 3 }}>
                        {project.technologies.slice(0, 4).map((t) => (
                          <Chip key={t} label={t} size="small" variant="outlined" sx={{ borderRadius: 0, fontSize: '0.72rem' }} />
                        ))}
                      </Box>

                      <Link href={`/work/${project.slug}`} style={{ textDecoration: 'none', marginTop: 'auto' }}>
                        <Button variant="contained" color="primary" fullWidth endIcon={<ArrowForwardIcon />} sx={{ fontWeight: 900, py: 1.2 }}>
                          VIEW ARCHITECTURE BREAKDOWN
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            <Box sx={{ textAlign: 'center' }}>
              <Link href="/work" style={{ textDecoration: 'none' }}>
                <Button variant="contained" size="large" sx={{ backgroundColor: '#121212', color: '#ffffff', fontWeight: 900, px: 4, py: 1.4, width: { xs: '100%', sm: 'auto' } }}>
                  VIEW ALL SELECTED WORK →
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>

        {/* 7. HOW PRICING WORKS (SHORT CALLOUT) */}
        <Box component="section" sx={{ py: { xs: 4, sm: 5, md: 6 }, backgroundColor: '#FFF9E6', borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { md: 'center' }, gap: 3 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.08em', mb: 0.5 }}>
                  PRICING PHILOSOPHY
                </Typography>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.4rem', sm: '1.8rem', md: '2.2rem' }, fontWeight: 900 }}>
                  Every project is scoped individually with fixed-price proposals.
                </Typography>
                <Typography variant="body2" sx={{ color: '#444444', mt: 0.5, fontWeight: 500, fontSize: { xs: '0.88rem', md: '0.95rem' } }}>
                  After a free 20-minute call you receive a locked Statement of Work. No surprise bills.
                </Typography>
              </Box>
              <Link href="/pricing" style={{ textDecoration: 'none', flexShrink: 0 }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    fontWeight: 900,
                    px: 3.5,
                    py: 1.4,
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    width: { xs: '100%', sm: 'auto' },
                  }}
                >
                  READ HOW PRICING WORKS
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>

        {/* 8. FAQ */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                06 / FREQUENTLY ASKED QUESTIONS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                COMMON QUESTIONS ABOUT WORKING WITH US
              </Typography>
            </Box>

            <BauhausAccordion />
          </Container>
        </Box>

        {/* 9. BLOG / PERSPECTIVES (IF ANY) */}
        {latestBlogs && latestBlogs.length > 0 && (
          <Box component="section" sx={{ py: { xs: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#121212', color: '#ffffff' }}>
            <Container maxWidth="xl">
              <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em' }}>
                    07 / ENGINEERING PERSPECTIVES
                  </Typography>
                  <Typography variant="h3" sx={{ fontSize: { xs: '1.8rem', md: '2.6rem' }, color: '#ffffff', fontWeight: 900 }}>
                    LATEST ARTICLES &amp; GUIDES
                  </Typography>
                </Box>
                <Link href="/blogs" style={{ textDecoration: 'none' }}>
                  <Button variant="outlined" sx={{ color: '#F0C020', borderColor: '#F0C020', fontWeight: 900 }}>
                    VIEW ALL →
                  </Button>
                </Link>
              </Box>

              <Grid container spacing={3}>
                {latestBlogs.slice(0, 3).map((b) => (
                  <Grid size={{ xs: 12, md: 4 }} key={b.slug}>
                    <Card
                      component={Link}
                      href={`/blogs/${b.slug}`}
                      sx={{
                        p: 3,
                        backgroundColor: '#1E1E1E',
                        color: '#ffffff',
                        border: '3px solid #333333',
                        textDecoration: 'none',
                        display: 'block',
                        height: '100%',
                        '&:hover': { borderColor: '#F0C020' },
                      }}
                    >
                      <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 800, mb: 1, display: 'block' }}>
                        {b.category || 'TECH'} • {b.readTime || '5 min read'}
                      </Typography>
                      <Typography variant="h5" sx={{ fontWeight: 900, color: '#ffffff', mb: 1, fontSize: '1.2rem' }}>
                        {b.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#AAAAAA', lineHeight: 1.6 }}>
                        {b.excerpt}
                      </Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </Box>
        )}

        {/* 10. FINAL CTA & CONTACT FORM */}
        <Box id="contact" component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, backgroundColor: '#F0C020', borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: 'flex-start' }}>
              <Grid size={{ xs: 12, md: 5 }} data-gsap-card>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', letterSpacing: '0.1em' }}>
                  LET&apos;S TALK ABOUT YOUR PROJECT
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3.2rem' }, mt: 1, mb: 2.5 }}>
                  NOT SURE WHERE TO START?
                </Typography>
                <Typography variant="body1" sx={{ color: '#121212', fontSize: { xs: '1rem', md: '1.15rem' }, mb: 3.5, fontWeight: 600, lineHeight: 1.6 }}>
                  Send us your website URL or product idea. We reply within 1 business day with clear, actionable next steps.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, mb: 3.5 }}>
                  {[
                    'Direct reply within 1 business day',
                    'Free technical scope & architecture review',
                    'Zero obligation, no high-pressure sales reps',
                    'Mutual NDA upon request',
                  ].map((text) => (
                    <Box key={text} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ backgroundColor: '#121212', color: '#ffffff', width: 20, height: 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 900, flexShrink: 0 }}>✓</Box>
                      <Typography sx={{ color: '#121212', fontWeight: 800, fontSize: '0.9rem' }}>{text}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ p: 2.5, border: '3px solid #121212', backgroundColor: '#ffffff', boxShadow: '4px 4px 0px #121212' }}>
                  <Typography variant="caption" sx={{ fontWeight: 900, color: '#D02020', display: 'block', mb: 0.5 }}>
                    DIRECT EMAIL
                  </Typography>
                  <Typography variant="subtitle1" sx={{ fontWeight: 900 }}>
                    hello@codeminerals.com
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#666666', fontWeight: 700 }}>
                    Delhi NCR, India • Working with clients worldwide
                  </Typography>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }} data-gsap-card>
                <Box
                  component="form"
                  onSubmit={handleFormSubmit}
                  sx={{
                    backgroundColor: '#ffffff',
                    border: '5px solid #121212',
                    boxShadow: { xs: '6px 6px 0px #121212', md: '10px 10px 0px #121212' },
                    p: { xs: 2.5, sm: 4, md: 5 },
                  }}
                >
                  <Typography variant="h4" sx={{ mb: 2.5, color: '#D02020', fontWeight: 900, fontSize: { xs: '1.4rem', md: '1.8rem' } }}>
                    PROJECT INQUIRY
                  </Typography>

                  <Grid container spacing={2.5}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Your Name *"
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Work Email *"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Current Website URL (if any)"
                        name="websiteUrl"
                        placeholder="https://example.com"
                        value={formData.websiteUrl}
                        onChange={handleFormChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select
                        fullWidth
                        label="Approximate Budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleFormChange}
                      >
                        {budgetOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <TextField
                        select
                        fullWidth
                        label="What do you need help with? *"
                        name="projectType"
                        value={formData.projectType}
                        onChange={(e) => {
                          const val = e.target.value;
                          setFormData({
                            ...formData,
                            projectType: typeof val === 'string' ? val.split(',') : val,
                          });
                        }}
                        slotProps={{
                          select: {
                            multiple: true,
                            renderValue: (selected) => (
                              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                                {(selected as string[]).map((value) => (
                                  <Chip
                                    key={value}
                                    label={value}
                                    size="small"
                                    sx={{
                                      backgroundColor: '#121212',
                                      color: '#ffffff',
                                      fontWeight: 800,
                                      fontSize: '0.75rem',
                                    }}
                                  />
                                ))}
                              </Box>
                            ),
                          },
                        }}
                      >
                        {projectTypeOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            <Checkbox checked={formData.projectType.indexOf(opt) > -1} />
                            <ListItemText primary={opt} />
                          </MenuItem>
                        ))}
                      </TextField>
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={4}
                        label="Tell us about your project or bottleneck *"
                        name="message"
                        placeholder="What are you building? What is the current challenge or timeline?"
                        value={formData.message}
                        onChange={handleFormChange}
                        required
                      />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        color="primary"
                        size="large"
                        fullWidth
                        disabled={submitting}
                        endIcon={<SendIcon />}
                        sx={{ py: 1.8, fontSize: '1rem', fontWeight: 900 }}
                      >
                        {submitting ? 'SENDING INQUIRY...' : 'SEND INQUIRY (REPLY WITHIN 1 BUSINESS DAY)'}
                      </Button>
                    </Grid>
                  </Grid>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>

      {/* Feedback Toast */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          icon={<CheckCircleIcon />}
          sx={{ border: '3px solid #121212', borderRadius: 0, fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Footer />
    </Box>
  );
}
