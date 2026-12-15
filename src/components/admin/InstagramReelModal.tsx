'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  LinearProgress,
  TextField,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DownloadIcon from '@mui/icons-material/Download';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import MovieCreationIcon from '@mui/icons-material/MovieCreation';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';

export interface ReelBlogInput {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  keywords?: string;
}

interface ReelSlide {
  badge: string;
  heading: string;
  body: string;
  accent: string;
}

const REEL_WIDTH = 1080;
const REEL_HEIGHT = 1920;
const SLIDE_DURATION_MS = 3200;
const ACCENT_PALETTE = ['#F0C020', '#00E676', '#38BDF8', '#F472B6', '#F0C020'];

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function buildSlidesFromBlog(blog: ReelBlogInput): ReelSlide[] {
  const slides: ReelSlide[] = [
    {
      badge: (blog.category || 'TECH INSIGHTS').toUpperCase(),
      heading: blog.title,
      body: stripHtml(blog.excerpt || '').slice(0, 140),
      accent: ACCENT_PALETTE[0],
    },
  ];

  const headingMatches = Array.from(
    (blog.content || '').matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>\s*(?:<p[^>]*>([\s\S]*?)<\/p>)?/gi)
  );

  headingMatches.slice(0, 3).forEach((m, idx) => {
    const heading = stripHtml(m[1]).slice(0, 85);
    const body = stripHtml(m[2] || '').slice(0, 150);
    if (heading.length >= 6) {
      slides.push({
        badge: `KEY POINT 0${idx + 1}`,
        heading,
        body: body || 'Practical engineering insight from Code Minerals.',
        accent: ACCENT_PALETTE[(idx + 1) % ACCENT_PALETTE.length],
      });
    }
  });

  if (slides.length === 1) {
    const sentences = stripHtml(blog.content || blog.excerpt || '')
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.length > 25);
    sentences.slice(0, 3).forEach((sentence, idx) => {
      slides.push({
        badge: `KEY POINT 0${idx + 1}`,
        heading: sentence.slice(0, 90),
        body: '',
        accent: ACCENT_PALETTE[(idx + 1) % ACCENT_PALETTE.length],
      });
    });
  }

  slides.push({
    badge: 'FULL GUIDE LIVE',
    heading: 'Read the complete breakdown on Code Minerals',
    body: `codeminerals.com/blogs/${blog.slug}`,
    accent: '#F0C020',
  });

  return slides;
}

function buildInstagramCaption(blog: ReelBlogInput, slides: ReelSlide[]): string {
  const points = slides
    .slice(1, -1)
    .map((s, i) => `${i + 1}. ${s.heading}`)
    .join('\n');

  const rawTags = [
    'codeminerals',
    blog.category,
    ...(blog.keywords ? blog.keywords.split(',') : []),
    'webdevelopment',
    'softwareengineering',
    'nextjs',
    'techreels',
  ]
    .map((t) =>
      t
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '')
        .trim()
    )
    .filter((t) => t.length >= 3);

  const hashtags = Array.from(new Set(rawTags))
    .slice(0, 12)
    .map((t) => `#${t}`)
    .join(' ');

  return `${blog.title}\n\n${points ? `${points}\n\n` : ''}Read full article:\nhttps://www.codeminerals.com/blogs/${blog.slug}\n\nFollow @code.minerals for more web, SaaS & AI engineering guides.\n\n${hashtags}`;
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawReelFrame(
  ctx: CanvasRenderingContext2D,
  slides: ReelSlide[],
  slideIdx: number,
  slideProgress: number,
  coverImg: HTMLImageElement | null
) {
  const slide = slides[slideIdx];
  const ease = Math.min(1, slideProgress / 0.22);
  const offsetY = (1 - ease) * 36;

  // Base background
  ctx.fillStyle = '#0F0F12';
  ctx.fillRect(0, 0, REEL_WIDTH, REEL_HEIGHT);

  // Subtle cover image on first & last slide (if CORS-safe)
  if (coverImg && (slideIdx === 0 || slideIdx === slides.length - 1)) {
    ctx.save();
    const scale = 1.04 + slideProgress * 0.06;
    const drawW = REEL_WIDTH * scale;
    const drawH = REEL_HEIGHT * scale;
    ctx.globalAlpha = 0.28;
    ctx.drawImage(coverImg, (REEL_WIDTH - drawW) / 2, (REEL_HEIGHT - drawH) / 2, drawW, drawH);
    ctx.restore();
  }

  // Geometric Bauhaus grid + accent glow
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.lineWidth = 2;
  for (let x = 0; x < REEL_WIDTH; x += 120) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, REEL_HEIGHT);
    ctx.stroke();
  }
  for (let y = 0; y < REEL_HEIGHT; y += 120) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(REEL_WIDTH, y);
    ctx.stroke();
  }

  // Accent corner block
  ctx.fillStyle = slide.accent;
  ctx.fillRect(72, 1650, 180, 18);

  // Story-style segmented progress bar at top
  const barGap = 14;
  const barWidth = (REEL_WIDTH - 144 - barGap * (slides.length - 1)) / slides.length;
  slides.forEach((_, idx) => {
    const x = 72 + idx * (barWidth + barGap);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(x, 86, barWidth, 10);
    const fillRatio = idx < slideIdx ? 1 : idx === slideIdx ? slideProgress : 0;
    if (fillRatio > 0) {
      ctx.fillStyle = slide.accent;
      ctx.fillRect(x, 86, barWidth * fillRatio, 10);
    }
  });

  // Brand header
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 34px Inter, system-ui, sans-serif';
  ctx.fillText('CODE MINERALS', 72, 162);
  ctx.fillStyle = 'rgba(255,255,255,0.65)';
  ctx.font = '700 26px Inter, system-ui, sans-serif';
  ctx.fillText('@code.minerals', 72, 204);

  // Category / Slide badge
  ctx.save();
  ctx.globalAlpha = ease;
  ctx.fillStyle = slide.accent;
  ctx.font = '900 30px Inter, system-ui, sans-serif';
  const badgeText = slide.badge;
  const badgeWidth = Math.min(REEL_WIDTH - 144, ctx.measureText(badgeText).width + 56);
  ctx.fillRect(72, 460 + offsetY, badgeWidth, 66);
  ctx.strokeStyle = '#121212';
  ctx.lineWidth = 4;
  ctx.strokeRect(72, 460 + offsetY, badgeWidth, 66);
  ctx.fillStyle = '#121212';
  ctx.fillText(badgeText, 100, 504 + offsetY);

  // Main slide heading
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '900 68px Inter, system-ui, sans-serif';
  const headingLines = wrapCanvasText(ctx, slide.heading, REEL_WIDTH - 144).slice(0, 6);
  let cursorY = 620 + offsetY;
  for (const line of headingLines) {
    ctx.fillText(line, 72, cursorY);
    cursorY += 86;
  }

  // Supporting body text
  if (slide.body) {
    cursorY += 32;
    ctx.fillStyle = 'rgba(255,255,255,0.84)';
    ctx.font = '600 40px Inter, system-ui, sans-serif';
    const bodyLines = wrapCanvasText(ctx, slide.body, REEL_WIDTH - 144).slice(0, 5);
    for (const line of bodyLines) {
      ctx.fillText(line, 72, cursorY);
      cursorY += 56;
    }
  }
  ctx.restore();

  // Bottom footer bar
  ctx.fillStyle = 'rgba(255,255,255,0.72)';
  ctx.font = '700 28px Inter, system-ui, sans-serif';
  ctx.fillText(`Slide ${slideIdx + 1} / ${slides.length}  •  codeminerals.com`, 72, 1735);
}

interface InstagramReelModalProps {
  blog: ReelBlogInput | null;
  onClose: () => void;
}

export default function InstagramReelModal({ blog, onClose }: InstagramReelModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [recording, setRecording] = useState(false);
  const [progress, setProgress] = useState(0);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [videoExt, setVideoExt] = useState<'mp4' | 'webm'>('webm');
  const [caption, setCaption] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const slides = useMemo(() => (blog ? buildSlidesFromBlog(blog) : []), [blog]);

  useEffect(() => {
    if (!blog) return;
    setVideoUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setProgress(0);
    setErrorMsg(null);
    setCaption(buildInstagramCaption(blog, slides));
  }, [blog, slides]);

  // Draw preview frame when modal opens (after Dialog portal mounts)
  const drawInitialPreview = () => {
    if (!blog || !canvasRef.current || slides.length === 0) return;
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;
    drawReelFrame(ctx, slides, 0, 1, null);
  };

  useEffect(() => {
    if (!blog) return;
    const id = setTimeout(drawInitialPreview, 80);
    return () => clearTimeout(id);
  }, [blog, slides]);

  const handleGenerateVideo = async () => {
    if (!blog || !canvasRef.current || slides.length === 0) return;
    setErrorMsg(null);
    setRecording(true);
    setProgress(0);

    try {
      let coverImg: HTMLImageElement | null = null;
      if (blog.coverImage) {
        coverImg = await new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          const timer = setTimeout(() => resolve(null), 2000);
          img.onload = () => {
            clearTimeout(timer);
            resolve(img);
          };
          img.onerror = () => {
            clearTimeout(timer);
            resolve(null);
          };
          img.src = blog.coverImage!;
        });
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx || typeof canvas.captureStream !== 'function' || typeof MediaRecorder === 'undefined') {
        setErrorMsg('Your browser does not support in-browser video recording. Try latest Chrome or Edge.');
        setRecording(false);
        return;
      }

      // Draw first frame immediately before starting recorder
      drawReelFrame(ctx, slides, 0, 0.25, coverImg);

      // Prefer WebM VP8/VP9 first — most reliable with canvas.captureStream across Chrome/Edge/Firefox
      const mimeCandidates = [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
        'video/mp4',
      ];
      const chosenMime = mimeCandidates.find((m) => {
        try {
          return MediaRecorder.isTypeSupported(m);
        } catch {
          return false;
        }
      });

      const stream = canvas.captureStream(30);
      let recorder: MediaRecorder;
      try {
        recorder = chosenMime
          ? new MediaRecorder(stream, { mimeType: chosenMime, videoBitsPerSecond: 3_500_000 })
          : new MediaRecorder(stream);
      } catch {
        recorder = new MediaRecorder(stream);
      }

      const actualMime = recorder.mimeType || chosenMime || 'video/webm';
      setVideoExt(actualMime.includes('mp4') ? 'mp4' : 'webm');

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onerror = () => {
        setErrorMsg('Video recording failed in this browser. Please try Chrome/Edge.');
        setRecording(false);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: actualMime });
        const url = URL.createObjectURL(blob);
        setVideoUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setRecording(false);
        setProgress(100);
      };

      const totalMs = slides.length * SLIDE_DURATION_MS;
      const startTime = Date.now();
      recorder.start(250);

      // Use setInterval (30fps) so recording completes reliably even if tab focus changes
      const timerId = window.setInterval(() => {
        const elapsed = Date.now() - startTime;
        const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
        setProgress(pct);

        const slideIdx = Math.min(slides.length - 1, Math.floor(elapsed / SLIDE_DURATION_MS));
        const slideProgress = Math.min(1, (elapsed % SLIDE_DURATION_MS) / SLIDE_DURATION_MS);
        drawReelFrame(ctx, slides, slideIdx, slideProgress, coverImg);

        if (elapsed >= totalMs) {
          window.clearInterval(timerId);
          if (recorder.state !== 'inactive') {
            recorder.stop();
          }
        }
      }, 33);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to generate video.');
      setRecording(false);
    }
  };

  const handleCopyCaption = async () => {
    try {
      await navigator.clipboard.writeText(caption);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <Dialog
      open={Boolean(blog)}
      onClose={recording ? undefined : onClose}
      maxWidth="md"
      fullWidth
      slotProps={{
        paper: {
          sx: {
            backgroundColor: '#16161A',
            color: '#ffffff',
            border: '4px solid #F0C020',
            borderRadius: 0,
          },
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '2px solid #2A2A2A' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <MovieCreationIcon sx={{ color: '#F0C020' }} />
          <Typography variant="h6" sx={{ fontWeight: 900 }}>
            INSTAGRAM REEL GENERATOR (FREE • 9:16)
          </Typography>
        </Box>
        {!recording && (
          <IconButton onClick={onClose} sx={{ color: '#ffffff' }}>
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent sx={{ pt: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '260px 1fr' }, gap: 3, alignItems: 'start' }}>
          {/* Left: 9:16 Preview / Video Player */}
          <Box>
            <Box
              sx={{
                width: '100%',
                aspectRatio: '9 / 16',
                backgroundColor: '#0F0F12',
                border: '3px solid #333333',
                overflow: 'hidden',
                position: 'relative',
              }}
            >
              <canvas
                ref={canvasRef}
                width={REEL_WIDTH}
                height={REEL_HEIGHT}
                style={{
                  width: '100%',
                  height: '100%',
                  display: videoUrl ? 'none' : 'block',
                  objectFit: 'contain',
                }}
              />
              {videoUrl && (
                <video
                  src={videoUrl}
                  controls
                  autoPlay
                  loop
                  playsInline
                  style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
                />
              )}
            </Box>

            {recording && (
              <Box sx={{ mt: 1.5 }}>
                <LinearProgress
                  variant="determinate"
                  value={progress}
                  sx={{
                    height: 8,
                    backgroundColor: '#2A2A2A',
                    '& .MuiLinearProgress-bar': { backgroundColor: '#00E676' },
                  }}
                />
                <Typography variant="caption" sx={{ color: '#00E676', fontWeight: 800, mt: 0.5, display: 'block' }}>
                  Rendering Reel ({slides.length} slides)... {progress}%
                </Typography>
              </Box>
            )}
          </Box>

          {/* Right: Controls, Slides Summary & Caption */}
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip label={`${slides.length} Slides`} size="small" sx={{ backgroundColor: '#2A2A2A', color: '#F0C020', fontWeight: 800 }} />
              <Chip label={`~${Math.round((slides.length * SLIDE_DURATION_MS) / 1000)}s Reel`} size="small" sx={{ backgroundColor: '#2A2A2A', color: '#00E676', fontWeight: 800 }} />
              <Chip label="1080×1920 Vertical" size="small" sx={{ backgroundColor: '#2A2A2A', color: '#ffffff', fontWeight: 800 }} />
            </Box>

            {errorMsg && (
              <Typography variant="body2" sx={{ color: '#FF5252', fontWeight: 700 }}>
                {errorMsg}
              </Typography>
            )}

            <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                onClick={handleGenerateVideo}
                disabled={recording}
                startIcon={<PlayArrowIcon />}
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  borderRadius: 0,
                  '&:hover': { backgroundColor: '#ffd54f' },
                  '&.Mui-disabled': { backgroundColor: '#333338', color: '#F0C020' },
                }}
              >
                {recording ? 'GENERATING...' : videoUrl ? 'RE-GENERATE REEL' : 'GENERATE REEL VIDEO'}
              </Button>

              {videoUrl && (
                <Button
                  component="a"
                  href={videoUrl}
                  download={`${blog?.slug || 'codeminerals'}-reel.${videoExt}`}
                  variant="contained"
                  startIcon={<DownloadIcon />}
                  sx={{
                    backgroundColor: '#00E676',
                    color: '#121212',
                    fontWeight: 900,
                    borderRadius: 0,
                    '&:hover': { backgroundColor: '#00c853' },
                  }}
                >
                  DOWNLOAD .{videoExt.toUpperCase()}
                </Button>
              )}
            </Box>

            <Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#F0C020' }}>
                  INSTAGRAM CAPTION &amp; HASHTAGS
                </Typography>
                <Button
                  size="small"
                  onClick={handleCopyCaption}
                  startIcon={copied ? <CheckCircleIcon fontSize="small" /> : <ContentCopyIcon fontSize="small" />}
                  sx={{
                    color: copied ? '#00E676' : '#ffffff',
                    border: '1px solid #444444',
                    borderRadius: 0,
                    fontWeight: 800,
                  }}
                >
                  {copied ? 'COPIED!' : 'COPY CAPTION'}
                </Button>
              </Box>

              <TextField
                multiline
                rows={8}
                fullWidth
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                slotProps={{
                  htmlInput: {
                    style: {
                      color: '#F5F5F5',
                      WebkitTextFillColor: '#F5F5F5',
                    },
                  },
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    color: '#F5F5F5',
                    backgroundColor: '#0F0F12',
                    borderRadius: 0,
                    fontSize: '0.85rem',
                    '& fieldset': { borderColor: '#444444' },
                  },
                }}
              />
            </Box>
          </Box>
        </Box>
      </DialogContent>

      <DialogActions sx={{ borderTop: '2px solid #2A2A2A', px: 3, py: 2 }}>
        <Button onClick={onClose} disabled={recording} sx={{ color: '#AAAAAA', fontWeight: 800 }}>
          CLOSE
        </Button>
      </DialogActions>
    </Dialog>
  );
}
