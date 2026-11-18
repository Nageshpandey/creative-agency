'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container, Box, Typography, Grid, Divider, IconButton, Button } from '@mui/material';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import InstagramIcon from '@mui/icons-material/Instagram';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const nineServices = [
  { label: 'Web Development', slug: 'web-development' },
  { label: 'SaaS Development', slug: 'saas-development' },
  { label: 'AI & Automation', slug: 'ai-automation' },
  { label: 'Mobile App Development', slug: 'mobile-app-development' },
  { label: 'Android Development', slug: 'android-development' },
  { label: 'SEO & GEO Visibility', slug: 'seo-geo' },
  { label: 'UI/UX Design', slug: 'ui-ux-design' },
  { label: 'Web Design & Landing Pages', slug: 'web-design' },
  { label: 'Branding & Graphic Design', slug: 'branding-design' },
];

export default function Footer() {
  const pathname = usePathname();
  const hideTopCta = pathname === '/' || pathname === '/contact';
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
      {/* Top CTA Banner */}
      {!hideTopCta && (
        <Box
          sx={{
            backgroundColor: '#F0C020',
            color: '#121212',
            borderBottom: '6px solid #121212',
            py: 5,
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
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.12em', mb: 0.5 }}>
                  READY TO BUILD OR ACCELERATE?
                </Typography>
                <Typography variant="h2" sx={{ fontSize: { xs: '1.8rem', md: '2.8rem' }, color: '#121212', lineHeight: 1.1, fontWeight: 900 }}>
                  LET&apos;S TALK ABOUT YOUR PROJECT.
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
                    px: 3.5,
                    py: 1.6,
                    fontSize: '0.95rem',
                    fontWeight: 900,
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    '&:hover': {
                      backgroundColor: '#1040C0',
                    },
                  }}
                >
                  GET A FREE AUDIT
                </Button>
              </Link>
            </Box>
          </Container>
        </Box>
      )}

      {/* Main 4-Column Footer */}
      <Container maxWidth="xl" sx={{ pt: 8 }}>
        <Grid container spacing={{ xs: 4, md: 3, lg: 4 }} sx={{ mb: 6 }}>
          {/* Column 1: Brand & Studio Summary */}
          <Grid size={{ xs: 12, md: 3.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  backgroundColor: '#D02020',
                  border: '3px solid #ffffff',
                  boxShadow: '3px 3px 0px #F0C020',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Box sx={{ width: 14, height: 14, backgroundColor: '#F0C020' }} />
              </Box>
              <Typography variant="h5" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
                CODE MINERALS
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ color: '#CCCCCC', mb: 3, lineHeight: 1.7, fontWeight: 500, maxWidth: 320 }}>
              Code Minerals builds fast websites, SaaS products, AI automation and mobile apps. Based in Delhi, India. Working with clients worldwide.
            </Typography>

            <Box sx={{ display: 'flex', gap: 1.5 }}>
              {[
                { icon: <LinkedInIcon />, href: 'https://www.linkedin.com/company/code-minerals/', label: 'LinkedIn', color: '#1040C0' },
                { icon: <InstagramIcon />, href: 'https://www.instagram.com/code.minerals', label: 'Instagram', color: '#D02020' },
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
                    border: '2px solid #ffffff',
                    borderRadius: 0,
                    boxShadow: `3px 3px 0px ${s.color}`,
                    '&:hover': {
                      backgroundColor: s.color,
                      color: '#ffffff',
                    },
                  }}
                >
                  {s.icon}
                </IconButton>
              ))}
            </Box>
          </Grid>

          {/* Column 2: 9 Core Services */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2,
                fontWeight: 900,
                fontSize: '0.95rem',
                borderBottom: '3px solid #1040C0',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              SERVICES (9)
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {nineServices.map((item) => (
                <Box key={item.label} component="li">
                  <Link href={`/services/${item.slug}`} style={{ textDecoration: 'none', color: '#E0E0E0' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        color: '#DDDDDD',
                        '&:hover': { color: '#F0C020' },
                      }}
                    >
                      • {item.label}
                    </Typography>
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Column 3: Company Links */}
          <Grid size={{ xs: 6, sm: 6, md: 2.5 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2,
                fontWeight: 900,
                fontSize: '0.95rem',
                borderBottom: '3px solid #D02020',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              COMPANY
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'flex', flexDirection: 'column', gap: 1 }}>
              {[
                { label: 'About Studio', href: '/about' },
                { label: '5-Step Process', href: '/process' },
                { label: 'Scoped Sprints', href: '/#sprints' },
                { label: 'Selected Work', href: '/work' },
                { label: 'How Pricing Works', href: '/pricing' },
                { label: 'Engineering Blog', href: '/blogs' },
                { label: 'FAQ & Help', href: '/faq' },
                { label: 'Get a Free Audit', href: '/contact' },
              ].map((link) => (
                <Box key={link.label} component="li">
                  <Link href={link.href} style={{ textDecoration: 'none', color: '#E0E0E0' }}>
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.85rem',
                        '&:hover': { color: '#F0C020' },
                      }}
                    >
                      {link.label}
                    </Typography>
                  </Link>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Column 4: Contact & Location */}
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography
              variant="h6"
              sx={{
                color: '#F0C020',
                mb: 2,
                fontWeight: 900,
                fontSize: '0.95rem',
                borderBottom: '3px solid #00E676',
                pb: 0.5,
                display: 'inline-block',
              }}
            >
              DIRECT CONTACT
            </Typography>

            <Box
              sx={{
                p: 2.5,
                backgroundColor: '#ffffff',
                color: '#121212',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #00E676',
                mb: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                <EmailIcon sx={{ fontSize: 18, color: '#D02020' }} />
                <Typography variant="caption" sx={{ fontWeight: 900, color: '#D02020' }}>
                  EMAIL INQUIRIES
                </Typography>
              </Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 900 }}>
                hello@codeminerals.com
              </Typography>
              <Typography variant="caption" sx={{ color: '#444444', fontWeight: 700, display: 'block', mt: 0.5 }}>
                Delhi NCR, India • Mon–Sat IST
              </Typography>
              <Typography variant="caption" sx={{ color: '#666666', fontWeight: 600, display: 'block' }}>
                Replies within 1 business day
              </Typography>
            </Box>

            <Button
              component="a"
              href="https://wa.me/919999999999?text=Hi%20Code%20Minerals,%20I%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              size="small"
              fullWidth
              startIcon={<WhatsAppIcon />}
              sx={{
                backgroundColor: '#25D366',
                color: '#121212',
                fontWeight: 900,
                border: '2px solid #ffffff',
                boxShadow: '3px 3px 0px #ffffff',
                py: 1,
                fontSize: '0.8rem',
                '&:hover': {
                  backgroundColor: '#1EBE5D',
                },
              }}
            >
              WHATSAPP US DIRECTLY
            </Button>
          </Grid>
        </Grid>

        <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.15)', mb: 3 }} />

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
          <Typography variant="caption" sx={{ color: '#CCCCCC', fontWeight: 600, fontSize: '0.85rem' }}>
            © 2026 Code Minerals. All rights reserved.
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
            <Link href="/privacy" style={{ textDecoration: 'none', color: '#E0E0E0' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', '&:hover': { color: '#F0C020' } }}>
                Privacy Policy
              </Typography>
            </Link>
            <Link href="/terms" style={{ textDecoration: 'none', color: '#E0E0E0' }}>
              <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.85rem', '&:hover': { color: '#F0C020' } }}>
                Terms of Service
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
                border: '2px solid #121212',
                py: 0.6,
                px: 1.5,
                fontSize: '0.8rem',
                fontWeight: 900,
                boxShadow: '3px 3px 0px #D02020',
                '&:hover': {
                  backgroundColor: '#F0C020',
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
