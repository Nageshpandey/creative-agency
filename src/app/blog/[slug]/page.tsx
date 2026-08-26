'use client';

import React, { useState, useEffect } from 'react';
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
import ShareIcon from '@mui/icons-material/Share';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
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
  publishedAt: string;
}

export default function SingleBlogPostPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [blog, setBlog] = useState<BlogArticle | null>(null);
  const [relatedBlogs, setRelatedBlogs] = useState<BlogArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    async function loadArticle() {
      if (!slug) return;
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
  }, [slug]);

  const handleShare = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (loading) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="xl" sx={{ py: 15, textCenter: 'center', flexGrow: 1, textAlign: 'center' }}>
          <CircularProgress sx={{ color: '#D02020' }} />
          <Typography sx={{ mt: 2, fontWeight: 800 }}>Loading Article...</Typography>
        </Container>
        <Footer />
      </Box>
    );
  }

  if (!blog) {
    return (
      <Box sx={{ backgroundColor: '#F0F0F0', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="md" sx={{ py: 12, flexGrow: 1, textAlign: 'center' }}>
          <Paper elevation={0} sx={{ p: 6, border: '5px solid #121212', boxShadow: '8px 8px 0px #121212' }}>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#D02020', mb: 2 }}>
              404 — ARTICLE NOT FOUND
            </Typography>
            <Typography variant="body1" sx={{ color: '#555555', mb: 4 }}>
              The requested blog article could not be found or has been moved.
            </Typography>
            <Link href="/blog" style={{ textDecoration: 'none' }}>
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
          <Container maxWidth="lg">
            <Link href="/blog" style={{ textDecoration: 'none' }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<ArrowBackIcon />}
                sx={{
                  mb: 4,
                  border: '3px solid #121212',
                  color: '#121212',
                  fontWeight: 900,
                  boxShadow: '3px 3px 0px #121212',
                  backgroundColor: '#ffffff',
                }}
              >
                BACK TO ALL ARTICLES
              </Button>
            </Link>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Chip
                label={blog.category}
                sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, border: '2px solid #121212', px: 1 }}
              />
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#666666', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <AccessTimeIcon sx={{ fontSize: 16 }} /> {blog.readTime}
              </Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.2rem', sm: '3.25rem', md: '4rem' },
                lineHeight: 1.1,
                fontWeight: 900,
                color: '#121212',
                mb: 3,
              }}
            >
              {blog.title}
            </Typography>

            <Typography variant="body1" sx={{ fontSize: { xs: '1.1rem', md: '1.3rem' }, color: '#444444', mb: 4, lineHeight: 1.6, fontWeight: 500 }}>
              {blog.excerpt}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, pt: 3, borderTop: '3px solid #121212' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    backgroundColor: '#D02020',
                    color: '#ffffff',
                    border: '2px solid #121212',
                    boxShadow: '3px 3px 0px #121212',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <PersonIcon />
                </Box>
                <Box>
                  <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#121212' }}>
                    {blog.author}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#666666', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <CalendarTodayIcon sx={{ fontSize: 12 }} /> Published on {new Date(blog.publishedAt).toLocaleDateString()}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button
                  onClick={handleShare}
                  variant="outlined"
                  size="small"
                  startIcon={copied ? <CheckCircleIcon sx={{ color: '#00E676' }} /> : <ShareIcon />}
                  sx={{
                    border: '3px solid #121212',
                    fontWeight: 900,
                    backgroundColor: copied ? '#121212' : '#ffffff',
                    color: copied ? '#ffffff' : '#121212',
                    boxShadow: '3px 3px 0px #121212',
                  }}
                >
                  {copied ? 'LINK COPIED!' : 'SHARE'}
                </Button>
              </Box>
            </Box>
          </Container>
        </Box>

        {/* MAIN ARTICLE BODY CONTENT */}
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
          <Grid container spacing={5}>
            <Grid size={{ xs: 12, md: 8.5 }}>
              {/* Cover Image */}
              <Box
                sx={{
                  border: '5px solid #121212',
                  boxShadow: '10px 10px 0px #121212',
                  mb: 6,
                  overflow: 'hidden',
                  backgroundColor: '#121212',
                }}
              >
                <Box
                  component="img"
                  src={blog.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'}
                  alt={blog.title}
                  sx={{ width: '100%', maxHeight: 460, objectFit: 'cover', display: 'block' }}
                />
              </Box>

              {/* Key Takeaways Box */}
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  p: 4,
                  mb: 6,
                }}
              >
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#D02020', letterSpacing: '0.1em', mb: 1 }}>
                  EXECUTIVE SUMMARY
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 900, lineHeight: 1.4 }}>
                  {blog.excerpt}
                </Typography>
              </Paper>

              {/* Formatted Article Content */}
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: '#ffffff',
                  border: '5px solid #121212',
                  boxShadow: '8px 8px 0px #121212',
                  p: { xs: 3, sm: 5, md: 6 },
                  color: '#121212',
                  lineHeight: 1.8,
                  fontSize: '1.1rem',
                  whiteSpace: 'pre-wrap',
                }}
              >
                {blog.content}
              </Paper>

              {/* Author Bio Box */}
              <Box
                sx={{
                  mt: 6,
                  p: 4,
                  backgroundColor: '#ffffff',
                  border: '4px solid #121212',
                  boxShadow: '6px 6px 0px #121212',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                <Box
                  sx={{
                    width: 60,
                    height: 60,
                    backgroundColor: '#1040C0',
                    color: '#ffffff',
                    border: '3px solid #121212',
                    boxShadow: '4px 4px 0px #F0C020',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <PersonIcon sx={{ fontSize: 32 }} />
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 900, color: '#121212' }}>
                    WRITTEN BY {blog.author.toUpperCase()}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#555555' }}>
                    Code Minerals is a software engineering and graphic design studio building scalable web apps, SaaS platforms, AI automation, and custom digital products.
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Sidebar CTA */}
            <Grid size={{ xs: 12, md: 3.5 }}>
              <Box sx={{ position: 'sticky', top: 100 }}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: '#121212',
                    color: '#ffffff',
                    border: '5px solid #121212',
                    boxShadow: '8px 8px 0px #D02020',
                    p: 4,
                    mb: 4,
                  }}
                >
                  <Typography variant="subtitle2" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.1em', mb: 1 }}>
                    NEED A CUSTOM SOLUTION?
                  </Typography>
                  <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff', mb: 2, lineHeight: 1.15 }}>
                    LET&apos;S BUILD YOUR PRODUCT.
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#E0E0E0', mb: 4 }}>
                    From web applications and SaaS platforms to AI workflows and graphic design collateral, Code Minerals turns ideas into reality.
                  </Typography>
                  <Link href="/contact" style={{ textDecoration: 'none' }}>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        backgroundColor: '#D02020',
                        color: '#ffffff',
                        fontWeight: 900,
                        border: '3px solid #ffffff',
                        boxShadow: '4px 4px 0px #F0C020',
                        '&:hover': { backgroundColor: '#1040C0' },
                      }}
                    >
                      START A PROJECT
                    </Button>
                  </Link>
                </Paper>
              </Box>
            </Grid>
          </Grid>

          {/* RELATED ARTICLES SECTION */}
          {relatedBlogs.length > 0 && (
            <Box sx={{ mt: 10, pt: 8, borderTop: '5px solid #121212' }}>
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#121212', mb: 4 }}>
                RELATED ARTICLES IN {blog.category.toUpperCase()}
              </Typography>
              <Grid container spacing={4}>
                {relatedBlogs.map((rel) => (
                  <Grid size={{ xs: 12, sm: 6, md: 4 }} key={rel.id}>
                    <Card
                      sx={{
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        border: '4px solid #121212',
                        boxShadow: '6px 6px 0px #121212',
                        backgroundColor: '#ffffff',
                      }}
                    >
                      <CardMedia component="img" height="180" image={rel.coverImage || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80'} alt={rel.title} />
                      <CardContent sx={{ flexGrow: 1, p: 3 }}>
                        <Chip label={rel.category} size="small" sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 1.5 }} />
                        <Typography variant="h6" sx={{ fontWeight: 900, color: '#121212', mb: 1.5, lineHeight: 1.25 }}>
                          {rel.title}
                        </Typography>
                        <Link href={`/blog/${rel.slug}`} style={{ textDecoration: 'none' }}>
                          <Button size="small" endIcon={<ArrowForwardIcon />} sx={{ color: '#D02020', fontWeight: 900, p: 0 }}>
                            READ ARTICLE →
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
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
