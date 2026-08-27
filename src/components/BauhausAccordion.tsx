'use client';

import React, { useState } from 'react';
import { Accordion, AccordionSummary, AccordionDetails, Typography, Box } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';

interface FAQItem {
  q: string;
  a: string;
}

const faqs: FAQItem[] = [
  {
    q: 'What does Code Minerals do?',
    a: 'Code Minerals builds software, web applications, SaaS products, AI solutions, mobile applications, integrations, and business automation systems.',
  },
  {
    q: 'Can Code Minerals build a complete product from scratch?',
    a: 'Yes. Projects can cover strategy, UI/UX, frontend, backend, APIs, integrations, deployment, and ongoing improvements.',
  },
  {
    q: 'Do you build SaaS products?',
    a: 'Yes. SaaS development is one of our core services, including architecture, frontend, backend, authentication, dashboards, subscriptions, payments, APIs, and cloud deployment.',
  },
  {
    q: 'Can you add AI to an existing product?',
    a: 'Yes. AI can be integrated into existing applications, workflows, and business systems where it provides practical business value.',
  },
  {
    q: 'Do you develop both frontend and backend?',
    a: 'Yes. Code Minerals provides full-stack development using modern frontend (React, Next.js, Material UI) and backend (Node.js, Python, REST/GraphQL APIs, databases) technologies.',
  },
  {
    q: 'Can you modernize an existing application?',
    a: 'Yes. Existing applications can be modernized through frontend/backend improvements, cloud migration, APIs, integrations, DevOps, and digital transformation.',
  },
  {
    q: 'Do you provide UI/UX design?',
    a: 'Yes. UI/UX and product design are part of our core digital product development process.',
  },
  {
    q: 'How can I start a project?',
    a: 'Use the contact form on this website or click the START A PROJECT CTA to submit your project requirements. Our engineering lead will respond within 24 hours.',
  },
];

export default function BauhausAccordion() {
  const [expanded, setExpanded] = useState<string | false>('panel-0');

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box sx={{ maxWidth: '900px', mx: 'auto' }}>
      {faqs.map((faq, index) => {
        const panelId = `panel-${index}`;
        const isOpen = expanded === panelId;

        return (
          <Accordion
            key={faq.q}
            expanded={isOpen}
            onChange={handleChange(panelId)}
            sx={{
              backgroundColor: isOpen ? '#ffffff' : '#F0F0F0',
              border: '4px solid #121212',
              boxShadow: isOpen ? '6px 6px 0px #D02020' : '4px 4px 0px #121212',
              transition: 'all 0.2s ease',
              mb: 2.5,
            }}
          >
            <AccordionSummary
              expandIcon={
                <Box
                  sx={{
                    width: 32,
                    height: 32,
                    backgroundColor: isOpen ? '#D02020' : '#F0C020',
                    border: '3px solid #121212',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {isOpen ? <RemoveIcon sx={{ color: '#ffffff' }} /> : <AddIcon sx={{ color: '#121212' }} />}
                </Box>
              }
              sx={{ px: 3, py: 1 }}
            >
              <Typography variant="h6" component="h3" sx={{ fontWeight: 800, fontSize: { xs: '1rem', md: '1.15rem' } }}>
                {faq.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
              <Typography variant="body1" sx={{ color: '#444444', lineHeight: 1.7, fontWeight: 500 }}>
                {faq.a}
              </Typography>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Box>
  );
}
