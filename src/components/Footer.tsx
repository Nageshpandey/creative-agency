'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container, Box, Typography, Grid, Divider, IconButton, Button } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import GitHubIcon from '@mui/icons-material/GitHub';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';

const techStackItems = [
  { name: 'Next.js', tag: 'DEV', tagColor: '#F0C020' },
  { name: 'React.js', tag: 'UI', tagColor: '#4080FF' },
  { name: 'UI/UX Design', tag: 'UI/UX', tagColor: '#FF007A' },
  { name: 'Graphic Design', tag: 'ART', tagColor: '#FF4D4D' },
  { name: 'Kotlin (Android)', tag: 'APP', tagColor: '#00E676' },
  { name: 'SEO & Growth', tag: 'SEO', tagColor: '#FF4D4D' },
  { name: 'Figma Prototyping', tag: 'UX', tagColor: '#4080FF' },
  { name: 'Node & Python', tag: 'API', tagColor: '#F0C020' },
  { name: 'MongoDB', tag: 'DB', tagColor: '#00E5FF' },
  { name: 'AWS & Docker', tag: 'OPS', tagColor: '#A855F7' },
];

const tenServices = [
  { label: 'Web Development', slug: 'web-development' },
  { label: 'SaaS Development', slug: 'saas-development' },
  { label: 'AI & Automation Integrations', slug: 'ai-automation-integrations' },
  { label: 'Mobile Application Dev', slug: 'mobile-app-development' },
  { label: 'Android Development', slug: 'android-development' },
  { label: 'Search Engine Optimization (SEO)', slug: 'seo-search-engine-optimization' },
  { label: 'Graphic Design', slug: 'graphic-design' },
  { label: 'UI/UX Design & User Experience', slug: 'user-experience-design-ued' },
  { label: 'Web Design', slug: 'web-design' },
  { label: 'Logo Design', slug: 'logo-design' },
];

const defaultFeaturedArticles = [
  { title: 'SEO in the AI Era: GEO & Growth (2026)', slug: 'seo-in-the-ai-era-geo-entity-authority-and-organic-growth-strategies-for-2026' },
  { title: 'AI Coding Agents in 2026: Web Development', slug: 'ai-coding-agents-web-development-2026' },
  { title: 'Generative UI & Agentic AI Composable Systems', slug: 'generative-ui-agentic-ai-the-next-evolution-of-composable-systems' },
];

export default function Footer() {
  const pathname = usePathname();
  const hideTopCta = pathname === '/' || pathname === '/contact';
  const [featuredArticles, setFeaturedArticles] = React.useState(defaultFeaturedArticles);

  React.useEffect(() => {
    fetch('/api/blogs')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.blogs) && data.blogs.length > 0) {
          setFeaturedArticles(
            data.blogs.slice(0, 3).map((b: { title: string; slug: string }) => ({
              title: b.title,
              slug: b.slug,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const scrollToTop = () => window?.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#121212',
        color: '#ffffff',
        pt: 0,
        pb: 6,
        borderTop: '6px solid #121212',
        position: 'relative',
      }}
    >
      {/* Top CTA Banner (Shown on subpages that do not already have the contact form) */}
      {!hideTopCta && (
        <Box
          sx={{
            backgroundColor: '#F0C020',
            color: '#121212',
            borderBottom: '6px solid #121212',
            py: 6,
            px: 2,
          }}
        >
          <Container maxWidth="xl">
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                gap: 3,
              }}
            >
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.15em', mb: 1 }}>
                  READY TO BUILD OR DESIGN?
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '2rem', md: '3.25rem' }, color: '#121212', lineHeight: 1.1 }}>
                  LET&apos;S BUILD SOMETHING EXTRAORDINARY.
                </Typography>
              </Box>
              <Link href="/contact" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    px: 4,
                    py: 2,
                    fontSize: '1rem',
                    fontWeight: 900,
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    '&:hover': {
                      backgroundColor: '#1040C0',
                    },
                  }}
                >
                  START A PROJECT
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>
      )}

      {/* Main Footer Links */}
      <Container maxWidth="xl" sx={{ pt: 8 }}>
        <Grid container spacing={{ xs: 4, md: 3, lg: 4 }} sx={{ mb: 8 }}>
          {/* Brand & Direct Contact */}
          <Grid size={{ xs: 12, md: 3.5, lg: 3.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: '#D02020',
                  border: '3px solid #ffffff',
                  boxShadow: '4px 4px 0px #F0C020',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ width: 16, height: 16, backgroundColor: '#F0C020' }} />
              </Box>
              <Box>
                <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em', lineHeight: 1.1 }}>
                  CODE MINERALS
                </Typography>
                <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block', mt: 0.5 }}>
                  The Core of Modern Software
                </Typography>
              </Box>
            </Box>
            <Typography variant="body1" sx={{ color: '#E0E0E0', mb: 3, maxWidth: 360, lineHeight: 1.75, fontWeight: 500 }}>
              Transforming Ideas Into Scalable Software, Graphic Design, Web Apps & AI Solutions. Fast, scalable digital products built for real business impact.
            </Typography>

            {/* Direct Email Box */}
            <Box
              sx={{
                p: 2,
                backgroundColor: '#ffffff',
                color: '#121212',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #D02020',
                mb: 3,
                maxWidth: 340,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <EmailIcon sx={{ fontSize: 18, color: '#D02020' }} />
                <Typography variant="caption" sx={{ fontWeight: 900, color: '#D02020' }}>
                  DIRECT INQUIRIES
                </Typography>
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 800 }}>
                hello@codeminerals.com
              </Typography>
              <Typography variant="caption" sx={{ color: '#444444', fontWeight: 700, display: 'block', mt: 0.5 }}>
                Code Minerals • Delhi NCR, India
              </Typography>
              <Typography variant="caption" sx={{ color: '#666666', fontWeight: 600, display: 'block' }}>
                Mon–Sat: 9 AM – 7 PM IST • Reply &lt; 24h
              </Typography>
            </Box>

            {/* Social Channels */}
            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {[
                { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/company/code-minerals/', label: 'LinkedIn', color: '#1040C0' },
                { icon: <InstagramIcon />, href: 'https://www.instagram.com/code.minerals', label: 'Instagram', color: '#D02020' },
                // { icon: <GitHubIcon />, href: 'https://github.com', label: 'GitHub', color: '#F0C020' },
              ].map((s) => (
                <IconButton
                  key={s.label}
                  component="a"
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  sx={{
                    backgroundColor: '#ffffff',
                    color: '#121212',
                    border: '3px solid #ffffff',
                    borderRadius: 0,
                    boxShadow: `4px 4px 0px ${s.color}`,
                    '&:hover': {
                      backgroundColor: s.color,
                      color: s.color === '#F0C020' ? '#121212' : '#ffffff',
                      transform: 'translate(-2px, -2px)',
                      boxShadow: '6px 6px 0px #ffffff',
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid size={{ xs: 6, sm: 4, md: 2, lg: 2 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2.5,
                fontWeight: 900,
                fontSize: '1rem',
                borderBottom: '3px solid #D02020',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              NAVIGATION
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1.2 }}>
              {[
                { label: 'Home', href: '/' },
                { label: 'Pricing & Sprints', href: '/pricing' },
                { label: '4-Step Process', href: '/process' },
                { label: '10 Core Services', href: '/services' },
                { label: 'Targeted Solutions', href: '/solutions' },
                { label: 'Selected Work', href: '/work' },
                { label: 'About Studio', href: '/about' },
                { label: 'Engineering Blog', href: '/blogs' },
                { label: 'FAQ & Help', href: '/faq' },
                { label: 'Start a Project', href: '/contact' },
              ].map((link) => (
                <Box key={link.label} component="li">
                  <Link href={link.href} style={{ textDecoration: 'none', color: '#E0E0E0' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.925rem',
                        '&:hover': { color: '#F0C020', textDecoration: 'underline' },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* 10 Core Services */}
          <Grid size={{ xs: 6, sm: 4, md: 3.5, lg: 3.5 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2.5,
                fontWeight: 900,
                fontSize: '1rem',
                borderBottom: '3px solid #1040C0',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              10 CORE SERVICES
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {tenServices.map((item) => (
                <Box key={item.label} component="li">
                  <Link href={`/services/${item.slug}`} style={{ textDecoration: 'none', color: '#E0E0E0' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        color: '#DDDDDD',
                        '&:hover': { color: '#D02020' },
                      }}
                    >
                      • {item.label}
                    </Typography>
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Tech & Design Stack */}
          <Grid size={{ xs: 12, sm: 4, md: 3, lg: 3 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2.5,
                fontWeight: 900,
                fontSize: '1rem',
                borderBottom: '3px solid #F0C020',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              TECH & DESIGN STACK
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {techStackItems.map((tech) => (
                <Box
                  key={tech.name}
                  sx={{
                    backgroundColor: '#1E1E1E',
                    color: '#ffffff',
                    border: '1.5px solid #333333',
                    boxShadow: '3px 3px 0px #121212',
                    px: 1.2,
                    py: 0.6,
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 0.8,
                    transition: 'all 0.2s ease',
                    cursor: 'default',
                    '&:hover': {
                      backgroundColor: '#262626',
                      borderColor: tech.tagColor,
                      boxShadow: `3px 3px 0px ${tech.tagColor}`,
                      transform: 'translate(-2px, -2px)',
                    },
                  }}
                >
                  <Box
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.08)',
                      color: tech.tagColor,
                      fontSize: '0.625rem',
                      fontWeight: 900,
                      px: 0.6,
                      py: 0.25,
                      borderRadius: '2px',
                      lineHeight: 1,
                      letterSpacing: '0.05em',
                    }}
                  >
                    {tech.tag}
                  </Box>
                  <Typography variant="caption" sx={{ fontWeight: 700, fontSize: '0.785rem', lineHeight: 1, color: '#E0E0E0' }}>
                    {tech.name}
                  </Typography>
                </Box>
              ))}
            </Box>

            <Box sx={{ mt: 3, pt: 2, borderTop: '1px dashed rgba(255, 255, 255, 0.15)' }}>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, display: 'block', mb: 1, letterSpacing: '0.05em' }}>
                FEATURED JOURNAL ARTICLES:
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 0.8 }}>
                {featuredArticles.map((art) => (
                  <Box key={art.slug} component="li">
                    <Link href={`/blogs/${art.slug}`} style={{ textDecoration: 'none' }}>
                      <Typography
                        variant="caption"
                        sx={{
                          fontWeight: 600,
                          fontSize: '0.78rem',
                          color: '#CCCCCC',
                          '&:hover': { color: '#ffffff', textDecoration: 'underline' },
                        }}
                      >
                        → {art.title}
                      </Typography>
                    </Link>
                  </Box>
                ))}
              </Box>
            </Box>

            <Box sx={{ mt: 3, pt: 2, borderTop: '1px dashed rgba(255, 255, 255, 0.15)' }}>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 800, display: 'block', mb: 1, letterSpacing: '0.05em' }}>
                AUTHORITATIVE STANDARDS & CITATIONS:
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
                {[
                  { label: 'Next.js Specifications', href: 'https://nextjs.org/docs' },
                  { label: 'React Architecture', href: 'https://react.dev' },
                  { label: 'TypeScript Standards', href: 'https://www.typescriptlang.org' },
                  { label: 'Google Search Central', href: 'https://developers.google.com/search' },
                  { label: 'W3C Accessibility (WCAG 2.1)', href: 'https://www.w3.org/TR/WCAG21/' },
                  { label: 'AWS Cloud Architecture', href: 'https://aws.amazon.com/architecture/' },
                ].map((cite) => (
                  <Box component="cite" key={cite.label} sx={{ fontStyle: 'normal' }}>
                    <Typography
                      component="a"
                      href={cite.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="caption"
                      sx={{
                        color: '#AAAAAA',
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        textDecoration: 'none',
                        '&:hover': { color: '#ffffff', textDecoration: 'underline' },
                      }}
                    >
                      {cite.label} ↗
                    </Typography>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.2)', mb: 4 }} />

        {/* Footer Bottom Bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#E0E0E0', fontWeight: 600, fontSize: '0.85rem' }}>
            © 2026 CODE MINERALS. ALL RIGHTS RESERVED.
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: { xs: 1.5, sm: 3 } }}>
            <Link href="/privacy" style={{ textDecoration: 'none', color: '#E0E0E0' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', '&:hover': { color: '#F0C020' } }}>
                Privacy Policy
              </Typography>
            </Link>
            <Link href="/terms" style={{ textDecoration: 'none', color: '#E0E0E0' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', '&:hover': { color: '#F0C020' } }}>
                Terms & Conditions
              </Typography>
            </Link>
            <Link href="/guarantee-and-refund-policy" style={{ textDecoration: 'none', color: '#E0E0E0' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', '&:hover': { color: '#F0C020' } }}>
                Guarantee & Refund Policy
              </Typography>
            </Link>

            <Button
              onClick={scrollToTop}
              variant="contained"
              size="small"
              startIcon={<ArrowUpwardIcon sx={{ color: '#121212' }} />}
              sx={{
                backgroundColor: '#ffffff',
                color: '#121212',
                border: '3px solid #121212',
                py: 0.8,
                px: 2,
                fontSize: '0.85rem',
                fontWeight: 900,
                boxShadow: '4px 4px 0px #D02020',
                '&:hover': {
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  border: '3px solid #121212',
                  boxShadow: '6px 6px 0px #1040C0',
                },
              }}
            >
              TOP
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

