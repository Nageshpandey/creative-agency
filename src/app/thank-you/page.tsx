import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Box, Typography, Button, Paper } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Inquiry Received • Code Minerals',
  description: 'Thank you for reaching out to Code Minerals. We have received your project inquiry and will reply within 24 business hours.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 }, display: 'flex', alignItems: 'center' }}>
        <Container maxWidth="md">
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#ffffff',
              border: '6px solid #121212',
              boxShadow: '12px 12px 0px #121212',
              p: { xs: 4, sm: 6 },
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 80,
                height: 80,
                backgroundColor: '#00E676',
                border: '4px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 3,
              }}
            >
              <CheckCircleIcon sx={{ fontSize: 48, color: '#121212' }} />
            </Box>

            <Typography
              variant="overline"
              sx={{
                display: 'inline-block',
                backgroundColor: '#F0C020',
                color: '#121212',
                fontWeight: 900,
                px: 2,
                py: 0.5,
                border: '2px solid #121212',
                letterSpacing: '0.1em',
                mb: 2,
              }}
            >
              SUBMISSION CONFIRMED
            </Typography>

            <Typography variant="h2" sx={{ fontSize: { xs: '2.2rem', md: '3.2rem' }, fontWeight: 900, color: '#121212', mb: 2, lineHeight: 1.15 }}>
              WE RECEIVED YOUR INQUIRY
            </Typography>

            <Typography variant="body1" sx={{ color: '#444444', fontSize: '1.15rem', maxWidth: 600, mx: 'auto', mb: 4, lineHeight: 1.7 }}>
              Thank you for trusting Code Minerals. A senior software engineer is reviewing your project details and requirements right now.
            </Typography>

            <Box
              sx={{
                backgroundColor: '#F7F7F7',
                border: '3px solid #121212',
                p: 3,
                textAlign: 'left',
                mb: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 1.5,
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.05em' }}>
                WHAT HAPPENS NEXT:
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#222222' }}>
                1. <strong>Direct Technical Triage:</strong> A senior engineer (not a sales rep) analyzes your site URL and technical scope.
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#222222' }}>
                2. <strong>Guaranteed Reply:</strong> You will receive a written execution plan & milestone breakdown in <strong>under 24 business hours</strong>.
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 600, color: '#222222' }}>
                3. <strong>Immediate Action:</strong> Need urgent triage or same-day kickoff? Reach us directly on WhatsApp below.
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, gap: 2, justifyContent: 'center' }}>
              <Button
                component="a"
                href="https://wa.me/919999999999?text=Hi%20Code%20Minerals,%20I%20just%20submitted%20a%20project%20inquiry%20on%20your%20website"
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                startIcon={<WhatsAppIcon />}
                sx={{
                  backgroundColor: '#25D366',
                  color: '#121212',
                  fontWeight: 900,
                  fontSize: '0.95rem',
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  py: 1.5,
                  px: 3,
                  '&:hover': {
                    backgroundColor: '#1EBE5D',
                    boxShadow: '6px 6px 0px #121212',
                  },
                }}
              >
                CHAT ON WHATSAPP (INSTANT)
              </Button>

              <Link href="/work" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.95rem',
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    py: 1.5,
                    px: 3,
                    '&:hover': {
                      backgroundColor: '#D02020',
                      boxShadow: '6px 6px 0px #121212',
                    },
                  }}
                >
                  EXPLORE OUR WORK
                </Button>
              </Link>
            </Box>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
