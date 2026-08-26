'use client';

import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function TermsPage() {
  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Box
            sx={{
              backgroundColor: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
            }}
          >
            <Typography variant="h2" sx={{ mb: 4, color: '#D02020' }}>
              TERMS & CONDITIONS
            </Typography>
            <Typography variant="subtitle2" sx={{ mb: 4, color: '#666666', fontWeight: 700 }}>
              LAST UPDATED: AUGUST 2026
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              1. ACCEPTANCE OF TERMS
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              By accessing and using the Code Minerals website and services, you agree to comply with and be bound by these Terms and Conditions.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              2. INTELLECTUAL PROPERTY RIGHTS
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              All software designs, code snippets, brand assets, and content displayed on this website are the exclusive intellectual property of Code Minerals unless explicitly assigned under custom client development agreements.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              3. LIMITATION OF LIABILITY
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              Code Minerals shall not be liable for any indirect, incidental, or consequential damages resulting from the use or inability to use our digital products or website.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              4. GOVERNING LAW
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.7, color: '#333333' }}>
              These Terms shall be governed by and construed in accordance with standard business and commercial laws.
            </Typography>
          </Box>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
