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
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BauhausAccordion from '@/components/BauhausAccordion';
import { servicesData } from '@/data/servicesData';
import { workData } from '@/data/workData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const IntegrationHubGraphic = dynamic(() => import('@/components/IntegrationHubGraphic'), {
  ssr: false,
  loading: () => <Box sx={{ minHeight: { xs: 0, md: 460 } }} />,
});

const projectTypeOptions = [
  '🌐 Custom Web Application & SaaS',
  '📱 Mobile App Development (iOS & Android)',
  '🤖 AI Solutions & Workflow Automation',
  '⚡ High-Performance Website & Portal',
  '🎨 UI/UX & Product Design',
  '☁️ Cloud Architecture & Dedicated Engineering',
];

const ENGINEERING_STACK = [
  'Next.js 16 & React',
  'TypeScript',
  'Node.js & Express',
  'Python & AI Pipelines',
  'MongoDB & PostgreSQL',
  'React Native (iOS/Android)',
  'Nginx & Linux Cloud',
  'Technical SEO & GEO',
];

const VERIFIED_PROFILES = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/code-minerals/' },
  { label: 'GitHub', href: 'https://github.com/codeminerals' },
  { label: 'Clutch', href: 'https://clutch.co/profile/code-minerals' },
  { label: 'Crunchbase', href: 'https://www.crunchbase.com/organization/code-minerals' },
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
    phone: '',
    websiteUrl: '',
    projectType: [projectTypeOptions[0]] as string[],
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
          phone: '',
          websiteUrl: '',
          projectType: [projectTypeOptions[0]],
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
                    SOFTWARE ENGINEERING &amp; DIGITAL SOLUTIONS • GLOBAL DELIVERY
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
                  We engineer modern web, mobile, and intelligent software solutions.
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
                  From custom web platforms and mobile apps to AI-powered automations, we build digital products that scale your business. Clean architecture, intuitive design, and transparent execution.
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
                    START A CONVERSATION
                  </Button>
                  <Button
                    component={Link}
                    href="/work"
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
                    VIEW OUR WORK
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
                    'Web & SaaS Engineering',
                    'Mobile App Development',
                    'AI & Automation Solutions',
                    'Full Code & IP Ownership',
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

              {/* Right Column: Interactive Graphic on Desktop, Clean Overview Card on Mobile */}
              <Grid size={{ xs: 12, md: 5 }}>
                {/* Desktop View */}
                <Box sx={{ display: { xs: 'none', md: 'block' } }}>
                  <IntegrationHubGraphic />
                </Box>

                {/* Mobile View: High-Impact Practice Snapshot */}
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
                          ENGINEERING STUDIO
                        </Typography>
                      </Box>
                      <Chip
                        label="FULL-LIFECYCLE"
                        size="small"
                        sx={{ height: 20, fontSize: '0.65rem', fontWeight: 900, backgroundColor: '#D02020', color: '#ffffff', borderRadius: 0 }}
                      />
                    </Box>

                    <Typography variant="h5" component="h2" sx={{ fontWeight: 900, color: '#ffffff', mb: 2, fontSize: '1.25rem' }}>
                      OUR CORE PRACTICES
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2, mb: 2.5 }}>
                      {[
                        { icon: '🌐', name: 'Web Applications & SaaS', note: 'Next.js, React, Node.js & Cloud Portals', border: '#D02020' },
                        { icon: '📱', name: 'Mobile App Engineering', note: 'Cross-platform iOS & Android on React Native', border: '#1040C0' },
                        { icon: '🤖', name: 'AI & Workflow Automation', note: 'Custom AI agents, document parsers & bots', border: '#F0C020' },
                        { icon: '🎨', name: 'UI/UX & Product Design', note: 'Modern design systems & user experiences', border: '#00E676' },
                      ].map((practice) => (
                        <Box
                          key={practice.name}
                          sx={{
                            p: 1.5,
                            backgroundColor: '#121212',
                            border: '2px solid #333333',
                            borderLeft: `5px solid ${practice.border}`,
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                          }}
                        >
                          <Box sx={{ pr: 1 }}>
                            <Typography variant="subtitle2" component="h3" sx={{ fontWeight: 900, color: '#ffffff', fontSize: '0.88rem' }}>
                              {practice.icon} {practice.name}
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'block', fontSize: '0.7rem', lineHeight: 1.3, mt: 0.3 }}>
                              {practice.note}
                            </Typography>
                          </Box>
                        </Box>
                      ))}
                    </Box>

                    <Box sx={{ pt: 1.5, borderTop: '1px solid #333333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="caption" sx={{ color: '#AAAAAA', fontWeight: 600, fontSize: '0.72rem' }}>
                        Clean Architecture • Weekly Demos
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#00E676', fontWeight: 900, fontSize: '0.72rem' }}>
                        Fast Response
                      </Typography>
                    </Box>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* 2. SPECIALIST PRACTICES */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#F0F0F0' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                01 / WHAT WE DO
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                SPECIALIST PRACTICES FOR MODERN BUSINESSES
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2.5, md: 4 }}>
              {[
                {
                  title: 'Web Application & SaaS Engineering',
                  desc: 'Robust, scalable web applications and multi-tenant SaaS platforms built with Next.js, React, Node.js, and modern cloud databases.',
                  border: '#D02020',
                  badge: 'WEB & SAAS',
                },
                {
                  title: 'Mobile App Development',
                  desc: 'Cross-platform mobile applications for iOS and Android engineered with React Native, delivering native performance and unified user experiences.',
                  border: '#1040C0',
                  badge: 'MOBILE APPS',
                },
                {
                  title: 'AI Solutions & Workflow Automation',
                  desc: 'Custom AI agents, intelligent document processing pipelines, and workflow automations integrated seamlessly into your existing operations.',
                  border: '#F0C020',
                  badge: 'AI & AUTOMATION',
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
                    <Typography variant="h4" component="h3" sx={{ fontWeight: 900, color: '#121212', mb: 1.5, fontSize: { xs: '1.3rem', md: '1.5rem' } }}>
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

        {/* 3. CORE SERVICE CAPABILITIES */}
        <Box id="capabilities" component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 } }} data-gsap-title>
              <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                02 / CORE CAPABILITIES
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                END-TO-END SOFTWARE SOLUTIONS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', fontSize: { xs: '1rem', md: '1.15rem' }, mt: 1 }}>
                From product architecture to deployment and scale, we handle the complete technical lifecycle.
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2.5, sm: 3, md: 3.5 }} sx={{ mb: 4 }}>
              {[
                {
                  offer: 'Custom Web Applications',
                  oneLine: 'Enterprise web portals, internal tools, and high-speed web platforms.',
                  category: 'WEB & CLOUD',
                  icon: <SpeedIcon sx={{ fontSize: 28 }} />,
                  color: '#D02020',
                },
                {
                  offer: 'SaaS Platforms & MVPs',
                  oneLine: 'Production-ready software products with authentication, billing, and admin panels.',
                  category: 'PRODUCT ENGINEERING',
                  icon: <RocketLaunchIcon sx={{ fontSize: 28 }} />,
                  color: '#1040C0',
                },
                {
                  offer: 'AI & Process Automation',
                  oneLine: 'Intelligent assistants, workflow automation, and custom model integrations.',
                  category: 'INTELLIGENT SYSTEMS',
                  icon: <SmartToyIcon sx={{ fontSize: 28 }} />,
                  color: '#F0C020',
                },
                {
                  offer: 'Mobile App Engineering',
                  oneLine: 'Unified iOS and Android applications with native-grade performance and UI.',
                  category: 'CROSS-PLATFORM',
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
                          label={s.category}
                          size="small"
                          sx={{
                            backgroundColor: '#F0C020',
                            color: '#121212',
                            fontWeight: 900,
                            borderRadius: 0,
                            border: '1.5px solid #121212',
                            fontSize: '0.68rem',
                          }}
                        />
                      </Box>
                      <Typography variant="h5" component="h3" sx={{ fontWeight: 900, mb: 1, fontSize: '1.2rem' }}>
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
                        DISCUSS THIS SOLUTION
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
                Looking for UI/UX product design, SEO optimization, or cloud migration?
              </Typography>
              <Link href="/services" style={{ textDecoration: 'none' }}>
                <Button variant="outlined" sx={{ fontWeight: 900, border: '2px solid #121212', color: '#121212', whiteSpace: 'nowrap', width: { xs: '100%', sm: 'auto' } }}>
                  EXPLORE ALL PRACTICES →
                </Button>
              </Link>
            </Paper>
          </Container>
        </Box>

        {/* 4. THE CODE MINERALS STANDARD */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#121212', color: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em', mb: 1 }}>
              03 / THE CODE MINERALS STANDARD
            </Typography>
            <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mb: { xs: 3.5, md: 5 }, color: '#ffffff' }}>
              WHAT YOU GET WITH EVERY PROJECT
            </Typography>

            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {[
                'Transparent project roadmaps and clear milestones before development begins.',
                'Regular live staging demonstrations so you have full visibility into progress.',
                'Complete intellectual property, design assets, and source code ownership.',
                'Dedicated post-launch warranty and technical maintenance support.',
                'Comprehensive Non-Disclosure Agreement (NDA) ensuring total confidentiality.',
                'Direct communication with senior engineers building your platform.',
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
              <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                04 / OUR PROCESS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                HOW WE DELIVER: 5 PREDICTABLE STEPS
              </Typography>
            </Box>

            <Grid container spacing={{ xs: 2, sm: 3 }}>
              {[
                { step: '01', title: 'DISCOVER', desc: 'In-depth requirements analysis, technical feasibility, and architectural roadmap.', bg: '#D02020', color: '#ffffff' },
                { step: '02', title: 'DESIGN', desc: 'Interactive prototypes, UX flows, and reusable design system components.', bg: '#1040C0', color: '#ffffff' },
                { step: '03', title: 'BUILD', desc: 'Production-ready engineering with modern frameworks and regular milestone demos.', bg: '#F0C020', color: '#121212' },
                { step: '04', title: 'LAUNCH', desc: 'Rigorous QA, security verification, and seamless cloud deployment.', bg: '#121212', color: '#ffffff' },
                { step: '05', title: 'SUPPORT', desc: 'Post-launch warranty, ongoing optimization, and technical guidance.', bg: '#00E676', color: '#121212' },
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
                      <Typography variant="h5" component="h3" sx={{ fontWeight: 900, mt: 0.5, fontSize: '1.25rem' }}>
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
              <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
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
                          label={project.engagementType}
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
                          {project.category} • {project.year}
                        </Typography>
                      </Box>

                      <Typography variant="h5" component="h3" sx={{ fontWeight: 900, mb: 1, fontSize: '1.25rem' }}>
                        {project.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', mb: 2, flexGrow: 1, lineHeight: 1.6, fontSize: '0.9rem' }}>
                        {project.shortDescription}
                      </Typography>
                      {project.results?.[0] && (
                        <Typography variant="caption" sx={{ color: '#121212', fontWeight: 700, mb: 2, display: 'block', backgroundColor: '#F7F7F7', p: 1, borderLeft: '3px solid #1040C0' }}>
                          Outcome: {project.results[0]}
                        </Typography>
                      )}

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

        {/* 7. FAQ */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Box sx={{ mb: { xs: 4, md: 6 }, textAlign: 'center' }} data-gsap-title>
              <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                06 / FREQUENTLY ASKED QUESTIONS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '1.65rem', sm: '2.2rem', md: '3rem' }, mt: 1 }}>
                COMMON QUESTIONS ABOUT WORKING WITH US
              </Typography>
            </Box>

            <BauhausAccordion />
          </Container>
        </Box>

        {/* 8. STUDIO LEADERSHIP, CREDENTIALS & ACCOUNTABILITY (E-E-A-T) */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 6, sm: 8, md: 9 }, borderBottom: '6px solid #121212', backgroundColor: '#F0F0F0' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 3, md: 4 } }}>
            <Grid container spacing={4} sx={{ alignItems: 'stretch' }}>
              <Grid size={{ xs: 12, md: 6 }} data-gsap-card>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, sm: 4 },
                    height: '100%',
                    backgroundColor: '#ffffff',
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em', mb: 1 }}>
                      LEADERSHIP &amp; ACCOUNTABILITY
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2.5 }}>
                      <Box
                        component="img"
                        src="/icon.png"
                        alt="Code Minerals Engineering Studio Emblem"
                        width={56}
                        height={56}
                        sx={{
                          width: 56,
                          height: 56,
                          border: '3px solid #121212',
                          backgroundColor: '#ffffff',
                          objectFit: 'contain',
                          flexShrink: 0,
                        }}
                      />
                      <Box>
                        <Typography variant="h4" component="h2" sx={{ fontWeight: 900, color: '#121212', fontSize: { xs: '1.35rem', md: '1.6rem' } }}>
                          Founded by Nikita Pandey
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 700, color: '#444444' }}>
                          Code Minerals • Software &amp; AI Engineering Studio (Est. 2024, Delhi NCR)
                        </Typography>
                      </Box>
                    </Box>
                    <Typography variant="body1" sx={{ color: '#333333', lineHeight: 1.65, mb: 3, fontSize: { xs: '0.94rem', md: '1rem' } }}>
                      Every project is led directly by our core engineering team in New Ashok Nagar, Delhi. We write clean, maintainable TypeScript and Python systems with full GitHub repository handover and mutual NDA protection.
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.2 }}>
                    <Button component={Link} href="/about" variant="contained" size="small" sx={{ backgroundColor: '#121212', color: '#ffffff', fontWeight: 900 }}>
                      ABOUT OUR STUDIO
                    </Button>
                    {VERIFIED_PROFILES.map((profile) => (
                      <Button
                        key={profile.label}
                        component="a"
                        href={profile.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        variant="outlined"
                        size="small"
                        sx={{ border: '2px solid #121212', color: '#121212', fontWeight: 800 }}
                      >
                        {profile.label} ↗
                      </Button>
                    ))}
                  </Box>
                </Paper>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }} data-gsap-card>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 3, sm: 4 },
                    height: '100%',
                    backgroundColor: '#ffffff',
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #1040C0',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em', mb: 1 }}>
                      PRODUCTION TECH STACK
                    </Typography>
                    <Typography variant="h4" component="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: { xs: '1.35rem', md: '1.6rem' } }}>
                      ENGINEERED FOR REAL-WORLD RELIABILITY
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#333333', lineHeight: 1.65, mb: 2.5, fontSize: { xs: '0.94rem', md: '1rem' } }}>
                      Our specialists build across modern web, mobile, and AI stacks—combining strict static typing, automated testing, and cloud Linux infrastructure.
                    </Typography>
                    <Box component="ul" sx={{ listStyle: 'none', m: 0, p: 0, display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
                      {ENGINEERING_STACK.map((tech) => (
                        <Box component="li" key={tech} sx={{ display: 'inline-flex' }}>
                          <Chip
                            label={tech}
                            size="small"
                            sx={{
                              backgroundColor: '#F0C020',
                              color: '#121212',
                              fontWeight: 800,
                              border: '2px solid #121212',
                              borderRadius: 0,
                            }}
                          />
                        </Box>
                      ))}
                    </Box>
                  </Box>

                  <Box sx={{ pt: 2, borderTop: '2px solid #E5E5E5', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212' }}>
                      Direct Email: hello@codeminerals.com
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#1040C0' }}>
                      <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</Link> • <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>Terms &amp; SLA</Link>
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* 9. BLOG / PERSPECTIVES (IF ANY) */}
        {latestBlogs && latestBlogs.length > 0 && (
          <Box component="section" sx={{ py: { xs: 8, md: 10 }, borderBottom: '6px solid #121212', backgroundColor: '#121212', color: '#ffffff' }}>
            <Container maxWidth="xl">
              <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Box>
                  <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em' }}>
                    07 / ENGINEERING PERSPECTIVES
                  </Typography>
                  <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.6rem' }, color: '#ffffff', fontWeight: 900 }}>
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
                      <Typography variant="h5" component="h3" sx={{ fontWeight: 900, color: '#ffffff', mb: 1, fontSize: '1.2rem' }}>
                        {b.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#AAAAAA', lineHeight: 1.6, mb: 1.5 }}>
                        {b.excerpt}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#E0E0E0', fontWeight: 700, display: 'block' }}>
                        By {b.author || 'Code Minerals Engineering Team'}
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
                <Typography variant="subtitle2" component="p" sx={{ fontWeight: 900, color: '#121212', letterSpacing: '0.1em' }}>
                  START A CONVERSATION
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.75rem', sm: '2.4rem', md: '3.2rem' }, mt: 1, mb: 2.5 }}>
                  HAVE A PROJECT IN MIND?
                </Typography>
                <Typography variant="body1" sx={{ color: '#121212', fontSize: { xs: '1rem', md: '1.15rem' }, mb: 3.5, fontWeight: 600, lineHeight: 1.6 }}>
                  Yes—tell us about your digital product, web application, or mobile app idea. Our software engineering team will review your requirements and respond within one business day.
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
                  <Typography variant="subtitle1" component="p" sx={{ fontWeight: 900 }}>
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
                  <Typography variant="h4" component="h3" sx={{ mb: 2.5, color: '#D02020', fontWeight: 900, fontSize: { xs: '1.4rem', md: '1.8rem' } }}>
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
                        label="Phone Number (Optional)"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Current Website URL (optional, for speed audit)"
                        name="websiteUrl"
                        placeholder="https://example.com"
                        value={formData.websiteUrl}
                        onChange={handleFormChange}
                      />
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
