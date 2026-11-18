'use client';

import React, { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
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
  MenuItem,
  CircularProgress,
  Snackbar,
  Alert,
} from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SendIcon from '@mui/icons-material/Send';
import CloseIcon from '@mui/icons-material/Close';

interface ProjectTypeOption {
  id: string;
  name: string;
  baseWeeks: number;
  desc: string;
}

const PROJECT_TYPES: ProjectTypeOption[] = [
  { id: 'web', name: 'Web Application', baseWeeks: 3, desc: 'Responsive high-speed Next.js web application with 95+ PageSpeed' },
  { id: 'saas', name: 'SaaS Platform MVP', baseWeeks: 4, desc: 'Multi-tenant cloud platform with billing, auth, and admin dashboard' },
  { id: 'mobile', name: 'Mobile App', baseWeeks: 5, desc: 'Cross-platform iOS & Android mobile app built with React Native + Expo' },
  { id: 'ai', name: 'AI & Automation Pilot', baseWeeks: 3, desc: 'Custom LLM agents, vector RAG search, and business workflows' },
  { id: 'design', name: 'UI/UX & Design System', baseWeeks: 2, desc: 'Interactive Figma design system, clickable prototypes & visual identity' },
];

interface FeatureOption {
  id: string;
  label: string;
  weeks: number;
}

const FEATURE_MODULES: FeatureOption[] = [
  { id: 'auth', label: 'User Authentication & RBAC', weeks: 0.5 },
  { id: 'payments', label: 'Stripe / Razorpay Payments & Subscriptions', weeks: 0.8 },
  { id: 'admin', label: 'Custom Admin Dashboard & CMS', weeks: 1.0 },
  { id: 'ai_bot', label: 'AI Chatbot & Workflow Assistant', weeks: 1.0 },
  { id: 'db_api', label: 'Scalable REST/GraphQL APIs & Cloud Database', weeks: 0.7 },
  { id: 'seo_geo', label: 'High-Speed SEO Engine & GEO AI Optimization', weeks: 0.5 },
];

const BUDGET_OPTIONS = [
  { value: 'Under $2k', label: 'Under $2k (Speed Sprint / Code Audit)' },
  { value: '$2-5k', label: '$2k - $5k (MVP / High-Priority Feature)' },
  { value: '$5-10k', label: '$5k - $10k (Complete Platform Build)' },
  { value: '$10k+', label: '$10k+ (Enterprise Architecture / Scale)' },
  { value: 'Not sure', label: 'Not sure / Need technical scoping advice' },
];

export default function ProjectCostEstimator() {
  const router = useRouter();
  const [selectedType, setSelectedType] = useState<string>('saas');
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['auth', 'admin', 'db_api']);
  const [timelineUrgency, setTimelineUrgency] = useState<'standard' | 'rush'>('standard');

  // Contact modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [clientWebsite, setClientWebsite] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientBudget, setClientBudget] = useState('$2-5k');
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
    let weeks = currentType.baseWeeks;

    selectedFeatures.forEach((fId) => {
      const feat = FEATURE_MODULES.find((m) => m.id === fId);
      if (feat) {
        weeks += feat.weeks;
      }
    });

    if (timelineUrgency === 'rush') {
      weeks = Math.max(2, Math.round(weeks * 0.75));
    }

    const totalWeeksRounded = Math.max(2, Math.round(weeks));

    return {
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

    const projectBrief = `[PROJECT SCOPE & TIMELINE PLANNER BRIEF]
Project Category: ${currentType.name}
Selected Capabilities: ${selectedFeatureNames || 'None'}
Timeline Delivery: ${timelineUrgency === 'rush' ? 'Fast-Track / Sprint Pace' : 'Standard Cadence'}
Estimated Timeline: ~${calculation.weeks} weeks
Indicated Budget Bracket: ${clientBudget}
Website / Reference URL: ${clientWebsite || 'N/A'}
Client Notes: ${clientNotes || 'N/A'}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: clientName,
          email: clientEmail,
          phone: clientPhone,
          websiteUrl: clientWebsite,
          budget: clientBudget,
          timeline: `${calculation.weeks} weeks (${timelineUrgency === 'rush' ? 'Fast-Track' : 'Standard'})`,
          projectType: currentType.name,
          message: projectBrief,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setModalOpen(false);
        router.push('/thank-you');
      } else {
        setToast({ open: true, message: data.message || 'Failed to submit plan', severity: 'error' });
      }
    } catch {
      setToast({ open: true, message: 'Network error submitting inquiry.', severity: 'error' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Box sx={{ py: 6 }}>
      <Paper
        elevation={0}
        sx={{
          backgroundColor: '#1E1E1E',
          border: '4px solid #121212',
          boxShadow: { xs: '6px 6px 0px #F0C020', md: '10px 10px 0px #F0C020' },
          p: { xs: 2.5, sm: 4, md: 6 },
          color: '#ffffff',
        }}
      >
        {/* Header */}
        <Box sx={{ mb: { xs: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box sx={{ width: 12, height: 12, backgroundColor: '#D02020', border: '2px solid #ffffff' }} />
            <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.1em', fontSize: { xs: '0.68rem', sm: '0.75rem' } }}>
              INTERACTIVE PROJECT SCOPE &amp; TIMELINE PLANNER
            </Typography>
          </Box>
          <Typography variant="h3" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.02em', fontSize: { xs: '1.6rem', sm: '2.1rem', md: '2.5rem' } }}>
            PROJECT SCOPE &amp; TIMELINE PLANNER
          </Typography>
          <Typography variant="body2" sx={{ color: '#AAAAAA', mt: 0.5, maxWidth: 750, fontSize: { xs: '0.88rem', sm: '0.95rem' } }}>
            Configure your technical requirements to receive a realistic sprint timeline and scope summary. Every project receives an itemized fixed-price proposal following a 20-minute scoping call.
          </Typography>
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
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="subtitle2" sx={{ fontWeight: 900, color: isSelected ? '#F0C020' : '#ffffff' }}>
                            {type.name}
                          </Typography>
                          <Chip
                            label={`~${type.baseWeeks}w`}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              backgroundColor: isSelected ? '#F0C020' : '#333333',
                              color: isSelected ? '#121212' : '#ffffff',
                            }}
                          />
                        </Box>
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
                          justifyContent: 'space-between',
                          gap: 1.5,
                          backgroundColor: isChecked ? '#121212' : '#262626',
                          border: isChecked ? '2px solid #00E676' : '2px solid #444444',
                          boxShadow: isChecked ? '3px 3px 0px #00E676' : 'none',
                          '&:hover': { borderColor: '#00E676' },
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
                        <Typography variant="caption" sx={{ color: '#888888', fontWeight: 700, flexShrink: 0 }}>
                          +{feat.weeks}w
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
                      Standard Cadence
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#AAAAAA' }}>Thorough sprint iterations</Typography>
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
                      ⚡ Fast-Track / Sprint Pace
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#AAAAAA' }}>Priority engineering deployment</Typography>
                  </Box>
                </Grid>
              </Grid>
            </Box>
          </Grid>

          {/* Right Column: Live Dynamic Scope Summary Card */}
          <Grid size={{ xs: 12, lg: 5 }}>
            <Box
              sx={{
                p: { xs: 2.5, sm: 3.5, md: 4 },
                backgroundColor: '#121212',
                border: '4px solid #F0C020',
                boxShadow: { xs: '5px 5px 0px #D02020', md: '8px 8px 0px #D02020' },
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <Box>
                <Chip
                  label="ESTIMATED SPRINT SPECIFICATION"
                  size="small"
                  sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 2 }}
                />

                <Typography variant="caption" sx={{ color: '#888888', display: 'block' }}>
                  TARGET PLATFORM:
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, color: '#ffffff', mb: 2 }}>
                  {currentType.name}
                </Typography>

                <Box sx={{ p: 2.5, backgroundColor: '#1A1A1A', border: '2px solid #333333', mb: 3 }}>
                  <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'block', mb: 0.5 }}>
                    ESTIMATED DELIVERY TIMELINE:
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 900, color: '#00E676', letterSpacing: '-0.02em', fontSize: { xs: '2rem', md: '2.5rem' } }}>
                    ~{calculation.weeks} Weeks
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 700, mt: 0.5, display: 'block' }}>
                    {timelineUrgency === 'rush' ? '⚡ Fast-track priority sprint' : '✓ Predictable phased milestone delivery'}
                  </Typography>
                </Box>

                <Typography variant="caption" sx={{ color: '#AAAAAA', fontWeight: 800, letterSpacing: '0.05em', display: 'block', mb: 1 }}>
                  ENGINEERING INCLUSIONS:
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 3 }}>
                  {[
                    'Production-ready Next.js / React Native & TypeScript architecture',
                    '95+ PageSpeed & Core Web Vitals optimization',
                    'Clean modular codebase with 100% intellectual property handover',
                    '30 Days complimentary post-deployment warranty support',
                    'Transparent milestone payments with zero hidden fees',
                  ].map((item) => (
                    <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                      <CheckCircleIcon sx={{ color: '#00E676', fontSize: '1rem', flexShrink: 0, mt: 0.3 }} />
                      <Typography variant="caption" sx={{ color: '#DDDDDD', lineHeight: 1.4 }}>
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
                REQUEST SCOPED PROPOSAL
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
            SUBMIT PROJECT BRIEF FOR PROPOSAL
          </Typography>
          <Button onClick={() => setModalOpen(false)} sx={{ color: '#ffffff', minWidth: 'auto' }}>
            <CloseIcon />
          </Button>
        </DialogTitle>

        <form onSubmit={handleSubmitInquiry}>
          <DialogContent sx={{ p: 4, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <Typography variant="body2" sx={{ color: '#AAAAAA' }}>
              We will attach your chosen specifications (<strong>{currentType.name}</strong>, {selectedFeatures.length} modules, ~{calculation.weeks} weeks timeline) to your inquiry. We reply within 1 business day with clear next steps.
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
              label="Website or Product URL (Optional)"
              value={clientWebsite}
              onChange={(e) => setClientWebsite(e.target.value)}
              placeholder="e.g. https://yourcompany.com"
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
              select
              fullWidth
              label="Expected Investment Bracket"
              value={clientBudget}
              onChange={(e) => setClientBudget(e.target.value)}
              sx={{
                '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#121212 !important',
                  color: '#ffffff !important',
                  '& fieldset': { borderColor: '#444444 !important' },
                  '&:hover fieldset': { borderColor: '#F0C020 !important' },
                },
                '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 700 },
              }}
            >
              {BUDGET_OPTIONS.map((opt) => (
                <MenuItem key={opt.value} value={opt.value}>
                  {opt.label}
                </MenuItem>
              ))}
            </TextField>

            <TextField
              fullWidth
              label="Phone Number (Optional)"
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
              label="Key Goals or Target Deadlines"
              value={clientNotes}
              onChange={(e) => setClientNotes(e.target.value)}
              placeholder="e.g. We have an existing database and need the MVP ready for beta users next month..."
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
              {submitting ? 'DISPATCHING BRIEF...' : 'SEND SPECIFICATION TO CODE MINERALS'}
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
