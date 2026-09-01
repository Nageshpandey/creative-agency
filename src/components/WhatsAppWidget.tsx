'use client';

import React from 'react';
import { Box, Tooltip, Fab } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';

export default function WhatsAppWidget() {
  const whatsappNumber = ''; // Removed for now
  const defaultMessage = encodeURIComponent(
    'Hi Code Minerals! I would like to inquire about building a web application / SaaS / AI project.'
  );

  if (!whatsappNumber) {
    return null;
  }

  const handleClick = () => {
    window.open(`https://wa.me/${whatsappNumber}?text=${defaultMessage}`, '_blank');
  };

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 24,
        right: 24,
        zIndex: 1300,
      }}
    >
      <Tooltip title="Instant WhatsApp Chat with Lead Engineers" placement="left" arrow>
        <Fab
          onClick={handleClick}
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
