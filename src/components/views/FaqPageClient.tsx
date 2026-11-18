'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  InputAdornment,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Divider,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import QuizIcon from '@mui/icons-material/Quiz';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import HelpIcon from '@mui/icons-material/Help';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EmailIcon from '@mui/icons-material/Email';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { faqCategories, faqItems, FAQItem } from '@/data/faqData';

export default function FaqPageClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedPanel, setExpandedPanel] = useState<string | false>('panel-faq-gen-1');

  const handleAccordionChange = (panelId: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpandedPanel(isExpanded ? panelId : false);
  };

  // Filter FAQs based on search and category
  const filteredFaqs = useMemo(() => {
    return faqItems.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const queryLower = searchQuery.toLowerCase().trim();
      const matchesSearch =
        queryLower === '' ||
        item.question.toLowerCase().includes(queryLower) ||
        item.answer.toLowerCase().includes(queryLower) ||
        item.tags.some((tag) => tag.toLowerCase().includes(queryLower));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <Box component="main" sx={{ flexGrow: 1, py: { xs: 6, md: 10 } }}>
        <Container maxWidth="xl">
          {/* Header Banner */}
          <Box
            sx={{
              backgroundColor: '#D02020',
              color: '#ffffff',
              border: '5px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              p: { xs: 4, md: 6 },
              mb: 6,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <QuizIcon sx={{ fontSize: '2.5rem', color: '#F0C020' }} />
              <Chip
                label="KNOWLEDGE BASE & FAQ PORTAL"
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  border: '2px solid #121212',
                  fontSize: '0.85rem',
                }}
              />
            </Box>
            <Typography variant="h2" component="h1" sx={{ color: '#ffffff', fontWeight: 900, mb: 1, textShadow: '3px 3px 0px #121212', fontSize: { xs: '2.2rem', md: '3.5rem' } }}>
              FREQUENTLY ASKED QUESTIONS
            </Typography>
            <Typography variant="subtitle1" sx={{ color: '#F0F0F0', fontWeight: 600, maxWidth: 800 }}>
              Got questions about our full-stack web applications, custom AI automation, Android app engineering, technical sprints, or code ownership? Find authoritative answers below.
            </Typography>

            {/* Search Input Box */}
            <Box sx={{ mt: 4, maxWidth: 700 }}>
              <TextField
                fullWidth
                variant="outlined"
                placeholder="Search questions (e.g., Next.js, AI Agents, Sprints, SLA, Code Ownership)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon sx={{ color: '#121212', fontSize: 28 }} />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  backgroundColor: '#ffffff',
                  borderRadius: 0,
                  border: '4px solid #121212',
                  boxShadow: '5px 5px 0px #121212',
                  '& .MuiOutlinedInput-root': {
                    fontFamily: 'inherit',
                    fontWeight: 700,
                    fontSize: '1.05rem',
                    color: '#121212',
                    '& fieldset': { border: 'none' },
                  },
                }}
              />
            </Box>
          </Box>

          {/* Category Filter Chips */}
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mb: 5 }}>
            {faqCategories.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <Button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  sx={{
                    px: 3,
                    py: 1.2,
                    fontWeight: 800,
                    fontSize: '0.875rem',
                    letterSpacing: '0.03em',
                    color: isSelected ? '#ffffff' : '#121212',
                    backgroundColor: isSelected ? '#1040C0' : '#ffffff',
                    border: '3px solid #121212',
                    boxShadow: isSelected ? '4px 4px 0px #D02020' : '3px 3px 0px #121212',
                    transition: 'all 0.15s ease',
                    '&:hover': {
                      backgroundColor: isSelected ? '#1040C0' : '#F0C020',
                      transform: 'translate(-2px, -2px)',
                      boxShadow: '5px 5px 0px #121212',
                    },
                  }}
                >
                  {cat.label}
                </Button>
              );
            })}
          </Box>

          <Grid container spacing={5}>
            {/* Sidebar Navigation & Quick Contact */}
            <Grid size={{ xs: 12, md: 4 }}>
              <Box
                sx={{
                  backgroundColor: '#ffffff',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  p: 3.5,
                  position: 'sticky',
                  top: 100,
                }}
              >
                <Typography variant="h6" component="h2" sx={{ fontWeight: 900, mb: 1.5, color: '#121212' }}>
                  CATEGORIES
                </Typography>
                <Divider sx={{ mb: 2, borderBottomWidth: 3, borderColor: '#121212' }} />
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 4 }}>
                  {faqCategories.map((cat) => {
                    const count = cat.id === 'all' ? faqItems.length : faqItems.filter((i) => i.category === cat.id).length;
                    const isActive = selectedCategory === cat.id;

                    return (
                      <Box
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id)}
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 1.2,
                          cursor: 'pointer',
                          backgroundColor: isActive ? '#F0C020' : 'transparent',
                          border: isActive ? '2px solid #121212' : '2px solid transparent',
                          fontWeight: 700,
                          fontSize: '0.9rem',
                          color: '#121212',
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            backgroundColor: '#FFE082',
                            transform: 'translateX(4px)',
                          },
                        }}
                      >
                        <Typography sx={{ fontWeight: isActive ? 900 : 700, fontSize: '0.9rem' }}>
                          {cat.label}
                        </Typography>
                        <Chip
                          label={count}
                          size="small"
                          sx={{
                            backgroundColor: isActive ? '#121212' : '#E0E0E0',
                            color: isActive ? '#ffffff' : '#121212',
                            fontWeight: 900,
                            fontSize: '0.75rem',
                          }}
                        />
                      </Box>
                    );
                  })}
                </Box>

                {/* Direct Contact Box */}
                <Box
                  sx={{
                    p: 3,
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <HelpIcon sx={{ color: '#F0C020', fontSize: 24 }} />
                    <Typography variant="h6" component="h2" sx={{ fontWeight: 900, fontSize: '1rem', color: '#ffffff' }}>
                      STILL HAVE QUESTIONS?
                    </Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#E0E0E0', mb: 2, lineHeight: 1.6, fontWeight: 500 }}>
                    Need a custom estimate, technical scoping session, or Statement of Work consultation? Our lead architects respond within 24 business hours.
                  </Typography>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button
                      fullWidth
                      variant="contained"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        backgroundColor: '#F0C020',
                        color: '#121212',
                        fontWeight: 900,
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        py: 1,
                        '&:hover': {
                          backgroundColor: '#D02020',
                          color: '#ffffff',
                        },
                      }}
                    >
                      CONTACT OUR TEAM
                    </Button>
                  </Link>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2, pt: 2, borderTop: '1px dashed rgba(255, 255, 255, 0.3)' }}>
                    <EmailIcon sx={{ fontSize: 18, color: '#F0C020' }} />
                    <Typography variant="caption" sx={{ color: '#ffffff', fontWeight: 700 }}>
                      hello@codeminerals.com
                    </Typography>
                  </Box>
                </Box>
              </Box>
            </Grid>

            {/* Main Accordion Content Area */}
            <Grid size={{ xs: 12, md: 8 }}>
              <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Typography variant="h5" component="h2" sx={{ fontWeight: 900, color: '#121212' }}>
                  {selectedCategory === 'all'
                    ? 'ALL FREQUENTLY ASKED QUESTIONS'
                    : faqCategories.find((c) => c.id === selectedCategory)?.label.toUpperCase()}
                </Typography>
                <Chip
                  label={`${filteredFaqs.length} Result${filteredFaqs.length === 1 ? '' : 's'}`}
                  sx={{
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    fontWeight: 900,
                    border: '2px solid #121212',
                  }}
                />
              </Box>

              {filteredFaqs.length === 0 ? (
                <Box
                  sx={{
                    backgroundColor: '#ffffff',
                    border: '4px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    p: 6,
                    textAlign: 'center',
                  }}
                >
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 900, mb: 1, color: '#D02020' }}>
                    NO QUESTIONS FOUND
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555555', mb: 3 }}>
                    We couldn&apos;t find any questions matching &quot;{searchQuery}&quot;. Try adjusting your search query or selecting a different category.
                  </Typography>
                  <Button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    variant="contained"
                    sx={{
                      backgroundColor: '#F0C020',
                      color: '#121212',
                      fontWeight: 900,
                      border: '3px solid #121212',
                    }}
                  >
                    RESET SEARCH FILTERS
                  </Button>
                </Box>
              ) : (
                filteredFaqs.map((faq: FAQItem) => {
                  const panelId = `panel-${faq.id}`;
                  const isOpen = expandedPanel === panelId;

                  return (
                    <Accordion
                      key={faq.id}
                      expanded={isOpen}
                      onChange={handleAccordionChange(panelId)}
                      sx={{
                        backgroundColor: isOpen ? '#ffffff' : '#FAFAFA',
                        border: '4px solid #121212',
                        boxShadow: isOpen ? '6px 6px 0px #D02020' : '4px 4px 0px #121212',
                        transition: 'all 0.2s ease',
                        mb: 3,
                        '&:before': { display: 'none' },
                      }}
                    >
                      <AccordionSummary
                        expandIcon={
                          <Box
                            sx={{
                              width: 34,
                              height: 34,
                              backgroundColor: isOpen ? '#D02020' : '#F0C020',
                              border: '3px solid #121212',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'all 0.2s ease',
                            }}
                          >
                            {isOpen ? <RemoveIcon sx={{ color: '#ffffff' }} /> : <AddIcon sx={{ color: '#121212' }} />}
                          </Box>
                        }
                        sx={{ px: 3, py: 1.5 }}
                      >
                        <Box sx={{ pr: 2 }}>
                          <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
                            <Chip
                              label={faq.category.toUpperCase()}
                              size="small"
                              sx={{
                                backgroundColor: '#121212',
                                color: '#F0C020',
                                fontWeight: 900,
                                fontSize: '0.675rem',
                                height: 20,
                              }}
                            />
                            {faq.tags.map((tag) => (
                              <Chip
                                key={tag}
                                label={`#${tag}`}
                                size="small"
                                sx={{
                                  backgroundColor: '#E0E0E0',
                                  color: '#121212',
                                  fontWeight: 700,
                                  fontSize: '0.675rem',
                                  height: 20,
                                }}
                              />
                            ))}
                          </Box>
                          <Typography
                            variant="h6"
                            component="h3"
                            sx={{
                              fontWeight: 900,
                              fontSize: { xs: '1.05rem', md: '1.2rem' },
                              color: isOpen ? '#D02020' : '#121212',
                            }}
                          >
                            {faq.question}
                          </Typography>
                        </Box>
                      </AccordionSummary>
                      <AccordionDetails sx={{ px: 3, pb: 3.5, pt: 1, borderTop: '2px dashed #E0E0E0' }}>
                        <Typography
                          variant="body1"
                          sx={{
                            color: '#222222',
                            lineHeight: 1.8,
                            fontWeight: 500,
                            fontSize: '1.025rem',
                            mb: 2,
                          }}
                        >
                          {faq.answer}
                        </Typography>

                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 2 }}>
                          <VerifiedUserIcon sx={{ color: '#1040C0', fontSize: 18 }} />
                          <Typography variant="caption" sx={{ fontWeight: 800, color: '#1040C0' }}>
                            VERIFIED CODE MINERALS STANDARD SPECIFICATION
                          </Typography>
                        </Box>
                      </AccordionDetails>
                    </Accordion>
                  );
                })
              )}
            </Grid>
          </Grid>
        </Container>
      </Box>
      <Footer />
    </Box>
  );
}
