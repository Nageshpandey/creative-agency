'use client';

import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function PrivacyPage() {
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
              PRIVACY POLICY
            </Typography>
            <Typography variant="subtitle2" sx={{ mb: 4, color: '#666666', fontWeight: 700 }}>
              LAST UPDATED: AUGUST 2026
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              1. INFORMATION WE COLLECT
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              Code Minerals collects information provided directly by you through our project intake forms, including your name, work email address, company name, phone number, and project details.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              2. HOW WE USE YOUR INFORMATION
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              We use collected information strictly to evaluate project inquiries, communicate technical proposals, provide software engineering services, and maintain client relationships. We do not sell or rent your personal data to third parties.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              3. DATA SECURITY & PROTECTION
            </Typography>
            <Typography variant="body1" sx={{ mb: 4, lineHeight: 1.7, color: '#333333' }}>
              We employ industry-standard encryption, secure server storage, and strict database access controls to safeguard your personal and business information.
            </Typography>

            <Typography variant="h5" sx={{ mb: 1, color: '#1040C0' }}>
              4. CONTACT PRIVACY OFFICER
            </Typography>
            <Typography variant="body1" sx={{ lineHeight: 1.7, color: '#333333' }}>
              If you have any questions regarding this Privacy Policy or wish to request data deletion, please contact us at hello@codeminerals.com.
            </Typography>
          </Box>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
