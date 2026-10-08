'use client';

import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  Snackbar,
  Alert,
  Checkbox,
  ListItemText,
  Chip,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';

const projectTypeOptions = [
  'Graphic Design',
  'Web Development',
  'Mobile Application Development',
  'Android Development',
  'Search Engine Optimization (SEO)',
  'User Experience Design (UED)',
  'Web Design',
  'Logo Design',
  'Application Development',
  'SaaS Development',
  'Other',
];

export default function ContactPage() {
  const { heroRef } = useBauhausAnimation();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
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
        setSnackbar({ open: true, message: data.message, severity: 'success' });
        setFormData({
          name: '',
          email: '',
          company: '',
          phone: '',
          projectType: [projectTypeOptions[0]],
          message: '',
        });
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
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 8, md: 12 } }}>
        <Container maxWidth="xl">
          <Grid container spacing={6} sx={{ alignItems: 'center' }} data-gsap-section>
            <Grid size={{ xs: 12, md: 5 }} data-gsap-card>
              <Box
                className="gsap-hero-badge"
                sx={{
                  display: 'inline-block',
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  px: 2,
                  py: 0.8,
                  mb: 3,
                  fontWeight: 900,
                }}
              >
                GET IN TOUCH • CODE MINERALS
              </Box>
              <Typography className="gsap-hero-title" variant="h1" sx={{ fontSize: { xs: '2.5rem', md: '4rem' }, mb: 3 }}>
                LET&apos;S TALK ABOUT YOUR PROJECT
              </Typography>
              <Typography className="gsap-hero-text" variant="body1" sx={{ fontSize: '1.2rem', color: '#444444', mb: 5, lineHeight: 1.7 }}>
                Have an upcoming product launch, legacy system to modernize, or need a dedicated software engineering and design team? Tell us about your goals and we&apos;ll schedule a roadmap alignment call.
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Box sx={{ p: 2.5, border: '4px solid #121212', backgroundColor: '#ffffff', boxShadow: '4px 4px 0px #121212' }}>
                  <Typography variant="subtitle2" sx={{ color: '#D02020', fontWeight: 900 }}>
                    DIRECT INQUIRIES
                  </Typography>
                  <Typography variant="h6" component="div" sx={{ fontWeight: 800 }}>
                    hello@codeminerals.com
                  </Typography>
                </Box>
                <Box sx={{ p: 2.5, border: '4px solid #121212', backgroundColor: '#F0C020', boxShadow: '4px 4px 0px #121212' }}>
                  <Typography variant="subtitle2" sx={{ color: '#121212', fontWeight: 900 }}>
                    RESPONSE TIME
                  </Typography>
                  <Typography variant="h6" component="div" sx={{ fontWeight: 800 }}>
                    Under 24 Business Hours
                  </Typography>
                </Box>

                <Box
                  component="a"
                  href="/solutions#estimator"
                  sx={{
                    p: 2.5,
                    border: '4px solid #121212',
                    backgroundColor: '#121212',
                    color: '#ffffff',
                    boxShadow: '4px 4px 0px #D02020',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      backgroundColor: '#222222',
                      transform: 'translate(-2px, -2px)',
                      boxShadow: '6px 6px 0px #D02020',
                    },
                  }}
                >
                  <Typography variant="subtitle2" sx={{ color: '#F0C020', fontWeight: 900, display: 'flex', alignItems: 'center', gap: 1 }}>
                    ⚡ INSTANT BUDGET & TIMELINE CALCULATOR
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#E0E0E0', fontWeight: 600, mt: 0.5 }}>
                    Want a quick breakdown? Try our interactive project cost estimator →
                  </Typography>
                </Box>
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
                <Typography variant="h4" component="h2" sx={{ mb: 4, color: '#D02020' }}>
                  PROJECT INQUIRY FORM
                </Typography>

                <Grid container spacing={3}>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Your Name *" name="name" value={formData.name} onChange={handleFormChange} required />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Work Email *" name="email" type="email" value={formData.email} onChange={handleFormChange} required />
                  </Grid>

                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Company / Organization" name="company" value={formData.company} onChange={handleFormChange} />
                  </Grid>
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <TextField fullWidth label="Phone Number" name="phone" value={formData.phone} onChange={handleFormChange} />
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
                    <TextField fullWidth multiline rows={4} label="Project Description & Goals *" name="message" value={formData.message} onChange={handleFormChange} required />
                  </Grid>

                  <Grid size={{ xs: 12 }}>
                    <Button type="submit" variant="contained" color="primary" size="large" fullWidth disabled={submitting} endIcon={<SendIcon />} sx={{ py: 2, fontSize: '1.05rem' }}>
                      {submitting ? 'SENDING INQUIRY...' : 'SEND PROJECT INQUIRY'}
                    </Button>
                  </Grid>
                </Grid>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      <Snackbar open={snackbar.open} autoHideDuration={6000} onClose={() => setSnackbar({ ...snackbar, open: false })} anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}>
        <Alert severity={snackbar.severity} variant="filled" onClose={() => setSnackbar({ ...snackbar, open: false })} icon={<CheckCircleIcon />} sx={{ border: '3px solid #121212', borderRadius: 0, fontWeight: 700 }}>
          {snackbar.message}
        </Alert>
      </Snackbar>

      <Footer />
    </Box>
  );
}
