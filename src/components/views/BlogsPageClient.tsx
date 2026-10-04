'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  TextField,
  Paper,
  InputAdornment,
  CircularProgress,
  IconButton,
  MenuItem,
  Collapse,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ArticleIcon from '@mui/icons-material/Article';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import ClearIcon from '@mui/icons-material/Clear';
import GridViewIcon from '@mui/icons-material/GridView';
import TuneIcon from '@mui/icons-material/Tune';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import MemoryIcon from '@mui/icons-material/Memory';
import CloudIcon from '@mui/icons-material/CloudQueue';
import SecurityIcon from '@mui/icons-material/Security';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useBauhausAnimation } from '@/hooks/useBauhausAnimation';
import { BLOG_CATEGORIES } from '@/data/blogCategories';

interface BlogArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  coverImage?: string;
  readTime: string;
  author: string;
  status: 'Draft' | 'Published';
  views?: number;
  publishedAt: string;
  createdAt: string;
}

const categories = ['All', ...BLOG_CATEGORIES];

export default function BlogListingPage({ initialBlogs }: { initialBlogs?: BlogArticle[] }) {
  const { heroRef } = useBauhausAnimation();

  const [blogs, setBlogs] = useState<BlogArticle[]>(initialBlogs || []);
  const [loading, setLoading] = useState<boolean>(!initialBlogs || initialBlogs.length === 0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [search, setSearch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const scrollRef = useRef<HTMLDivElement>(null);
  const categoryRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const [showAllGrid, setShowAllGrid] = useState<boolean>(false);

  // Debounce search input typing to avoid hammering the API on every single keystroke
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearch(searchQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  const scrollCategories = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  // Auto-scroll selected category chip into center of horizontal slider
  useEffect(() => {
    if (selectedCategory && categoryRefs.current[selectedCategory] && scrollRef.current) {
      const selectedEl = categoryRefs.current[selectedCategory];
      const containerEl = scrollRef.current;
      if (selectedEl) {
        const elLeft = selectedEl.offsetLeft;
        const elWidth = selectedEl.offsetWidth;
        const containerWidth = containerEl.offsetWidth;
        const targetLeft = elLeft - containerWidth / 2 + elWidth / 2;

        containerEl.scrollTo({
          left: Math.max(0, targetLeft),
          behavior: 'smooth',
        });
      }
    }
  }, [selectedCategory, showAllGrid]);

  const fetchBlogs = useCallback(async () => {
    // Only show full-screen spinner if we have no blogs to show yet
    if (blogs.length === 0) {
      setLoading(true);
    }
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (selectedCategory !== 'All') params.append('category', selectedCategory);

      const res = await fetch(`/api/blogs?${params.toString()}`);
      const data = await res.json();

      if (data.success) {
        setBlogs(data.blogs || []);
      }
    } catch {
      console.error('Error fetching blogs');
    } finally {
      setLoading(false);
    }
  }, [search, selectedCategory]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  const featuredArticle = blogs.length > 0 ? blogs[0] : null;
  const gridArticles = blogs.length > 0 ? blogs.slice(1) : [];

  return (
    <Box ref={heroRef} sx={{ backgroundColor: '#F4F4F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* HERO HEADER SECTION */}
        <Box
          component="section"
          sx={{
            py: { xs: 8, md: 10 },
            backgroundColor: '#ffffff',
            borderBottom: '6px solid #121212',
            position: 'relative',
          }}
          className="bauhaus-grid-pattern"
        >
          <Container maxWidth="xl">
            {/* Top Badge Tag */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3, flexWrap: 'wrap' }}>
              <Box
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  px: 2,
                  py: 0.8,
                  fontWeight: 900,
                  fontSize: '0.85rem',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                }}
              >
                <ArticleIcon sx={{ fontSize: 18 }} /> CODE MINERALS JOURNAL
              </Box>

              <Box
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  border: '3px solid #121212',
                  boxShadow: '4px 4px 0px #121212',
                  px: 2,
                  py: 0.8,
                  fontWeight: 900,
                  fontSize: '0.85rem',
                }}
              >
                ENGINEERING • DESIGN • AI • SAAS
              </Box>
            </Box>

            {/* Main Header Title */}
            <Box sx={{ maxWidth: 950, mb: 5 }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.5rem', sm: '3.75rem', md: '4.75rem' },
                  lineHeight: 1.05,
                  fontWeight: 900,
                  color: '#121212',
                  letterSpacing: '-0.03em',
                  mb: 2.5,
                }}
              >
                THOUGHT LEADERSHIP, <span style={{ color: '#D02020' }}>ENGINEERING</span> & DESIGN.
              </Typography>
              <Typography
                variant="body1"
                sx={{
                  fontSize: { xs: '1.1rem', md: '1.3rem' },
                  color: '#444444',
                  lineHeight: 1.6,
                  fontWeight: 500,
                  maxWidth: 820,
                }}
              >
                Deep dives into full-stack web architecture, modern graphic design systems, autonomous AI workflows, and SaaS product engineering.
              </Typography>
            </Box>

            {/* Search & Category Filter Control Console */}
            <Box
              sx={{
                p: { xs: 2.5, md: 3 },
                backgroundColor: '#1E1E1E',
                border: '4px solid #121212',
                boxShadow: '8px 8px 0px #D02020',
                position: 'relative',
              }}
            >
              {/* TOP BAR: Search Input + Quick Category Select + Grid View Toggle */}
              <Grid container spacing={2} sx={{ alignItems: 'center', mb: 2.5 }}>
                {/* Search Bar Input */}
                <Grid size={{ xs: 12, md: 6, lg: 5 }}>
                  <TextField
                    fullWidth
                    placeholder="Search topics, engineering, design, or keywords..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#ffffff !important',
                        color: '#121212 !important',
                        border: '3px solid #121212',
                        boxShadow: '4px 4px 0px #F0C020',
                        borderRadius: 0,
                        '& fieldset': { border: 'none' },
                      },
                      '& .MuiInputBase-input': {
                        color: '#121212 !important',
                        fontWeight: 800,
                        fontSize: '0.925rem',
                      },
                      '& .MuiInputBase-input::placeholder': {
                        color: '#666666 !important',
                        opacity: 1,
                      },
                    }}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box
                              sx={{
                                backgroundColor: '#F0C020',
                                color: '#121212',
                                border: '2px solid #121212',
                                p: 0.5,
                                display: 'flex',
                                mr: 0.5,
                              }}
                            >
                              <SearchIcon sx={{ fontSize: 18 }} />
                            </Box>
                          </InputAdornment>
                        ),
                        endAdornment: searchQuery ? (
                          <InputAdornment position="end">
                            <IconButton
                              size="small"
                              onClick={() => {
                                setSearchQuery('');
                                setSearch('');
                              }}
                              sx={{
                                color: '#121212',
                                backgroundColor: '#EEEEEE',
                                border: '1px solid #121212',
                                p: 0.3,
                                '&:hover': { backgroundColor: '#D02020', color: '#ffffff' },
                              }}
                            >
                              <ClearIcon sx={{ fontSize: 16 }} />
                            </IconButton>
                          </InputAdornment>
                        ) : null,
                      },
                    }}
                  />
                </Grid>

                {/* Dropdown Quick Select + Active Category Label */}
                <Grid size={{ xs: 12, sm: 8, md: 4, lg: 4.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#F0C020',
                        fontWeight: 900,
                        letterSpacing: '0.05em',
                        whiteSpace: 'nowrap',
                        display: { xs: 'none', sm: 'block' },
                      }}
                    >
                      FILTER TOPIC:
                    </Typography>

                    <TextField
                      select
                      fullWidth
                      size="small"
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#ffffff !important',
                          color: '#121212 !important',
                          border: '3px solid #121212',
                          boxShadow: '3px 3px 0px #121212',
                          borderRadius: 0,
                          fontWeight: 900,
                          fontSize: '0.85rem',
                          '& fieldset': { border: 'none' },
                        },
                        '& .MuiSelect-select': {
                          color: '#121212 !important',
                          fontWeight: 900,
                          py: 1,
                        },
                        '& .MuiSelect-icon': {
                          color: '#121212 !important',
                        },
                      }}
                    >
                      {categories.map((cat) => (
                        <MenuItem key={cat} value={cat} sx={{ fontWeight: 800, color: '#121212' }}>
                          {cat === 'All' ? '⚡ ALL CATEGORIES' : cat.toUpperCase()}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>
                </Grid>

                {/* View All Grid Toggle Button */}
                <Grid size={{ xs: 12, sm: 4, md: 2, lg: 2.5 }}>
                  <Button
                    fullWidth
                    onClick={() => setShowAllGrid(!showAllGrid)}
                    startIcon={showAllGrid ? <TuneIcon /> : <GridViewIcon />}
                    sx={{
                      backgroundColor: showAllGrid ? '#F0C020' : '#ffffff',
                      color: '#121212',
                      border: '3px solid #121212',
                      boxShadow: showAllGrid ? '3px 3px 0px #D02020' : '3px 3px 0px #F0C020',
                      fontWeight: 900,
                      fontSize: '0.8rem',
                      py: 1,
                      borderRadius: 0,
                      whiteSpace: 'nowrap',
                      '&:hover': {
                        backgroundColor: '#F0C020',
                        transform: 'translate(-2px, -2px)',
                        boxShadow: '4px 4px 0px #121212',
                      },
                    }}
                  >
                    {showAllGrid ? 'SLIDER VIEW' : `ALL TOPICS (${categories.length - 1})`}
                  </Button>
                </Grid>
              </Grid>

              {/* HORIZONTAL CATEGORY SLIDER TRACK */}
              {!showAllGrid ? (
                <Box sx={{ position: 'relative', display: 'flex', alignItems: 'center', pt: 1.5, borderTop: '2px dashed #444444' }}>
                  {/* Left Scroll Arrow */}
                  <IconButton
                    onClick={() => scrollCategories('left')}
                    sx={{
                      backgroundColor: '#F0C020',
                      color: '#121212',
                      border: '2px solid #121212',
                      boxShadow: '2px 2px 0px #121212',
                      mr: 1,
                      flexShrink: 0,
                      borderRadius: 0,
                      p: 0.6,
                      '&:hover': { backgroundColor: '#ffffff', color: '#121212' },
                    }}
                  >
                    <ChevronLeftIcon sx={{ fontSize: 20 }} />
                  </IconButton>

                  {/* Scrollable Chips Container */}
                  <Box
                    ref={scrollRef}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      overflowX: 'auto',
                      scrollBehavior: 'smooth',
                      py: 0.5,
                      px: 0.5,
                      flexGrow: 1,
                      '&::-webkit-scrollbar': { display: 'none' },
                      msOverflowStyle: 'none',
                      scrollbarWidth: 'none',
                    }}
                  >
                    {categories.map((cat) => {
                      const isSel = selectedCategory === cat;
                      return (
                        <Button
                          key={cat}
                          ref={(el) => {
                            categoryRefs.current[cat] = el;
                          }}
                          onClick={() => setSelectedCategory(cat)}
                          sx={{
                            backgroundColor: isSel ? '#D02020' : '#ffffff',
                            color: isSel ? '#ffffff' : '#121212',
                            border: '3px solid #121212',
                            boxShadow: isSel ? '3px 3px 0px #F0C020' : '2px 2px 0px #121212',
                            fontWeight: 900,
                            fontSize: '0.8rem',
                            px: 2,
                            py: 0.8,
                            borderRadius: 0,
                            whiteSpace: 'nowrap',
                            flexShrink: 0,
                            transition: 'all 0.15s ease',
                            '&:hover': {
                              backgroundColor: isSel ? '#D02020' : '#F0C020',
                              color: isSel ? '#ffffff' : '#121212',
                              transform: 'translate(-2px, -2px)',
                              boxShadow: '4px 4px 0px #121212',
                            },
                          }}
                        >
                          {cat === 'All' ? '⚡ ALL' : cat}
                        </Button>
                      );
                    })}
                  </Box>

                  {/* Right Scroll Arrow */}
                  <IconButton
                    onClick={() => scrollCategories('right')}
                    sx={{
                      backgroundColor: '#F0C020',
                      color: '#121212',
                      border: '2px solid #121212',
                      boxShadow: '2px 2px 0px #121212',
                      ml: 1,
                      flexShrink: 0,
                      borderRadius: 0,
                      p: 0.6,
                      '&:hover': { backgroundColor: '#ffffff', color: '#121212' },
                    }}
                  >
                    <ChevronRightIcon sx={{ fontSize: 20 }} />
                  </IconButton>
                </Box>
              ) : (
                /* EXPANDABLE FULL CATEGORY GRID VIEW */
                <Collapse in={showAllGrid}>
                  <Box
                    sx={{
                      pt: 2.5,
                      pb: 1,
                      borderTop: '2px dashed #F0C020',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, mb: 1.5, display: 'block', letterSpacing: '0.08em' }}>
                      EXPLORE ALL {categories.length - 1} EXPERTISE TOPICS:
                    </Typography>

                    <Grid container spacing={1.2}>
                      {categories.map((cat) => {
                        const isSel = selectedCategory === cat;
                        return (
                          <Grid key={cat} size={{ xs: 6, sm: 4, md: 3, lg: 2.4 }}>
                            <Button
                              fullWidth
                              onClick={() => {
                                setSelectedCategory(cat);
                                setShowAllGrid(false);
                              }}
                              sx={{
                                backgroundColor: isSel ? '#D02020' : '#2A2A2A',
                                color: '#ffffff',
                                border: isSel ? '3px solid #F0C020' : '2px solid #444444',
                                boxShadow: isSel ? '3px 3px 0px #F0C020' : 'none',
                                fontWeight: 800,
                                fontSize: '0.78rem',
                                py: 1,
                                px: 1.5,
                                borderRadius: 0,
                                justifyContent: 'flex-start',
                                textAlign: 'left',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                transition: 'all 0.15s ease',
                                '&:hover': {
                                  backgroundColor: isSel ? '#D02020' : '#F0C020',
                                  color: '#121212',
                                  borderColor: '#121212',
                                },
                              }}
                            >
                              {cat === 'All' ? '⚡ ALL TOPICS' : cat}
                            </Button>
                          </Grid>
                        );
                      })}
                    </Grid>
                  </Box>
                </Collapse>
              )}
            </Box>
          </Container>
        </Box>

        {/* ARTICLES SECTION */}
        <Container maxWidth="xl" sx={{ py: { xs: 8, md: 10 } }}>
          {loading ? (
            <Box sx={{ p: 10, textAlign: 'center' }}>
              <CircularProgress sx={{ color: '#D02020' }} />
              <Typography sx={{ mt: 2, fontWeight: 800, color: '#121212' }}>Fetching Journal Articles...</Typography>
            </Box>
          ) : blogs.length === 0 ? (
            <Box
              sx={{
                p: 8,
                textAlign: 'center',
                backgroundColor: '#ffffff',
                border: '5px solid #121212',
                boxShadow: '10px 10px 0px #D02020',
              }}
            >
              <Typography variant="h4" sx={{ fontWeight: 900, color: '#D02020', mb: 2 }}>
                NO ARTICLES MATCH YOUR SEARCH
              </Typography>
              <Typography variant="body1" sx={{ color: '#555555', mb: 3 }}>
                We couldn&apos;t find any articles for &quot;{search || selectedCategory}&quot;. Try clearing your search query or choosing another category.
              </Typography>
              <Button
                onClick={() => {
                  setSearch('');
                  setSelectedCategory('All');
                }}
                variant="contained"
                sx={{ backgroundColor: '#1040C0', color: '#ffffff', fontWeight: 900 }}
              >
                RESET ALL FILTERS
              </Button>
            </Box>
          ) : (
            <>
              {/* FEATURED ARTICLE HERO CARD */}
              {featuredArticle && !search && selectedCategory === 'All' && (
                <Box sx={{ mb: 10 }}>
                  <Typography variant="overline" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.15em', mb: 1, display: 'block' }}>
                    ⚡ LATEST FEATURED ARTICLE
                  </Typography>
                  <Link href={`/blogs/${featuredArticle.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
                    <Paper
                      elevation={0}
                      sx={{
                        backgroundColor: '#ffffff',
                        border: '5px solid #121212',
                        boxShadow: '12px 12px 0px #121212',
                        overflow: 'hidden',
                        transition: 'transform 0.2s ease',
                        cursor: 'pointer',
                        '&:hover': {
                          transform: 'translate(-3px, -3px)',
                          boxShadow: '15px 15px 0px #121212',
                        },
                      }}
                    >
                      <Grid container spacing={0}>
                        {/* Image Column */}
                        <Grid size={{ xs: 12, md: 6.5 }}>
                          <Box
                            sx={{
                              position: 'relative',
                              height: '100%',
                              minHeight: { xs: 280, md: 440 },
                              backgroundColor: '#0E131F',
                              overflow: 'hidden',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              borderRight: { md: '5px solid #121212' },
                              borderBottom: { xs: '5px solid #121212', md: 'none' },
                            }}
                          >
                            {/* 1. Ambient Blurred Image Layer (Fills side margins seamlessly) */}
                            <Box
                              sx={{
                                position: 'absolute',
                                inset: -20,
                                backgroundImage: `url(${featuredArticle.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'blur(30px) brightness(0.4) saturate(1.5)',
                                transform: 'scale(1.2)',
                                opacity: 0.85,
                              }}
                            />

                            {/* 2. Cyber Tech Grid Pattern Overlay */}
                            <Box
                              sx={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'radial-gradient(rgba(240, 192, 32, 0.2) 1px, transparent 1px)',
                                backgroundSize: '20px 20px',
                                opacity: 0.4,
                                pointerEvents: 'none',
                              }}
                            />

                            {/* 3. Left Margin Floating Tech Badges */}
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                left: 14,
                                display: { xs: 'none', sm: 'flex' },
                                flexDirection: 'column',
                                justifyContent: 'space-around',
                                zIndex: 2,
                                pointerEvents: 'none',
                              }}
                            >
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #F0C020', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#F0C020', display: 'flex' }}>
                                <CodeIcon sx={{ fontSize: 18 }} />
                              </Box>
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #00E676', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#00E676', display: 'flex' }}>
                                <TerminalIcon sx={{ fontSize: 18 }} />
                              </Box>
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #60A5FA', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#60A5FA', display: 'flex' }}>
                                <MemoryIcon sx={{ fontSize: 18 }} />
                              </Box>
                            </Box>

                            {/* 4. Right Margin Floating Tech Badges */}
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 0,
                                bottom: 0,
                                right: 14,
                                display: { xs: 'none', sm: 'flex' },
                                flexDirection: 'column',
                                justifyContent: 'space-around',
                                zIndex: 2,
                                pointerEvents: 'none',
                              }}
                            >
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #F0C020', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#F0C020', display: 'flex' }}>
                                <SparklesIcon sx={{ fontSize: 18 }} />
                              </Box>
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #60A5FA', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#60A5FA', display: 'flex' }}>
                                <CloudIcon sx={{ fontSize: 18 }} />
                              </Box>
                              <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #FF5252', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#FF5252', display: 'flex' }}>
                                <SecurityIcon sx={{ fontSize: 18 }} />
                              </Box>
                            </Box>

                            {/* 5. Main Image */}
                            <CardMedia
                              component="img"
                              image={featuredArticle.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                              alt={`Cover image for featured article: ${featuredArticle.title} - ${featuredArticle.category}`}
                              sx={{
                                position: 'relative',
                                zIndex: 1,
                                width: '100%',
                                height: '100%',
                                maxHeight: { md: 460 },
                                objectFit: 'contain',
                                objectPosition: 'center',
                              }}
                            />

                            {/* 6. Featured Tag Badge */}
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 16,
                                left: 16,
                                zIndex: 3,
                                backgroundColor: '#D02020',
                                color: '#ffffff',
                                border: '2px solid #121212',
                                boxShadow: '3px 3px 0px #121212',
                                px: 1.5,
                                py: 0.5,
                                fontWeight: 900,
                                fontSize: '0.75rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.5,
                              }}
                            >
                              <SparklesIcon sx={{ fontSize: 14 }} /> FEATURED
                            </Box>
                          </Box>
                        </Grid>

                        {/* Content Column */}
                        <Grid
                          size={{ xs: 12, md: 5.5 }}
                          sx={{
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'space-between',
                            p: { xs: 3.5, sm: 5, md: 5.5 },
                          }}
                        >
                          <Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5, flexWrap: 'wrap' }}>
                              <Chip
                                label={featuredArticle.category}
                                sx={{
                                  backgroundColor: '#F0C020',
                                  color: '#121212',
                                  fontWeight: 900,
                                  border: '2px solid #121212',
                                  boxShadow: '2px 2px 0px #121212',
                                  px: 1,
                                }}
                              />
                              <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <AccessTimeIcon sx={{ fontSize: 15, color: '#D02020' }} /> {featuredArticle.readTime}
                              </Typography>
                            </Box>

                            <Typography
                              variant="h2"
                              sx={{
                                fontSize: { xs: '1.8rem', sm: '2.25rem', md: '2.5rem' },
                                fontWeight: 900,
                                color: '#121212',
                                mb: 2.5,
                                lineHeight: 1.15,
                                letterSpacing: '-0.02em',
                              }}
                            >
                              {featuredArticle.title}
                            </Typography>

                            <Typography variant="body1" sx={{ color: '#444444', mb: 4, fontSize: '1.05rem', lineHeight: 1.65 }}>
                              {featuredArticle.excerpt}
                            </Typography>
                          </Box>

                          <Box
                            sx={{
                              pt: 3,
                              borderTop: '3px solid #121212',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              flexWrap: 'wrap',
                              gap: 2,
                            }}
                          >
                            <Box>
                              <Typography variant="caption" sx={{ fontWeight: 900, color: '#1040C0', display: 'block' }}>
                                BY {featuredArticle.author.toUpperCase()}
                              </Typography>
                              <Typography variant="caption" sx={{ color: '#888888', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <CalendarTodayIcon sx={{ fontSize: 12 }} /> {new Date(featuredArticle.publishedAt).toLocaleDateString()}
                              </Typography>
                            </Box>

                            <Button
                              variant="contained"
                              size="large"
                              endIcon={<ArrowForwardIcon />}
                              sx={{
                                backgroundColor: '#D02020',
                                color: '#ffffff',
                                fontWeight: 900,
                                px: 3.5,
                                py: 1.4,
                                border: '3px solid #121212',
                                boxShadow: '4px 4px 0px #F0C020',
                                '&:hover': {
                                  backgroundColor: '#1040C0',
                                  boxShadow: '6px 6px 0px #121212',
                                },
                              }}
                            >
                              READ ARTICLE
                            </Button>
                          </Box>
                        </Grid>
                      </Grid>
                    </Paper>
                  </Link>
                </Box>
              )}

              {/* ALL ARTICLES GRID */}
              <Box>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 4, pb: 1.5, borderBottom: '4px solid #121212' }}>
                  <Typography variant="h4" component="h2" sx={{ fontWeight: 900, color: '#121212', letterSpacing: '-0.02em' }}>
                    ALL ARTICLES ({blogs.length})
                  </Typography>
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666' }}>
                    SHOWING {search || selectedCategory !== 'All' ? 'FILTERED' : 'ALL'} ARTICLES
                  </Typography>
                </Box>

                <Grid container spacing={4}>
                  {(search || selectedCategory !== 'All' ? blogs : gridArticles).map((article) => (
                    <Grid size={{ xs: 12, sm: 6, md: 4 }} key={article.id}>
                      <Link href={`/blogs/${article.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                        <Card
                          sx={{
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            border: '4px solid #121212',
                            boxShadow: '7px 7px 0px #121212',
                            backgroundColor: '#ffffff',
                            borderRadius: 0,
                            cursor: 'pointer',
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              transform: 'translate(-4px, -4px)',
                              boxShadow: '11px 11px 0px #D02020',
                            },
                          }}
                        >
                          {/* Fixed Aspect Ratio Cover Image with Ambient Tech Glow & Side Badges */}
                          <Box
                            sx={{
                              position: 'relative',
                              width: '100%',
                              pt: '56.25%', /* 16:9 Aspect Ratio */
                              borderBottom: '4px solid #121212',
                              overflow: 'hidden',
                              backgroundColor: '#0E131F',
                            }}
                          >
                            {/* 1. Ambient Blurred Background Layer (Fills side margins seamlessly) */}
                            <Box
                              sx={{
                                position: 'absolute',
                                inset: -15,
                                backgroundImage: `url(${article.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'})`,
                                backgroundSize: 'cover',
                                backgroundPosition: 'center',
                                filter: 'blur(25px) brightness(0.45) saturate(1.4)',
                                transform: 'scale(1.2)',
                                opacity: 0.85,
                              }}
                            />

                            {/* 2. Cyber Tech Grid Pattern Overlay */}
                            <Box
                              sx={{
                                position: 'absolute',
                                inset: 0,
                                backgroundImage: 'radial-gradient(rgba(240, 192, 32, 0.2) 1px, transparent 1px)',
                                backgroundSize: '16px 16px',
                                opacity: 0.35,
                                pointerEvents: 'none',
                              }}
                            />

                            {/* 3. Floating Left & Right Tech Icons in Side Margins */}
                            <Box
                              sx={{
                                position: 'absolute',
                                top: 10,
                                left: 10,
                                zIndex: 2,
                                backgroundColor: 'rgba(18, 18, 18, 0.75)',
                                border: '1px solid #F0C020',
                                p: 0.4,
                                color: '#F0C020',
                                display: 'flex',
                                pointerEvents: 'none',
                              }}
                            >
                              <CodeIcon sx={{ fontSize: 14 }} />
                            </Box>

                            <Box
                              sx={{
                                position: 'absolute',
                                bottom: 10,
                                right: 10,
                                zIndex: 2,
                                backgroundColor: 'rgba(18, 18, 18, 0.75)',
                                border: '1px solid #60A5FA',
                                p: 0.4,
                                color: '#60A5FA',
                                display: 'flex',
                                pointerEvents: 'none',
                              }}
                            >
                              <TerminalIcon sx={{ fontSize: 14 }} />
                            </Box>

                            {/* 4. Main Contained Image (100% full & uncropped) */}
                            <CardMedia
                              component="img"
                              image={article.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                              alt={`Cover thumbnail for article: ${article.title} - ${article.category}`}
                              sx={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                objectPosition: 'center',
                                zIndex: 1,
                              }}
                            />
                          </Box>

                          <CardContent sx={{ flexGrow: 1, p: 3.5, display: 'flex', flexDirection: 'column' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                              <Chip
                                label={article.category}
                                size="small"
                                sx={{
                                  backgroundColor: '#F0C020',
                                  color: '#121212',
                                  fontWeight: 900,
                                  border: '2px solid #121212',
                                  boxShadow: '2px 2px 0px #121212',
                                  borderRadius: 0,
                                }}
                              />
                              <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <AccessTimeIcon sx={{ fontSize: 13, color: '#D02020' }} /> {article.readTime}
                              </Typography>
                            </Box>

                            <Typography
                              variant="h5"
                              component="h3"
                              sx={{
                                fontWeight: 900,
                                color: '#121212',
                                mb: 1.5,
                                lineHeight: 1.25,
                                fontSize: '1.35rem',
                                letterSpacing: '-0.01em',
                              }}
                            >
                              {article.title}
                            </Typography>

                            <Typography
                              variant="body2"
                              sx={{
                                color: '#555555',
                                mb: 3.5,
                                lineHeight: 1.6,
                                display: '-webkit-box',
                                WebkitLineClamp: 3,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                                fontSize: '0.925rem',
                              }}
                            >
                              {article.excerpt}
                            </Typography>

                            <Box
                              sx={{
                                mt: 'auto',
                                pt: 2.5,
                                borderTop: '3px solid #121212',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                              }}
                            >
                              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.3 }}>
                                <Typography variant="caption" sx={{ fontWeight: 800, color: '#777777', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <CalendarTodayIcon sx={{ fontSize: 13 }} /> {new Date(article.publishedAt).toLocaleDateString()}
                                </Typography>
                                <Typography variant="caption" sx={{ fontWeight: 800, color: '#1040C0', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                  <VisibilityIcon sx={{ fontSize: 13 }} /> {article.views || 0} views
                                </Typography>
                              </Box>

                              <Button
                                size="small"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                  backgroundColor: '#121212',
                                  color: '#ffffff',
                                  fontWeight: 900,
                                  px: 2,
                                  py: 0.8,
                                  border: '2px solid #121212',
                                  borderRadius: 0,
                                  fontSize: '0.75rem',
                                  '&:hover': {
                                    backgroundColor: '#D02020',
                                    color: '#ffffff',
                                  },
                                }}
                              >
                                READ ARTICLE
                              </Button>
                            </Box>
                          </CardContent>
                        </Card>
                      </Link>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            </>
          )}

          {/* HIGH-CONVERTING CTA BANNER */}
          <Paper
            elevation={0}
            sx={{
              mt: 12,
              p: { xs: 4, md: 7 },
              backgroundColor: '#121212',
              color: '#ffffff',
              border: '6px solid #121212',
              boxShadow: '12px 12px 0px #F0C020',
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <Box sx={{ maxWidth: 800, mx: 'auto' }}>
              <Box
                sx={{
                  display: 'inline-block',
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  border: '2px solid #ffffff',
                  px: 2,
                  py: 0.5,
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  letterSpacing: '0.1em',
                  mb: 2,
                }}
              >
                HAVE A PROJECT OR TOPIC IN MIND?
              </Box>
              <Typography variant="h2" component="h2" sx={{ fontWeight: 900, fontSize: { xs: '2rem', md: '3.25rem' }, mb: 2, color: '#ffffff' }}>
                BUILD YOUR NEXT PRODUCT WITH CODE MINERALS.
              </Typography>
              <Typography variant="body1" sx={{ color: '#CCCCCC', mb: 4, fontSize: '1.1rem', maxWidth: 650, mx: 'auto' }}>
                Partner with our engineering and design team to launch high-performance web applications, custom SaaS platforms, and AI automation solutions.
              </Typography>
              <Link href="/contact" style={{ textDecoration: 'none' }}>
                <Button
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    backgroundColor: '#F0C020',
                    color: '#121212',
                    fontWeight: 900,
                    fontSize: '1.1rem',
                    px: 5,
                    py: 1.8,
                    border: '3px solid #ffffff',
                    boxShadow: '5px 5px 0px #D02020',
                    '&:hover': {
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      boxShadow: '7px 7px 0px #ffffff',
                    },
                  }}
                >
                  START A PROJECT TODAY
                </Button>
              </Link>
            </Box>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
