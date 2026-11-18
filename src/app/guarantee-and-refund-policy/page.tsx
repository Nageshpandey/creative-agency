import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Container, Box, Typography, Button, Paper, Grid } from '@mui/material';
import VerifiedIcon from '@mui/icons-material/Verified';
import SpeedIcon from '@mui/icons-material/Speed';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunch';
import SecurityIcon from '@mui/icons-material/Security';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Guarantee & Refund Policy • Code Minerals',
  description:
    'Our transparent, plain-English guarantee and refund policy: 95+ PageSpeed guarantee, 3-week SaaS MVP delivery commitment, 30-day bug warranty, and 30-40-30 milestone terms.',
  alternates: {
    canonical: 'https://www.codeminerals.com/guarantee-and-refund-policy',
  },
  openGraph: {
    title: 'Guarantee & Refund Policy • Code Minerals',
    description:
      'Transparent engineering guarantees: 95+ PageSpeed or 100% refund, 21-day MVP sprint commitments, and 30-day post-launch bug warranty.',
    url: 'https://www.codeminerals.com/guarantee-and-refund-policy',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function GuaranteePage() {
  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="lg">
          {/* Header */}
          <Box sx={{ mb: 8, textAlign: 'center' }}>
            <Box
              sx={{
                display: 'inline-block',
                backgroundColor: '#00E676',
                color: '#121212',
                border: '3px solid #121212',
                boxShadow: '4px 4px 0px #121212',
                px: 2,
                py: 0.8,
                mb: 3,
                fontWeight: 900,
                fontSize: '0.85rem',
              }}
            >
              100% ACCOUNTABILITY • CODE MINERALS
            </Box>
            <Typography variant="h1" sx={{ fontSize: { xs: '2.4rem', md: '3.6rem' }, fontWeight: 900, mb: 3 }}>
              GUARANTEE & REFUND POLICY
            </Typography>
            <Typography variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', maxWidth: 800, mx: 'auto', lineHeight: 1.7 }}>
              We believe software engineering clients should never bear the risk of poor performance, unexpected delays, or buggy code. Our written guarantees hold our agency to the highest standards.
            </Typography>
          </Box>

          {/* Guarantees List */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 5, mb: 10 }}>
            {/* Guarantee 1: 95+ PageSpeed */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, sm: 6 },
                backgroundColor: '#ffffff',
                border: '5px solid #121212',
                boxShadow: '8px 8px 0px #121212',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1, backgroundColor: '#D02020', color: '#ffffff', border: '2px solid #121212', boxShadow: '2px 2px 0px #121212' }}>
                  <SpeedIcon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 900 }}>
                  1. The 95+ PageSpeed Performance Guarantee
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 2 }}>
                <strong>Applicable Engagements:</strong> Next.js 48-Hour Speed Sprints and all newly engineered web applications.
              </Typography>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 2 }}>
                <strong>Measurement Standard:</strong> Official Google PageSpeed Insights (Lighthouse 13+) run on the public production URL under standard mobile simulated 4G throttling.
              </Typography>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 3 }}>
                <strong>The Commitment:</strong> If your site does not achieve a verified 95+ score on both Mobile and Desktop upon sprint completion:
              </Typography>
              <Box sx={{ p: 2.5, backgroundColor: '#FFF5F5', borderLeft: '4px solid #D02020', mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#121212', mb: 1 }}>
                  ✓ Step 1: Code Minerals will optimize the codebase at zero additional cost for up to 7 business days.
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#121212' }}>
                  ✓ Step 2: If the 95+ score is still not achieved, you receive an <strong>immediate 100% full refund</strong> of the sprint fee. No questions asked.
                </Typography>
              </Box>
            </Paper>

            {/* Guarantee 2: 3-Week Delivery */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, sm: 6 },
                backgroundColor: '#ffffff',
                border: '5px solid #121212',
                boxShadow: '8px 8px 0px #121212',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1, backgroundColor: '#1040C0', color: '#ffffff', border: '2px solid #121212', boxShadow: '2px 2px 0px #121212' }}>
                  <RocketLaunchIcon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 900 }}>
                  2. The 3-Week SaaS MVP Delivery Guarantee
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 2 }}>
                <strong>Applicable Engagements:</strong> Fixed-Scope SaaS MVP Launchpad sprints.
              </Typography>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 3 }}>
                <strong>The Commitment:</strong> Your production release candidate is scheduled for delivery on Day 21 from scope freeze and kickoff deposit. If Code Minerals fails to deliver the agreed Statement of Work features on Day 21 without a client-approved change request:
              </Typography>
              <Box sx={{ p: 2.5, backgroundColor: '#F0F4FF', borderLeft: '4px solid #1040C0', mb: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 700, color: '#121212' }}>
                  ✓ We will continue engineering until complete at <strong>100% agency expense</strong>, waiving remaining labor milestone fees for the delayed deliverables.
                </Typography>
              </Box>
            </Paper>

            {/* Guarantee 3: 30-40-30 Milestone Terms */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, sm: 6 },
                backgroundColor: '#ffffff',
                border: '5px solid #121212',
                boxShadow: '8px 8px 0px #121212',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1, backgroundColor: '#F0C020', color: '#121212', border: '2px solid #121212', boxShadow: '2px 2px 0px #121212' }}>
                  <VerifiedIcon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 900 }}>
                  3. Milestone Cancellation & Fair Refund Protocol
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 3 }}>
                We structure fixed-price projects into 3 distinct milestones so you never pay for unverified work:
              </Typography>

              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2.5, border: '2px solid #121212', backgroundColor: '#FBFBFB', height: '100%' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020' }}>
                      MILESTONE 1 (30% DEPOSIT)
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#555555', display: 'block', mt: 1, lineHeight: 1.5 }}>
                      Covers technical discovery, database schema, and interactive Figma prototype. If you are not satisfied with the prototype after 2 revision rounds, you can terminate before engineering begins and receive a <strong>50% refund of the deposit</strong>.
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2.5, border: '2px solid #121212', backgroundColor: '#FBFBFB', height: '100%' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#1040C0' }}>
                      MILESTONE 2 (40% DEMO)
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#555555', display: 'block', mt: 1, lineHeight: 1.5 }}>
                      Invoiced ONLY after you click through and test a functional staging deployment on your private test URL. You never pay this milestone until you verify the working code.
                    </Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <Box sx={{ p: 2.5, border: '2px solid #121212', backgroundColor: '#FBFBFB', height: '100%' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#00E676' }}>
                      MILESTONE 3 (30% HANDOVER)
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#555555', display: 'block', mt: 1, lineHeight: 1.5 }}>
                      Released upon production deployment, 95+ PageSpeed audit verification, and complete GitHub repository & IP assignment transfer.
                    </Typography>
                  </Box>
                </Grid>
              </Grid>
            </Paper>

            {/* Guarantee 4: 30-Day Bug Warranty */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 4, sm: 6 },
                backgroundColor: '#ffffff',
                border: '5px solid #121212',
                boxShadow: '8px 8px 0px #121212',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Box sx={{ p: 1, backgroundColor: '#121212', color: '#ffffff', border: '2px solid #121212', boxShadow: '2px 2px 0px #121212' }}>
                  <SecurityIcon sx={{ fontSize: 28 }} />
                </Box>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.6rem', md: '2.2rem' }, fontWeight: 900 }}>
                  4. The 30-Day Post-Launch Bug Warranty
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75, mb: 2 }}>
                Every completed project includes a complimentary 30-day post-launch warranty starting the moment production goes live.
              </Typography>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.75 }}>
                Any functional defect, regression, or UI glitch attributable to agency code reported during this period is patched and deployed <strong>free of charge</strong> with priority on-call triage.
              </Typography>
            </Paper>

            {/* Refund Processing Time */}
            <Paper
              elevation={0}
              sx={{
                p: 4,
                backgroundColor: '#121212',
                color: '#ffffff',
                border: '4px solid #121212',
                boxShadow: '6px 6px 0px #00E676',
              }}
            >
              <Typography variant="h5" sx={{ fontWeight: 900, color: '#00E676', mb: 1 }}>
                REFUND EXECUTION TIMELINE:
              </Typography>
              <Typography variant="body2" sx={{ color: '#E0E0E0', lineHeight: 1.6 }}>
                Approved refunds are initiated within <strong>5 business days</strong> and returned via the original payment method (Razorpay, Stripe, or direct bank wire). Official credit notes and GST reversal documentation are provided for corporate accounts.
              </Typography>
            </Paper>
          </Box>

          {/* CTA */}
          <Box sx={{ textAlign: 'center' }}>
            <Link href="/contact" style={{ textDecoration: 'none' }}>
              <Button
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '1.05rem',
                  py: 1.8,
                  px: 4,
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  '&:hover': {
                    backgroundColor: '#1040C0',
                  },
                }}
              >
                START A GUARANTEED PROJECT
              </Button>
            </Link>
          </Box>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
