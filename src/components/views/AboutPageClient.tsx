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
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CodeIcon from '@mui/icons-material/Code';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import SpeedIcon from '@mui/icons-material/Speed';
import SecurityIcon from '@mui/icons-material/Security';
import DevicesIcon from '@mui/icons-material/Devices';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PsychologyIcon from '@mui/icons-material/Psychology';
import StorageIcon from '@mui/icons-material/Storage';
import CloudQueueIcon from '@mui/icons-material/CloudQueue';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TerminalIcon from '@mui/icons-material/Terminal';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import BrushIcon from '@mui/icons-material/Brush';
import SearchIcon from '@mui/icons-material/Search';
import MemoryIcon from '@mui/icons-material/Memory';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

export default function AboutPageClient() {
  const { heroRef } = useBauhausAnimation();
  const scrollToSection = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* HERO SECTION */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 14 },
            backgroundColor: '#ffffff',
            borderBottom: '6px solid #121212',
          }}
          className="bauhaus-grid-pattern"
        >
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
            <Box sx={{ maxWidth: '960px', mx: 'auto', textAlign: 'center' }} data-gsap-section>
              <Box
                className="gsap-hero-badge"
                sx={{
                  display: 'inline-block',
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  px: 2.5,
                  py: 1,
                  mb: 3.5,
                  fontWeight: 900,
                  fontSize: { xs: '0.85rem', sm: '0.95rem' },
                  letterSpacing: '0.08em',
                }}
              >
                ENGINEERING THE DIGITAL FUTURE
              </Box>

              <Typography
                className="gsap-hero-title"
                variant="h1"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '3.2rem', md: '4.2rem' },
                  lineHeight: { xs: 1.15, md: 1.1 },
                  mb: 3.5,
                  color: '#121212',
                  fontWeight: 900,
                  letterSpacing: '-0.02em',
                }}
              >
                WE BRIDGE BOLD DESIGN AESTHETICS WITH ULTRA-SCALABLE SOFTWARE ENGINEERING.
              </Typography>

              <Typography
                className="gsap-hero-text"
                variant="body1"
                sx={{
                  fontSize: { xs: '1.1rem', sm: '1.25rem', md: '1.35rem' },
                  color: '#444444',
                  lineHeight: 1.7,
                  mb: 5,
                  fontWeight: 500,
                }}
              >
                Code Minerals is an elite software development studio and digital product guild. We engineer mission-critical web applications, high-concurrency SaaS engines, native mobile apps, and custom AI workflow automation systems that power ambitious companies worldwide.
              </Typography>

              <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link href="/contact" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    size="large"
                    endIcon={<ArrowForwardIcon />}
                    sx={{
                      backgroundColor: '#121212',
                      color: '#ffffff',
                      fontWeight: 900,
                      px: 4,
                      py: 1.6,
                      fontSize: '1rem',
                      border: '3px solid #121212',
                      boxShadow: '5px 5px 0px #F0C020',
                      '&:hover': {
                        backgroundColor: '#D02020',
                        color: '#ffffff',
                        boxShadow: '6px 6px 0px #121212',
                      },
                    }}
                  >
                    START A PROJECT
                  </Button>
                </Link>

                <Button
                  variant="outlined"
                  size="large"
                  onClick={() => scrollToSection('tech-stack')}
                  sx={{
                    borderColor: '#121212',
                    color: '#121212',
                    fontWeight: 900,
                    px: 4,
                    py: 1.6,
                    fontSize: '1rem',
                    borderWidth: '3px',
                    backgroundColor: '#ffffff',
                    boxShadow: '4px 4px 0px #121212',
                    '&:hover': {
                      borderColor: '#121212',
                      backgroundColor: '#F0F0F0',
                      borderWidth: '3px',
                    },
                  }}
                >
                  EXPLORE TECH STACK
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* STATEMENT BANNER: 100% ENGINEERED IN INDIA */}
        <Box
          component="section"
          sx={{
            position: 'relative',
            py: { xs: 9, sm: 12, md: 16 },
            backgroundColor: '#FAFAFA',
            borderBottom: '4px solid #121212',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
          }}
        >
          {/* GHOST WATERMARK TEXT STACK */}
          <Box
            aria-hidden="true"
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              userSelect: 'none',
              pointerEvents: 'none',
              zIndex: 1,
              lineHeight: { xs: 1.15, sm: 1.1, md: 1.05 },
            }}
          >
            {['RESEARCHED', 'ARCHITECTED', 'CODED', 'TESTED', 'PERFECTED'].map((word) => (
              <Typography
                key={word}
                component="div"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '2.4rem', sm: '4rem', md: '5.8rem', lg: '7rem' },
                  color: 'rgba(18, 18, 18, 0.05)',
                  letterSpacing: { xs: '0.04em', md: '0.08em' },
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                }}
              >
                {word}
              </Typography>
            ))}
          </Box>

          {/* FOREGROUND PUNCHLINE BANNER */}
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2, px: { xs: 2, sm: 3 } }}>
            <Box
              sx={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'center',
                gap: { xs: 1.2, sm: 1.8, md: 2.4 },
              }}
            >
              <Typography
                component="span"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '2.1rem', sm: '3.4rem', md: '4.8rem', lg: '5.6rem' },
                  color: '#E63E00',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                100%
              </Typography>

              <Box
                component="span"
                sx={{
                  display: 'inline-block',
                  backgroundColor: '#E63E00',
                  color: '#121212',
                  px: { xs: 2, sm: 3, md: 4 },
                  py: { xs: 0.6, sm: 1, md: 1.4 },
                  transform: { xs: 'rotate(-2deg)', md: 'rotate(-2.5deg)' },
                  boxShadow: '4px 4px 0px #121212',
                  border: '3px solid #121212',
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontWeight: 900,
                    fontSize: { xs: '1.9rem', sm: '3.2rem', md: '4.4rem', lg: '5.2rem' },
                    letterSpacing: '0.02em',
                    lineHeight: 1,
                    display: 'block',
                    color: '#121212',
                  }}
                >
                  ENGINEERED
                </Typography>
              </Box>

              <Typography
                component="span"
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: '2.1rem', sm: '3.4rem', md: '4.8rem', lg: '5.6rem' },
                  color: '#E63E00',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                }}
              >
                IN INDIA
              </Typography>
            </Box>

            <Typography
              variant="body1"
              sx={{
                mt: { xs: 3, md: 4.5 },
                fontWeight: 700,
                fontSize: { xs: '0.85rem', sm: '1rem', md: '1.15rem' },
                letterSpacing: { xs: '0.06em', sm: '0.1em' },
                color: '#222222',
                textTransform: 'uppercase',
              }}
            >
              Handcrafted In-House • Zero Outsourcing • Global Engineering Standards
            </Typography>
          </Container>
        </Box>

        {/* OUR STORY & PHILOSOPHY */}
        <Box component="section" sx={{ backgroundColor: '#ffffff', py: { xs: 8, md: 12 }, borderVertical: '4px solid #121212' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
            <Grid container spacing={6} sx={{ alignItems: 'center' }}>
              <Grid size={{ xs: 12, md: 6 }}>
                <Chip
                  label="OUR ORIGIN & PHILOSOPHY"
                  sx={{
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.85rem',
                    border: '2px solid #121212',
                    boxShadow: '3px 3px 0px #121212',
                    borderRadius: 0,
                    px: 1,
                    py: 0.5,
                    mb: 3,
                  }}
                />
                <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 3, fontSize: { xs: '2rem', md: '2.8rem' }, lineHeight: 1.2 }}>
                  WHY CODE MINERALS WAS FOUNDED
                </Typography>
                <Typography variant="body1" sx={{ color: '#444444', mb: 3, fontSize: '1.125rem', lineHeight: 1.8 }}>
                  In an industry saturated with bloated codebases, generic templates, and fragmented agency execution, Code Minerals was created with a clear conviction: <strong>software must be both visually commanding and architecturally bulletproof.</strong>
                </Typography>
                <Typography variant="body1" sx={{ color: '#444444', mb: 4, fontSize: '1.125rem', lineHeight: 1.8 }}>
                  We don&apos;t just write code; we extract the purest digital value for your business — engineering custom platforms that load in milliseconds, scale effortlessly, and convert visitors into loyal clients.
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                  {[
                    'Zero Technical Debt Policy with strict TypeScript type safety',
                    'Human-Centric UI/UX tailored for real-world user engagement',
                    'Native AI Automation integrations that save hundreds of manual hours',
                    'Serverless Edge Infrastructure with automated CI/CD and edge caching',
                  ].map((text) => (
                    <Box key={text} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                      <CheckCircleIcon sx={{ color: '#00E676', backgroundColor: '#121212', borderRadius: '50%', p: 0.3, mt: 0.3 }} />
                      <Typography variant="body2" sx={{ fontWeight: 800, color: '#121212', fontSize: '1rem' }}>
                        {text}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Grid>

              <Grid size={{ xs: 12, md: 6 }}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: '#F0C020',
                    border: '5px solid #121212',
                    boxShadow: { xs: '8px 8px 0px #121212', md: '14px 14px 0px #121212' },
                    p: { xs: 3.5, md: 6 },
                  }}
                >
                  <Typography variant="h3" component="blockquote" sx={{ fontWeight: 900, color: '#121212', mb: 3, fontSize: { xs: '1.6rem', md: '2.2rem' } }}>
                    &ldquo;WE BUILD DIGITAL PRODUCTS THAT ACTUALLY MOVE THE NEEDLE FOR YOUR BUSINESS.&rdquo;
                  </Typography>
                  <Divider sx={{ borderBottomWidth: 3, borderColor: '#121212', mb: 3 }} />
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box
                      sx={{
                        width: 54,
                        height: 54,
                        backgroundColor: '#D02020',
                        border: '3px solid #121212',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        color: '#ffffff',
                        fontSize: '1.25rem',
                      }}
                    >
                      CM
                    </Box>
                    <Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#121212', lineHeight: 1.2 }}>
                        CODE MINERALS GUILD
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 700, color: '#333333' }}>
                        Full-Stack Software & AI Engineering Studio
                      </Typography>
                    </Box>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Container>
        </Box>

        {/* 4 CORE ENGINEERING PILLARS */}
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 }, py: { xs: 8, md: 12 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: '780px', mx: 'auto', mb: 8 }}>
            <Chip
              label="OUR CORE ENGINEERING PILLARS"
              sx={{
                backgroundColor: '#D02020',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.85rem',
                border: '2px solid #121212',
                boxShadow: '3px 3px 0px #121212',
                borderRadius: 0,
                px: 1,
                py: 0.5,
                mb: 2,
              }}
            />
            <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2.5, fontSize: { xs: '2rem', md: '3rem' } }}>
              FOUR PILLARS OF OUR CRAFT
            </Typography>
            <Typography variant="body1" sx={{ color: '#555555', fontSize: '1.15rem' }}>
              Every software product we engineer is built upon four non-negotiable principles.
            </Typography>
          </Box>

          <Grid container spacing={4}>
            {[
              {
                icon: <DevicesIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
                title: 'PIXEL-PERFECT UI/UX',
                desc: 'Bold, high-contrast Brutalist interfaces combined with intuitive user experience principles. Built for dynamic responsiveness and conversion.',
                bg: '#D02020',
                step: '01',
              },
              {
                icon: <StorageIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
                title: 'RESILIENT FULL-STACK',
                desc: 'Clean Next.js 16 App Router architecture, TypeScript strict type checking, and MongoDB/Node REST microservices engineered for concurrency.',
                bg: '#1040C0',
                step: '02',
              },
              {
                icon: <PsychologyIcon sx={{ fontSize: 36, color: '#121212' }} />,
                title: 'NATIVE AI & AUTOMATION',
                desc: 'Autonomous AI pipelines, LLM fine-tuning, OCR document processing, and automated lead/support routing that eliminate repetitive work.',
                bg: '#F0C020',
                step: '03',
              },
              {
                icon: <CloudQueueIcon sx={{ fontSize: 36, color: '#ffffff' }} />,
                title: 'EDGE DEVOPS & PERFORMANCE',
                desc: 'Zero-latency global CDN deployment, automated CI/CD build pipelines, sub-second page loads, and enterprise-grade security protocols.',
                bg: '#121212',
                step: '04',
              },
            ].map((pillar) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={pillar.title}>
                <Card
                  sx={{
                    border: '4px solid #121212',
                    boxShadow: '8px 8px 0px #121212',
                    height: '100%',
                    backgroundColor: '#ffffff',
                    borderRadius: 0,
                    p: 1,
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                    <Box
                      sx={{
                        width: 64,
                        height: 64,
                        backgroundColor: pillar.bg,
                        border: '3px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        mb: 3,
                      }}
                    >
                      {pillar.icon}
                    </Box>
                    <Typography variant="caption" sx={{ fontWeight: 900, color: '#999999', letterSpacing: '0.1em', mb: 1 }}>
                      PILLAR {pillar.step}
                    </Typography>
                    <Typography variant="h5" component="h3" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: '1.25rem' }}>
                      {pillar.title}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#555555', lineHeight: 1.7, fontWeight: 500 }}>
                      {pillar.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* EXPANDED SERVICE-ALIGNED TECHNOLOGY STACK MATRIX */}
        <Box id="tech-stack" component="section" sx={{ backgroundColor: '#ffffff', py: { xs: 8, md: 14 }, borderTop: '4px solid #121212' }}>
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
            <Box sx={{ textAlign: 'center', maxWidth: '850px', mx: 'auto', mb: 9 }}>
              <Chip
                label="FULL-SERVICE INFRASTRUCTURE"
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  fontSize: '0.85rem',
                  border: '2px solid #121212',
                  boxShadow: '3px 3px 0px #121212',
                  borderRadius: 0,
                  px: 1,
                  py: 0.5,
                  mb: 2,
                }}
              />
              <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2.5, fontSize: { xs: '2rem', md: '3.2rem' } }}>
                SERVICE-ALIGNED TECHNOLOGY STACK
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', fontSize: '1.15rem', lineHeight: 1.7 }}>
                Our engineering toolkit is specifically curated to match all <strong>10 core agency service domains</strong> — delivering speed, reliability, and maximum ROI.
              </Typography>
            </Box>

            <Grid container spacing={4}>
              {[
                {
                  category: '1. WEB & FRONTEND ENGINEERING',
                  serviceMatch: 'Web Development • Web Design • Portals',
                  items: [
                    'Next.js 16 (App Router & Server Actions)',
                    'React 19 & State Management',
                    'TypeScript Strict Type-Checking',
                    'Material UI (MUI) & Custom Theme Tokens',
                    'GSAP Animation & Interaction Engine',
                    'Vanilla CSS, Tailwind & HTML5 Standards',
                    'Vite & Modern Asset Bundlers',
                  ],
                  borderColor: '#D02020',
                  icon: <TerminalIcon sx={{ color: '#ffffff' }} />,
                },
                {
                  category: '2. SAAS & ENTERPRISE BACKEND',
                  serviceMatch: 'SaaS Development • Custom Enterprise Apps',
                  items: [
                    'Node.js & Express RESTful Microservices',
                    'NestJS Enterprise Architecture',
                    'MongoDB & Mongoose Schema Modeling',
                    'PostgreSQL Relational Databases',
                    'Redis In-Memory Caching & Session Stores',
                    'Stripe & Razorpay Automated Subscriptions',
                    'RESTful, GraphQL & Real-Time WebSockets',
                  ],
                  borderColor: '#1040C0',
                  icon: <StorageIcon sx={{ color: '#ffffff' }} />,
                },
                {
                  category: '3. MOBILE & ANDROID NATIVE',
                  serviceMatch: 'Mobile Apps • Android Play Store Apps',
                  items: [
                    'React Native & Expo Ecosystem',
                    'Android Native Kotlin SDK Development',
                    'Java Android Architecture Components',
                    'Flutter Cross-Platform Framework',
                    'Firebase Push Notifications & Realtime DB',
                    'Camera, GPS, Bluetooth & Hardware APIs',
                    'Offline Data Persistence & Sync',
                  ],
                  borderColor: '#F0C020',
                  icon: <SmartphoneIcon sx={{ color: '#121212' }} />,
                },
                {
                  category: '4. AI & WORKFLOW AUTOMATION',
                  serviceMatch: 'AI Automation • LLM Pipelines • Scrapers',
                  items: [
                    'Python 3.12 & FastAPI High-Speed Services',
                    'OpenAI GPT-4o & Claude API Integration',
                    'LangChain & LlamaIndex Frameworks',
                    'Vector Databases (Pinecone & Qdrant)',
                    'Custom Web Scrapers & Crawling Engines',
                    'n8n & Zapier Automated Workflows',
                    'OCR Document Processing & Lead Scoring',
                  ],
                  borderColor: '#121212',
                  icon: <MemoryIcon sx={{ color: '#ffffff' }} />,
                },
                {
                  category: '5. UI/UX & BRAND IDENTITY DESIGN',
                  serviceMatch: 'UI/UX Design • Logo Design • Graphic Design',
                  items: [
                    'Figma Pro & Interactive Prototyping',
                    'Atomic Design Systems & Token Libraries',
                    'Vector Logo Design & Brand Mark Assets',
                    'User Journey Mapping & Low-Fi Wireframing',
                    'Adobe Creative Suite (Illustrator / Photoshop)',
                    'Design Collateral, Pitch Decks & Banners',
                    'WCAG 2.1 Accessibility & Usability Testing',
                  ],
                  borderColor: '#D02020',
                  icon: <BrushIcon sx={{ color: '#ffffff' }} />,
                },
                {
                  category: '6. CLOUD DEVOPS, SEO & SECURITY',
                  serviceMatch: 'SEO • Technical Infrastructure • Security',
                  items: [
                    'Vercel Serverless Edge Deployment',
                    'AWS Cloud Infrastructure (EC2, S3, Lambda)',
                    'Cloudflare CDN & DDoS Protection',
                    'Technical SEO Audits & Core Web Vitals',
                    'Schema.org JSON-LD Structured Data',
                    'AI Search Optimization (AEO / GEO Engine)',
                    'Docker Containers & GitHub Actions CI/CD',
                  ],
                  borderColor: '#1040C0',
                  icon: <SearchIcon sx={{ color: '#ffffff' }} />,
                },
              ].map((stack) => (
                <Grid size={{ xs: 12, sm: 6, md: 4 }} key={stack.category}>
                  <Paper
                    elevation={0}
                    sx={{
                      p: 4,
                      backgroundColor: '#FAF9F6',
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderTop: `8px solid ${stack.borderColor}`,
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'translate(-3px, -3px)',
                        boxShadow: `9px 9px 0px ${stack.borderColor}`,
                      },
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
                      <Box
                        sx={{
                          width: 36,
                          height: 36,
                          backgroundColor: stack.borderColor,
                          border: '2px solid #121212',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {stack.icon}
                      </Box>
                      <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#121212', fontSize: '1.05rem', lineHeight: 1.2 }}>
                        {stack.category}
                      </Typography>
                    </Box>

                    <Chip
                      label={stack.serviceMatch}
                      size="small"
                      sx={{
                        backgroundColor: '#121212',
                        color: '#ffffff',
                        fontWeight: 800,
                        fontSize: '0.7rem',
                        mb: 3,
                        borderRadius: 0,
                        width: 'fit-content',
                      }}
                    />

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.4, mt: 'auto' }}>
                      {stack.items.map((tech) => (
                        <Box key={tech} sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                          <Box sx={{ width: 8, height: 8, backgroundColor: stack.borderColor, border: '1px solid #121212', flexShrink: 0 }} />
                          <Typography variant="body2" sx={{ fontWeight: 700, color: '#222222', fontSize: '0.925rem', lineHeight: 1.4 }}>
                            {tech}
                          </Typography>
                        </Box>
                      ))}
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>

        {/* 6-STAGE PRODUCT DELIVERY ENGINE */}
        <Container id="methodology" maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 }, py: { xs: 8, md: 14 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: '800px', mx: 'auto', mb: 8 }}>
            <Chip
              label="OUR 6-STAGE ENGINE"
              sx={{
                backgroundColor: '#1040C0',
                color: '#ffffff',
                fontWeight: 900,
                fontSize: '0.85rem',
                border: '2px solid #121212',
                boxShadow: '3px 3px 0px #121212',
                borderRadius: 0,
                px: 1,
                py: 0.5,
                mb: 2,
              }}
            />
            <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: { xs: '2rem', md: '3rem' } }}>
              HOW WE DELIVER DIGITAL PRODUCTS
            </Typography>
            <Typography variant="body1" sx={{ color: '#555555', fontSize: '1.15rem' }}>
              A structured, transparent engineering methodology designed for speed and predictability.
            </Typography>
          </Box>

          <Grid container spacing={3.5}>
            {[
              { step: '01', title: 'DISCOVERY & ARCHITECTURE', timing: 'Days 1–3', desc: 'Deep technical audit, data schema modeling, feature boundary scoping, and fixed timeline commitment.', bg: '#D02020', color: '#ffffff' },
              { step: '02', title: 'INTERACTIVE UI/UX PROTOTYPE', timing: 'Week 1', desc: 'Clickable Figma prototype, design system tokens, responsive user journeys, and component architecture.', bg: '#1040C0', color: '#ffffff' },
              { step: '03', title: 'SPRINT CODING & TESTING', timing: 'Weeks 2–3', desc: 'Type-safe Next.js/React engineering, API integration, automated test suites, and weekly staging review.', bg: '#F0C020', color: '#121212' },
              { step: '04', title: 'DEPLOYMENT & HANDOVER', timing: 'Day 21', desc: 'Edge infrastructure deploy, 95+ PageSpeed verification, full GitHub repository transfer, and warranty support.', bg: '#121212', color: '#ffffff' },
            ].map((method) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={method.step}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: method.bg,
                    color: method.color,
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    p: 3.5,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="caption" sx={{ fontWeight: 900, letterSpacing: '0.1em', opacity: 0.9 }}>
                      STEP {method.step}
                    </Typography>
                    <Typography variant="caption" sx={{ fontWeight: 800, px: 1, py: 0.3, border: '1.5px solid currentColor', borderRadius: 0 }}>
                      {method.timing}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="h4" component="h3" sx={{ fontWeight: 900, mb: 1.5, fontSize: '1.25rem', lineHeight: 1.25 }}>
                      {method.title}
                    </Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600, opacity: 0.9, lineHeight: 1.6 }}>
                      {method.desc}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>

        {/* CLIENT PARTNERSHIP FAQ SECTION */}
        <Box component="section" sx={{ backgroundColor: '#ffffff', py: { xs: 8, md: 12 }, borderTop: '4px solid #121212' }}>
          <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
            <Box sx={{ textAlign: 'center', mb: 7 }}>
              <Chip
                label="COMMON QUESTIONS"
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.85rem',
                  border: '2px solid #121212',
                  boxShadow: '3px 3px 0px #121212',
                  borderRadius: 0,
                  px: 1,
                  py: 0.5,
                  mb: 2,
                }}
              />
              <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2, fontSize: { xs: '2rem', md: '2.8rem' } }}>
                PARTNERING WITH CODE MINERALS
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', fontSize: '1.1rem' }}>
                Everything you need to know about our contract model, delivery speed, and code ownership.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {[
                {
                  q: 'How fast can Code Minerals start working on our product?',
                  a: 'Following our initial technical discovery call and roadmap alignment, our software guild can typically initiate sprint 1 within 3 to 5 business days.',
                },
                {
                  q: 'Do we own 100% of the source code and intellectual property (IP)?',
                  a: 'Yes, 100%. Upon completion and delivery, all source code, design assets, database schemas, and IP belong entirely to your company without any licensing fees.',
                },
                {
                  q: 'What is your technology stack policy for custom client requests?',
                  a: 'While our core stack is centered around Next.js 16, TypeScript, Node.js, Python, and React Native, we regularly adapt our technology stack based on your existing infrastructure, cloud provider (AWS/GCP), or enterprise compliance needs.',
                },
                {
                  q: 'How do you handle ongoing maintenance, updates, and 24/7 monitoring?',
                  a: 'We offer post-launch SLA maintenance retainers that cover zero-downtime cloud monitoring, security patch updates, performance optimization, and continuous feature expansion.',
                },
              ].map((faq, i) => (
                <Accordion
                  key={i}
                  elevation={0}
                  sx={{
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    borderRadius: '0px !important',
                    '&:before': { display: 'none' },
                  }}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: '#121212', fontWeight: 900, border: '2px solid #121212', backgroundColor: '#F0C020', borderRadius: 0 }} />}>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 900, color: '#121212', fontSize: '1.1rem' }}>
                      {faq.q}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails sx={{ pt: 1, pb: 3, px: 3, backgroundColor: '#FAF9F6' }}>
                    <Typography variant="body1" sx={{ color: '#333333', lineHeight: 1.7, fontWeight: 500 }}>
                      {faq.a}
                    </Typography>
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          </Container>
        </Box>

        {/* CALL TO ACTION */}
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 }, py: { xs: 8, md: 14 } }}>
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#F0C020',
              border: '5px solid #121212',
              boxShadow: { xs: '8px 8px 0px #121212', md: '12px 12px 0px #121212' },
              p: { xs: 4, sm: 6, md: 8 },
              textAlign: 'center',
            }}
          >
            <Typography variant="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2.5, fontSize: { xs: '2rem', md: '3.2rem' } }}>
              READY TO BUILD WITH CODE MINERALS?
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: '#121212',
                maxWidth: '720px',
                mx: 'auto',
                mb: 4.5,
                fontWeight: 600,
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                lineHeight: 1.7,
              }}
            >
              Let&apos;s turn your complex technical requirements or product roadmap into a high-concurrency, scalable digital reality.
            </Typography>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#121212',
                  color: '#ffffff',
                  fontWeight: 900,
                  px: 5,
                  py: 1.8,
                  fontSize: '1.1rem',
                  border: '3px solid #121212',
                  boxShadow: '5px 5px 0px #ffffff',
                  '&:hover': {
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    boxShadow: '6px 6px 0px #121212',
                  },
                }}
              >
                START A PROJECT TODAY
              </Button>
            </Link>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
