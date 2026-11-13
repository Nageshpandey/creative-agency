'use client';

import React from 'react';
import { Box, Tooltip, Fab } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
const DEFAULT_MESSAGE = encodeURIComponent(
  'Hi Code Minerals! I would like to inquire about a Next.js speed sprint / SaaS MVP / AI project.'
);

export default function WhatsAppWidget() {
  if (!WHATSAPP_NUMBER) return null;

  return (
    <Box sx={{ position: 'fixed', bottom: 24, right: 24, zIndex: 1300 }}>
      <Tooltip title="Instant WhatsApp Chat with Lead Engineers" placement="left" arrow>
        <Fab
          onClick={() => window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${DEFAULT_MESSAGE}`, '_blank')}
          aria-label="chat on whatsapp"
          sx={{
            backgroundColor: '#25D366',
            color: '#ffffff',
            border: '3px solid #121212',
            boxShadow: '4px 4px 0px #121212',
            '&:hover': {
              backgroundColor: '#1EBE5A',
              boxShadow: '6px 6px 0px #121212',
            },
          }}
        >
          <WhatsAppIcon sx={{ fontSize: 32 }} />
        </Fab>
      </Tooltip>
    </Box>
  );
}
