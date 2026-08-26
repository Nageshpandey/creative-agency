import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Box, Typography, Button, Grid, Card, CardContent } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import HomeRepairServiceIcon from '@mui/icons-material/HomeRepairService';
import WorkIcon from '@mui/icons-material/Work';
import ArticleIcon from '@mui/icons-material/Article';
import EmailIcon from '@mui/icons-material/Email';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: '404 - Page Not Found | Code Minerals',
  description: 'The page you are looking for does not exist or has been relocated.',
};

export default function NotFound() {
  const quickLinks = [
    { title: 'HOMEPAGE', desc: 'Return to our primary guild portal.', href: '/', icon: <HomeIcon sx={{ color: '#D02020' }} /> },
    { title: 'OUR SERVICES', desc: 'Explore our 10 core engineering & design capabilities.', href: '/services', icon: <HomeRepairServiceIcon sx={{ color: '#1040C0' }} /> },
    { title: 'CASE STUDIES', desc: 'Discover high-impact client projects & SaaS systems.', href: '/work', icon: <WorkIcon sx={{ color: '#D02020' }} /> },
    { title: 'JOURNAL & BLOGS', desc: 'Read insights on web, AI, & software engineering.', href: '/blogs', icon: <ArticleIcon sx={{ color: '#1040C0' }} /> },
  ];

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 }, display: 'flex', alignItems: 'center' }}>
        <Container maxWidth="lg">
          {/* Main 404 Hero Box */}
          <Box
            sx={{
              backgroundColor: '#ffffff',
              border: '5px solid #121212',
              boxShadow: { xs: '6px 6px 0px #121212', md: '10px 10px 0px #121212' },
              p: { xs: 4, sm: 6, md: 8 },
              textAlign: 'center',
              mb: 8,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top Accent Strip */}
            <Box
              sx={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: 8,
                backgroundColor: '#D02020',
              }}
            />

            {/* Error Badge */}
            <Box
              sx={{
                display: 'inline-block',
                backgroundColor: '#D02020',
                color: '#ffffff',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                px: 2.5,
                py: 0.8,
                mb: 3,
                fontWeight: 900,
                fontSize: { xs: '0.85rem', sm: '1rem' },
                letterSpacing: '0.08em',
              }}
            >
              ERR 404 // SIGNAL LOST
            </Box>

            {/* Giant 404 Title */}
            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '5rem', sm: '8rem', md: '11rem' },
                fontWeight: 900,
                color: '#121212',
                lineHeight: 0.9,
                letterSpacing: '-0.04em',
                mb: 2,
                fontFamily: 'Space Grotesk, sans-serif',
                textShadow: '4px 4px 0px #F0C020',
              }}
            >
              404
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontSize: { xs: '1.5rem', sm: '2.25rem', md: '2.75rem' },
                fontWeight: 900,
                color: '#121212',
                mb: 2,
                textTransform: 'uppercase',
              }}
            >
              PAGE NOT FOUND IN THE SPECTRUM
            </Typography>

            <Typography
              variant="body1"
              sx={{
                fontSize: { xs: '1.05rem', md: '1.25rem' },
                color: '#444444',
                maxWidth: '680px',
                mx: 'auto',
                mb: 5,
                fontWeight: 500,
                lineHeight: 1.6,
              }}
            >
              The route or resource you are looking for has been relocated, renamed, or does not exist in our system architecture.
            </Typography>

            {/* CTA Buttons */}
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Link href="/" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<HomeIcon />}
                  sx={{
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 800,
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    '&:hover': {
                      backgroundColor: '#121212',
                      color: '#ffffff',
                    },
                  }}
                >
                  RETURN TO HOME
                </Button>
              </Link>

              <Link href="/contact" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<EmailIcon />}
                  sx={{
                    backgroundColor: '#F0C020',
                    color: '#121212',
                    px: 4,
                    py: 1.5,
                    fontSize: '1rem',
                    fontWeight: 800,
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    '&:hover': {
                      backgroundColor: '#121212',
                      color: '#ffffff',
                    },
                  }}
                >
                  CONTACT SUPPORT
                </Button>
              </Link>
            </Box>
          </Box>

          {/* Quick Navigation Cards */}
          <Typography
            variant="h4"
            sx={{
              mb: 4,
              textAlign: 'center',
              fontWeight: 900,
              color: '#121212',
            }}
          >
            POPULAR DESTINATIONS
          </Typography>

          <Grid container spacing={3}>
            {quickLinks.map((link) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={link.title}>
                <Link href={link.href} style={{ textDecoration: 'none' }}>
                  <Card
                    sx={{
                      height: '100%',
                      backgroundColor: '#ffffff',
                      border: '3px solid #121212',
                      boxShadow: '4px 4px 0px #121212',
                      transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                      '&:hover': {
                        transform: 'translate(-3px, -3px)',
                        boxShadow: '7px 7px 0px #121212',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3, display: 'flex', flexDirection: 'column', height: '100%' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                        {link.icon}
                        <Typography variant="h6" sx={{ fontWeight: 900, fontSize: '1.05rem', color: '#121212' }}>
                          {link.title}
                        </Typography>
                      </Box>
                      <Typography variant="body2" sx={{ color: '#555555', mb: 3, flexGrow: 1, lineHeight: 1.5 }}>
                        {link.desc}
                      </Typography>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#D02020', fontWeight: 800, fontSize: '0.85rem' }}>
                        EXPLORE <ArrowForwardIcon fontSize="small" />
                      </Box>
                    </CardContent>
                  </Card>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
