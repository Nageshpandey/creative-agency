'use client';

import React, { useState, useMemo } from 'react';
import {
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import CalculateIcon from '@mui/icons-material/Calculate';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';

interface ProjectTypeOption {
  id: string;
  name: string;
  baseCost: number;
  baseWeeks: number;
  desc: string;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  { id: 'web', name: 'Web Application', baseCost: 1500, baseWeeks: 3, desc: 'Responsive high-speed Next.js web application' },
  { id: 'saas', name: 'SaaS Platform', baseCost: 2800, baseWeeks: 5, desc: 'Multi-tenant cloud platform with billing & admin' },
  { id: 'mobile', name: 'Mobile App', baseCost: 2200, baseWeeks: 4, desc: 'Cross-platform iOS & Android mobile application' },
  { id: 'ai', name: 'AI & Automation Studio', baseCost: 2500, baseWeeks: 4, desc: 'Custom LLM agents, RAG, & workflow automation' },
  { id: 'design', name: 'UI/UX & Branding', baseCost: 1000, baseWeeks: 2, desc: 'Design system, Figma prototypes & visual identity' },
];

interface FeatureOption {
  id: string;
  label: string;
  cost: number;
  weeks: number;
}

const FEATURE_MODULES: FeatureOption[] = [
  { id: 'auth', label: 'User Authentication & RBAC', cost: 350, weeks: 0.5 },
  { id: 'payments', label: 'Stripe / Razorpay Payments & Invoicing', cost: 450, weeks: 0.8 },
  { id: 'admin', label: 'Custom Admin Dashboard & CMS', cost: 600, weeks: 1 },
  { id: 'ai_bot', label: 'AI Chatbot & Intelligent Assistant', cost: 750, weeks: 1 },
  { id: 'db_api', label: 'Scalable REST/GraphQL APIs & Database', cost: 500, weeks: 0.7 },
  { id: 'seo_analytics', label: 'Advanced SEO Engine & Traffic Geolocation', cost: 400, weeks: 0.5 },
];

export default function ProjectCostEstimator() {
  const [selectedType, setSelectedType] = useState<string>('saas');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'admin', 'db_api']);
  const [timelineUrgency, setTimelineUrgency] = useState<'standard' | 'rush'>('standard');
  const [currency, setCurrency] = useState<'USD' | 'INR'>('USD');

  // Contact modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientNotes, setClientNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState<{ open: boolean; message: string; severity: 'success' | 'error' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const currentType = useMemo(() => {
    return PROJECT_TYPES.find((t) => t.id === selectedType) || PROJECT_TYPES[0];
  }, [selectedType]);

  const calculation = useMemo(() => {
    let cost = currentType.baseCost;
    let weeks = currentType.baseWeeks;

    selectedFeatures.forEach((fId) => {
      const feat = FEATURE_MODULES.find((m) => m.id === fId);
      if (feat) {
        cost += feat.cost;
        weeks += feat.weeks;
      }
    });

    if (timelineUrgency === 'rush') {
      cost = Math.round(cost * 1.25);
      weeks = Math.max(2, Math.round(weeks * 0.7));
    }

    const minCostUSD = Math.round(cost * 0.9);
    const maxCostUSD = Math.round(cost * 1.15);

    const minCostINR = Math.round(minCostUSD * 86);
    const maxCostINR = Math.round(maxCostUSD * 86);

    const totalWeeksRounded = Math.max(2, Math.round(weeks));

    return {
      minCostUSD,
      maxCostUSD,
      minCostINR,
      maxCostINR,
      weeks: totalWeeksRounded,
    };
  }, [currentType, selectedFeatures, timelineUrgency]);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !clientEmail) {
      setToast({ open: true, message: 'Please provide your name and email.', severity: 'error' });
      return;
    }

    setSubmitting(true);
    const selectedFeatureNames = selectedFeatures
      .map((id) => FEATURE_MODULES.find((m) => m.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    const projectBrief = `[PROJECT COST ESTIMATOR BRIEF]
Project Category: ${currentType.name}
Selected Capabilities: ${selectedFeatureNames || 'None'}
Timeline Delivery: ${timelineUrgency === 'rush' ? 'Fast-Track / Sprint' : 'Standard Delivery'}
Estimated Budget Range: $${calculation.minCostUSD.toLocaleString()} - $${calculation.maxCostUSD.toLocaleString()} USD (~₹${calculation.minCostINR.toLocaleString()} - ₹${calculation.maxCostINR.toLocaleString()} INR)
Estimated Timeline: ~${calculation.weeks} weeks
Client Additional Notes: ${clientNotes || 'N/A'}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          projectType: currentType.name,
          message: projectBrief,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setToast({ open: true, message: 'Project specification received! Our engineering team will contact you within 24 hours.', severity: 'success' });
        setModalOpen(false);
        setClientName('');
        setClientEmail('');
        setClientPhone('');
        setClientNotes('');
      } else {
        setToast({ open: true, message: data.message || 'Failed to submit estimate', severity: 'error' });
      }
    } catch {
      setToast({ open: true, message: 'Network error submitting inquiry.', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ py: 8 }}>
      <Paper
        elevation={0}
        sx={{
          backgroundColor: '#1E1E1E',
          border: '4px solid #121212',
          boxShadow: '10px 10px 0px #F0C020',
          p: { xs: 3, sm: 6 },
          color: '#ffffff',
        }}
      >
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
              <Box sx={{ width: 14, height: 14, backgroundColor: '#D02020', border: '2px solid #ffffff' }} />
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.1em' }}>
                INTERACTIVE COST & TIMELINE CALCULATOR
              </Typography>
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em' }}>
              PROJECT ESTIMATOR
            </Typography>
            <Typography variant="body2" sx={{ color: '#AAAAAA', mt: 0.5 }}>
              Select your required platform and modules to calculate an accurate architectural estimate instantly.
            </Typography>
          </Box>

          {/* Currency Toggle */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button
              size="small"
              onClick={() => setCurrency('USD')}
              sx={{
                fontWeight: 900,
                backgroundColor: currency === 'USD' ? '#F0C020' : '#121212',
                color: currency === 'USD' ? '#121212' : '#ffffff',
                border: '2px solid #F0C020',
              }}
            >
              $ USD
            </Button>
            <Button
              size="small"
              onClick={() => setCurrency('INR')}
              sx={{
                fontWeight: 900,
                backgroundColor: currency === 'INR' ? '#F0C020' : '#121212',
                color: currency === 'INR' ? '#121212' : '#ffffff',
                border: '2px solid #F0C020',
              }}
            >
              ₹ INR
            </Button>
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* Left Column: Configurator */}
          <Grid size={{ xs: 12, lg: 7 }}>
            {/* Step 1: Project Type */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.05em', display: 'block', mb: 1.5 }}>
                01. CHOOSE PLATFORM ARCHITECTURE:
              </Typography>
              <Grid container spacing={1.5}>
                {PROJECT_TYPES.map((type) => {
                  const isSelected = selectedType === type.id;
                  return (
                    <Grid key={type.id} size={{ xs: 12, sm: 6 }}>
                      <Box
                        onClick={() => setSelectedType(type.id)}
                        sx={{
                          p: 2,
                          cursor: 'pointer',
                          backgroundColor: isSelected ? '#121212' : '#262626',
                          border: isSelected ? '3px solid #F0C020' : '2px solid #444444',
                          boxShadow: isSelected ? '4px 4px 0px #D02020' : 'none',
                          transition: 'all 0.15s ease-in-out',
                          '&:hover': {
                            borderColor: '#F0C020',
                            backgroundColor: '#1C1C1C',
                          },
                        }}
                      >
                        <Typography variant="subtitle2" sx={{ fontWeight: 900, color: isSelected ? '#F0C020' : '#ffffff' }}>
                          {type.name}
                        </Typography>
                        <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'block', mt: 0.5, lineHeight: 1.3 }}>
                          {type.desc}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>

            {/* Step 2: Capabilities & Modules */}
            <Box sx={{ mb: 4 }}>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.05em', display: 'block', mb: 1.5 }}>
                02. REQUIRED CAPABILITIES & MODULES:
              </Typography>
              <Grid container spacing={1.5}>
                {FEATURE_MODULES.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <Grid key={feat.id} size={{ xs: 12, sm: 6 }}>
                      <Box
                        onClick={() => toggleFeature(feat.id)}
                        sx={{
                          p: 2,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 1.5,
                          backgroundColor: isChecked ? '#121212' : '#262626',
                          border: isChecked ? '2px solid #00E676' : '2px solid #444444',
                          boxShadow: isChecked ? '3px 3px 0px #00E676' : 'none',
                          '&:hover': { borderColor: '#00E676' },
                        }}
                      >
                        <Box
                          sx={{
                            width: 18,
                            height: 18,
                            borderRadius: '2px',
                            border: isChecked ? '2px solid #00E676' : '2px solid #666666',
                            backgroundColor: isChecked ? '#00E676' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {isChecked && <Typography sx={{ color: '#121212', fontWeight: 900, fontSize: '0.75rem', lineHeight: 1 }}>✓</Typography>}
                        </Box>
                        <Typography variant="caption" sx={{ fontWeight: 800, color: isChecked ? '#ffffff' : '#DDDDDD' }}>
                          {feat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  );
                })}
              </Grid>
            </Box>

            {/* Step 3: Speed / Urgency */}
            <Box>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.05em', display: 'block', mb: 1.5 }}>
                03. TARGET TIMELINE PACE:
              </Typography>
              <Grid container spacing={2}>
                <Grid size={{ xs: 6 }}>
                  <Box
                    onClick={() => setTimelineUrgency('standard')}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      textAlign: 'center',
                      backgroundColor: timelineUrgency === 'standard' ? '#121212' : '#262626',
                      border: timelineUrgency === 'standard' ? '3px solid #1040C0' : '2px solid #444444',
                      boxShadow: timelineUrgency === 'standard' ? '4px 4px 0px #1040C0' : 'none',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: timelineUrgency === 'standard' ? '#F0C020' : '#ffffff' }}>
                      Standard Pace
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#AAAAAA' }}>Thorough sprint cadence</Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 6 }}>
                  <Box
                    onClick={() => setTimelineUrgency('rush')}
                    sx={{
                      p: 2,
                      cursor: 'pointer',
                      textAlign: 'center',
                      backgroundColor: timelineUrgency === 'rush' ? '#121212' : '#262626',
                      border: timelineUrgency === 'rush' ? '3px solid #D02020' : '2px solid #444444',
                      boxShadow: timelineUrgency === 'rush' ? '4px 4px 0px #D02020' : 'none',
                    }}
                  >
                    <Typography variant="subtitle2" sx={{ fontWeight: 900, color: timelineUrgency === 'rush' ? '#D02020' : '#ffffff' }}>
                      ⚡ Fast-Track / Sprint
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#AAAAAA' }}>Priority engineering team</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right Column: Live Dynamic Estimate Summary Card */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box
              sx={{
                p: { xs: 3, sm: 4 },
                backgroundColor: '#121212',
                border: '4px solid #F0C020',
                boxShadow: '8px 8px 0px #D02020',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Chip
                  label="ESTIMATED SPECIFICATION SUMMARY"
                  size="small"
                  sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 2 }}
                />

                <Typography variant="caption" sx={{ color: '#888888', display: 'block' }}>
                  ESTIMATED INVESTMENT RANGE:
                </Typography>
                <Typography variant="h3" sx={{ fontWeight: 900, color: '#00E676', my: 1, letterSpacing: '-0.02em' }}>
                  {currency === 'USD'
                    ? `$${calculation.minCostUSD.toLocaleString()} – $${calculation.maxCostUSD.toLocaleString()}`
                    : `₹${calculation.minCostINR.toLocaleString()} – ₹${calculation.maxCostINR.toLocaleString()}`}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                  <Typography variant="body2" sx={{ color: '#F0C020', fontWeight: 800 }}>
                    ⏱️ Estimated Timeline:
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#ffffff', fontWeight: 700 }}>
                    ~{calculation.weeks} Weeks to Production
                  </Typography>
                </Box>

                <Typography variant="caption" sx={{ color: '#AAAAAA', fontWeight: 800, letterSpacing: '0.05em', display: 'block', mb: 1 }}>
                  ENGINEERING INCLUSIONS:
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 4 }}>
                  {[
                    'Production-ready Next.js & TypeScript architecture',
                    'High-speed SEO & Core Web Vitals optimization',
                    'Clean modular codebase with 100% intellectual property handover',
                    '30 Days complimentary post-deployment warranty support',
                  ].map((item) => (
                    <Box key={item} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CheckCircleIcon sx={{ color: '#00E676', fontSize: '1rem', flexShrink: 0 }} />
                      <Typography variant="caption" sx={{ color: '#DDDDDD' }}>
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Button
                variant="contained"
                size="large"
                fullWidth
                endIcon={<ArrowForwardIcon />}
                onClick={() => setModalOpen(true)}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '1rem',
                  py: 1.8,
                  border: '3px solid #ffffff',
                  boxShadow: '4px 4px 0px #F0C020',
                  '&:hover': {
                    backgroundColor: '#1040C0',
                    boxShadow: '6px 6px 0px #ffffff',
                  },
                }}
              >
                PROCEED WITH THIS SPECIFICATION
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>

      {/* Inquiry Submission Modal */}
      <Dialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: '#1E1E1E',
              color: '#ffffff',
              border: '4px solid #F0C020',
              boxShadow: '10px 10px 0px #D02020',
              borderRadius: 0,
            },
          },
        }}
      >
        <DialogTitle sx={{ backgroundColor: '#121212', borderBottom: '2px solid #F0C020', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" sx={{ fontWeight: 900, color: '#F0C020' }}>
            SUBMIT PROJECT BRIEF
          </Typography>
          <Button onClick={() => setModalOpen(false)} sx={{ color: '#ffffff', minWidth: 'auto' }}>
            <CloseIcon />
          </Button>
        </DialogTitle>

        <form onSubmit={handleSubmitInquiry}>
          <DialogContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" sx={{ color: '#AAAAAA' }}>
              We will attach your chosen specifications (<strong>{currentType.name}</strong>, {selectedFeatures.length} modules, ~{calculation.weeks} weeks) to your brief.
            </Typography>

            <TextField
              required
              fullWidth
              label="Your Full Name *"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              sx={{
                '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#121212 !important',
                  color: '#ffffff !important',
                  '& fieldset': { borderColor: '#444444 !important' },
                  '&:hover fieldset': { borderColor: '#F0C020 !important' },
                },
                '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
              }}
            />

            <TextField
              required
              fullWidth
              type="email"
              label="Work Email Address *"
              value={clientEmail}
              onChange={(e) => setClientEmail(e.target.value)}
              sx={{
                '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#121212 !important',
                  color: '#ffffff !important',
                  '& fieldset': { borderColor: '#444444 !important' },
                  '&:hover fieldset': { borderColor: '#F0C020 !important' },
                },
                '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
              }}
            />

            <TextField
              fullWidth
              label="Phone / WhatsApp Number (Optional)"
              value={clientPhone}
              onChange={(e) => setClientPhone(e.target.value)}
              sx={{
                '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#121212 !important',
                  color: '#ffffff !important',
                  '& fieldset': { borderColor: '#444444 !important' },
                  '&:hover fieldset': { borderColor: '#F0C020 !important' },
                },
                '& .MuiInputBase-input': { color: '#ffffff !important' },
              }}
            />

            <TextField
              fullWidth
              multiline
              rows={3}
              label="Any specific goals or technical requirements?"
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
              placeholder="e.g. Needs integration with existing ERP or third-party CRM..."
              sx={{
                '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#121212 !important',
                  color: '#ffffff !important',
                  '& fieldset': { borderColor: '#444444 !important' },
                  '&:hover fieldset': { borderColor: '#F0C020 !important' },
                },
                '& .MuiInputBase-input': { color: '#ffffff !important' },
              }}
            />

            <Button
              type="submit"
              disabled={submitting}
              variant="contained"
              size="large"
              startIcon={submitting ? <CircularProgress size={18} sx={{ color: '#ffffff' }} /> : <SendIcon />}
              sx={{
                backgroundColor: '#D02020',
                color: '#ffffff',
                fontWeight: 900,
                py: 1.8,
                fontSize: '1rem',
                border: '3px solid #ffffff',
                boxShadow: '4px 4px 0px #F0C020',
                '&:hover': { backgroundColor: '#1040C0' },
              }}
            >
              {submitting ? 'DISPATCHING BRIEF...' : 'SEND PROJECT BRIEF TO CODE MINERALS'}
            </Button>
          </DialogContent>
        </form>
      </Dialog>

      {/* Snackbar Toast */}
      <Snackbar
        open={toast.open}
        autoHideDuration={5000}
        onClose={() => setToast({ ...toast, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={toast.severity}
          variant="filled"
          onClose={() => setToast({ ...toast, open: false })}
          sx={{ border: '3px solid #121212', borderRadius: 0, fontWeight: 700 }}
        >
          {toast.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
