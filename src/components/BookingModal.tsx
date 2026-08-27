'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Box,
  IconButton,
  Grid,
  MenuItem,
  Chip,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface BookingModalProps {
  open: boolean;
  onClose: () => void;
}

const timeSlots = [
  '09:00 AM - 09:30 AM',
  '11:00 AM - 11:30 AM',
  '02:00 PM - 02:30 PM',
  '04:00 PM - 04:30 PM',
  '06:00 PM - 06:30 PM',
];

const topicOptions = [
  'SaaS MVP Scoping & Architecture',
  'Custom Web Application Development',
  'AI Integration & Workflow Automation',
  'Native Android / iOS App Project',
  'Graphic Design & Branding Kit',
  'SEO & Core Web Vitals Audit',
];

export default function BookingModal({ open, onClose }: BookingModalProps) {
  const [selectedSlot, setSelectedSlot] = useState(timeSlots[1]);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    topic: topicOptions[0],
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          selectedSlot,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
      } else {
        setErrorMsg(data.message || 'Failed to submit call request.');
      }
    } catch {
      setErrorMsg('Server connection error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg('');
    setFormData({ name: '', email: '', company: '', topic: topicOptions[0], notes: '' });
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            border: '5px solid #121212',
            boxShadow: '12px 12px 0px #121212',
            borderRadius: 0,
            backgroundColor: '#ffffff',
            p: { xs: 1, sm: 2 },
          },
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 38,
              height: 38,
              backgroundColor: '#F0C020',
              border: '3px solid #121212',
              boxShadow: '2px 2px 0px #121212',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <CalendarMonthIcon sx={{ color: '#121212' }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.02em' }}>
              Book a 15-Min Scoping Call
            </Typography>
            <Typography variant="caption" sx={{ color: '#666', fontWeight: 600 }}>
              Direct technical consultation with our engineering leads
            </Typography>
          </Box>
        </Box>
        <IconButton onClick={onClose} sx={{ border: '2px solid #121212', borderRadius: 0, p: 0.5 }}>
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers sx={{ borderColor: '#121212', borderWidth: '2px' }}>
        {submitted ? (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <CheckCircleIcon sx={{ fontSize: 60, color: '#109040', mb: 2 }} />
            <Typography variant="h5" sx={{ fontWeight: 900, mb: 1 }}>
              CALL REQUEST CONFIRMED!
            </Typography>
            <Typography variant="body1" sx={{ color: '#444', mb: 3 }}>
              We have received your booking request for <strong>{selectedSlot}</strong>. Our lead architect will email you a calendar invitation within 2 hours.
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={handleReset}
              sx={{ fontWeight: 800, px: 4, py: 1.2 }}
            >
              DONE
            </Button>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
            <Box
              sx={{
                p: 2,
                mb: 3,
                backgroundColor: '#F0F0F0',
                border: '3px solid #121212',
                boxShadow: '3px 3px 0px #121212',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', mb: 1 }}>
                SELECT CONVENIENT TIME SLOT
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {timeSlots.map((slot) => (
                  <Chip
                    key={slot}
                    label={slot}
                    icon={<AccessTimeIcon style={{ fontSize: 16 }} />}
                    onClick={() => setSelectedSlot(slot)}
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.75rem',
                      border: '2px solid #121212',
                      backgroundColor: selectedSlot === slot ? '#D02020' : '#ffffff',
                      color: selectedSlot === slot ? '#ffffff' : '#121212',
                      boxShadow: selectedSlot === slot ? '2px 2px 0px #121212' : 'none',
                      cursor: 'pointer',
                      '&:hover': {
                        backgroundColor: selectedSlot === slot ? '#B01818' : '#E8E8E8',
                      },
                    }}
                  />
                ))}
              </Box>
            </Box>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Your Full Name *"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Work Email *"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Company / Project Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <TextField
                  select
                  fullWidth
                  label="Primary Topic *"
                  value={formData.topic}
                  onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                >
                  {topicOptions.map((t) => (
                    <MenuItem key={t} value={t}>
                      {t}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  label="Brief description of requirements or goal"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. We need to build a Next.js SaaS app with Stripe payment integration..."
                />
              </Grid>
            </Grid>

            {errorMsg && (
              <Alert severity="error" sx={{ mt: 2, border: '2px solid #121212', borderRadius: 0, fontWeight: 700 }}>
                {errorMsg}
              </Alert>
            )}

            <Alert severity="info" sx={{ mt: 2.5, border: '2px solid #121212', borderRadius: 0, fontWeight: 600 }}>
              No sales pitch — 100% technical assessment with an engineering architect.
            </Alert>

            <DialogActions sx={{ px: 0, pt: 3 }}>
              <Button onClick={onClose} sx={{ fontWeight: 800, color: '#555' }}>
                CANCEL
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                disabled={submitting}
                sx={{ px: 4, py: 1.2, fontWeight: 900 }}
              >
                {submitting ? 'CONFIRMING...' : 'CONFIRM 15-MIN CALL'}
              </Button>
            </DialogActions>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
