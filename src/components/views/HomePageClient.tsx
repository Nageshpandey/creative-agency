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
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import SendIcon from '@mui/icons-material/Send';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BauhausAccordion from '@/components/BauhausAccordion';
import IntegrationHubGraphic from '@/components/IntegrationHubGraphic';
import StructuredData from '@/components/StructuredData';
import WhatsAppWidget from '@/components/WhatsAppWidget';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';
import { servicesData } from '@/data/servicesData';
import { workData } from '@/data/workData';
import { solutionsData } from '@/data/solutionsData';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const projectTypeOptions = [
  '⚡ Next.js Performance & 95+ PageSpeed Sprint (48 Hours)',
  '🚀 SaaS MVP Launchpad (3 Weeks - Fixed Price)',
  '🤖 Custom AI Agents & Workflow Automation',
  '📱 Cross-Platform Mobile App (Capacitor / iOS / Android)',
  '🔍 Technical SEO & AI Search Visibility (GEO)',
  '🎨 UI/UX & High-Converting Product Design',
  '💼 Custom Software Architecture Consultation',
];

const timelineOptions = [
  'Immediate (< 1 Week Kickoff)',
  '3 Weeks (Core SaaS MVP Sprint)',
  '1–2 Months (Multi-Phase Build)',
  'Exploring / Planning Stage',
];

const budgetOptions = [
  '₹25,000 – ₹50,000 ($300 – $600) • Speed Sprint',
  '₹50,000 – ₹1,50,000 ($600 – $1,800) • AI Pilot / Design',
  '₹1,50,000 – ₹3,00,000 ($1,800 – $3,600) • Full SaaS MVP',
  '₹3,00,000+ ($3,600+) • Enterprise Scale',
];

const workCategories = ['ALL', 'SAAS', 'WEB APPLICATION', 'MOBILE APP', 'AI SOLUTION', 'DASHBOARD'] as const;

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
  const [activeWorkTab, setActiveWorkTab] = useState<string>('ALL');
  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    websiteUrl: '',
    projectType: [projectTypeOptions[0]] as string[],
    timeline: timelineOptions[1],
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
          company: '',
          phone: '',
          websiteUrl: '',
          projectType: [projectTypeOptions[0]],
          timeline: timelineOptions[1],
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
        {/* HERO SECTION */}
        <Box
          component="section"
          sx={{
            py: { xs: 4, sm: 5, md: 4.5, lg: 5.5 },
            position: 'relative',
            borderBottom: '6px solid #121212',
            backgroundColor: '#ffffff',
          }}
          className="bauhaus-grid-pattern"
        >
          <Container maxWidth="xl">
            <Grid container spacing={{ xs: 4, md: 4, lg: 5 }} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 6.5 }}>
                {/* TOP BADGES ROW (INLINE COMPACT) */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5, mb: { xs: 1.8, md: 2 } }}>
                  <Box
                    className="gsap-hero-badge"
                    sx={{
                      display: 'inline-block',
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      border: '2.5px solid #121212',
                      boxShadow: '3px 3px 0px #121212',
                      px: 1.6,
                      py: 0.5,
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: 900, letterSpacing: '0.08em', fontSize: { xs: '0.72rem', md: '0.75rem' } }}>
                      ⚡ 95+ PAGESPEED & 3-WEEK SAAS LAUNCH GUARANTEE
                    </Typography>
                  </Box>

                  {latestBlogs && latestBlogs.length > 0 && (
                    <Box
                      component={Link}
                      href={`/blogs/${latestBlogs[0].slug}`}
                      sx={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 1,
                        backgroundColor: '#FFF9E6',
                        border: '2.5px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        px: 1.4,
                        py: 0.4,
                        textDecoration: 'none',
                        color: '#121212',
                        transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
                        '&:hover': {
                          transform: 'translate(-1px, -1px)',
                          boxShadow: '4px 4px 0px #121212',
                          borderColor: '#D02020',
                        },
                      }}
                    >
                      <Box
                        sx={{
                          backgroundColor: '#1040C0',
                          color: '#ffffff',
                          px: 0.8,
                          py: 0.15,
                          fontSize: '0.625rem',
                          fontWeight: 900,
                          letterSpacing: '0.05em',
                        }}
                      >
                        LATEST CASE STUDY
                      </Box>
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: 800,
                          fontSize: '0.78rem',
                          maxWidth: { xs: '180px', sm: '240px', lg: '280px' },
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {latestBlogs[0].title}
                      </Typography>
                      <ArrowForwardIcon sx={{ fontSize: 13, color: '#D02020' }} />
                    </Box>
                  )}
                </Box>

                <Typography
                  className="gsap-hero-title"
                  variant="h1"
                  sx={{
                    fontSize: { xs: '2.1rem', sm: '2.6rem', md: '2.95rem', lg: '3.25rem' },
                    lineHeight: { xs: '1.05 !important', md: '0.95 !important' },
                    letterSpacing: '-0.03em',
                    mb: { xs: 1.5, md: 2 },
                  }}
                >
                  STOP LOSING CLIENTS TO SLOW WEBSITES & DELAYED LAUNCHES.{' '}
                  <Box component="span" sx={{ color: '#D02020', lineHeight: 'inherit !important', display: 'inline' }}>
                    WE ENGINEER RAPID PERFORMANCE, SAAS MVPS & CUSTOM AI.
                  </Box>
                </Typography>

                <Typography
                  className="gsap-hero-text"
                  variant="body1"
                  sx={{
                    fontSize: { xs: '0.95rem', md: '1.05rem' },
                    color: '#333333',
                    mb: { xs: 2.5, md: 2.8 },
                    maxWidth: '680px',
                    fontWeight: 500,
                    lineHeight: 1.6,
                  }}
                >
                  No bloated 6-month agency runarounds. We solve real bottlenecks: guaranteed 95+ PageSpeed sprints in 48 hours, fixed-price SaaS MVPs in 3 weeks, and intelligent AI chatbots that eliminate 80% of repetitive operational tasks.
                </Typography>

                <Box className="gsap-hero-buttons" sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: { xs: 2.5, md: 2.8 } }}>
                  <Button
                    variant="contained"
                    color="primary"
                    size="medium"
                    onClick={() => scrollToSection('contact')}
                    sx={{ py: 1.2, px: 3, fontWeight: 900 }}
                    endIcon={<ArrowForwardIcon />}
                  >
                    GET FREE ARCHITECTURE AUDIT
                  </Button>
                  <Button
                    variant="outlined"
                    size="medium"
                    sx={{ py: 1.2, px: 2.8, fontWeight: 900 }}
                    onClick={() => scrollToSection('solutions')}
                  >
                    EXPLORE 4 CORE SPRINT PACKAGES
                  </Button>
                </Box>

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.2 }}>
                  {[
                    '⚡ 95+ PAGESPEED GUARANTEE',
                    '🚀 3-WEEK SAAS MVP',
                    '🤖 CUSTOM AI & RAG AGENTS',
                    '📱 CROSS-PLATFORM MOBILE',
                    '🔒 ZERO VENDOR LOCK-IN',
                  ].map((label, idx) => (
                    <Box
                      key={label}
                      sx={{
                        backgroundColor: idx === 0 ? '#F0C020' : idx === 1 ? '#D02020' : idx === 2 ? '#1040C0' : '#F0F0F0',
                        color: idx === 1 || idx === 2 ? '#ffffff' : '#121212',
                        border: '2.5px solid #121212',
                        boxShadow: '2.5px 2.5px 0px #121212',
                        px: 1.4,
                        py: 0.4,
                        fontWeight: 900,
                        fontSize: '0.7rem',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {label}
                    </Box>
                  ))}
                </Box>
              </Grid>

              {/* Right Column: Interactive Radial Integration Architecture Hub */}
              <Grid size={{ xs: 12, md: 5.5 }}>
                <IntegrationHubGraphic />
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* TRUST SIGNALS & PROOF SECTION */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            backgroundColor: '#121212',
            color: '#ffffff',
            borderBottom: '6px solid #D02020',
          }}
        >
          <Container maxWidth="xl">
            <Typography
              variant="subtitle2"
              sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.12em', mb: 1, textAlign: 'center' }}
            >
              PROVEN ENGINEERING RESULTS & TRUST METRICS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', md: '3rem' },
                textAlign: 'center',
                mb: 6,
                color: '#ffffff',
              }}
            >
              WE MEASURE SUCCESS IN <span style={{ color: '#F0C020' }}>REAL METRICS.</span>
            </Typography>

            {/* Metric Cards Grid */}
            <Grid container spacing={4} sx={{ mb: 8 }}>
              {[
                { metric: '40% Faster', label: 'Page Load & Core Web Vitals Optimization', tag: 'Lighthouse 98+' },
                { metric: '3.4x MRR', label: 'Average Growth for Client SaaS Platforms', tag: 'Stripe Billing' },
                { metric: '4 Weeks', label: 'Typical End-to-End MVP Sprint Delivery', tag: 'Rapid Launch' },
                { metric: '99.2%', label: 'AI Document Parsing & Classification Accuracy', tag: 'LLM + RAG' },
              ].map((item, i) => (
                <Grid key={i} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      p: 3.5,
                      backgroundColor: i % 2 === 0 ? '#1E1E1E' : '#262626',
                      border: '4px solid #ffffff',
                      boxShadow: '6px 6px 0px #F0C020',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justify: 'space-between',
                    }}
                  >
                    <Box>
                      <Chip
                        label={item.tag}
                        size="small"
                        sx={{
                          backgroundColor: '#D02020',
                          color: '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.7rem',
                          mb: 2,
                          border: '2px solid #ffffff',
                        }}
                      />
                      <Typography variant="h3" sx={{ fontWeight: 900, color: '#F0C020', mb: 1, fontSize: '2.4rem' }}>
                        {item.metric}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#DDDDDD', fontWeight: 600, lineHeight: 1.5 }}>
                        {item.label}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* WHY TRADITIONAL AGENCIES FAIL YOU */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 4 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                01 / THE PROBLEM WITH TRADITIONAL AGENCIES
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                WHY MOST WEB & DEV PROJECTS FAIL TO GENERATE REVENUE.
              </Typography>
            </Box>
            <Grid container spacing={4} sx={{ alignItems: 'stretch' }}>
              <Grid size={{ xs: 12, md: 6 }} data-gsap-card>
                <Box
                  sx={{
                    backgroundColor: '#ffffff',
                    border: '5px solid #121212',
                    boxShadow: '8px 8px 0px #121212',
                    p: { xs: 3, md: 4 },
                    height: '100%',
                  }}
                >
                  <Typography variant="h4" component="h3" sx={{ mb: 2, color: '#D02020', display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>❌</span> TRADITIONAL AGENCIES
                  </Typography>
                  <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      'Bloated 6-month dev cycles with endless delays and scope creep.',
                      'Slow, heavy code that scores 30-50 on Google PageSpeed and loses mobile traffic.',
                      'Surprise hourly billing with rising invoices and no deadline accountability.',
                      'Non-technical account managers acting as slow middlemen between you and engineers.',
                      'Spaghetti code and vendor lock-in that makes future upgrades impossible.',
                    ].map((item) => (
                      <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                        <Typography sx={{ color: '#D02020', fontWeight: 900, fontSize: '1.1rem', lineHeight: 1 }}>✕</Typography>
                        <Typography variant="body1" sx={{ color: '#444444', fontWeight: 600 }}>{item}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
              <Grid size={{ xs: 12, md: 6 }} data-gsap-card>
                <Box
                  sx={{
                    backgroundColor: '#FFF9E6',
                    border: '5px solid #121212',
                    boxShadow: '8px 8px 0px #121212',
                    p: { xs: 3, md: 4 },
                    height: '100%',
                  }}
                >
                  <Typography variant="h4" component="h3" sx={{ mb: 2, color: '#1040C0', display: 'flex', alignItems: 'center', gap: 1 }}>
                    <span>✅</span> THE CODE MINERALS SPRINT
                  </Typography>
                  <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {[
                      'Guaranteed 95+ PageSpeed & sub-second Core Web Vitals delivered in 48 hours.',
                      'Production-ready SaaS MVP shipped in 3 weeks flat with fixed pricing.',
                      'Direct WhatsApp & Slack communication with lead software engineers.',
                      'Custom AI agents & RAG pipelines that automate 80% of repetitive operational tasks.',
                      '100% clean TypeScript, automated CI/CD, and complete source code ownership.',
                    ].map((item) => (
                      <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                        <Typography sx={{ color: '#1040C0', fontWeight: 900, fontSize: '1.1rem', lineHeight: 1 }}>✓</Typography>
                        <Typography variant="body1" sx={{ color: '#121212', fontWeight: 700 }}>{item}</Typography>
                      </Box>
                    ))}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* SERVICES SECTION - ALL 10 SERVICES SHOWCASE */}
        <Box id="services" component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                02 / OUR 10 CORE SERVICES
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1, mb: 1 }}>
                WHAT WE BUILD & DESIGN
              </Typography>
              <Typography variant="body1" sx={{ color: '#666666', fontSize: '1.15rem' }}>
                End-to-end web, mobile, graphic design, logo design, UED, SEO, and software capabilities built around your business goals.
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {servicesData.map((service) => (
                <Grid size={{ xs: 12, sm: 6, md: 4, lg: 2.4 }} key={service.id} data-gsap-card>
                  <Card
                    sx={{
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      p: 0.5,
                      position: 'relative',
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, p: 2.5, display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="h4" component="span" sx={{ color: '#D02020', mb: 0.5 }}>
                        {service.number}
                      </Typography>
                      <Typography variant="h5" component="h3" sx={{ mb: 1, fontSize: '1.1rem', lineHeight: 1.25, minHeight: '2.5rem' }}>
                        {service.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', mb: 2, flexGrow: 1, fontSize: '0.85rem' }}>
                        {service.shortDescription}
                      </Typography>

                      <Link href={`/services/${service.slug}`} style={{ textDecoration: 'none', marginTop: 'auto' }}>
                        <Button
                          variant="outlined"
                          size="small"
                          fullWidth
                          endIcon={<ArrowForwardIcon />}
                          sx={{ px: 1, py: 0.8, fontSize: '0.75rem', fontWeight: 800, whiteSpace: 'nowrap' }}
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

        {/* TECHNOLOGY STACK */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                03 / TECHNOLOGY & DESIGN STACK
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                BUILT WITH MODERN TECH & DESIGN TOOLS.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {[
                { cat: 'Design & Graphics', items: ['Graphic Design', 'Figma', 'Adobe Illustrator', 'Photoshop'], color: '#D02020' },
                { cat: 'Frontend', items: ['React.js', 'Next.js', 'JavaScript', 'Material UI'], color: '#1040C0' },
                { cat: 'Backend', items: ['Node.js', 'Python', 'Django', 'REST APIs'], color: '#F0C020' },
                { cat: 'Cloud & Database', items: ['AWS', 'Docker', 'MongoDB', 'PostgreSQL'], color: '#121212' },
                { cat: 'AI & SEO', items: ['SEO Tools', 'Artificial Intelligence', 'LLMs', 'Automation'], color: '#D02020' },
              ].map((tech) => (
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }} key={tech.cat} data-gsap-card>
                  <Box
                    sx={{
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      p: 3,
                      backgroundColor: '#F0F0F0',
                      height: '100%',
                    }}
                  >
                    <Typography variant="h6" component="h3" sx={{ color: tech.color, mb: 2, borderBottom: '3px solid #121212', pb: 1 }}>
                      {tech.cat}
                    </Typography>
                    <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 1 }}>
                      {tech.items.map((item) => (
                        <Box component="li" key={item}>
                          <Chip
                            label={item}
                            sx={{
                              backgroundColor: '#ffffff',
                              color: '#121212',
                              border: '2px solid #121212',
                              fontWeight: 700,
                              boxShadow: '2px 2px 0px #121212',
                              justifyContent: 'flex-start',
                              width: '100%',
                            }}
                          />
                        </Box>
                      ))}
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* PROBLEM-SOLVING SPRINTS */}
        <Box id="solutions" component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                04 / FOCUSED PROBLEM-SOLVING SPRINTS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                STOP HIRING GENERIC AGENCIES. CHOOSE A MEASURABLE SPRINT.
              </Typography>
              <Typography variant="body1" sx={{ color: '#444444', fontSize: '1.15rem', mt: 1, maxWidth: '800px' }}>
                Every sprint solves an exact, high-cost technical bottleneck with guaranteed delivery timelines, transparent flat pricing, and zero vendor lock-in.
              </Typography>
            </Box>

            <Grid container spacing={4} sx={{ mb: 5 }}>
              {solutionsData.slice(0, 4).map((sol) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={sol.id} data-gsap-card>
                  <Card sx={{ height: '100%', p: 1, display: 'flex', flexDirection: 'column' }}>
                    <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <Box
                        sx={{
                          display: 'inline-block',
                          backgroundColor: sol.color === 'red' ? '#D02020' : sol.color === 'blue' ? '#1040C0' : sol.color === 'yellow' ? '#F0C020' : '#121212',
                          color: sol.color === 'yellow' ? '#121212' : '#ffffff',
                          fontWeight: 900,
                          fontSize: '0.65rem',
                          px: 1,
                          py: 0.3,
                          border: '2px solid #121212',
                          boxShadow: '2px 2px 0px #121212',
                          mb: 1.5,
                          alignSelf: 'flex-start',
                        }}
                      >
                        FIXED SPRINT
                      </Box>
                      <Typography variant="h5" component="h3" sx={{ mb: 1, color: '#1040C0', fontWeight: 900 }}>
                        {sol.title}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ color: '#D02020', mb: 2, fontWeight: 800 }}>
                        {sol.subtitle}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', mb: 3, flexGrow: 1, lineHeight: 1.6 }}>
                        {sol.description}
                      </Typography>
                      <Box component="ul" sx={{ p: 0, m: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 0.8, mb: 3 }}>
                        {sol.features.map((f) => (
                          <Box component="li" key={f} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                            <Typography sx={{ color: '#1040C0', fontWeight: 900, fontSize: '0.9rem', lineHeight: 1 }}>✓</Typography>
                            <Typography variant="caption" sx={{ fontWeight: 700, color: '#121212', fontSize: '0.8rem' }}>
                              {f}
                            </Typography>
                          </Box>
                        ))}
                      </Box>
                      <Button
                        variant="contained"
                        color="primary"
                        size="small"
                        fullWidth
                        endIcon={<ArrowForwardIcon />}
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            projectType: [sol.title],
                          }));
                          scrollToSection('contact');
                        }}
                        sx={{ mt: 'auto', fontWeight: 900 }}
                      >
                        CLAIM THIS SPRINT
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* View All Solutions CTA Button */}
            <Box sx={{ textAlign: 'center' }}>
              <Link href="/solutions" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 4,
                    py: 1.5,
                    fontSize: '0.95rem',
                    fontWeight: 900,
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    border: '3px solid #121212',
                    boxShadow: '5px 5px 0px #121212',
                    '&:hover': {
                      backgroundColor: '#121212',
                      boxShadow: '6px 6px 0px #F0C020',
                    },
                  }}
                >
                  VIEW ALL 8 ARCHITECTURAL SOLUTIONS
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>

        {/* WHY CODE MINERALS */}
        <Box
          component="section"
          data-gsap-section
          sx={{
            py: { xs: 8, md: 12 },
            backgroundColor: '#D02020',
            color: '#ffffff',
            borderBottom: '6px solid #121212',
          }}
        >
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em' }}>
                05 / WHY CODE MINERALS
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, color: '#ffffff', mt: 1 }}>
                MORE THAN CODE. WE BUILD & DESIGN SOLUTIONS.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {[
                { title: 'BUSINESS FIRST', desc: 'We focus on the actual business problem before choosing the technology & design.' },
                { title: 'SCALABLE ENGINEERING', desc: 'We build systems that can grow with your users, data, and business.' },
                { title: 'EXPERT GRAPHIC DESIGN', desc: 'High-impact visual collateral, brand packages, and vector artwork.' },
                { title: 'END-TO-END DELIVERY', desc: 'From idea and product design to development, deployment, and continuous improvement.' },
                { title: 'PRACTICAL AI & SEO', desc: 'We integrate search engine dominance and AI automation to drive business growth.' },
                { title: 'LONG-TERM THINKING', desc: 'Solutions are designed with maintainability, scalability, and future growth in mind.' },
              ].map((benefit) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={benefit.title} data-gsap-card>
                  <Box
                    sx={{
                      backgroundColor: '#ffffff',
                      color: '#121212',
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      p: 3.5,
                      height: '100%',
                    }}
                  >
                    <Typography variant="h5" component="h3" sx={{ color: '#D02020', mb: 1.5 }}>
                      {benefit.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: '#444444', fontWeight: 500 }}>
                      {benefit.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* OUR DELIVERY PIPELINE / PROCESS */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                06 / HOW WE WORK
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                OUR 4-STAGE PRODUCT DELIVERY PIPELINE.
              </Typography>
            </Box>

            <Grid container spacing={3}>
              {[
                { step: '01', title: 'THINK', subtitle: 'Discovery & Scope', desc: 'Deconstruct business requirements, user journeys, architecture roadmap, and technical stack.', bg: '#D02020', color: '#ffffff' },
                { step: '02', title: 'DESIGN', subtitle: 'Graphic & UI/UX', desc: 'Craft high-converting interfaces, interactive prototypes, design systems, and brand assets.', bg: '#1040C0', color: '#ffffff' },
                { step: '03', title: 'BUILD', subtitle: 'Agile Engineering', desc: 'Engineer scalable APIs, Next.js frontend, secure databases, cloud services, and AI modules.', bg: '#F0C020', color: '#121212' },
                { step: '04', title: 'SCALE', subtitle: 'Cloud & Growth', desc: 'Deploy on cloud, automate CI/CD pipelines, optimize technical SEO, monitor, and evolve.', bg: '#121212', color: '#ffffff' },
              ].map((item, idx) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.step} data-gsap-card>
                  <Box
                    sx={{
                      backgroundColor: item.bg,
                      color: item.color,
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      p: 3.5,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      position: 'relative',
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Box
                        sx={{
                          backgroundColor: item.color === '#ffffff' ? '#ffffff' : '#121212',
                          color: item.color === '#ffffff' ? '#121212' : '#ffffff',
                          px: 1.5,
                          py: 0.4,
                          fontWeight: 900,
                          fontSize: '0.75rem',
                          border: '2px solid #121212',
                        }}
                      >
                        STAGE {item.step}
                      </Box>
                      {idx < 3 && (
                        <Typography variant="h5" sx={{ fontWeight: 900, color: 'inherit' }}>
                          →
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="h3" sx={{ fontWeight: 900, color: 'inherit', mb: 0.5, fontSize: '2rem' }}>
                      {item.title}
                    </Typography>
                    <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'inherit', mb: 1.5 }}>
                      {item.subtitle}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'inherit', opacity: 0.9, fontSize: '0.875rem', lineHeight: 1.6 }}>
                      {item.desc}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* WORK / PROJECTS */}
        <Box id="work" component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 4, textAlign: 'center' }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em', mb: 1 }}>
                07 / SELECTED WORK
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' } }}>
                PRODUCTS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', mt: 1.5, fontWeight: 500, maxWidth: '700px', mx: 'auto' }}>
                Explore how Code Minerals designs, builds, and deploys high-impact software systems for global clients.
              </Typography>
            </Box>

            {/* Category Filter Tabs Bar */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, flexWrap: 'wrap', mb: 6 }}>
              {workCategories.map((cat) => {
                const isActive = activeWorkTab === cat;
                return (
                  <Button
                    key={cat}
                    onClick={() => setActiveWorkTab(cat)}
                    sx={{
                      px: 2.5,
                      py: 1,
                      fontWeight: 900,
                      fontSize: '0.825rem',
                      letterSpacing: '0.05em',
                      backgroundColor: isActive ? '#D02020' : '#ffffff',
                      color: isActive ? '#ffffff' : '#121212',
                      border: '3px solid #121212',
                      boxShadow: '4px 4px 0px #121212',
                      borderRadius: 0,
                      '&:hover': {
                        backgroundColor: isActive ? '#B01818' : '#F0F0F0',
                        boxShadow: '5px 5px 0px #121212',
                      },
                    }}
                  >
                    {cat}
                  </Button>
                );
              })}
            </Box>

            <Grid container spacing={4} sx={{ mb: 6 }}>
              {workData
                .filter((p) => activeWorkTab === 'ALL' || p.category.toUpperCase() === activeWorkTab)
                .slice(0, 4)
                .map((project) => (
                <Grid size={{ xs: 12, sm: 6 }} key={project.id} data-gsap-card>
                  <Card sx={{ height: '100%', p: 1 }}>
                    <CardContent sx={{ p: 4, display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                        <Chip
                          label={project.category}
                          sx={{
                            backgroundColor: '#1040C0',
                            color: '#ffffff',
                            border: '2px solid #121212',
                            fontWeight: 700,
                          }}
                        />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: '#666666' }}>
                          {project.year}
                        </Typography>
                      </Box>

                      <Typography variant="h4" component="h3" sx={{ mb: 2, fontSize: '1.6rem' }}>
                        {project.title}
                      </Typography>
                      <Typography variant="body1" sx={{ color: '#444444', mb: 3 }}>
                        {project.shortDescription}
                      </Typography>

                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 4 }}>
                        {project.technologies.map((t) => (
                          <Chip key={t} label={t} size="small" variant="outlined" />
                        ))}
                      </Box>

                      <Link href={`/work/${project.slug}`} style={{ textDecoration: 'none', marginTop: 'auto' }}>
                        <Button variant="contained" color="warning" fullWidth endIcon={<ArrowForwardIcon />}>
                          VIEW CASE STUDY
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>

            {/* View All Case Studies Button */}
            <Box sx={{ textAlign: 'center' }}>
              <Link href="/work" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    px: 5,
                    py: 1.8,
                    fontSize: '1rem',
                    fontWeight: 900,
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    '&:hover': {
                      backgroundColor: '#121212',
                      boxShadow: '8px 8px 0px #D02020',
                    },
                  }}
                >
                  VIEW ALL CASE STUDIES
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>

        {/* ABOUT CODE MINERALS */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                08 / ABOUT OUR STUDIO
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                WE TURN COMPLEX IDEAS INTO PRACTICAL DIGITAL PRODUCTS.
              </Typography>
            </Box>

            <Grid container spacing={6} sx={{ alignItems: 'flex-start' }}>
              <Grid size={{ xs: 12, md: 5 }} data-gsap-card>
                <Typography variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', mb: 4, lineHeight: 1.75 }}>
                  Code Minerals is a modern software development, graphic design, and AI solutions studio focused on building scalable digital products and solving real business problems. We bring together strategy, graphic design, product engineering, AI, automation, and modern technology to help businesses create new digital products and improve existing systems.
                </Typography>

                <Box
                  sx={{
                    p: 3,
                    backgroundColor: '#F0C020',
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    mb: 4,
                  }}
                >
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', mb: 0.5 }}>
                    STUDIO MISSION
                  </Typography>
                  <Typography variant="h5" sx={{ fontWeight: 900, color: '#121212' }}>
                    ENGINEERING & DESIGNING SOFTWARE THAT DRIVES REAL BUSINESS GROWTH.
                  </Typography>
                </Box>

                <Link href="/about" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#121212',
                      color: '#ffffff',
                      fontWeight: 900,
                      px: 3.5,
                      py: 1.5,
                      border: '3px solid #121212',
                      boxShadow: '4px 4px 0px #D02020',
                      '&:hover': {
                        backgroundColor: '#1040C0',
                        color: '#ffffff',
                      },
                    }}
                  >
                    LEARN MORE ABOUT OUR GUILD
                  </Button>
                </Link>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }} data-gsap-card>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', mb: 3, letterSpacing: '0.1em' }}>
                  OUR CORE PILLARS
                </Typography>
                <Grid container spacing={2.5}>
                  {[
                    { title: 'INNOVATION', desc: 'Explore better ways to solve difficult software, design & operational problems.', border: '#D02020' },
                    { title: 'ENGINEERING & DESIGN', desc: 'Build clean, reliable, maintainable code & visual identities.', border: '#1040C0' },
                    { title: 'BUSINESS IMPACT', desc: 'Technology & graphic branding must create measurable revenue value.', border: '#F0C020' },
                    { title: 'SIMPLICITY', desc: 'Complex backend technology resulting in simple, intuitive user experiences.', border: '#121212' },
                  ].map((val) => (
                    <Grid size={{ xs: 12, sm: 6 }} key={val.title}>
                      <Box
                        sx={{
                          border: '4px solid #121212',
                          borderLeft: `8px solid ${val.border}`,
                          boxShadow: '4px 4px 0px #121212',
                          p: 3,
                          backgroundColor: '#F0F0F0',
                          height: '100%',
                        }}
                      >
                        <Typography variant="h5" sx={{ color: '#121212', mb: 1, fontWeight: 900 }}>
                          {val.title}
                        </Typography>
                        <Typography variant="body2" sx={{ color: '#555555', lineHeight: 1.6 }}>
                          {val.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* WHO WE HELP */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6 }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em' }}>
                09 / WHO WE HELP
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                BUILT FOR BUSINESSES READY TO BUILD.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {[
                { title: 'STARTUPS', desc: 'Turn product ideas into MVPs, graphic branding, and scalable digital products.' },
                { title: 'GROWING BUSINESSES', desc: 'Build new applications, automation systems, graphic collateral, and digital experiences.' },
                { title: 'ESTABLISHED BUSINESSES', desc: 'Modernize legacy software, brand assets, workflows, and digital infrastructure.' },
                { title: 'PRODUCT TEAMS', desc: 'Extend engineering & design capabilities to accelerate product development.' },
              ].map((who) => (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={who.title} data-gsap-card>
                  <Card sx={{ height: '100%', p: 1 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Typography variant="h5" sx={{ color: '#1040C0', mb: 1.5 }}>
                        {who.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#444444', lineHeight: 1.6 }}>
                        {who.desc}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* FAQ */}
        <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#ffffff' }}>
          <Container maxWidth="xl">
            <Box sx={{ mb: 6, textAlign: 'center' }} data-gsap-title>
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0', letterSpacing: '0.1em' }}>
                10 / FAQ
              </Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1 }}>
                QUESTIONS, ANSWERED.
              </Typography>
            </Box>

            <BauhausAccordion />
          </Container>
        </Box>

        {/* 11 / TECH JOURNAL & INSIGHTS */}
        {latestBlogs && latestBlogs.length > 0 && (
          <Box component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, borderBottom: '6px solid #121212', backgroundColor: '#121212', color: '#ffffff' }}>
            <Container maxWidth="xl">
              <Box sx={{ mb: 6, display: 'flex', flexDirection: { xs: 'column', md: 'row' }, justifyContent: 'space-between', alignItems: { xs: 'flex-start', md: 'flex-end' }, gap: 3 }} data-gsap-title>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020', letterSpacing: '0.1em' }}>
                    11 / TECH JOURNAL &amp; INSIGHTS
                  </Typography>
                  <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1, color: '#ffffff' }}>
                    ENGINEERING PERSPECTIVES &amp; GUIDES.
                  </Typography>
                </Box>
                <Button
                  component={Link}
                  href="/blogs"
                  variant="outlined"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    color: '#F0C020',
                    borderColor: '#F0C020',
                    borderWidth: '2px',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    px: 3,
                    py: 1.2,
                    borderRadius: 0,
                    '&:hover': {
                      backgroundColor: '#F0C020',
                      color: '#121212',
                      borderColor: '#F0C020',
                    },
                  }}
                >
                  EXPLORE ALL ARTICLES
                </Button>
              </Box>

              <Grid container spacing={4}>
                {latestBlogs.map((b) => (
                  <Grid size={{ xs: 12, md: 4 }} key={b.id || b.slug} data-gsap-card>
                    <Card
                      component={Link}
                      href={`/blogs/${b.slug}`}
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        height: '100%',
                        backgroundColor: '#1E1E1E',
                        color: '#ffffff',
                        border: '3px solid #333333',
                        borderRadius: 0,
                        textDecoration: 'none',
                        transition: 'transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease',
                        '&:hover': {
                          transform: 'translateY(-6px)',
                          borderColor: '#F0C020',
                          boxShadow: '6px 6px 0px #F0C020',
                        },
                      }}
                    >
                      {b.coverImage && (
                        <Box
                          sx={{
                            width: '100%',
                            height: 200,
                            backgroundImage: `url(${b.coverImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderBottom: '3px solid #333333',
                          }}
                        />
                      )}
                      <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Chip
                            label={b.category?.toUpperCase() || 'ENGINEERING'}
                            size="small"
                            sx={{
                              backgroundColor: '#F0C020',
                              color: '#121212',
                              fontWeight: 900,
                              fontSize: '0.7rem',
                              borderRadius: 0,
                            }}
                          />
                          <Typography variant="caption" sx={{ color: '#888888', fontWeight: 700 }}>
                            {b.readTime || '5 min read'}
                          </Typography>
                        </Box>

                        <Typography
                          variant="h5"
                          sx={{
                            fontWeight: 900,
                            color: '#ffffff',
                            lineHeight: 1.3,
                            mb: 1.5,
                            fontSize: '1.25rem',
                          }}
                        >
                          {b.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: '#AAAAAA',
                            lineHeight: 1.6,
                            mb: 3,
                            flexGrow: 1,
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {b.excerpt}
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 2, borderTop: '1px solid #333333' }}>
                          <Typography variant="caption" sx={{ color: '#666666', fontWeight: 700 }}>
                            {b.publishedAt ? new Date(b.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recent'}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            READ ARTICLE <ArrowForwardIcon sx={{ fontSize: 13 }} />
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Container>
          </Box>
        )}

        {/* CONTACT */}
        <Box id="contact" component="section" data-gsap-section sx={{ py: { xs: 8, md: 12 }, backgroundColor: '#F0C020', borderBottom: '6px solid #121212' }}>
          <Container maxWidth="xl">
            <Grid container spacing={6} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 5 }} data-gsap-card>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', letterSpacing: '0.1em' }}>
                  12 / CLAIM YOUR SPRINT
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, mt: 1, mb: 3 }}>
                  GET YOUR FREE ARCHITECTURE AUDIT.
                </Typography>
                <Typography variant="body1" sx={{ color: '#121212', fontSize: '1.1rem', mb: 3, fontWeight: 600, lineHeight: 1.7 }}>
                  No sales pitch. Speak directly with lead software engineers. We will analyze your site speed, architecture bottlenecks, or SaaS roadmap in a 15-minute call or send a customized action plan within 4 business hours.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8, mb: 4 }}>
                  {[
                    '⚡ Guaranteed response in under 4 hours.',
                    '🔒 100% mutual NDA & source code protection.',
                    '💰 Zero obligation, free technical roadmap.',
                    '📞 Direct access to lead software engineers (no sales reps).',
                  ].map((benefit) => (
                    <Box key={benefit} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Box sx={{ backgroundColor: '#121212', color: '#ffffff', borderRadius: '50%', width: 22, height: 22, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 900 }}>✓</Box>
                      <Typography sx={{ color: '#121212', fontWeight: 700, fontSize: '0.95rem' }}>{benefit}</Typography>
                    </Box>
                  ))}
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  <Button
                    variant="contained"
                    size="large"
                    component="a"
                    href="mailto:hello@codeminerals.com?subject=Code%20Minerals%20Sprint%20Inquiry"
                    sx={{
                      backgroundColor: '#1040C0',
                      color: '#ffffff',
                      border: '3px solid #121212',
                      boxShadow: '4px 4px 0px #121212',
                      fontWeight: 900,
                      py: 1.5,
                      '&:hover': {
                        backgroundColor: '#0A2D8A',
                        boxShadow: '6px 6px 0px #121212',
                      },
                    }}
                  >
                    ✉️ DIRECT EMAIL: HELLO@CODEMINERALS.COM
                  </Button>
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 7 }} data-gsap-card>
                <Box
                  component="form"
                  onSubmit={handleFormSubmit}
                  sx={{
                    backgroundColor: '#ffffff',
                    border: '5px solid #121212',
                    boxShadow: '10px 10px 0px #121212',
                    p: { xs: 3, sm: 5 },
                  }}
                >
                  <Typography variant="h4" sx={{ mb: 4, color: '#D02020' }}>
                    PROJECT INQUIRY FORM
                  </Typography>

                  <Grid container spacing={3}>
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
                        label="Phone / WhatsApp Number *"
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Current Website URL (optional, for speed audit)"
                        name="websiteUrl"
                        placeholder="https://yourbrand.com"
                        value={formData.websiteUrl}
                        onChange={handleFormChange}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select
                        fullWidth
                        label="Target Launch Timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleFormChange}
                      >
                        {timelineOptions.map((opt) => (
                          <MenuItem key={opt} value={opt}>
                            {opt}
                          </MenuItem>
                        ))}
                      </TextField>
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
                        label="Project Type (Select one or more) *"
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
                                      backgroundColor: '#D02020',
                                      color: '#ffffff',
                                      fontWeight: 800,
                                      fontSize: '0.75rem',
                                    }}
                                  />
                                ))}
                              </Box>
                            ),
                            MenuProps: {
                              anchorOrigin: { vertical: 'bottom', horizontal: 'left' },
                              transformOrigin: { vertical: 'top', horizontal: 'left' },
                            },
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
                        label="Project Description & Goals *"
                        name="message"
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
                        sx={{ py: 2, fontSize: '1.05rem' }}
                      >
                        {submitting ? 'SENDING INQUIRY...' : 'SEND PROJECT INQUIRY'}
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

      <WhatsAppWidget />
      <Footer />
    </Box>
  );
}
