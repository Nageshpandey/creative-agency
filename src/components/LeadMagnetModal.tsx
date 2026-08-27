'use client';

import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Button,
  TextField,
  Typography,
  Box,
  IconButton,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

interface LeadMagnetModalProps {
  open: boolean;
  onClose: () => void;
}

export default function LeadMagnetModal({ open, onClose }: LeadMagnetModalProps) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmail('');
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            border: '5px solid #121212',
            boxShadow: '10px 10px 0px #121212',
            borderRadius: 0,
            backgroundColor: '#ffffff',
            p: 1,
          },
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Box
            sx={{
              width: 32,
              height: 32,
              backgroundColor: '#D02020',
              border: '2px solid #121212',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <AutoAwesomeIcon sx={{ color: '#ffffff', fontSize: 18 }} />
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 900, textTransform: 'uppercase' }}>
            FREE ARCHITECTURE AUDIT
          </Typography>
        </Box>
        <IconButton onClick={onClose} size="small" sx={{ border: '2px solid #121212', borderRadius: 0 }}>
          <CloseIcon fontSize="small" />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {submitted ? (
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <CheckCircleIcon sx={{ fontSize: 50, color: '#109040', mb: 1.5 }} />
            <Typography variant="h6" sx={{ fontWeight: 900, mb: 1 }}>
              AUDIT CHECKLIST SENT!
            </Typography>
            <Typography variant="body2" sx={{ color: '#555', mb: 3 }}>
              We sent the <strong>2026 SaaS MVP & Web Architecture Audit Checklist</strong> to <strong>{email}</strong>. Check your inbox!
            </Typography>
            <Button variant="contained" color="warning" fullWidth onClick={handleReset} sx={{ fontWeight: 900 }}>
              CLOSE
            </Button>
          </Box>
        ) : (
          <Box component="form" onSubmit={handleSubmit}>
            <Box
              sx={{
                p: 2,
                mb: 2.5,
                backgroundColor: '#F0C020',
                border: '3px solid #121212',
                boxShadow: '3px 3px 0px #121212',
              }}
            >
              <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', mb: 0.5 }}>
                2026 SAAS MVP & ARCHITECTURE AUDIT
              </Typography>
              <Typography variant="caption" sx={{ color: '#222', fontWeight: 600, display: 'block' }}>
                Includes 25 performance checks for Next.js 16, Stripe billing patterns, RAG AI vector DB integration, and GEO search setup.
              </Typography>
            </Box>

            <TextField
              fullWidth
              label="Enter Work Email Address *"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{ mb: 2 }}
            />

            <Alert severity="success" sx={{ mb: 2.5, border: '2px solid #121212', borderRadius: 0, fontSize: '0.78rem' }}>
              100% Free PDF guide + checklist. Zero spam guarantee.
            </Alert>

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={submitting}
              sx={{ py: 1.5, fontWeight: 900, fontSize: '0.9rem' }}
            >
              {submitting ? 'SENDING AUDIT...' : 'GET FREE ARCHITECTURE CHECKLIST'}
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
}
