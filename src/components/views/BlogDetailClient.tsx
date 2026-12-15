'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  Container,
  Box,
  Typography,
  Grid,
  Button,
  Chip,
  Paper,
  Divider,
  CircularProgress,
  IconButton,
  Card,
  CardContent,
  CardMedia,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import VisibilityIcon from '@mui/icons-material/Visibility';
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TwitterIcon from '@mui/icons-material/Twitter';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import FacebookIcon from '@mui/icons-material/Facebook';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CodeIcon from '@mui/icons-material/Code';
import TerminalIcon from '@mui/icons-material/Terminal';
import MemoryIcon from '@mui/icons-material/Memory';
import CloudIcon from '@mui/icons-material/CloudQueue';
import SecurityIcon from '@mui/icons-material/Security';
import SparklesIcon from '@mui/icons-material/AutoAwesome';

const CORE_SERVICE_LINKS = [
  { label: 'Web & Next.js Development', href: '/services/web-development' },
  { label: 'Mobile App Development', href: '/services/mobile-app-development' },
  { label: 'SaaS MVP Engineering', href: '/services/saas-development' },
  { label: 'AI Automation & Agents', href: '/services/ai-automation-integrations' },
  { label: 'Technical SEO & GEO', href: '/services/seo-search-engine-optimization' },
];

function splitHtmlAtMidpoint(html: string): [string, string] {
  const matches = Array.from(html.matchAll(/<\/p>/gi));
  if (matches.length < 4) return [html, ''];
  const splitIdx = matches[Math.floor(matches.length / 2)].index;
  if (splitIdx === undefined) return [html, ''];
  const cut = splitIdx + 4;
  return [html.slice(0, cut), html.slice(cut)];
}
import MenuBookIcon from '@mui/icons-material/MenuBook';
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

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
  views?: number;
  publishedAt: string;
}

export default function BlogDetailClient({
  initialBlog,
  initialRelatedBlogs,
}: {
  initialBlog?: BlogArticle | null;
  initialRelatedBlogs?: BlogArticle[];
}) {
  const params = useParams();
  const slug = params?.slug as string;

  const [blog, setBlog] = useState<BlogArticle | null>(initialBlog || null);
  const [relatedBlogs, setRelatedBlogs] = useState<BlogArticle[]>(initialRelatedBlogs || []);
  const [loading, setLoading] = useState<boolean>(initialBlog === undefined);
  const [copied, setCopied] = useState<boolean>(false);
  const hasIncrementedRef = useRef<string | null>(null);

  // Reading progress and Table of Contents (TOC)
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const [toc, setToc] = useState<{ id: string; text: string; level: number }[]>([]);
  const [activeHeadingId, setActiveHeadingId] = useState<string>('');
  const contentRef = useRef<HTMLDivElement>(null);

  // Increment view count when user opens the article
  useEffect(() => {
    if (!slug) return;
    if (hasIncrementedRef.current === slug) return;

    hasIncrementedRef.current = slug;

    let isMounted = true;
    fetch(`/api/blogs/${slug}`, { method: 'POST' })
      .then((res) => res.json())
      .then((data) => {
        if (isMounted && data.success && typeof data.views === 'number') {
          setBlog((prev) => (prev ? { ...prev, views: data.views } : prev));
        }
      })
      .catch((err) => {
        console.warn('[BlogDetailClient] View count increment failed:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [slug]);

  useEffect(() => {
    async function loadArticle() {
      if (!slug || blog || initialBlog !== undefined) return;
      setLoading(true);
      try {
        const res = await fetch(`/api/blogs/${slug}`);
        const data = await res.json();

        if (data.success && data.blog) {
          setBlog(data.blog);

          // Fetch related articles
          const relRes = await fetch(`/api/blogs?category=${encodeURIComponent(data.blog.category)}`);
          const relData = await relRes.json();
          if (relData.success && relData.blogs) {
            setRelatedBlogs(relData.blogs.filter((b: BlogArticle) => b.slug !== slug).slice(0, 3));
          }
        }
      } catch (err) {
        console.error('Error fetching blog article:', err);
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug, blog, initialBlog]);

  // Track scroll position for reading progress bar and active TOC heading
  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        const current = window.scrollY;
        const pct = Math.min(100, Math.max(0, (current / scrollHeight) * 100));
        setReadingProgress(pct);
      }

      if (toc.length > 0) {
        const headingElements = toc
          .map((item) => document.getElementById(item.id))
          .filter(Boolean) as HTMLElement[];

        let activeId = '';
        for (let i = 0; i < headingElements.length; i++) {
          const el = headingElements[i];
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            activeId = el.id;
          }
        }
        if (activeId) {
          setActiveHeadingId(activeId);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [toc]);

  // Extract h2 and h3 headings from article HTML
  useEffect(() => {
    if (!contentRef.current || !blog?.content) return;

    const headings = contentRef.current.querySelectorAll('h2, h3');
    const items: { id: string; text: string; level: number }[] = [];

    headings.forEach((heading, idx) => {
      const text = heading.textContent?.trim() || '';
      if (!text) return;

      let id = heading.id;
      if (!id) {
        id =
          text
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-|-$/g, '') || `section-${idx + 1}`;
        heading.id = id;
      }

      items.push({
        id,
        text,
        level: heading.tagName.toLowerCase() === 'h3' ? 3 : 2,
      });
    });

    setToc(items);
    if (items.length > 0 && !activeHeadingId) {
      setActiveHeadingId(items[0].id);
    }
  }, [blog?.content, activeHeadingId]);

  const scrollToHeading = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveHeadingId(id);
    }
  };


  const getLiveUrl = () => {
    if (!blog) return 'https://www.codeminerals.com/blogs';
    return `https://www.codeminerals.com/blogs/${blog.slug}`;
  };

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      const urlToCopy = window.location.hostname.includes('localhost')
        ? getLiveUrl()
        : window.location.href;
      navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  const getShareUrls = () => {
    if (!blog) return { linkedin: '', twitter: '', whatsapp: '', facebook: '' };
    const liveUrl = getLiveUrl();
    const encodedUrl = encodeURIComponent(liveUrl);
    const encodedTitle = encodeURIComponent(blog.title);

    return {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
      twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
      whatsapp: `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    };
  };

  if (loading) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 16, textAlign: 'center', flexGrow: 1 }}>
          <CircularProgress size={60} sx={{ color: '#D02020', mb: 3 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: '#121212' }}>
            LOADING ARTICLE...
          </Typography>
        </Container>
        <Footer />
      </Box>
    );
  }

  if (!blog) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 12, flexGrow: 1 }}>
          <Paper
            elevation={0}
            sx={{
              p: 6,
              backgroundColor: '#ffffff',
              border: '4px solid #121212',
              boxShadow: '8px 8px 0px #121212',
              textAlign: 'center',
            }}
          >
            <Typography variant="h3" sx={{ fontWeight: 900, mb: 2, color: '#D02020' }}>
              ARTICLE NOT FOUND
            </Typography>
            <Typography variant="body1" sx={{ color: '#555555', mb: 4 }}>
              The requested blog article could not be found or has been moved.
            </Typography>
            <Link href="/blogs" style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="primary" startIcon={<ArrowBackIcon />}>
                BACK TO BLOGS
              </Button>
            </Link>
          </Paper>
        </Container>
        <Footer />
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>

      {/* Brutalist Reading Progress Bar */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '6px',
          zIndex: 9999,
          backgroundColor: 'rgba(18, 18, 18, 0.08)',
        }}
      >
        <Box
          sx={{
            height: '100%',
            width: `${readingProgress}%`,
            backgroundImage: 'linear-gradient(90deg, #F0C020 0%, #D02020 60%, #00E676 100%)',
            transition: 'width 0.1s ease-out',
            boxShadow: '0 0 10px rgba(240, 192, 32, 0.7)',
          }}
        />
      </Box>

      <Navbar />

      <Box component="main" sx={{ flexGrow: 1 }}>
        {/* ARTICLE HERO HEADER */}
        <Box
          component="section"
          sx={{
            py: { xs: 6, md: 9 },
            backgroundColor: '#ffffff',
            borderBottom: '6px solid #121212',
          }}
          className="bauhaus-grid-pattern"
        >
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 } }}>
            <Link href="/blogs" style={{ textDecoration: 'none' }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<ArrowBackIcon />}
                sx={{ mb: 4, borderColor: '#121212', color: '#121212', fontWeight: 800 }}
              >
                BACK TO BLOGS
              </Button>
            </Link>

            <Box sx={{ mb: 3 }}>
              <Chip
                label={blog.category}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  fontSize: '0.85rem',
                  border: '2px solid #121212',
                  boxShadow: '3px 3px 0px #121212',
                  px: 1,
                  py: 0.5,
                  mb: 2,
                }}
              />
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '1.75rem', sm: '2.5rem', md: '3.2rem' },
                  lineHeight: { xs: 1.2, md: 1.15 },
                  mb: 3,
                  color: '#121212',
                  fontWeight: 900,
                  wordBreak: 'break-word',
                  overflowWrap: 'break-word',
                }}
              >
                {blog.title}
              </Typography>

              <Typography variant="body1" sx={{ fontSize: { xs: '1.05rem', sm: '1.15rem', md: '1.25rem' }, color: '#444444', mb: 4, lineHeight: 1.6, fontWeight: 500 }}>
                {blog.excerpt}
              </Typography>
            </Box>

            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                gap: 2,
                pt: 2.5,
                borderTop: '3px solid #121212',
              }}
            >
              {/* Meta Stats */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 2, sm: 3 }, flexWrap: 'wrap' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <PersonIcon sx={{ color: '#D02020' }} />
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#121212' }}>
                    {blog.author}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CalendarTodayIcon sx={{ color: '#1040C0', fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#555555' }}>
                    {new Date(blog.publishedAt).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <AccessTimeIcon sx={{ color: '#F0C020', fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#555555' }}>
                    {blog.readTime}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <VisibilityIcon sx={{ color: '#1040C0', fontSize: 18 }} />
                  <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212' }}>
                    {typeof blog.views === 'number' ? blog.views.toLocaleString() : 0} views
                  </Typography>
                </Box>
              </Box>

              {/* Social Share Buttons */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="caption" sx={{ fontWeight: 900, color: '#121212', mr: 0.5 }}>
                  SHARE:
                </Typography>

                <Button
                  component="a"
                  href={getShareUrls().linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  startIcon={<LinkedInIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                  sx={{
                    backgroundColor: '#0A66C2',
                    color: '#ffffff !important',
                    fontWeight: 800,
                    fontSize: '0.725rem',
                    border: '2px solid #121212',
                    boxShadow: '2px 2px 0px #121212',
                    borderRadius: 0,
                    px: 1.2,
                    py: 0.5,
                    minWidth: 0,
                    '&:hover': { backgroundColor: '#084E96', color: '#ffffff !important', transform: 'translate(-1px, -1px)' },
                  }}
                >
                  LINKEDIN
                </Button>

                <Button
                  component="a"
                  href={getShareUrls().twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  startIcon={<TwitterIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                  sx={{
                    backgroundColor: '#121212',
                    color: '#ffffff !important',
                    fontWeight: 800,
                    fontSize: '0.725rem',
                    border: '2px solid #121212',
                    boxShadow: '2px 2px 0px #121212',
                    borderRadius: 0,
                    px: 1.2,
                    py: 0.5,
                    minWidth: 0,
                    '&:hover': { backgroundColor: '#333333', color: '#ffffff !important', transform: 'translate(-1px, -1px)' },
                  }}
                >
                  X / TWITTER
                </Button>

                <Button
                  component="a"
                  href={getShareUrls().whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  startIcon={<WhatsAppIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                  sx={{
                    backgroundColor: '#25D366',
                    color: '#ffffff !important',
                    fontWeight: 800,
                    fontSize: '0.725rem',
                    border: '2px solid #121212',
                    boxShadow: '2px 2px 0px #121212',
                    borderRadius: 0,
                    px: 1.2,
                    py: 0.5,
                    minWidth: 0,
                    '&:hover': { backgroundColor: '#1EBE5D', color: '#ffffff !important', transform: 'translate(-1px, -1px)' },
                  }}
                >
                  WHATSAPP
                </Button>

                <Button
                  component="a"
                  href={getShareUrls().facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="small"
                  startIcon={<FacebookIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                  sx={{
                    backgroundColor: '#1877F2',
                    color: '#ffffff !important',
                    fontWeight: 800,
                    fontSize: '0.725rem',
                    border: '2px solid #121212',
                    boxShadow: '2px 2px 0px #121212',
                    borderRadius: 0,
                    px: 1.2,
                    py: 0.5,
                    minWidth: 0,
                    '&:hover': { backgroundColor: '#0C63D4', color: '#ffffff !important', transform: 'translate(-1px, -1px)' },
                  }}
                >
                  FACEBOOK
                </Button>

                <Button
                  variant="contained"
                  size="small"
                  onClick={handleShare}
                  startIcon={copied ? <CheckCircleIcon sx={{ color: '#121212 !important', fontSize: 18 }} /> : <ContentCopyIcon sx={{ color: '#121212 !important', fontSize: 18 }} />}
                  sx={{
                    backgroundColor: copied ? '#00E676' : '#F0C020',
                    color: '#121212 !important',
                    fontWeight: 900,
                    fontSize: '0.725rem',
                    border: '2px solid #121212',
                    boxShadow: '2px 2px 0px #121212',
                    borderRadius: 0,
                    px: 1.4,
                    py: 0.5,
                    '&:hover': {
                      backgroundColor: '#D02020',
                      color: '#ffffff !important',
                    },
                  }}
                >
                  {copied ? 'COPIED!' : 'COPY LINK'}
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* ARTICLE COVER & CONTENT BODY */}
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 4, md: 6 }, py: { xs: 6, md: 10 } }}>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, lg: 8.5 }}>
              {blog.coverImage && (
                <Paper
                  elevation={0}
                  sx={{
                    border: '5px solid #121212',
                    boxShadow: '10px 10px 0px #121212',
                    mb: 6,
                    overflow: 'hidden',
                    position: 'relative',
                    backgroundColor: '#0E131F',
                    minHeight: { xs: 280, md: 440 },
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* 1. Ambient Blurred Image Layer (Fills side margins seamlessly) */}
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: -20,
                      backgroundImage: `url(${blog.coverImage})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      filter: 'blur(30px) brightness(0.45) saturate(1.5)',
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
                      left: 16,
                      display: { xs: 'none', sm: 'flex' },
                      flexDirection: 'column',
                      justifyContent: 'space-around',
                      zIndex: 2,
                      pointerEvents: 'none',
                    }}
                  >
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #F0C020', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#F0C020', display: 'flex' }}>
                      <CodeIcon sx={{ fontSize: 20 }} />
                    </Box>
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #00E676', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#00E676', display: 'flex' }}>
                      <TerminalIcon sx={{ fontSize: 20 }} />
                    </Box>
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #60A5FA', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#60A5FA', display: 'flex' }}>
                      <MemoryIcon sx={{ fontSize: 20 }} />
                    </Box>
                  </Box>

                  {/* 4. Right Margin Floating Tech Badges */}
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      bottom: 0,
                      right: 16,
                      display: { xs: 'none', sm: 'flex' },
                      flexDirection: 'column',
                      justifyContent: 'space-around',
                      zIndex: 2,
                      pointerEvents: 'none',
                    }}
                  >
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #F0C020', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#F0C020', display: 'flex' }}>
                      <SparklesIcon sx={{ fontSize: 20 }} />
                    </Box>
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #60A5FA', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#60A5FA', display: 'flex' }}>
                      <CloudIcon sx={{ fontSize: 20 }} />
                    </Box>
                    <Box sx={{ backgroundColor: 'rgba(18, 18, 18, 0.75)', border: '2px solid #FF5252', boxShadow: '2px 2px 0px #121212', borderRadius: 0, p: 0.7, color: '#FF5252', display: 'flex' }}>
                      <SecurityIcon sx={{ fontSize: 20 }} />
                    </Box>
                  </Box>

                  {/* 5. Main Image (Uncropped, High Quality Contained) */}
                  <CardMedia
                    component="img"
                    image={blog.coverImage}
                    alt={`Featured cover illustration for blog article: ${blog.title} - ${blog.category}`}
                    sx={{
                      position: 'relative',
                      zIndex: 1,
                      maxHeight: 520,
                      width: '100%',
                      objectFit: 'contain',
                      objectPosition: 'center',
                    }}
                  />
                </Paper>
              )}

              <Paper
                elevation={0}
                sx={{
                  backgroundColor: '#FFFFFF',
                  border: '5px solid #121212',
                  boxShadow: { xs: '6px 6px 0px #F0C020', sm: '12px 12px 0px #F0C020' },
                  p: { xs: 2.5, sm: 4, md: 6 },
                  lineHeight: 1.85,
                  fontSize: { xs: '1rem', sm: '1.075rem', md: '1.125rem' },
                  color: '#222222',
                  position: 'relative',
                  overflowWrap: 'break-word',
                  wordBreak: 'break-word',
                  '& h1': {
                    fontSize: { xs: '1.5rem', sm: '1.85rem', md: '2.25rem' },
                    fontWeight: 900,
                    mt: 4,
                    mb: 2.5,
                    color: '#121212',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.25,
                  },
                  '& h2': {
                    fontSize: { xs: '1.3rem', sm: '1.5rem', md: '1.75rem' },
                    fontWeight: 900,
                    mt: { xs: 3.5, md: 5 },
                    mb: 2,
                    color: '#121212',
                    borderLeft: '5px solid #D02020',
                    borderBottom: '2px solid #E0E0E0',
                    pl: 2,
                    pb: 1,
                    letterSpacing: '-0.01em',
                  },
                  '& h3': {
                    fontSize: { xs: '1.15rem', sm: '1.3rem', md: '1.4rem' },
                    fontWeight: 800,
                    mt: { xs: 3, md: 4 },
                    mb: 1.5,
                    color: '#1040C0',
                    letterSpacing: '-0.01em',
                  },
                  '& p': {
                    mb: 2.5,
                    color: '#2C2C2C',
                    fontSize: { xs: '1rem', sm: '1.05rem', md: '1.125rem' },
                    lineHeight: { xs: 1.75, md: 1.85 },
                  },
                  '& p:first-of-type': {
                    fontSize: { xs: '1.05rem', sm: '1.125rem', md: '1.2rem' },
                    fontWeight: 500,
                    color: '#121212',
                    lineHeight: 1.8,
                  },
                  '& ul, & ol': {
                    mb: 3,
                    pl: { xs: 2.5, sm: 4 },
                    backgroundColor: '#FAFAFA',
                    p: { xs: 2, sm: 3 },
                    border: '2px solid #E5E5E5',
                    borderLeft: '5px solid #F0C020',
                    borderRadius: '4px',
                  },
                  '& li': {
                    mb: 1.25,
                    fontWeight: 600,
                    color: '#222222',
                    lineHeight: 1.6,
                  },
                  '& blockquote': {
                    borderLeft: '6px solid #D02020',
                    backgroundColor: '#FFFDE7',
                    p: { xs: 2.5, sm: 3.5 },
                    my: 3.5,
                    fontStyle: 'italic',
                    fontWeight: 700,
                    color: '#121212',
                    boxShadow: { xs: '3px 3px 0px #121212', sm: '4px 4px 0px #121212' },
                    border: '2px solid #121212',
                    borderLeftWidth: '6px',
                    borderRadius: 0,
                    fontSize: { xs: '1rem', sm: '1.1rem', md: '1.15rem' },
                    lineHeight: 1.7,
                  },
                  '& code': {
                    backgroundColor: '#1E1E1E',
                    color: '#F0C020',
                    px: 1,
                    py: 0.3,
                    borderRadius: '4px',
                    fontFamily: 'monospace',
                    fontSize: '0.875em',
                    fontWeight: 700,
                    border: '1px solid #333333',
                    wordBreak: 'break-word',
                  },
                  '& pre': {
                    backgroundColor: '#121212',
                    color: '#00E5FF',
                    p: { xs: 2, sm: 3.5 },
                    borderRadius: '6px',
                    overflowX: 'auto',
                    my: 3.5,
                    border: '3px solid #121212',
                    boxShadow: { xs: '4px 4px 0px #121212', sm: '6px 6px 0px #121212' },
                    fontFamily: 'monospace',
                    fontSize: { xs: '0.85rem', sm: '0.95rem' },
                    lineHeight: 1.6,
                    '& code': {
                      backgroundColor: 'transparent',
                      color: 'inherit',
                      p: 0,
                      border: 'none',
                      fontSize: 'inherit',
                    },
                  },
                  '& a': {
                    color: '#1040C0',
                    fontWeight: 800,
                    textDecoration: 'none',
                    borderBottom: '2px solid #D02020',
                    transition: 'all 0.15s ease',
                    wordBreak: 'break-all',
                    '&:hover': {
                      backgroundColor: '#FFF59D',
                      color: '#D02020',
                    },
                  },
                  '& table': {
                    width: 'max-content !important',
                    maxWidth: '100% !important',
                    my: 3.5,
                    borderCollapse: 'collapse',
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #121212',
                    display: 'table',
                    overflowX: 'auto',
                    backgroundColor: '#ffffff',
                  },
                  '& th': {
                    backgroundColor: '#F0C020',
                    color: '#121212',
                    fontWeight: 900,
                    p: 1.5,
                    border: '2px solid #121212',
                    textAlign: 'left',
                  },
                  '& td': {
                    p: 1.5,
                    border: '1px solid #CCCCCC',
                    borderBottom: '2px solid #121212',
                    fontWeight: 600,
                    color: '#121212',
                  },
                  '& tr:nth-of-type(even)': {
                    backgroundColor: '#F9F9F9',
                  },
                  '& hr': {
                    border: 'none',
                    height: '4px',
                    backgroundColor: '#121212',
                    my: 4,
                  },
                  '& img': {
                    maxWidth: '100%',
                    height: 'auto',
                    border: '3px solid #121212',
                    boxShadow: { xs: '4px 4px 0px #121212', sm: '8px 8px 0px #121212' },
                    my: 3.5,
                  },
                }}
              >
                {/* Article Header Badge Bar */}
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justify: 'space-between',
                    flexWrap: 'wrap',
                    gap: 2.5,
                    mb: 4,
                    pb: 2.5,
                    borderBottom: '3px solid #121212',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                    <Chip
                      label={blog.category}
                      sx={{
                        backgroundColor: '#F0C020',
                        color: '#121212',
                        fontWeight: 900,
                        border: '2.5px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1,
                        py: 0.5,
                        mr: 1,
                      }}
                    />
                  </Box>
                  <Box
                    sx={{
                      backgroundColor: '#F5F5F5',
                      border: '2px solid #121212',
                      px: 2,
                      py: 0.6,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      boxShadow: '2px 2px 0px #121212',
                    }}
                  >
                    <AccessTimeIcon sx={{ fontSize: 16, color: '#D02020' }} />
                    <Typography variant="caption" sx={{ fontWeight: 800, color: '#121212', letterSpacing: '0.05em' }}>
                      READ TIME: {blog.readTime.toUpperCase()}
                    </Typography>
                  </Box>
                </Box>

                {(() => {
                  const normalizedHtml = blog.content
                    .replace(/<h1(\s|>)/gi, '<h2$1')
                    .replace(/<\/h1>/gi, '</h2>')
                    .replace(
                      /<img\s+(?![^>]*\balt=)([^>]*)\/?>/gi,
                      `<img alt="Illustration for ${blog.title.replace(/"/g, '&quot;')}" $1 />`
                    );
                  const [firstHalfHtml, secondHalfHtml] = splitHtmlAtMidpoint(normalizedHtml);

                  return (
                    <Box ref={contentRef}>
                      <div dangerouslySetInnerHTML={{ __html: firstHalfHtml }} />
                      {secondHalfHtml && (
                        <Box
                          sx={{
                            my: 4,
                            p: { xs: 2, sm: 2.5 },
                            backgroundColor: '#FAF9F6',
                            border: '3px solid #121212',
                            borderLeft: '8px solid #1040C0',
                            boxShadow: '4px 4px 0px #121212',
                            display: 'flex',
                            flexWrap: 'wrap',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            gap: 2,
                          }}
                        >
                          <Box sx={{ flex: '1 1 260px' }}>
                            <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212' }}>
                              SHIPPING A WEB, SAAS, OR AI PRODUCT?
                            </Typography>
                            <Typography variant="caption" sx={{ color: '#444444', fontWeight: 600 }}>
                              Get a free 15-minute architecture &amp; Core Web Vitals audit from Code Minerals.
                            </Typography>
                          </Box>
                          <Link href="/contact" style={{ textDecoration: 'none' }}>
                            <Button variant="contained" color="primary" size="small" endIcon={<ArrowForwardIcon />}>
                              FREE AUDIT
                            </Button>
                          </Link>
                        </Box>
                      )}
                      {secondHalfHtml && <div dangerouslySetInnerHTML={{ __html: secondHalfHtml }} />}
                    </Box>
                  );
                })()}

                {/* Conversion CTA & Internal Service Links */}
                <Box
                  sx={{
                    mt: 6,
                    backgroundColor: '#F0C020',
                    p: { xs: 2.5, sm: 3.5 },
                    border: '3.5px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                  }}
                >
                  <Typography variant="h6" component="h2" sx={{ fontWeight: 900, color: '#121212', mb: 1 }}>
                    NEED HELP BUILDING OR SCALING THIS IN PRODUCTION?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#1F1F1F', fontWeight: 600, mb: 2.5 }}>
                    Book a free 15-minute architecture &amp; Core Web Vitals audit with our engineering team, or estimate your project scope online.
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mb: 2.5 }}>
                    <Link href="/contact" style={{ textDecoration: 'none' }}>
                      <Button variant="contained" color="primary" endIcon={<ArrowForwardIcon />}>
                        BOOK FREE AUDIT
                      </Button>
                    </Link>
                    <Link href="/solutions" style={{ textDecoration: 'none' }}>
                      <Button
                        variant="outlined"
                        sx={{
                          border: '2.5px solid #121212',
                          color: '#121212',
                          backgroundColor: '#ffffff',
                          fontWeight: 800,
                          '&:hover': { backgroundColor: '#121212', color: '#ffffff' },
                        }}
                      >
                        ESTIMATE PROJECT COST
                      </Button>
                    </Link>
                  </Box>
                  <Box sx={{ pt: 2, borderTop: '2px solid rgba(18,18,18,0.2)', display: 'flex', gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ fontWeight: 900, color: '#121212', mr: 0.5 }}>
                      EXPLORE SERVICES:
                    </Typography>
                    {CORE_SERVICE_LINKS.map((item) => (
                      <Link key={item.href} href={item.href} style={{ textDecoration: 'none' }}>
                        <Chip
                          label={item.label}
                          size="small"
                          clickable
                          sx={{
                            backgroundColor: '#ffffff',
                            color: '#121212',
                            fontWeight: 800,
                            border: '1.5px solid #121212',
                            borderRadius: 0,
                            '&:hover': { backgroundColor: '#1040C0', color: '#ffffff' },
                          }}
                        />
                      </Link>
                    ))}
                  </Box>
                </Box>

                {/* Author Bio Card */}
                <Box
                  sx={{
                    mt: 4,
                    p: { xs: 2.5, sm: 3 },
                    backgroundColor: '#ffffff',
                    border: '3.5px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: 2.5,
                    flexWrap: 'wrap',
                  }}
                >
                  <Box
                    component="img"
                    src="/icon.png"
                    alt={`${blog.author || 'Code Minerals Engineering Team'} - Code Minerals`}
                    sx={{
                      width: 56,
                      height: 56,
                      border: '2.5px solid #121212',
                      backgroundColor: '#FAF9F6',
                      p: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <Box sx={{ flex: '1 1 240px' }}>
                    <Typography variant="caption" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.08em' }}>
                      WRITTEN BY
                    </Typography>
                    <Typography variant="h6" component="p" sx={{ fontWeight: 900, color: '#121212', lineHeight: 1.2 }}>
                      {blog.author || 'Code Minerals Engineering Team'}
                    </Typography>
                    <Typography variant="caption" sx={{ display: 'block', color: '#555555', fontWeight: 700, mb: 1 }}>
                      {/nikita\s+pandey/i.test(blog.author || '')
                        ? 'Founder & Principal Architect • Code Minerals (Delhi NCR, India)'
                        : 'Full-Stack Next.js, SaaS & AI Engineering Studio • Delhi NCR, India'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#333333', fontWeight: 500, mb: 1.5 }}>
                      Building 95+ Core Web Vitals platforms, production SaaS MVPs, and custom AI automation pipelines with transparent fixed-price delivery.
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                      <Link href="/about" style={{ color: '#1040C0', fontWeight: 800, fontSize: '0.82rem' }}>
                        About Studio →
                      </Link>
                      <a
                        href="https://www.linkedin.com/company/code-minerals/"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#1040C0', fontWeight: 800, fontSize: '0.82rem' }}
                      >
                        LinkedIn →
                      </a>
                    </Box>
                  </Box>
                </Box>

                {/* Article Bottom Share Bar */}
                <Box
                  sx={{
                    mt: 6,
                    backgroundColor: '#FAF9F6',
                    p: { xs: 2.5, sm: 3.5 },
                    border: '3.5px solid #121212',
                    boxShadow: '6px 6px 0px #121212',
                  }}
                >
                  <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#121212', mb: 2, letterSpacing: '0.03em' }}>
                    📢 SHARE THIS ARTICLE WITH YOUR NETWORK:
                  </Typography>

                  <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
                    <Button
                      component="a"
                      href={getShareUrls().linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      startIcon={<LinkedInIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                      sx={{
                        backgroundColor: '#0A66C2',
                        color: '#ffffff !important',
                        fontWeight: 800,
                        fontSize: '0.75rem',
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1.8,
                        py: 0.8,
                        '&:hover': { backgroundColor: '#084E96', color: '#ffffff !important', transform: 'translate(-2px, -2px)' },
                      }}
                    >
                      LINKEDIN
                    </Button>

                    <Button
                      component="a"
                      href={getShareUrls().twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      startIcon={<TwitterIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                      sx={{
                        backgroundColor: '#121212',
                        color: '#ffffff !important',
                        fontWeight: 800,
                        fontSize: '0.75rem',
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1.8,
                        py: 0.8,
                        '&:hover': { backgroundColor: '#333333', color: '#ffffff !important', transform: 'translate(-2px, -2px)' },
                      }}
                    >
                      X / TWITTER
                    </Button>

                    <Button
                      component="a"
                      href={getShareUrls().whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      startIcon={<WhatsAppIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                      sx={{
                        backgroundColor: '#25D366',
                        color: '#ffffff !important',
                        fontWeight: 800,
                        fontSize: '0.75rem',
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1.8,
                        py: 0.8,
                        '&:hover': { backgroundColor: '#1EBE5D', color: '#ffffff !important', transform: 'translate(-2px, -2px)' },
                      }}
                    >
                      WHATSAPP
                    </Button>

                    <Button
                      component="a"
                      href={getShareUrls().facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      size="small"
                      startIcon={<FacebookIcon sx={{ color: '#ffffff !important', fontSize: 18 }} />}
                      sx={{
                        backgroundColor: '#1877F2',
                        color: '#ffffff !important',
                        fontWeight: 800,
                        fontSize: '0.75rem',
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1.8,
                        py: 0.8,
                        '&:hover': { backgroundColor: '#0C63D4', color: '#ffffff !important', transform: 'translate(-2px, -2px)' },
                      }}
                    >
                      FACEBOOK
                    </Button>

                    <Button
                      variant="contained"
                      size="small"
                      onClick={handleShare}
                      startIcon={copied ? <CheckCircleIcon sx={{ color: '#121212 !important', fontSize: 18 }} /> : <ContentCopyIcon sx={{ color: '#121212 !important', fontSize: 18 }} />}
                      sx={{
                        backgroundColor: copied ? '#00E676' : '#F0C020',
                        color: '#121212 !important',
                        fontWeight: 900,
                        fontSize: '0.75rem',
                        border: '2px solid #121212',
                        boxShadow: '3px 3px 0px #121212',
                        borderRadius: 0,
                        px: 1.8,
                        py: 0.8,
                        '&:hover': {
                          backgroundColor: '#D02020',
                          color: '#ffffff !important',
                        },
                      }}
                    >
                      {copied ? 'LINK COPIED!' : 'COPY LINK'}
                    </Button>
                  </Box>
                </Box>
              </Paper>
            </Grid>

            {/* SIDEBAR CTA & METADATA */}
            <Grid size={{ xs: 12, lg: 3.5 }}>
              <Box sx={{ position: 'sticky', top: 90, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
                {/* TABLE OF CONTENTS CARD */}
                {toc.length > 0 && (
                  <Box
                    sx={{
                      backgroundColor: '#ffffff',
                      border: '4px solid #121212',
                      boxShadow: '6px 6px 0px #121212',
                      p: 3,
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        mb: 2,
                        pb: 1.5,
                        borderBottom: '3px solid #121212',
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <MenuBookIcon sx={{ color: '#D02020', fontSize: 20 }} />
                        <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212', letterSpacing: '0.04em' }}>
                          TABLE OF CONTENTS
                        </Typography>
                      </Box>
                      <Chip
                        label={`${Math.round(readingProgress)}%`}
                        size="small"
                        sx={{
                          fontWeight: 900,
                          fontSize: '0.72rem',
                          backgroundColor: readingProgress > 80 ? '#00E676' : '#F0C020',
                          color: '#121212',
                          border: '1.5px solid #121212',
                          borderRadius: 0,
                        }}
                      />
                    </Box>

                    <Box
                      component="nav"
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 0.75,
                        maxHeight: '380px',
                        overflowY: 'auto',
                        pr: 0.5,
                        '&::-webkit-scrollbar': { width: '5px' },
                        '&::-webkit-scrollbar-thumb': { backgroundColor: '#121212', borderRadius: '2px' },
                      }}
                    >
                      {toc.map((item) => {
                        const isActive = activeHeadingId === item.id;
                        return (
                          <Box
                            key={item.id}
                            component="button"
                            onClick={() => scrollToHeading(item.id)}
                            sx={{
                              width: '100%',
                              textAlign: 'left',
                              py: 0.8,
                              px: 1.2,
                              pl: item.level === 3 ? 2.5 : 1.2,
                              backgroundColor: isActive ? '#FFF9C4' : 'transparent',
                              border: 'none',
                              borderLeft: isActive ? '4px solid #D02020' : '3px solid transparent',
                              cursor: 'pointer',
                              fontFamily: 'inherit',
                              fontSize: item.level === 3 ? '0.8rem' : '0.86rem',
                              fontWeight: isActive ? 800 : 600,
                              color: isActive ? '#121212' : '#444444',
                              transition: 'all 0.15s ease',
                              '&:hover': {
                                backgroundColor: '#F5F5F5',
                                color: '#D02020',
                                borderLeftColor: '#F0C020',
                              },
                            }}
                          >
                            {item.level === 3 ? '↳ ' : ''}{item.text}
                          </Box>
                        );
                      })}
                    </Box>
                  </Box>
                )}

                <Box
                  sx={{
                    backgroundColor: '#F0C020',
                    border: '5px solid #121212',
                    boxShadow: '8px 8px 0px #121212',
                    p: 4,
                  }}
                >
                  <Typography variant="h5" component="h2" sx={{ fontWeight: 900, color: '#121212', mb: 2 }}>
                    WANT TO BUILD A SIMILAR SOLUTION?
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#222222', mb: 3, fontWeight: 600 }}>
                    Our software guild engineers custom web applications, SaaS platforms, and AI automation engines tailored to your business goals.
                  </Typography>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button variant="contained" color="primary" fullWidth size="large" endIcon={<ArrowForwardIcon />}>
                      START A PROJECT
                    </Button>
                  </Link>
                </Box>
              </Box>
            </Grid>
          </Grid>

          {/* RELATED ARTICLES */}
          {relatedBlogs.length > 0 && (
            <Box sx={{ mt: 12 }}>
              <Typography variant="h3" component="h2" sx={{ fontWeight: 900, color: '#121212', mb: 4 }}>
                RELATED ARTICLES
              </Typography>
              <Grid container spacing={4}>
                {relatedBlogs.map((rel) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={rel.id}>
                    <Link href={`/blogs/${rel.slug}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}>
                      <Card
                        sx={{
                          border: '4px solid #121212',
                          boxShadow: '6px 6px 0px #121212',
                          height: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          backgroundColor: '#ffffff',
                          borderRadius: 0,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            transform: 'translate(-4px, -4px)',
                            boxShadow: '10px 10px 0px #D02020',
                          },
                        }}
                      >
                        <Box sx={{ position: 'relative', width: '100%', height: 180, borderBottom: '3px solid #121212', overflow: 'hidden', backgroundColor: '#0E131F' }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              inset: -10,
                              backgroundImage: `url(${rel.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'})`,
                              backgroundSize: 'cover',
                              backgroundPosition: 'center',
                              filter: 'blur(20px) brightness(0.45)',
                              transform: 'scale(1.15)',
                              opacity: 0.85,
                            }}
                          />
                          <Box sx={{ position: 'absolute', top: 8, left: 8, zIndex: 2, color: '#F0C020', opacity: 0.7, display: 'flex' }}>
                            <CodeIcon sx={{ fontSize: 14 }} />
                          </Box>
                          <CardMedia
                            component="img"
                            image={rel.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                            alt={`Thumbnail image for related blog post: ${rel.title} - ${rel.category}`}
                            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center', zIndex: 1 }}
                          />
                        </Box>
                        <CardContent sx={{ flexGrow: 1, p: 3, display: 'flex', flexDirection: 'column' }}>
                          <Chip
                            label={rel.category}
                            size="small"
                            sx={{
                              backgroundColor: '#F0C020',
                              color: '#121212',
                              fontWeight: 900,
                              mb: 1.5,
                              border: '2px solid #121212',
                              boxShadow: '2px 2px 0px #121212',
                              borderRadius: 0,
                              width: 'fit-content',
                            }}
                          />
                          <Typography variant="h6" component="h3" sx={{ fontWeight: 900, color: '#121212', mb: 2, lineHeight: 1.3, fontSize: '1.15rem' }}>
                            {rel.title}
                          </Typography>
                          <Box sx={{ mt: 'auto', pt: 2, borderTop: '2px solid #F0F0F0', display: 'flex', justifyContent: 'flex-start' }}>
                            <Button
                              variant="contained"
                              size="small"
                              fullWidth
                              endIcon={<ArrowForwardIcon />}
                              sx={{
                                backgroundColor: '#121212',
                                color: '#ffffff',
                                fontWeight: 900,
                                px: 2,
                                py: 1,
                                border: '2px solid #121212',
                                borderRadius: 0,
                                boxShadow: '3px 3px 0px #F0C020',
                                '&:hover': {
                                  backgroundColor: '#D02020',
                                  color: '#ffffff',
                                  boxShadow: '4px 4px 0px #121212',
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
          )}
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}
