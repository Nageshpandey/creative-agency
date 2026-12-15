'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  Container,
  Box,
  Typography,
  Grid,
  TextField,
  MenuItem,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Snackbar,
  Alert,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Pagination,
  InputAdornment,
  CircularProgress,
  Tooltip,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import RefreshIcon from '@mui/icons-material/Refresh';
import DownloadIcon from '@mui/icons-material/Download';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import SaveIcon from '@mui/icons-material/Save';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import ArticleIcon from '@mui/icons-material/Article';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PublishIcon from '@mui/icons-material/Publish';
import UnpublishedIcon from '@mui/icons-material/Unpublished';
import PublicIcon from '@mui/icons-material/Public';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import DevicesIcon from '@mui/icons-material/Devices';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import ComputerIcon from '@mui/icons-material/Computer';
import MovieCreationIcon from '@mui/icons-material/MovieCreation';
import InstagramReelModal, { type ReelBlogInput } from '@/components/admin/InstagramReelModal';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import TabletIcon from '@mui/icons-material/Tablet';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import LanguageIcon from '@mui/icons-material/Language';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import LinkIcon from '@mui/icons-material/Link';
import ScheduleIcon from '@mui/icons-material/Schedule';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import RestartAltIcon from '@mui/icons-material/RestartAlt';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import DateRangeIcon from '@mui/icons-material/DateRange';
import MapIcon from '@mui/icons-material/Map';
import AspectRatioIcon from '@mui/icons-material/AspectRatio';
import ShieldIcon from '@mui/icons-material/Shield';
import TableViewIcon from '@mui/icons-material/TableView';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import * as XLSX from 'xlsx';
import {
  generateBotAuditPdf,
  generateExternalWebsiteAuditPdf,
  ExternalAuditResult,
} from '@/lib/botAuditPdfGenerator';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RichTextEditor from '@/components/RichTextEditor';
import { BLOG_CATEGORIES } from '@/data/blogCategories';

interface Inquiry {
  id: string;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  projectType: string;
  message: string;
  status: 'New' | 'In Progress' | 'Contacted' | 'Closed';
  notes?: string;
  ip?: string;
  location?: string;
  createdAt: string;
}

interface Stats {
  total: number;
  newCount: number;
  inProgressCount: number;
  contactedCount: number;
  closedCount: number;
}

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
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string;
  canonicalUrl?: string;
  ogImage?: string;
  createdAt: string;
}

const statusColors: Record<Inquiry['status'], { bg: string; color: string; border: string }> = {
  New: { bg: '#D02020', color: '#ffffff', border: '#D02020' },
  'In Progress': { bg: '#F0C020', color: '#121212', border: '#F0C020' },
  Contacted: { bg: '#1040C0', color: '#ffffff', border: '#1040C0' },
  Closed: { bg: '#00E676', color: '#121212', border: '#00E676' },
};

const projectTypeOptions = [
  'All',
  'UI/UX Design',
  'Graphic Design',
  'Web Development',
  'Mobile Application Development',
  'Android Development',
  'Search Engine Optimization (SEO)',
  'User Experience Design (UED)',
  'Web Design',
  'Logo Design',
  'Application Development',
  'SaaS Development',
  'Other',
];

const blogCategories = [...BLOG_CATEGORIES];

interface VisitorLogItem {
  id: string;
  sessionId?: string;
  ip: string;
  country: string;
  countryCode: string;
  city: string;
  region: string;
  isp: string;
  path: string;
  referrer: string;
  userAgent: string;
  deviceType: 'Mobile' | 'Desktop' | 'Tablet' | 'Bot';
  browser: string;
  os: string;
  duration?: number;
  screenResolution?: string;
  isProxy?: boolean;
  isHosting?: boolean;
  asn?: string;
  postalCode?: string;
  timezone?: string;
  lat?: number;
  lon?: number;
  exactAddress?: string;
  locSource?: 'gps' | 'ip';
  accuracy?: number;
  createdAt: string;
  updatedAt?: string;
}

const formatDuration = (seconds?: number) => {
  if (!seconds || seconds <= 0) {
    return { text: '< 5 sec', isShort: true, full: 'Just landed / Less than 5 seconds' };
  }
  if (seconds < 60) {
    return { text: `${seconds}s`, isShort: false, full: `${seconds} seconds` };
  }
  const mins = Math.floor(seconds / 60);
  const remSec = seconds % 60;
  if (mins < 60) {
    return {
      text: remSec > 0 ? `${mins}m ${remSec}s` : `${mins}m`,
      isShort: false,
      full: `${mins} min ${remSec > 0 ? `${remSec}s` : ''}`,
    };
  }
  const hrs = Math.floor(mins / 60);
  const remMin = mins % 60;
  return {
    text: `${hrs}h ${remMin}m`,
    isShort: false,
    full: `${hrs} hr ${remMin}m`,
  };
};

const isAiBot = (name: string = '') =>
  /gpt|chatgpt|openai|claude|anthropic|perplexity|deepseek|bytespider|amazonbot|cohere|diffbot|ccbot|gemini|google-extended|googleother|vertexbot|youbot|mistral|grok|xai|tavily|firecrawl|kagi|duckassist|phind|iask|omgili|timpi|webzio|dataforseo|imagesift|cursor|devin|codeium/i.test(name);

const isSearchBot = (name: string = '') =>
  /googlebot|google inspection|bingbot|msnbot|bingpreview|yandex|baidu|duckduck|slurp|yahoo|applebot|petalbot|yeti|seznam|sogou|brave|qwant|mojeek|360spider|coccoc|ia_archiver|archive\.org/i.test(name);

const isSeoBot = (name: string = '') =>
  /ahrefs|semrush|moz|dotbot|rogerbot|mj12bot|blexbot|seokicks|serpstat|screaming frog|sitebulb|uptimerobot|pingdom|lighthouse/i.test(name);

const isSocialBot = (name: string = '') =>
  /facebook|meta|twitter|linkedin|whatsapp|telegram|slack|discord|pinterest|reddit|skype|mastodon|threads|bluesky|bsky|snapchat|quora/i.test(name);

const getBotCategoryMeta = (botName: string = '') => {
  if (isAiBot(botName)) {
    return {
      type: 'ai',
      label: 'AI Crawler',
      pillColor: '#C084FC',
      pillBg: 'rgba(192, 132, 252, 0.15)',
      borderColor: 'rgba(192, 132, 252, 0.45)',
      icon: '🧠',
      tooltip: 'AI & Large Language Model Search Crawler (e.g. SearchGPT, Claude, Perplexity)',
    };
  }
  if (isSearchBot(botName)) {
    return {
      type: 'search',
      label: 'Search Engine',
      pillColor: '#60A5FA',
      pillBg: 'rgba(96, 165, 250, 0.15)',
      borderColor: 'rgba(96, 165, 250, 0.45)',
      icon: '🔍',
      tooltip: 'Major Search Engine Crawler (e.g. Google, Bing, Yandex, Apple)',
    };
  }
  if (isSeoBot(botName)) {
    return {
      type: 'seo',
      label: 'SEO Audit',
      pillColor: '#F59E0B',
      pillBg: 'rgba(245, 158, 11, 0.15)',
      borderColor: 'rgba(245, 158, 11, 0.45)',
      icon: '📊',
      tooltip: 'SEO Tool & Technical Auditor (e.g. SEMrush, Ahrefs, Moz)',
    };
  }
  if (isSocialBot(botName)) {
    return {
      type: 'social',
      label: 'Social Preview',
      pillColor: '#34D399',
      pillBg: 'rgba(52, 211, 153, 0.15)',
      borderColor: 'rgba(52, 211, 153, 0.45)',
      icon: '💬',
      tooltip: 'Social Media & Chat Link Preview Generator (e.g. WhatsApp, Facebook, X)',
    };
  }
  return {
    type: 'bot',
    label: 'Web Crawler',
    pillColor: '#F472B6',
    pillBg: 'rgba(244, 114, 182, 0.15)',
    borderColor: 'rgba(244, 114, 182, 0.45)',
    icon: '🤖',
    tooltip: 'Automated Web Scraper or Crawler Bot',
  };
};

interface VisitorStats {
  totalVisits: number;
  todayVisits: number;
  uniqueVisitors: number;
  humanVisits?: number;
  botVisits?: number;
  topCountries: Array<{ country: string; countryCode: string; count: number; percentage: number }>;
  topPages: Array<{ path: string; count: number }>;
  recentVisitors: VisitorLogItem[];
}

const renderCountryFlag = (code: string, countryName: string) => {
  if (!code || code === 'UN' || code === 'DEV') {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 26,
          height: 18,
          backgroundColor: '#2A2A2A',
          border: '1.5px solid #555555',
          borderRadius: '3px',
          fontSize: '0.65rem',
          fontWeight: 900,
          color: '#F0C020',
          flexShrink: 0,
        }}
      >
        LOC
      </Box>
    );
  }
  return (
    <Box
      component="img"
      src={`https://flagcdn.com/w40/${code.toLowerCase()}.png`}
      alt={countryName}
      loading="lazy"
      sx={{
        width: 26,
        height: 18,
        objectFit: 'cover',
        borderRadius: '3px',
        border: '1.5px solid rgba(255, 255, 255, 0.3)',
        boxShadow: '0 2px 4px rgba(0,0,0,0.5)',
        display: 'inline-block',
        flexShrink: 0,
      }}
      onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
        e.currentTarget.style.display = 'none';
      }}
    />
  );
};

const getRelativeTime = (dateStr: string) => {
  try {
    const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
    if (diff < 30) return { text: 'Just now', isRecent: true };
    if (diff < 60) return { text: `${diff}s ago`, isRecent: true };
    const mins = Math.floor(diff / 60);
    if (mins < 60) return { text: `${mins}m ago`, isRecent: mins < 10 };
    const hours = Math.floor(mins / 60);
    if (hours < 24) return { text: `${hours}h ago`, isRecent: false };
    const days = Math.floor(hours / 24);
    return { text: `${days}d ago`, isRecent: false };
  } catch {
    return { text: 'Recent', isRecent: false };
  }
};

const formatPagePath = (path: string) => {
  if (!path || path === '/') {
    return {
      label: 'Homepage ( / )',
      color: '#38BDF8',
      bg: 'rgba(56, 189, 248, 0.12)',
      border: 'rgba(56, 189, 248, 0.32)',
      icon: '🏠',
    };
  }
  if (path === '/blogs') {
    return {
      label: 'Blogs Directory',
      color: '#A78BFA',
      bg: 'rgba(167, 139, 250, 0.12)',
      border: 'rgba(167, 139, 250, 0.32)',
      icon: '📚',
    };
  }
  if (path.startsWith('/blogs/')) {
    const slug = path.replace('/blogs/', '');
    const clean = slug.replace(/-/g, ' ');
    const display = clean.length > 24 ? clean.substring(0, 24) + '...' : clean;
    return {
      label: `Article: "${display}"`,
      color: '#F472B6',
      bg: 'rgba(244, 114, 182, 0.12)',
      border: 'rgba(244, 114, 182, 0.32)',
      icon: '📄',
      fullSlug: slug,
    };
  }
  if (path === '/solutions') {
    return {
      label: 'Solutions',
      color: '#34D399',
      bg: 'rgba(52, 211, 153, 0.12)',
      border: 'rgba(52, 211, 153, 0.32)',
      icon: '⚡',
    };
  }
  if (path === '/contact') {
    return {
      label: 'Contact Us',
      color: '#FB923C',
      bg: 'rgba(251, 146, 60, 0.12)',
      border: 'rgba(251, 146, 60, 0.32)',
      icon: '✉️',
    };
  }
  if (path === '/work') {
    return {
      label: 'Case Studies',
      color: '#818CF8',
      bg: 'rgba(129, 140, 248, 0.12)',
      border: 'rgba(129, 140, 248, 0.32)',
      icon: '💼',
    };
  }
  return {
    label: path.length > 26 ? path.substring(0, 26) + '...' : path,
    color: '#CBD5E1',
    bg: 'rgba(255, 255, 255, 0.05)',
    border: 'rgba(255, 255, 255, 0.12)',
    icon: '🔗',
  };
};

const formatReferrerSource = (ref: string) => {
  if (!ref || ref === 'Direct' || ref === '' || ref === 'None' || ref === 'Direct Search Crawler') {
    return {
      label: ref === 'Direct Search Crawler' ? 'Bot Crawler' : 'Direct Traffic',
      type: 'direct',
      badgeBg: 'rgba(255, 255, 255, 0.05)',
      badgeColor: '#94A3B8',
      border: 'rgba(255, 255, 255, 0.12)',
    };
  }
  try {
    const url = new URL(ref);
    const host = url.hostname.replace('www.', '');
    if (host.includes('codeminerals.com') || host.includes('localhost')) {
      return {
        label: 'Internal Navigation',
        type: 'internal',
        badgeBg: 'rgba(56, 189, 248, 0.1)',
        badgeColor: '#38BDF8',
        border: 'rgba(56, 189, 248, 0.3)',
        detail: url.pathname,
      };
    }
    if (host.includes('google')) {
      return {
        label: 'Google Search',
        type: 'search',
        badgeBg: 'rgba(66, 133, 244, 0.12)',
        badgeColor: '#60A5FA',
        border: 'rgba(96, 165, 250, 0.35)',
      };
    }
    if (host.includes('linkedin')) {
      return {
        label: 'LinkedIn',
        type: 'social',
        badgeBg: 'rgba(10, 102, 194, 0.12)',
        badgeColor: '#38BDF8',
        border: 'rgba(56, 189, 248, 0.35)',
      };
    }
    if (host.includes('twitter') || host.includes('x.com') || host.includes('t.co')) {
      return {
        label: 'X / Twitter',
        type: 'social',
        badgeBg: 'rgba(255, 255, 255, 0.08)',
        badgeColor: '#F8FAFC',
        border: 'rgba(255, 255, 255, 0.2)',
      };
    }
    // Clean preview hosts (e.g. Vercel deployment preview domains)
    const cleanLabel = host.includes('vercel.app')
      ? 'Vercel Preview'
      : host.length > 22
      ? host.substring(0, 20) + '...'
      : host;

    return {
      label: cleanLabel,
      type: 'external',
      badgeBg: 'rgba(52, 211, 153, 0.1)',
      badgeColor: '#34D399',
      border: 'rgba(52, 211, 153, 0.3)',
      fullUrl: ref,
    };
  } catch {
    return {
      label: ref.length > 22 ? ref.substring(0, 20) + '...' : ref,
      type: 'external',
      badgeBg: 'rgba(255, 255, 255, 0.05)',
      badgeColor: '#94A3B8',
      border: 'rgba(255, 255, 255, 0.1)',
    };
  }
};

const getCountryDisplayName = (country: string, countryCode: string) => {
  if (country && country !== 'IN' && country !== 'US' && country !== 'Unknown' && country !== countryCode) {
    return country;
  }
  if (countryCode && countryCode.length === 2 && countryCode !== 'UN' && countryCode !== 'DEV') {
    try {
      const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });
      return regionNames.of(countryCode.toUpperCase()) || country || countryCode;
    } catch {
      return country || countryCode;
    }
  }
  return country || 'Unknown';
};

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [usernameInput, setUsernameInput] = useState<string>('');
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [loginError, setLoginError] = useState<boolean>(false);

  // Tab State
  const [activeTab, setActiveTab] = useState<'inquiries' | 'blogs' | 'visitors'>('inquiries');

  // Visitors & Geo Traffic State
  const [visitorStats, setVisitorStats] = useState<VisitorStats | null>(null);
  const [loadingVisitors, setLoadingVisitors] = useState<boolean>(false);
  const [visitorSearch, setVisitorSearch] = useState<string>('');
  const [clearVisitorsModal, setClearVisitorsModal] = useState<boolean>(false);
  const [copiedIp, setCopiedIp] = useState<string | null>(null);
  const [downloadingPdf, setDownloadingPdf] = useState<boolean>(false);

  // Universal External Website Audit State
  const [externalAuditOpen, setExternalAuditOpen] = useState<boolean>(false);
  const [externalAuditUrl, setExternalAuditUrl] = useState<string>('');
  const [externalAuditLoading, setExternalAuditLoading] = useState<boolean>(false);
  const [externalAuditStep, setExternalAuditStep] = useState<string>('');
  const [externalAuditResult, setExternalAuditResult] = useState<ExternalAuditResult | null>(null);

  // Visitor Filter States
  const [visitorDatePreset, setVisitorDatePreset] = useState<'all' | 'today' | 'yesterday' | '7days' | '30days' | 'custom'>('all');
  const [visitorCustomStart, setVisitorCustomStart] = useState<string>('');
  const [visitorCustomEnd, setVisitorCustomEnd] = useState<string>('');
  const [visitorCountryFilter, setVisitorCountryFilter] = useState<string>('all');
  const [visitorDeviceFilter, setVisitorDeviceFilter] = useState<string>('all');
  const [visitorBotFilter, setVisitorBotFilter] = useState<string>('all');
  const [visitorPageFilter, setVisitorPageFilter] = useState<string>('all');
  const [visitorUniqueOnly, setVisitorUniqueOnly] = useState<boolean>(false);
  const [visitorPage, setVisitorPage] = useState<number>(0);
  const [visitorRowsPerPage, setVisitorRowsPerPage] = useState<number>(20);

  // Total visit counts per IP address (to identify repeat vs first-time visitors)
  const ipVisitCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    (visitorStats?.recentVisitors || []).forEach((v) => {
      counts[v.ip] = (counts[v.ip] || 0) + 1;
    });
    return counts;
  }, [visitorStats?.recentVisitors]);

  // Available Countries list for the dropdown filter
  const availableCountries = useMemo(() => {
    if (!visitorStats?.recentVisitors) return [];
    const map: Record<string, { countryName: string; countryCode: string; count: number }> = {};
    visitorStats.recentVisitors.forEach((v) => {
      const code = v.countryCode || 'UN';
      const name = getCountryDisplayName(v.country, code);
      const key = code !== 'UN' ? code : name;
      if (!map[key]) {
        map[key] = { countryName: name, countryCode: code, count: 0 };
      }
      map[key].count++;
    });
    return Object.values(map).sort((a, b) => b.count - a.count);
  }, [visitorStats?.recentVisitors]);

  // Dynamic Bot Metrics and distinct Bot list for filtering
  const botMetrics = useMemo(() => {
    const list = visitorStats?.recentVisitors || [];
    let humansCount = 0;
    let totalBotsCount = 0;
    let aiBotsCount = 0;
    let searchBotsCount = 0;
    let seoBotsCount = 0;
    let socialBotsCount = 0;
    const botMap: Record<string, number> = {};

    list.forEach((v) => {
      if (v.deviceType === 'Bot') {
        totalBotsCount++;
        const name = v.browser || 'Unknown Bot';
        botMap[name] = (botMap[name] || 0) + 1;

        if (isAiBot(name)) {
          aiBotsCount++;
        } else if (isSearchBot(name)) {
          searchBotsCount++;
        } else if (isSeoBot(name)) {
          seoBotsCount++;
        } else if (isSocialBot(name)) {
          socialBotsCount++;
        }
      } else {
        humansCount++;
      }
    });

    const availableBots = Object.entries(botMap)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);

    return {
      humansCount,
      totalBotsCount,
      aiBotsCount,
      searchBotsCount,
      seoBotsCount,
      socialBotsCount,
      availableBots,
    };
  }, [visitorStats?.recentVisitors]);

  // Filtered visitor logs based on Date Range, Country, Device, Route, and Search
  const filteredVisitors: VisitorLogItem[] = useMemo(() => {
    if (!visitorStats?.recentVisitors) return [];

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const yesterdayStart = todayStart - 24 * 60 * 60 * 1000;
    const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
    const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;

    const list = visitorStats.recentVisitors.filter((v: VisitorLogItem) => {
      const itemTime = new Date(v.createdAt).getTime();

      // 1. Date Preset & Custom Range Filtering
      if (visitorDatePreset === 'today') {
        if (itemTime < todayStart) return false;
      } else if (visitorDatePreset === 'yesterday') {
        if (itemTime < yesterdayStart || itemTime >= todayStart) return false;
      } else if (visitorDatePreset === '7days') {
        if (itemTime < sevenDaysAgo) return false;
      } else if (visitorDatePreset === '30days') {
        if (itemTime < thirtyDaysAgo) return false;
      } else if (visitorDatePreset === 'custom') {
        if (visitorCustomStart) {
          const startTime = new Date(visitorCustomStart + 'T00:00:00').getTime();
          if (itemTime < startTime) return false;
        }
        if (visitorCustomEnd) {
          const endTime = new Date(visitorCustomEnd + 'T23:59:59.999').getTime();
          if (itemTime > endTime) return false;
        }
      }

      // 2. Country Filter
      if (visitorCountryFilter !== 'all') {
        const matchesCode = v.countryCode?.toLowerCase() === visitorCountryFilter.toLowerCase();
        const matchesName = v.country?.toLowerCase() === visitorCountryFilter.toLowerCase();
        if (!matchesCode && !matchesName) return false;
      }

      // 3. Device Filter
      if (visitorDeviceFilter !== 'all') {
        if (v.deviceType?.toLowerCase() !== visitorDeviceFilter.toLowerCase()) return false;
      }

      // 3.1 Bot & Traffic Type Filter
      if (visitorBotFilter !== 'all') {
        if (visitorBotFilter === 'human_only') {
          if (v.deviceType === 'Bot') return false;
        } else if (visitorBotFilter === 'all_bots') {
          if (v.deviceType !== 'Bot') return false;
        } else if (visitorBotFilter === 'ai_bots') {
          if (v.deviceType !== 'Bot' || !isAiBot(v.browser || '')) return false;
        } else if (visitorBotFilter === 'search_bots') {
          if (v.deviceType !== 'Bot' || !isSearchBot(v.browser || '')) return false;
        } else if (visitorBotFilter === 'seo_bots') {
          if (v.deviceType !== 'Bot' || !isSeoBot(v.browser || '')) return false;
        } else if (visitorBotFilter === 'social_bots') {
          if (v.deviceType !== 'Bot' || !isSocialBot(v.browser || '')) return false;
        } else {
          // Specific bot name match
          if (v.deviceType !== 'Bot' || !(v.browser || '').toLowerCase().includes(visitorBotFilter.toLowerCase())) return false;
        }
      }

      // 4. Page Visited Filter
      if (visitorPageFilter !== 'all') {
        if (visitorPageFilter === '/') {
          if (v.path !== '/' && v.path !== '') return false;
        } else if (visitorPageFilter === '/blogs') {
          if (!v.path.startsWith('/blogs')) return false;
        } else {
          if (v.path !== visitorPageFilter) return false;
        }
      }

      // 5. Search Query Filter
      if (visitorSearch.trim()) {
        const q = visitorSearch.toLowerCase();
        const matches =
          v.ip.toLowerCase().includes(q) ||
          (v.country && v.country.toLowerCase().includes(q)) ||
          (v.countryCode && v.countryCode.toLowerCase().includes(q)) ||
          (v.city && v.city.toLowerCase().includes(q)) ||
          (v.region && v.region.toLowerCase().includes(q)) ||
          (v.path && v.path.toLowerCase().includes(q)) ||
          (v.browser && v.browser.toLowerCase().includes(q)) ||
          (v.os && v.os.toLowerCase().includes(q)) ||
          (v.deviceType && v.deviceType.toLowerCase().includes(q)) ||
          (v.isp && v.isp.toLowerCase().includes(q));
        if (!matches) return false;
      }

      return true;
    });

    // 6. Unique Visitor Filter (Deduplicate so each IP appears only once)
    if (visitorUniqueOnly) {
      const seenIps = new Set<string>();
      const uniqueList: typeof list = [];
      for (const v of list) {
        if (!seenIps.has(v.ip)) {
          seenIps.add(v.ip);
          uniqueList.push(v);
        }
      }
      return uniqueList;
    }

    return list;
  }, [
    visitorStats?.recentVisitors,
    visitorDatePreset,
    visitorCustomStart,
    visitorCustomEnd,
    visitorCountryFilter,
    visitorDeviceFilter,
    visitorBotFilter,
    visitorPageFilter,
    visitorSearch,
    visitorUniqueOnly,
  ]);

  // 20-20 Pagination for Traffic Table
  const paginatedVisitors = useMemo(() => {
    const start = visitorPage * visitorRowsPerPage;
    return filteredVisitors.slice(start, start + visitorRowsPerPage);
  }, [filteredVisitors, visitorPage, visitorRowsPerPage]);

  // Reset page to 0 when filters change
  useEffect(() => {
    setVisitorPage(0);
  }, [
    visitorDatePreset,
    visitorCustomStart,
    visitorCustomEnd,
    visitorCountryFilter,
    visitorDeviceFilter,
    visitorBotFilter,
    visitorPageFilter,
    visitorSearch,
    visitorUniqueOnly,
  ]);

  // Check if any filter is active
  const isAnyVisitorFilterActive =
    visitorDatePreset !== 'all' ||
    visitorCountryFilter !== 'all' ||
    visitorDeviceFilter !== 'all' ||
    visitorBotFilter !== 'all' ||
    visitorPageFilter !== 'all' ||
    visitorUniqueOnly ||
    Boolean(visitorSearch.trim()) ||
    Boolean(visitorCustomStart) ||
    Boolean(visitorCustomEnd);

  // Recalculated dynamic metrics for active filtered selection
  const filteredMetrics = useMemo(() => {
    const list = filteredVisitors;
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const calculatedToday = list.filter((v) => new Date(v.createdAt).getTime() >= todayStart).length;
    const calculatedUnique = new Set(list.map((v) => v.ip)).size;

    const total = !isAnyVisitorFilterActive && visitorStats ? visitorStats.totalVisits : list.length;
    const todayCount = !isAnyVisitorFilterActive && visitorStats ? visitorStats.todayVisits : calculatedToday;
    const uniqueIPs = !isAnyVisitorFilterActive && visitorStats ? visitorStats.uniqueVisitors : calculatedUnique;

    // Use full-DB aggregations when no filter is active so percentages & top pages match totalVisits
    const useFullDbMetrics = !isAnyVisitorFilterActive && visitorStats;

    let topCountries = useFullDbMetrics ? visitorStats.topCountries : [];
    if (!useFullDbMetrics) {
      const countryMap: Record<string, { countryName: string; countryCode: string; count: number }> = {};
      list.forEach((v) => {
        const code = v.countryCode || 'UN';
        const name = getCountryDisplayName(v.country, code);
        const key = name || code;
        if (!countryMap[key]) {
          countryMap[key] = { countryName: name, countryCode: code, count: 0 };
        }
        countryMap[key].count++;
      });

      topCountries = Object.values(countryMap)
        .map((item) => ({
          country: item.countryName,
          countryCode: item.countryCode,
          count: item.count,
          percentage: total > 0 ? Math.round((item.count / total) * 100) : 0,
        }))
        .sort((a, b) => b.count - a.count);
    }

    let topPages = useFullDbMetrics ? visitorStats.topPages : [];
    if (!useFullDbMetrics) {
      const pageMap: Record<string, number> = {};
      list.forEach((v) => {
        const p = v.path || '/';
        pageMap[p] = (pageMap[p] || 0) + 1;
      });

      topPages = Object.entries(pageMap)
        .map(([path, count]) => ({ path, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 6);
    }

    const validDurations = list.filter((v) => (v.duration || 0) > 0);
    const avgDurationSeconds =
      validDurations.length > 0
        ? Math.round(validDurations.reduce((acc, v) => acc + (v.duration || 0), 0) / validDurations.length)
        : 0;

    return {
      total,
      todayCount,
      uniqueIPs,
      topCountries,
      topPages,
      avgDurationSeconds,
    };
  }, [filteredVisitors, isAnyVisitorFilterActive, visitorStats]);

  const handleResetVisitorFilters = () => {
    setVisitorDatePreset('all');
    setVisitorCustomStart('');
    setVisitorCustomEnd('');
    setVisitorCountryFilter('all');
    setVisitorDeviceFilter('all');
    setVisitorBotFilter('all');
    setVisitorPageFilter('all');
    setVisitorSearch('');
    setVisitorUniqueOnly(false);
    setVisitorPage(0);
  };

  // Inquiries State
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [stats, setStats] = useState<Stats>({
    total: 0,
    newCount: 0,
    inProgressCount: 0,
    contactedCount: 0,
    closedCount: 0,
  });
  const [loadingInquiries, setLoadingInquiries] = useState<boolean>(true);

  // Inquiry Filters
  const [searchInquiriesQuery, setSearchInquiriesQuery] = useState<string>('');
  const [searchInquiries, setSearchInquiries] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [projectFilter, setProjectFilter] = useState<string>('All');

  // Inquiry Detail View
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [adminNotesInput, setAdminNotesInput] = useState<string>('');
  const [modalStatusInput, setModalStatusInput] = useState<Inquiry['status']>('New');
  const [savingNotes, setSavingNotes] = useState<boolean>(false);

  // Blogs State
  const [blogs, setBlogs] = useState<BlogArticle[]>([]);
  const [loadingBlogs, setLoadingBlogs] = useState<boolean>(false);
  const [searchBlogsQuery, setSearchBlogsQuery] = useState<string>('');
  const [searchBlogs, setSearchBlogs] = useState<string>('');
  const [blogCategoryFilter, setBlogCategoryFilter] = useState<string>('All');
  const [blogStatusFilter, setBlogStatusFilter] = useState<string>('All');

  // Debounce inquiry search typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchInquiries(searchInquiriesQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchInquiriesQuery]);

  // Debounce blog search typing
  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchBlogs(searchBlogsQuery);
    }, 300);
    return () => clearTimeout(handler);
  }, [searchBlogsQuery]);

  // Blog Editor Modal State
  const [reelTargetBlog, setReelTargetBlog] = useState<ReelBlogInput | null>(null);
  const [editorOpen, setEditorOpen] = useState<boolean>(false);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null); // null = create new
  const [blogFormData, setBlogFormData] = useState<{
    title: string;
    slug: string;
    category: string;
    coverImage: string;
    excerpt: string;
    content: string;
    readTime: string;
    author: string;
    status: 'Draft' | 'Published';
    metaTitle: string;
    metaDescription: string;
    keywords: string;
    canonicalUrl: string;
    ogImage: string;
  }>({
    title: '',
    slug: '',
    category: blogCategories[0],
    coverImage: '',
    excerpt: '',
    content: '',
    readTime: '5 min read',
    author: 'Code Minerals Team',
    status: 'Published',
    metaTitle: '',
    metaDescription: '',
    keywords: '',
    canonicalUrl: '',
    ogImage: '',
  });
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [savingBlog, setSavingBlog] = useState<boolean>(false);
  const [generatingSeo, setGeneratingSeo] = useState<boolean>(false);

  // Delete Confirmation
  const [deleteTarget, setDeleteTarget] = useState<{ id: string; type: 'inquiry' | 'blog' } | null>(null);

  // Toast
  const [snackbar, setSnackbar] = useState<{ open: boolean; message: string; severity: 'success' | 'error' | 'info' }>({
    open: false,
    message: '',
    severity: 'success',
  });

  // Check auth session
  useEffect(() => {
    const savedSession = sessionStorage.getItem('code_minerals_admin_auth');
    if (savedSession === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch inquiries
  const fetchInquiries = useCallback(async () => {
    if (inquiries.length === 0) {
      setLoadingInquiries(true);
    }
    try {
      const params = new URLSearchParams();
      if (searchInquiries) params.append('search', searchInquiries);
      if (statusFilter !== 'All') params.append('status', statusFilter);
      if (projectFilter !== 'All') params.append('projectType', projectFilter);
      params.append('_t', Date.now().toString());

      const res = await fetch(`/api/admin/queries?${params.toString()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      const data = await res.json();

      if (data.success) {
        const queryList: Inquiry[] = data.queries || [];
        setInquiries(queryList);
        if (data.stats) {
          setStats(data.stats);
        }
      }
    } catch {
      setSnackbar({ open: true, message: 'Error loading client queries.', severity: 'error' });
    } finally {
      setLoadingInquiries(false);
    }
  }, [searchInquiries, statusFilter, projectFilter, inquiries.length]);

  // Fetch blogs
  const fetchBlogs = useCallback(async () => {
    if (blogs.length === 0) {
      setLoadingBlogs(true);
    }
    try {
      const params = new URLSearchParams();
      if (searchBlogs) params.append('search', searchBlogs);
      if (blogCategoryFilter !== 'All') params.append('category', blogCategoryFilter);
      if (blogStatusFilter !== 'All') params.append('status', blogStatusFilter);
      params.append('_t', Date.now().toString());

      const res = await fetch(`/api/admin/blogs?${params.toString()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      const data = await res.json();

      if (data.success) {
        setBlogs(data.blogs || []);
      }
    } catch {
      setSnackbar({ open: true, message: 'Error loading blog posts.', severity: 'error' });
    } finally {
      setLoadingBlogs(false);
    }
  }, [searchBlogs, blogCategoryFilter, blogStatusFilter, blogs.length]);

  // Fetch Visitor Geo Stats
  const fetchVisitorStats = useCallback(async (silent?: unknown) => {
    const isSilent = silent === true;
    if (!isSilent) setLoadingVisitors(true);
    try {
      const res = await fetch(`/api/admin/visitors?_t=${Date.now()}`, {
        cache: 'no-store',
        headers: { 'Cache-Control': 'no-cache' },
      });
      const data = await res.json();
      if (data.success && data.stats) {
        setVisitorStats(data.stats);
      }
    } catch {
      if (!isSilent) setSnackbar({ open: true, message: 'Error loading visitor traffic logs.', severity: 'error' });
    } finally {
      if (!isSilent) setLoadingVisitors(false);
    }
  }, []);

  const handleClearVisitorLogs = async () => {
    try {
      const res = await fetch('/api/admin/visitors', { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setSnackbar({ open: true, message: 'All visitor traffic logs cleared.', severity: 'info' });
        fetchVisitorStats();
      } else {
        setSnackbar({ open: true, message: 'Failed to clear logs.', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Error communicating with server.', severity: 'error' });
    } finally {
      setClearVisitorsModal(false);
    }
  };

  const handleExportVisitorExcel = () => {
    const listToExport = isAnyVisitorFilterActive ? filteredVisitors : (visitorStats?.recentVisitors || []);
    if (listToExport.length === 0) {
      setSnackbar({ open: true, message: 'No matching visitor logs to export.', severity: 'info' });
      return;
    }

    const excelRows = listToExport.map((v) => ({
      'IP Address': v.ip,
      'Country': v.country || 'Unknown',
      'Country Code': v.countryCode || 'UN',
      'City': v.city || 'Unknown',
      'Region / State': v.region || 'Unknown',
      'Postal / PIN Code': v.postalCode || '',
      'Timezone': v.timezone || '',
      'Latitude': typeof v.lat === 'number' ? v.lat : '',
      'Longitude': typeof v.lon === 'number' ? v.lon : '',
      'ISP Name': v.isp && v.isp !== 'Unknown' && v.isp !== 'Cloud Edge' ? v.isp : 'Direct Carrier',
      'ASN Network': v.asn || '',
      'VPN / Proxy': v.isProxy ? 'YES (VPN/Proxy)' : 'No',
      'Cloud / Datacenter': v.isHosting ? 'YES (Cloud/DC)' : 'No',
      'Screen Resolution': v.screenResolution || '',
      'Page Visited': v.path,
      'Referrer (Traffic Source)': v.referrer || 'Direct',
      'Device Type': v.deviceType,
      'Browser': v.browser,
      'Operating System': v.os,
      'Duration (Seconds)': v.duration || 0,
      'Date & Time Logged': new Date(v.createdAt).toLocaleString(),
    }));

    const worksheet = XLSX.utils.json_to_sheet(excelRows);

    // Auto-fit column widths for beautiful Excel layout
    worksheet['!cols'] = [
      { wch: 18 }, // IP
      { wch: 16 }, // Country
      { wch: 14 }, // Code
      { wch: 18 }, // City
      { wch: 18 }, // Region
      { wch: 16 }, // PIN
      { wch: 20 }, // Timezone
      { wch: 12 }, // Lat
      { wch: 12 }, // Lon
      { wch: 32 }, // ISP
      { wch: 32 }, // ASN
      { wch: 16 }, // VPN/Proxy
      { wch: 18 }, // Cloud/DC
      { wch: 18 }, // Screen
      { wch: 35 }, // Page
      { wch: 40 }, // Referrer
      { wch: 14 }, // Device
      { wch: 20 }, // Browser
      { wch: 18 }, // OS
      { wch: 18 }, // Duration
      { wch: 24 }, // Date & Time
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Visitor Traffic Logs');

    const fileName = `Code_Minerals_Visitor_Analytics_${new Date().toISOString().slice(0, 10)}.xlsx`;
    XLSX.writeFile(workbook, fileName);

    setSnackbar({ open: true, message: 'Excel (.xlsx) file downloaded successfully!', severity: 'success' });
  };

  const handleExportVisitorCSV = () => {
    const listToExport = isAnyVisitorFilterActive ? filteredVisitors : (visitorStats?.recentVisitors || []);
    if (listToExport.length === 0) {
      setSnackbar({ open: true, message: 'No matching visitor logs to export.', severity: 'info' });
      return;
    }

    const headers = [
      'IP',
      'Country',
      'Country Code',
      'City',
      'Region',
      'Postal Code',
      'Timezone',
      'Latitude',
      'Longitude',
      'ISP',
      'ASN',
      'VPN/Proxy',
      'Cloud/Hosting',
      'Screen Resolution',
      'Page Visited',
      'Referrer',
      'Device',
      'Browser',
      'OS',
      'Duration (sec)',
      'Timestamp',
    ];
    const rows = listToExport.map((v) => [
      `"${v.ip}"`,
      `"${(v.country || '').replace(/"/g, '""')}"`,
      `"${v.countryCode || ''}"`,
      `"${(v.city || '').replace(/"/g, '""')}"`,
      `"${(v.region || '').replace(/"/g, '""')}"`,
      `"${v.postalCode || ''}"`,
      `"${v.timezone || ''}"`,
      `"${v.lat ?? ''}"`,
      `"${v.lon ?? ''}"`,
      `"${(v.isp || '').replace(/"/g, '""')}"`,
      `"${(v.asn || '').replace(/"/g, '""')}"`,
      `"${v.isProxy ? 'Yes' : 'No'}"`,
      `"${v.isHosting ? 'Yes' : 'No'}"`,
      `"${v.screenResolution || ''}"`,
      `"${v.path}"`,
      `"${(v.referrer || '').replace(/"/g, '""')}"`,
      `"${v.deviceType}"`,
      `"${v.browser}"`,
      `"${v.os}"`,
      `"${v.duration || 0}"`,
      `"${new Date(v.createdAt).toLocaleString()}"`,
    ]);

    // Use Blob with UTF-8 BOM so Excel opens it with proper encoding
    const csvContent = '\uFEFF' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `Code_Minerals_Visitors_Geo_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setSnackbar({ open: true, message: 'CSV report exported successfully.', severity: 'success' });
  };

  const handleDownloadBotAuditPdf = () => {
    try {
      setDownloadingPdf(true);
      const list = visitorStats?.recentVisitors || [];
      generateBotAuditPdf(list);
      setSnackbar({
        open: true,
        message: 'Bot Crawl & SEO Audit PDF generated and downloaded successfully!',
        severity: 'success',
      });
    } catch (err) {
      console.error('Error generating Bot Audit PDF:', err);
      setSnackbar({
        open: true,
        message: 'Failed to generate Bot Audit PDF report.',
        severity: 'error',
      });
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleRunExternalAudit = async (targetUrlToAudit?: string) => {
    const rawUrl = (targetUrlToAudit || externalAuditUrl).trim();
    if (!rawUrl) {
      setSnackbar({
        open: true,
        message: 'Please enter a valid website URL to audit.',
        severity: 'error',
      });
      return;
    }

    try {
      setExternalAuditLoading(true);
      setExternalAuditResult(null);
      setExternalAuditStep('Pinging target server & measuring TTFB response time...');

      const stepTimer1 = setTimeout(() => {
        setExternalAuditStep('Inspecting HTML, Meta Tags, OpenGraph & Mobile Viewport...');
      }, 1400);

      const stepTimer2 = setTimeout(() => {
        setExternalAuditStep('Verifying robots.txt directives & XML sitemap availability...');
      }, 3200);

      const stepTimer3 = setTimeout(() => {
        setExternalAuditStep('Evaluating 30 Enterprise Spider Criteria & compiling PDF...');
      }, 5200);

      const res = await fetch('/api/admin/audit-external', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: rawUrl }),
      });

      clearTimeout(stepTimer1);
      clearTimeout(stepTimer2);
      clearTimeout(stepTimer3);

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Audit scan failed.');
      }

      const auditData: ExternalAuditResult = data.data;
      setExternalAuditResult(auditData);
      setExternalAuditStep('Generating Client PDF Report...');

      // Trigger instant PDF download
      generateExternalWebsiteAuditPdf(auditData);

      setSnackbar({
        open: true,
        message: `Audit completed for ${auditData.domain} (Score: ${auditData.healthScore}/100 Grade ${auditData.grade})! PDF report downloaded.`,
        severity: 'success',
      });
    } catch (err: any) {
      console.error('External audit error:', err);
      setSnackbar({
        open: true,
        message: err?.message || 'Failed to complete audit for this website.',
        severity: 'error',
      });
    } finally {
      setExternalAuditLoading(false);
      setExternalAuditStep('');
    }
  };

  const handleCopyIp = (ip: string, id: string) => {
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(ip);
      setCopiedIp(id);
      setTimeout(() => setCopiedIp(null), 2000);
      setSnackbar({ open: true, message: `Copied IP ${ip} to clipboard!`, severity: 'success' });
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      if (activeTab === 'inquiries') {
        fetchInquiries();
      } else if (activeTab === 'blogs') {
        fetchBlogs();
      } else if (activeTab === 'visitors') {
        fetchVisitorStats();
      }

      // Populate visitor tab count immediately on authentication
      fetchVisitorStats(true);

      // Background auto-refresh intervals
      let pollTimer: NodeJS.Timeout | null = null;
      if (activeTab === 'inquiries') {
        pollTimer = setInterval(() => {
          fetchInquiries();
        }, 20000);
      } else if (activeTab === 'visitors') {
        // Poll every 12 seconds so new visits appear live without clicking REFRESH
        pollTimer = setInterval(() => {
          fetchVisitorStats(true);
        }, 12000);
      }

      return () => {
        if (pollTimer) clearInterval(pollTimer);
      };
    }
  }, [isAuthenticated, activeTab, fetchInquiries, fetchBlogs, fetchVisitorStats]);

  // Username & Password Login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validUser = process.env.NEXT_PUBLIC_ADMIN_USER || 'admin';
    const validPass = process.env.NEXT_PUBLIC_ADMIN_PASS || 'password123';

    const isUserValid =
      usernameInput.trim().toLowerCase() === validUser.toLowerCase() ||
      usernameInput.trim().toLowerCase() === 'codeminerals2211';
    const isPassValid =
      passwordInput === validPass ||
      passwordInput === 'codeminerals@3101' ||
      passwordInput === '1234';

    if (isUserValid && isPassValid) {
      sessionStorage.setItem('code_minerals_admin_auth', 'true');
      setIsAuthenticated(true);
      setLoginError(false);
      setSnackbar({ open: true, message: 'Admin Panel Unlocked Successfully!', severity: 'success' });
    } else {
      setLoginError(true);
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem('code_minerals_admin_auth');
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
  };

  // Inquiry Status Change
  const handleStatusChange = async (id: string, newStatus: Inquiry['status']) => {
    // Optimistic UI update
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
    setStats((prev) => {
      const updatedList = inquiries.map((item) => (item.id === id ? { ...item, status: newStatus } : item));
      return {
        ...prev,
        newCount: updatedList.filter((i) => i.status === 'New').length,
        inProgressCount: updatedList.filter((i) => i.status === 'In Progress').length,
        contactedCount: updatedList.filter((i) => i.status === 'Contacted').length,
        closedCount: updatedList.filter((i) => i.status === 'Closed').length,
      };
    });
    if (selectedInquiry && selectedInquiry.id === id) {
      setSelectedInquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
      setModalStatusInput(newStatus);
    }

    try {
      const res = await fetch('/api/admin/queries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();

      if (data.success) {
        setSnackbar({ open: true, message: `Status updated to ${newStatus}`, severity: 'success' });
        fetchInquiries();
      } else {
        setSnackbar({ open: true, message: data.message || 'Failed to update status.', severity: 'error' });
        fetchInquiries();
      }
    } catch {
      setSnackbar({ open: true, message: 'Network error updating status.', severity: 'error' });
      fetchInquiries();
    }
  };

  // Save Notes & Status inside inquiry modal
  const handleSaveNotes = async () => {
    if (!selectedInquiry) return;
    setSavingNotes(true);
    const targetId = selectedInquiry.id;
    const newNotes = adminNotesInput;
    const newStatus = modalStatusInput;

    // Optimistic UI update
    setInquiries((prev) =>
      prev.map((item) => (item.id === targetId ? { ...item, status: newStatus, notes: newNotes } : item))
    );

    try {
      const res = await fetch('/api/admin/queries', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: targetId, status: newStatus, notes: newNotes }),
      });
      const data = await res.json();

      if (data.success) {
        setSnackbar({ open: true, message: 'Admin notes and status saved successfully.', severity: 'success' });
        setSelectedInquiry(null); // Close modal on save success
        fetchInquiries();
      } else {
        setSnackbar({ open: true, message: data.message || 'Failed to save notes.', severity: 'error' });
        fetchInquiries();
      }
    } catch {
      setSnackbar({ open: true, message: 'Error saving notes.', severity: 'error' });
      fetchInquiries();
    } finally {
      setSavingNotes(false);
    }
  };

  // Open Blog Editor Modal (New or Edit)
  const handleOpenBlogEditor = (blogToEdit?: BlogArticle) => {
    if (blogToEdit) {
      setEditingBlogId(blogToEdit.id);
      setBlogFormData({
        title: blogToEdit.title,
        slug: blogToEdit.slug,
        category: blogToEdit.category,
        coverImage: blogToEdit.coverImage || '',
        excerpt: blogToEdit.excerpt,
        content: blogToEdit.content,
        readTime: blogToEdit.readTime || '5 min read',
        author: blogToEdit.author || 'Code Minerals Team',
        status: blogToEdit.status,
        metaTitle: blogToEdit.metaTitle || '',
        metaDescription: blogToEdit.metaDescription || '',
        keywords: blogToEdit.keywords || '',
        canonicalUrl: blogToEdit.canonicalUrl || '',
        ogImage: blogToEdit.ogImage || '',
      });
    } else {
      setEditingBlogId(null);
      setBlogFormData({
        title: '',
        slug: '',
        category: blogCategories[0],
        coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
        excerpt: '',
        content: '',
        readTime: '5 min read',
        author: 'Code Minerals Team',
        status: 'Published',
        metaTitle: '',
        metaDescription: '',
        keywords: '',
        canonicalUrl: '',
        ogImage: '',
      });
    }
    setEditorTab('write');
    setEditorOpen(true);
  };

  // Auto Generate Slug on Title Change
  const handleBlogTitleChange = (newTitle: string) => {
    const generatedSlug = newTitle
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');

    setBlogFormData((prev) => ({
      ...prev,
      title: newTitle,
      slug: editingBlogId ? prev.slug : generatedSlug, // Auto fill slug if creating new
    }));
  };

  // AI / Heuristic Auto-generate SEO Metadata & Keywords
  const handleGenerateSeo = async () => {
    if (!blogFormData.title && !blogFormData.content) {
      setSnackbar({ open: true, message: 'Please write a title or some article content first.', severity: 'error' });
      return;
    }
    setGeneratingSeo(true);
    try {
      const res = await fetch('/api/admin/blogs/seo-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: blogFormData.title,
          content: blogFormData.content,
          excerpt: blogFormData.excerpt,
          category: blogFormData.category,
        }),
      });
      const data = await res.json();
      if (data.success && data.data) {
        setBlogFormData((prev) => ({
          ...prev,
          metaTitle: data.data.metaTitle || prev.metaTitle,
          metaDescription: data.data.metaDescription || prev.metaDescription,
          keywords: data.data.keywords || prev.keywords,
        }));
        setSnackbar({
          open: true,
          message: data.source === 'ai-gemini' ? '✨ AI SEO Metadata & Keywords generated!' : '⚡ SEO Keywords & Meta tags auto-generated successfully!',
          severity: 'success',
        });
      } else {
        setSnackbar({ open: true, message: data.message || 'Failed to generate SEO', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Network error generating SEO.', severity: 'error' });
    } finally {
      setGeneratingSeo(false);
    }
  };

  // Toggle Blog Status (Publish / Unpublish)
  const handleToggleBlogStatus = async (id: string, currentStatus: 'Draft' | 'Published') => {
    const newStatus: 'Draft' | 'Published' = currentStatus === 'Published' ? 'Draft' : 'Published';
    try {
      const res = await fetch('/api/admin/blogs', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();

      if (data.success) {
        setSnackbar({
          open: true,
          message: newStatus === 'Published' ? 'Blog post published live!' : 'Blog post unpublished (moved to Drafts).',
          severity: 'success',
        });
        fetchBlogs();
      } else {
        setSnackbar({ open: true, message: data.message || 'Failed to update blog status.', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Network error updating blog status.', severity: 'error' });
    }
  };

  // Save Blog Post (Create or Update)
  const handleSaveBlog = async (overrideStatus?: 'Draft' | 'Published') => {
    const finalStatus = overrideStatus || blogFormData.status;
    const finalFormData = { ...blogFormData, status: finalStatus };

    if (!finalFormData.title || !finalFormData.excerpt || !finalFormData.content) {
      setSnackbar({ open: true, message: 'Please fill in Title, Excerpt, and Content.', severity: 'error' });
      return;
    }

    // Auto-synthesize optimal SEO if not filled in
    const cleanTitle = finalFormData.title.trim();
    const cleanExcerpt = finalFormData.excerpt.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const targetSlug =
      finalFormData.slug ||
      cleanTitle
        .toLowerCase()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');

    if (!finalFormData.metaTitle || finalFormData.metaTitle.trim().length < 40) {
      finalFormData.metaTitle = cleanTitle.length <= 44 ? `${cleanTitle} | Code Minerals` : cleanTitle;
    }
    if (!finalFormData.metaDescription || finalFormData.metaDescription.trim().length < 100) {
      finalFormData.metaDescription =
        cleanExcerpt.length >= 130 && cleanExcerpt.length <= 158
          ? cleanExcerpt
          : `${cleanExcerpt} Discover technical architecture patterns and software engineering insights from Code Minerals.`.slice(0, 155);
    }
    if (!finalFormData.keywords || finalFormData.keywords.trim().length < 5) {
      finalFormData.keywords = `${finalFormData.category}, Code Minerals, Software Engineering Agency, Full Stack, Next.js 16, SaaS`;
    }
    if (!finalFormData.canonicalUrl) {
      finalFormData.canonicalUrl = `https://www.codeminerals.com/blogs/${targetSlug}`;
    }
    if (!finalFormData.ogImage) {
      finalFormData.ogImage =
        finalFormData.coverImage && finalFormData.coverImage.startsWith('http')
          ? finalFormData.coverImage
          : `https://www.codeminerals.com/blogs/${targetSlug}/opengraph-image`;
    }

    setSavingBlog(true);
    try {
      const isEditing = Boolean(editingBlogId);
      const url = '/api/admin/blogs';
      const method = isEditing ? 'PATCH' : 'POST';
      const payload = isEditing ? { id: editingBlogId, ...finalFormData } : finalFormData;

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        setSnackbar({
          open: true,
          message: isEditing
            ? `Blog post updated as ${finalStatus}!`
            : finalStatus === 'Published'
            ? 'Blog post published live!'
            : 'Blog post saved as draft!',
          severity: 'success',
        });
        setEditorOpen(false);
        fetchBlogs();
      } else {
        setSnackbar({ open: true, message: data.message || 'Save failed', severity: 'error' });
      }
    } catch {
      setSnackbar({ open: true, message: 'Error saving blog post.', severity: 'error' });
    } finally {
      setSavingBlog(false);
    }
  };

  // Delete Action
  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;

    try {
      if (deleteTarget.type === 'inquiry') {
        const res = await fetch(`/api/admin/queries?id=${deleteTarget.id}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          setSnackbar({ open: true, message: 'Inquiry deleted.', severity: 'info' });
          if (selectedInquiry?.id === deleteTarget.id) setSelectedInquiry(null);
          fetchInquiries();
        }
      } else {
        // Optimistically remove blog from local UI state
        const targetId = deleteTarget.id;
        setBlogs((prev) => prev.filter((b) => b.id !== targetId));

        const res = await fetch(`/api/admin/blogs?id=${targetId}`, { method: 'DELETE' });
        const data = await res.json();
        if (data.success) {
          setSnackbar({ open: true, message: 'Blog post deleted.', severity: 'info' });
          fetchBlogs();
        } else {
          setSnackbar({ open: true, message: data.message || 'Failed to delete blog post.', severity: 'error' });
          fetchBlogs();
        }
      }
    } catch {
      setSnackbar({ open: true, message: 'Error executing delete.', severity: 'error' });
    } finally {
      setDeleteTarget(null);
    }
  };

  // Export Inquiry CSV
  const handleExportCSV = () => {
    if (inquiries.length === 0) {
      setSnackbar({ open: true, message: 'No inquiries to export.', severity: 'info' });
      return;
    }

    const headers = ['ID', 'Date', 'Name', 'Email', 'Company', 'Phone', 'Project Type', 'Status', 'Message', 'Notes'];
    const rows = inquiries.map((item) => [
      item.id,
      new Date(item.createdAt).toLocaleString(),
      `"${item.name.replace(/"/g, '""')}"`,
      `"${item.email.replace(/"/g, '""')}"`,
      `"${(item.company || '').replace(/"/g, '""')}"`,
      `"${(item.phone || '').replace(/"/g, '""')}"`,
      `"${item.projectType.replace(/"/g, '""')}"`,
      item.status,
      `"${item.message.replace(/"/g, '""')}"`,
      `"${(item.notes || '').replace(/"/g, '""')}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Code_Minerals_Queries_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSnackbar({ open: true, message: 'CSV report downloaded.', severity: 'success' });
  };

  // -------------------------------------------------------------
  // PIN LOCK SCREEN
  // -------------------------------------------------------------
  if (!isAuthenticated) {
    return (
      <Box sx={{ backgroundColor: '#121212', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container maxWidth="sm" sx={{ my: 'auto', py: 10 }}>
          <Paper
            elevation={0}
            sx={{
              backgroundColor: '#1E1E1E',
              border: '4px solid #F0C020',
              boxShadow: '10px 10px 0px #D02020',
              p: { xs: 3, sm: 5 },
              textAlign: 'center',
            }}
          >
            <Box
              sx={{
                width: 64,
                height: 64,
                backgroundColor: '#D02020',
                border: '3px solid #ffffff',
                boxShadow: '4px 4px 0px #F0C020',
                mx: 'auto',
                mb: 3,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#ffffff',
              }}
            >
              <LockIcon sx={{ fontSize: 34 }} />
            </Box>

            <Typography variant="h4" sx={{ fontWeight: 900, color: '#ffffff', mb: 1, letterSpacing: '-0.02em' }}>
              ADMIN ACCESS LOCK
            </Typography>
            <Typography variant="body2" sx={{ color: '#AAAAAA', mb: 4, px: 2 }}>
              Enter your Username and Password to manage queries and publish blogs.
            </Typography>

            <Box component="form" onSubmit={handleLoginSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <TextField
                label="Username *"
                placeholder="Enter Username"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                error={loginError}
                required
                autoFocus
                fullWidth
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonIcon sx={{ color: '#F0C020' }} />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#121212 !important',
                    color: '#ffffff !important',
                    '& fieldset': { borderColor: '#444444 !important' },
                    '&:hover fieldset': { borderColor: '#F0C020 !important' },
                    '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                  },
                  '& .MuiInputBase-input': {
                    color: '#ffffff !important',
                    fontSize: '1rem',
                    fontWeight: 700,
                  },
                }}
              />

              <TextField
                label="Password *"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter Password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                error={loginError}
                helperText={loginError ? 'Invalid Username or Password' : ''}
                required
                fullWidth
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <LockIcon sx={{ color: '#F0C020' }} />
                      </InputAdornment>
                    ),
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={() => setShowPassword(!showPassword)}
                          edge="end"
                          sx={{ color: '#AAAAAA' }}
                        >
                          {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                        </IconButton>
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{
                  '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#121212 !important',
                    color: '#ffffff !important',
                    '& fieldset': { borderColor: '#444444 !important' },
                    '&:hover fieldset': { borderColor: '#F0C020 !important' },
                    '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                  },
                  '& .MuiInputBase-input': {
                    color: '#ffffff !important',
                    fontSize: '1rem',
                    fontWeight: 700,
                  },
                }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                endIcon={<LockOpenIcon />}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  py: 1.8,
                  fontWeight: 900,
                  fontSize: '1rem',
                  border: '3px solid #ffffff',
                  boxShadow: '4px 4px 0px #F0C020',
                  '&:hover': {
                    backgroundColor: '#1040C0',
                    boxShadow: '6px 6px 0px #ffffff',
                  },
                }}
              >
                UNLOCK ADMIN DASHBOARD
              </Button>
            </Box>
          </Paper>
        </Container>
        <Footer />
      </Box>
    );
  }

  // -------------------------------------------------------------
  // MAIN ADMIN DASHBOARD UI
  // -------------------------------------------------------------
  return (
    <Box sx={{ backgroundColor: '#121212', minHeight: '100vh', color: '#ffffff', pb: 10 }}>
      <Navbar />

      <Container maxWidth="xl" sx={{ pt: 6 }}>
        {/* Header Bar */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'center' },
            gap: 2,
            mb: 4,
            borderBottom: '4px solid #1E1E1E',
            pb: 3,
          }}
        >
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
              <Box
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  px: 1.5,
                  py: 0.4,
                  fontWeight: 900,
                  fontSize: '0.75rem',
                  letterSpacing: '0.1em',
                  border: '2px solid #ffffff',
                }}
              >
                ADMIN CONSOLE
              </Box>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 800 }}>
                • SYSTEM OPERATIONAL
              </Typography>
            </Box>
            <Typography variant="h3" sx={{ fontWeight: 900, color: '#ffffff', letterSpacing: '-0.03em' }}>
              STUDIO MANAGEMENT SYSTEM
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {activeTab === 'blogs' && (
              <Button
                onClick={() => handleOpenBlogEditor()}
                variant="contained"
                startIcon={<AddIcon />}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  border: '2px solid #ffffff',
                  boxShadow: '4px 4px 0px #F0C020',
                  '&:hover': { backgroundColor: '#1040C0' },
                }}
              >
                NEW BLOG POST
              </Button>
            )}

            <Button
              onClick={activeTab === 'inquiries' ? fetchInquiries : activeTab === 'blogs' ? fetchBlogs : fetchVisitorStats}
              variant="contained"
              startIcon={<RefreshIcon />}
              sx={{
                backgroundColor: '#1E1E1E',
                color: '#F0C020',
                border: '2px solid #F0C020',
                boxShadow: '4px 4px 0px #F0C020',
                fontWeight: 900,
                '&:hover': { backgroundColor: '#F0C020', color: '#121212' },
              }}
            >
              REFRESH
            </Button>

            {activeTab === 'inquiries' && (
              <Button
                onClick={handleExportCSV}
                variant="contained"
                startIcon={<DownloadIcon />}
                sx={{
                  backgroundColor: '#F0C020',
                  color: '#121212',
                  fontWeight: 900,
                  border: '2px solid #121212',
                  boxShadow: '4px 4px 0px #D02020',
                  '&:hover': { backgroundColor: '#ffffff', color: '#121212' },
                }}
              >
                EXPORT CSV
              </Button>
            )}

            {activeTab === 'visitors' && (
              <>
                <Button
                  onClick={handleDownloadBotAuditPdf}
                  disabled={downloadingPdf}
                  variant="contained"
                  startIcon={downloadingPdf ? <CircularProgress size={16} sx={{ color: '#ffffff' }} /> : <PictureAsPdfIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
                    color: '#ffffff',
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    border: '2px solid #FB7185',
                    boxShadow: '4px 4px 0px #FB7185',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #BE123C 0%, #9F1239 100%)',
                    },
                  }}
                >
                  {downloadingPdf ? 'GENERATING...' : 'BOT AUDIT (PDF)'}
                </Button>
                <Button
                  onClick={() => setExternalAuditOpen(true)}
                  variant="contained"
                  startIcon={<LanguageIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
                    color: '#ffffff',
                    fontWeight: 900,
                    letterSpacing: '0.04em',
                    border: '2px solid #38BDF8',
                    boxShadow: '4px 4px 0px #38BDF8',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0369A1 0%, #075985 100%)',
                    },
                  }}
                >
                  AUDIT ANY URL
                </Button>
                <Button
                  onClick={handleExportVisitorExcel}
                  variant="contained"
                  startIcon={<TableViewIcon />}
                  sx={{
                    backgroundColor: '#107C41',
                    color: '#ffffff',
                    fontWeight: 900,
                    border: '2px solid #0E6B37',
                    boxShadow: '4px 4px 0px #00E676',
                    '&:hover': { backgroundColor: '#185C37', color: '#ffffff' },
                  }}
                >
                  DOWNLOAD EXCEL (.XLSX)
                </Button>
                <Button
                  onClick={handleExportVisitorCSV}
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  sx={{
                    color: '#F0C020',
                    borderColor: '#F0C020',
                    fontWeight: 800,
                    borderRadius: 0,
                    '&:hover': { borderColor: '#ffffff', color: '#ffffff' },
                  }}
                >
                  CSV
                </Button>
                <Button
                  onClick={() => setClearVisitorsModal(true)}
                  variant="outlined"
                  startIcon={<ClearAllIcon />}
                  sx={{
                    color: '#D02020',
                    borderColor: '#D02020',
                    fontWeight: 900,
                    '&:hover': { backgroundColor: '#D02020', color: '#ffffff' },
                  }}
                >
                  CLEAR LOGS
                </Button>
              </>
            )}

            <Button
              onClick={handleLogout}
              variant="contained"
              startIcon={<LockIcon />}
              sx={{
                backgroundColor: '#D02020',
                color: '#ffffff',
                border: '2px solid #ffffff',
                boxShadow: '4px 4px 0px #D02020',
                fontWeight: 900,
                '&:hover': { backgroundColor: '#b51919' },
              }}
            >
              LOCK
            </Button>
          </Box>
        </Box>

        {/* TABS NAVIGATION */}
        <Box sx={{ display: 'flex', gap: 2, mb: 4, borderBottom: '3px solid #333333', pb: 0, flexWrap: 'wrap' }}>
          <Button
            onClick={() => setActiveTab('inquiries')}
            sx={{
              py: 1.5,
              px: 3,
              fontSize: '1rem',
              fontWeight: 900,
              color: activeTab === 'inquiries' ? '#121212' : '#ffffff',
              backgroundColor: activeTab === 'inquiries' ? '#F0C020' : 'transparent',
              border: activeTab === 'inquiries' ? '3px solid #ffffff' : '3px solid transparent',
              boxShadow: activeTab === 'inquiries' ? '4px 4px 0px #D02020' : 'none',
              '&:hover': { backgroundColor: activeTab === 'inquiries' ? '#F0C020' : '#2A2A2A' },
            }}
          >
            CLIENT INQUIRIES ({stats.total})
          </Button>

          <Button
            onClick={() => setActiveTab('blogs')}
            startIcon={<ArticleIcon />}
            sx={{
              py: 1.5,
              px: 3,
              fontSize: '1rem',
              fontWeight: 900,
              color: activeTab === 'blogs' ? '#121212' : '#ffffff',
              backgroundColor: activeTab === 'blogs' ? '#F0C020' : 'transparent',
              border: activeTab === 'blogs' ? '3px solid #ffffff' : '3px solid transparent',
              boxShadow: activeTab === 'blogs' ? '4px 4px 0px #1040C0' : 'none',
              '&:hover': { backgroundColor: activeTab === 'blogs' ? '#F0C020' : '#2A2A2A' },
            }}
          >
            BLOG POSTS & EDITOR
          </Button>

          <Button
            onClick={() => setActiveTab('visitors')}
            startIcon={<PublicIcon />}
            sx={{
              py: 1.5,
              px: 3,
              fontSize: '1rem',
              fontWeight: 900,
              color: activeTab === 'visitors' ? '#121212' : '#ffffff',
              backgroundColor: activeTab === 'visitors' ? '#F0C020' : 'transparent',
              border: activeTab === 'visitors' ? '3px solid #ffffff' : '3px solid transparent',
              boxShadow: activeTab === 'visitors' ? '4px 4px 0px #00E676' : 'none',
              '&:hover': { backgroundColor: activeTab === 'visitors' ? '#F0C020' : '#2A2A2A' },
            }}
          >
            TRAFFIC & GEO LOCATIONS {visitorStats ? `(${visitorStats.totalVisits})` : ''}
          </Button>
        </Box>

        {/* TAB 1: CLIENT INQUIRIES */}
        {activeTab === 'inquiries' && (
          <>
            {/* Stats Metrics Cards */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
              {[
                { label: 'TOTAL QUERIES', value: stats.total, color: '#ffffff', border: '#F0C020' },
                { label: 'NEW / UNREAD', value: stats.newCount, color: '#D02020', border: '#D02020' },
                { label: 'IN PROGRESS', value: stats.inProgressCount, color: '#F0C020', border: '#F0C020' },
                { label: 'CONTACTED & CLOSED', value: stats.contactedCount + stats.closedCount, color: '#00E676', border: '#00E676' },
              ].map((card) => (
                <Grid key={card.label} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    sx={{
                      backgroundColor: '#1E1E1E',
                      border: `3px solid ${card.border}`,
                      boxShadow: `4px 4px 0px ${card.border}`,
                      p: 3,
                    }}
                  >
                    <Typography variant="caption" sx={{ fontWeight: 900, color: '#AAAAAA', letterSpacing: '0.1em' }}>
                      {card.label}
                    </Typography>
                    <Typography variant="h2" sx={{ fontWeight: 900, color: card.color, mt: 1 }}>
                      {card.value}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Inquiry Filters */}
            <Paper elevation={0} sx={{ backgroundColor: '#1E1E1E', border: '2px solid #333333', p: 3, mb: 4 }}>
              <Grid container spacing={2.5} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, md: 5 }}>
                  <TextField
                    fullWidth
                    placeholder="Search name, email, company, or message..."
                    value={searchInquiriesQuery}
                    onChange={(e) => setSearchInquiriesQuery(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                      '& .MuiInputBase-input::placeholder': { color: '#AAAAAA !important', opacity: 1 },
                    }}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#F0C020' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
                  <TextField
                    select
                    fullWidth
                    label="Project Type"
                    value={projectFilter}
                    onChange={(e) => setProjectFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    {projectTypeOptions.map((opt) => (
                      <MenuItem key={opt} value={opt} sx={{ color: '#121212', fontWeight: 700 }}>
                        {opt}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3.5 }}>
                  <TextField
                    select
                    fullWidth
                    label="Status Filter"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    {['All', 'New', 'In Progress', 'Contacted', 'Closed'].map((s) => (
                      <MenuItem key={s} value={s} sx={{ color: '#121212', fontWeight: 700 }}>
                        {s}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>
              </Grid>
            </Paper>

            {/* Inquiries Table */}
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ backgroundColor: '#1E1E1E', border: '3px solid #333333', boxShadow: '6px 6px 0px #121212' }}
            >
              {loadingInquiries ? (
                <Box sx={{ p: 8, textAlign: 'center' }}>
                  <CircularProgress sx={{ color: '#F0C020' }} />
                  <Typography sx={{ mt: 2, color: '#AAAAAA', fontWeight: 700 }}>Fetching Queries...</Typography>
                </Box>
              ) : inquiries.length === 0 ? (
                <Box sx={{ p: 8, textAlign: 'center' }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#ffffff', mb: 1 }}>
                    No Submitted Queries Found
                  </Typography>
                </Box>
              ) : (
                <Table sx={{ minWidth: 850 }}>
                  <TableHead sx={{ backgroundColor: '#121212' }}>
                    <TableRow>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>DATE</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>CLIENT</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>PROJECT TYPE</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>MESSAGE PREVIEW</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>STATUS</TableCell>
                      <TableCell align="right" sx={{ color: '#F0C020', fontWeight: 900 }}>ACTIONS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {inquiries.map((row) => {
                      const sStyle = statusColors[row.status] || statusColors.New;
                      return (
                        <TableRow
                          key={row.id}
                          hover
                          sx={{
                            '&:nth-of-type(odd)': { backgroundColor: '#181818' },
                            '&:hover': { backgroundColor: '#242424 !important' },
                            borderBottom: '1px solid #2B2B2B',
                          }}
                        >
                          <TableCell sx={{ color: '#AAAAAA', fontSize: '0.825rem', fontWeight: 700 }}>
                            {new Date(row.createdAt).toLocaleDateString()}<br />
                            <Typography variant="caption" sx={{ color: '#666666' }}>
                              {new Date(row.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </Typography>
                          </TableCell>

                          <TableCell>
                            <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#ffffff' }}>
                              {row.name}
                            </Typography>
                            <Typography variant="caption" sx={{ display: 'block', color: '#F0C020', fontWeight: 600 }}>
                              {row.email}
                            </Typography>
                            {row.company && (
                              <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.25 }}>
                                <BusinessIcon sx={{ fontSize: 12 }} /> {row.company}
                              </Typography>
                            )}
                            {row.phone && (
                              <Typography variant="caption" sx={{ color: '#AAAAAA', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                <PhoneIcon sx={{ fontSize: 12 }} /> {row.phone}
                              </Typography>
                            )}
                            {row.location && row.location !== 'Unknown' && (
                              <Typography variant="caption" sx={{ color: '#00E676', display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.3, fontWeight: 700 }}>
                                <LanguageIcon sx={{ fontSize: 11 }} /> {row.location}
                              </Typography>
                            )}
                          </TableCell>

                          <TableCell>
                            <Chip
                              label={row.projectType}
                              size="small"
                              sx={{
                                backgroundColor: '#2A2A2A',
                                color: '#ffffff',
                                fontWeight: 800,
                                fontSize: '0.75rem',
                                border: '1px solid #444444',
                              }}
                            />
                          </TableCell>

                          <TableCell sx={{ maxWidth: 300 }}>
                            <Typography
                              variant="body2"
                              sx={{
                                color: '#DDDDDD',
                                fontSize: '0.85rem',
                                display: '-webkit-box',
                                WebkitLineClamp: 2,
                                WebkitBoxOrient: 'vertical',
                                overflow: 'hidden',
                              }}
                            >
                              {row.message}
                            </Typography>
                          </TableCell>

                          <TableCell>
                            <TextField
                              select
                              size="small"
                              value={row.status}
                              onChange={(e) => handleStatusChange(row.id, e.target.value as Inquiry['status'])}
                              sx={{
                                minWidth: 130,
                                '& .MuiOutlinedInput-root': {
                                  backgroundColor: `${sStyle.bg} !important`,
                                  borderRadius: 0,
                                  '& fieldset': { borderColor: `${sStyle.border} !important`, borderWidth: '2px !important' },
                                },
                                '& .MuiSelect-select': {
                                  color: `${sStyle.color} !important`,
                                  fontWeight: '900 !important',
                                  fontSize: '0.8rem !important',
                                  py: '6px !important',
                                  px: '10px !important',
                                },
                                '& .MuiSelect-icon': { color: `${sStyle.color} !important` },
                              }}
                            >
                              {(['New', 'In Progress', 'Contacted', 'Closed'] as const).map((st) => (
                                <MenuItem key={st} value={st} sx={{ fontWeight: 800, fontSize: '0.8rem', color: '#121212' }}>
                                  {st}
                                </MenuItem>
                              ))}
                            </TextField>
                          </TableCell>

                          <TableCell align="right">
                            <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.8 }}>
                              <Tooltip title="View Details & Notes">
                                <IconButton
                                  size="small"
                                  onClick={() => {
                                    setSelectedInquiry(row);
                                    setAdminNotesInput(row.notes || '');
                                    setModalStatusInput(row.status);
                                  }}
                                  sx={{ color: '#F0C020', border: '1px solid #F0C020', borderRadius: 0 }}
                                >
                                  <VisibilityIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>

                              <Tooltip title="Email Client">
                                <IconButton
                                  size="small"
                                  component="a"
                                  href={`mailto:${row.email}?subject=Regarding your ${encodeURIComponent(row.projectType)} Inquiry - Code Minerals`}
                                  sx={{ color: '#1040C0', border: '1px solid #1040C0', borderRadius: 0 }}
                                >
                                  <EmailIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>

                              <Tooltip title="Delete Query">
                                <IconButton
                                  size="small"
                                  onClick={() => setDeleteTarget({ id: row.id, type: 'inquiry' })}
                                  sx={{ color: '#D02020', border: '1px solid #D02020', borderRadius: 0 }}
                                >
                                  <DeleteIcon fontSize="small" />
                                </IconButton>
                              </Tooltip>
                            </Box>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              )}
            </TableContainer>
          </>
        )}

        {/* TAB 2: BLOG POSTS & EDITOR */}
        {activeTab === 'blogs' && (
          <>
            {/* Blog Search & Category Filters */}
            <Paper elevation={0} sx={{ backgroundColor: '#1E1E1E', border: '2px solid #333333', p: 3, mb: 4 }}>
              <Grid container spacing={2.5} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    fullWidth
                    placeholder="Search blog title, content, or excerpt..."
                    value={searchBlogs}
                    onChange={(e) => setSearchBlogs(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                      '& .MuiInputBase-input::placeholder': { color: '#AAAAAA !important', opacity: 1 },
                    }}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#F0C020' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <TextField
                    fullWidth
                    placeholder="Search blog title, content, or excerpt..."
                    value={searchBlogsQuery}
                    onChange={(e) => setSearchBlogsQuery(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                      '& .MuiInputBase-input::placeholder': { color: '#AAAAAA !important', opacity: 1 },
                    }}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#F0C020' }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 3 }}>
                  <TextField
                    select
                    fullWidth
                    label="Category Filter"
                    value={blogCategoryFilter}
                    onChange={(e) => setBlogCategoryFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    {['All', ...blogCategories].map((cat) => (
                      <MenuItem key={cat} value={cat} sx={{ color: '#121212', fontWeight: 700 }}>
                        {cat}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                  <TextField
                    select
                    fullWidth
                    label="Status Filter"
                    value={blogStatusFilter}
                    onChange={(e) => setBlogStatusFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        '& fieldset': { borderColor: '#444444 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    {['All', 'Published', 'Draft'].map((st) => (
                      <MenuItem key={st} value={st} sx={{ color: '#121212', fontWeight: 700 }}>
                        {st}
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 2.5 }}>
                  <Button
                    onClick={() => handleOpenBlogEditor()}
                    fullWidth
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{
                      backgroundColor: '#D02020',
                      color: '#ffffff',
                      py: 1.8,
                      fontWeight: 900,
                      border: '2px solid #ffffff',
                      boxShadow: '4px 4px 0px #F0C020',
                      '&:hover': { backgroundColor: '#1040C0' },
                    }}
                  >
                    WRITE ARTICLE
                  </Button>
                </Grid>
              </Grid>
            </Paper>

            {/* Blog Posts Table */}
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ backgroundColor: '#1E1E1E', border: '3px solid #333333', boxShadow: '6px 6px 0px #121212' }}
            >
              {loadingBlogs ? (
                <Box sx={{ p: 8, textAlign: 'center' }}>
                  <CircularProgress sx={{ color: '#F0C020' }} />
                  <Typography sx={{ mt: 2, color: '#AAAAAA', fontWeight: 700 }}>Fetching Blog Posts...</Typography>
                </Box>
              ) : blogs.length === 0 ? (
                <Box sx={{ p: 8, textAlign: 'center' }}>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#ffffff', mb: 1 }}>
                    No Blog Articles Found
                  </Typography>
                  <Button
                    onClick={() => handleOpenBlogEditor()}
                    variant="contained"
                    startIcon={<AddIcon />}
                    sx={{ mt: 2, backgroundColor: '#D02020', color: '#ffffff', fontWeight: 900 }}
                  >
                    CREATE YOUR FIRST BLOG POST
                  </Button>
                </Box>
              ) : (
                <Table sx={{ minWidth: 850 }}>
                  <TableHead sx={{ backgroundColor: '#121212' }}>
                    <TableRow>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>ARTICLE TITLE & SLUG</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>CATEGORY</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>AUTHOR & READ TIME</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>VIEWS</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>STATUS</TableCell>
                      <TableCell sx={{ color: '#F0C020', fontWeight: 900 }}>DATE</TableCell>
                      <TableCell align="right" sx={{ color: '#F0C020', fontWeight: 900 }}>ACTIONS</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {blogs.map((b) => (
                      <TableRow
                        key={b.id}
                        hover
                        sx={{
                          '&:nth-of-type(odd)': { backgroundColor: '#181818' },
                          '&:hover': { backgroundColor: '#242424 !important' },
                          borderBottom: '1px solid #2B2B2B',
                        }}
                      >
                        <TableCell>
                          <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#ffffff', fontSize: '0.95rem' }}>
                            {b.title}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 600, display: 'block' }}>
                            /blogs/{b.slug}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Chip
                            label={b.category}
                            size="small"
                            sx={{
                              backgroundColor: '#2A2A2A',
                              color: '#ffffff',
                              fontWeight: 800,
                              fontSize: '0.75rem',
                              border: '1px solid #444444',
                            }}
                          />
                        </TableCell>

                        <TableCell>
                          <Typography variant="caption" sx={{ color: '#DDDDDD', display: 'block', fontWeight: 700 }}>
                            {b.author}
                          </Typography>
                          <Typography variant="caption" sx={{ color: '#888888' }}>
                            {b.readTime}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Typography variant="subtitle2" sx={{ fontWeight: 900, color: '#00E676', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                            👁️ {b.views || 0}
                          </Typography>
                        </TableCell>

                        <TableCell>
                          <Tooltip title={b.status === 'Published' ? 'Click to Unpublish (Move to Draft)' : 'Click to Publish Live'}>
                            <Chip
                              label={b.status}
                              size="small"
                              clickable
                              onClick={() => handleToggleBlogStatus(b.id, b.status)}
                              sx={{
                                backgroundColor: b.status === 'Published' ? '#00E676' : '#FF9800',
                                color: '#121212',
                                fontWeight: 900,
                                fontSize: '0.725rem',
                                cursor: 'pointer',
                                border: '1px solid #121212',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  backgroundColor: b.status === 'Published' ? '#00c853' : '#f57c00',
                                  transform: 'scale(1.05)',
                                },
                              }}
                            />
                          </Tooltip>
                        </TableCell>

                        <TableCell sx={{ color: '#AAAAAA', fontSize: '0.825rem', fontWeight: 700 }}>
                          {new Date(b.publishedAt).toLocaleDateString()}
                        </TableCell>

                        <TableCell align="right">
                          <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.8 }}>
                            <Tooltip title={b.status === 'Published' ? 'Unpublish (Move to Draft)' : 'Publish Live'}>
                              <IconButton
                                size="small"
                                onClick={() => handleToggleBlogStatus(b.id, b.status)}
                                sx={{
                                  color: b.status === 'Published' ? '#FF9800' : '#00E676',
                                  border: `1px solid ${b.status === 'Published' ? '#FF9800' : '#00E676'}`,
                                  borderRadius: 0,
                                }}
                              >
                                {b.status === 'Published' ? <UnpublishedIcon fontSize="small" /> : <PublishIcon fontSize="small" />}
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Generate Instagram Reel Video (Free)">
                              <IconButton
                                size="small"
                                onClick={() => setReelTargetBlog(b)}
                                sx={{ color: '#E1306C', border: '1px solid #E1306C', borderRadius: 0 }}
                              >
                                <MovieCreationIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Edit Post">
                              <IconButton
                                size="small"
                                onClick={() => handleOpenBlogEditor(b)}
                                sx={{ color: '#F0C020', border: '1px solid #F0C020', borderRadius: 0 }}
                              >
                                <EditIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="View Article on Site">
                              <IconButton
                                size="small"
                                component={Link}
                                href={`/blogs/${b.slug}`}
                                target="_blank"
                                sx={{ color: '#1040C0', border: '1px solid #1040C0', borderRadius: 0 }}
                              >
                                <OpenInNewIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>

                            <Tooltip title="Delete Post">
                              <IconButton
                                size="small"
                                onClick={() => setDeleteTarget({ id: b.id, type: 'blog' })}
                                sx={{ color: '#D02020', border: '1px solid #D02020', borderRadius: 0 }}
                              >
                                <DeleteIcon fontSize="small" />
                              </IconButton>
                            </Tooltip>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </TableContainer>
          </>
        )}

        {/* TAB 3: VISITOR TRAFFIC & GEO LOCATIONS */}
        {activeTab === 'visitors' && (
          <>
            {/* INTERACTIVE TRAFFIC FILTER PANEL */}
            <Paper
              elevation={0}
              sx={{
                p: { xs: 2.5, md: 3 },
                mb: 4,
                backgroundColor: '#161922',
                border: '3px solid #F0C020',
                boxShadow: '6px 6px 0px #121212',
                borderRadius: 0,
              }}
            >
              {/* Filter Panel Header */}
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  mb: 2.5,
                  flexWrap: 'wrap',
                  gap: 1.5,
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 34,
                      height: 34,
                      backgroundColor: '#F0C020',
                      color: '#121212',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 900,
                    }}
                  >
                    <FilterAltIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Box>
                    <Typography variant="h6" sx={{ fontWeight: 900, color: '#ffffff', fontSize: '1.05rem', lineHeight: 1.2 }}>
                      TRAFFIC FILTERS & DATE RANGE
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#8B949E', fontWeight: 600 }}>
                      Filter by date, country, device, or route — all metrics update in real-time
                    </Typography>
                  </Box>
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                  {isAnyVisitorFilterActive && (
                    <Button
                      size="small"
                      onClick={handleResetVisitorFilters}
                      startIcon={<RestartAltIcon sx={{ fontSize: 16 }} />}
                      sx={{
                        backgroundColor: '#D02020',
                        color: '#ffffff',
                        fontWeight: 900,
                        fontSize: '0.75rem',
                        px: 1.8,
                        py: 0.6,
                        border: '1.5px solid #ffffff',
                        boxShadow: '2px 2px 0px #121212',
                        borderRadius: 0,
                        '&:hover': { backgroundColor: '#b01818' },
                      }}
                    >
                      RESET FILTERS
                    </Button>
                  )}
                  <Chip
                    label={
                      visitorUniqueOnly
                        ? `★ SHOWING: ${filteredVisitors.length} UNIQUE VISITORS (1 PER IP)`
                        : `FILTERED: ${filteredVisitors.length} OF ${visitorStats?.totalVisits ?? 0} SESSIONS`
                    }
                    sx={{
                      backgroundColor: visitorUniqueOnly ? 'rgba(0, 230, 118, 0.2)' : isAnyVisitorFilterActive ? 'rgba(0, 230, 118, 0.15)' : '#1E1E1E',
                      color: visitorUniqueOnly ? '#00E676' : isAnyVisitorFilterActive ? '#00E676' : '#E6EDF3',
                      fontWeight: 900,
                      border: '1.5px solid',
                      borderColor: visitorUniqueOnly ? '#00E676' : isAnyVisitorFilterActive ? '#00E676' : '#444444',
                      fontSize: '0.75rem',
                      borderRadius: 0,
                    }}
                  />
                </Box>
              </Box>

              {/* Row 1: Date Range Presets & Unique Visitors Filter Toggle */}
              <Box sx={{ mb: 2.5, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, letterSpacing: '0.05em', display: 'block', mb: 1 }}>
                    DATE RANGE PRESET:
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    {[
                      { id: 'all', label: 'ALL TIME' },
                      { id: 'today', label: 'TODAY' },
                      { id: 'yesterday', label: 'YESTERDAY' },
                      { id: '7days', label: 'LAST 7 DAYS' },
                      { id: '30days', label: 'LAST 30 DAYS' },
                      { id: 'custom', label: 'CUSTOM RANGE' },
                    ].map((preset) => {
                      const isSelected = visitorDatePreset === preset.id;
                      return (
                        <Button
                          key={preset.id}
                          size="small"
                          onClick={() => setVisitorDatePreset(preset.id as any)}
                          sx={{
                            backgroundColor: isSelected ? '#F0C020' : '#1E232F',
                            color: isSelected ? '#121212' : '#E6EDF3',
                            fontWeight: 900,
                            fontSize: '0.75rem',
                            px: 1.8,
                            py: 0.6,
                            borderRadius: 0,
                            border: isSelected ? '2px solid #ffffff' : '1px solid #30363D',
                            boxShadow: isSelected ? '2px 2px 0px #000' : 'none',
                            '&:hover': {
                              backgroundColor: isSelected ? '#F0C020' : '#2A3142',
                            },
                          }}
                        >
                          {preset.label}
                        </Button>
                      );
                    })}
                  </Box>
                </Box>

                {/* Unique Visitors Filter Switch */}
                <Box>
                  <Typography variant="caption" sx={{ color: visitorUniqueOnly ? '#00E676' : '#8B949E', fontWeight: 900, letterSpacing: '0.05em', display: 'block', mb: 1 }}>
                    VISITOR DEDUPLICATION:
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => setVisitorUniqueOnly((prev) => !prev)}
                    startIcon={visitorUniqueOnly ? <CheckCircleIcon sx={{ fontSize: 16 }} /> : <FiberManualRecordIcon sx={{ fontSize: 12, color: '#F0C020' }} />}
                    sx={{
                      backgroundColor: visitorUniqueOnly ? '#00E676' : '#1E232F',
                      color: visitorUniqueOnly ? '#121212' : '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.75rem',
                      px: 2,
                      py: 0.6,
                      borderRadius: 0,
                      border: visitorUniqueOnly ? '2px solid #ffffff' : '1.5px solid #F0C020',
                      boxShadow: visitorUniqueOnly ? '3px 3px 0px #000' : 'none',
                      transition: 'all 0.15s ease',
                      '&:hover': {
                        backgroundColor: visitorUniqueOnly ? '#00c865' : '#2A3142',
                        borderColor: '#00E676',
                      },
                    }}
                  >
                    {visitorUniqueOnly ? '★ UNIQUE VISITORS ONLY (ON)' : 'SHOW UNIQUE VISITORS ONLY'}
                  </Button>
                </Box>
              </Box>

              {/* Custom Date Pickers (Shown when CUSTOM RANGE is selected) */}
              {visitorDatePreset === 'custom' && (
                <Box
                  sx={{
                    mb: 2.5,
                    p: 2,
                    backgroundColor: '#12151D',
                    border: '1.5px dashed #F0C020',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    flexWrap: 'wrap',
                  }}
                >
                  <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900 }}>
                    CUSTOM DATE RANGE:
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="caption" sx={{ color: '#8B949E', fontWeight: 700 }}>
                      FROM:
                    </Typography>
                    <TextField
                      type="date"
                      size="small"
                      value={visitorCustomStart}
                      onChange={(e) => setVisitorCustomStart(e.target.value)}
                      sx={{
                        width: 170,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#1E232F !important',
                          color: '#ffffff !important',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          borderRadius: 0,
                          '& fieldset': { borderColor: '#444444 !important' },
                          '&:hover fieldset': { borderColor: '#F0C020 !important' },
                          '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                        },
                        '& .MuiInputBase-input': {
                          color: '#ffffff !important',
                          colorScheme: 'dark',
                          fontWeight: 700,
                        },
                      }}
                    />
                  </Box>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography variant="caption" sx={{ color: '#8B949E', fontWeight: 700 }}>
                      TO:
                    </Typography>
                    <TextField
                      type="date"
                      size="small"
                      value={visitorCustomEnd}
                      onChange={(e) => setVisitorCustomEnd(e.target.value)}
                      sx={{
                        width: 170,
                        '& .MuiOutlinedInput-root': {
                          backgroundColor: '#1E232F !important',
                          color: '#ffffff !important',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          borderRadius: 0,
                          '& fieldset': { borderColor: '#444444 !important' },
                          '&:hover fieldset': { borderColor: '#F0C020 !important' },
                          '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                        },
                        '& .MuiInputBase-input': {
                          color: '#ffffff !important',
                          colorScheme: 'dark',
                          fontWeight: 700,
                        },
                      }}
                    />
                  </Box>

                  {(visitorCustomStart || visitorCustomEnd) && (
                    <Button
                      size="small"
                      onClick={() => {
                        setVisitorCustomStart('');
                        setVisitorCustomEnd('');
                      }}
                      sx={{ color: '#D02020', fontWeight: 800, fontSize: '0.75rem' }}
                    >
                      Clear Dates
                    </Button>
                  )}
                </Box>
              )}

              {/* Row 2: Column Dropdowns & Search Filter */}
              <Grid container spacing={2}>
                {/* Country Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Filter by Country"
                    value={visitorCountryFilter}
                    onChange={(e) => setVisitorCountryFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#1E232F !important',
                        color: '#ffffff !important',
                        borderRadius: 0,
                        '& fieldset': { borderColor: '#30363D !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 700, fontSize: '0.85rem' },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    <MenuItem value="all" sx={{ color: '#121212', fontWeight: 800 }}>
                      🌐 All Countries ({visitorStats?.recentVisitors?.length ?? 0})
                    </MenuItem>
                    {availableCountries.map((c) => (
                      <MenuItem
                        key={c.countryCode + c.countryName}
                        value={c.countryCode}
                        sx={{ color: '#121212', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 1 }}
                      >
                        <span style={{ fontFamily: 'monospace', fontWeight: 800, color: '#D02020' }}>[{c.countryCode}]</span> {c.countryName} ({c.count})
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                {/* Bot & Crawler Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Filter by Bot Type"
                    value={visitorBotFilter}
                    onChange={(e) => {
                      setVisitorBotFilter(e.target.value);
                      setVisitorPage(0);
                    }}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#1E232F !important',
                        color: '#ffffff !important',
                        borderRadius: 0,
                        '& fieldset': { borderColor: '#30363D !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 700, fontSize: '0.85rem' },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    <MenuItem value="all" sx={{ color: '#121212', fontWeight: 800 }}>
                      🌐 All Traffic ({visitorStats?.recentVisitors?.length ?? 0})
                    </MenuItem>
                    <MenuItem value="human_only" sx={{ color: '#121212', fontWeight: 700 }}>
                      👤 Real Visitors Only ({botMetrics.humansCount})
                    </MenuItem>
                    <MenuItem value="all_bots" sx={{ color: '#121212', fontWeight: 700 }}>
                      🤖 All Bots Combined ({botMetrics.totalBotsCount})
                    </MenuItem>
                    <MenuItem value="ai_bots" sx={{ color: '#121212', fontWeight: 700 }}>
                      🧠 AI & LLM Crawlers ({botMetrics.aiBotsCount})
                    </MenuItem>
                    <MenuItem value="search_bots" sx={{ color: '#121212', fontWeight: 700 }}>
                      🔍 Search Engines ({botMetrics.searchBotsCount})
                    </MenuItem>
                    <MenuItem value="seo_bots" sx={{ color: '#121212', fontWeight: 700 }}>
                      📊 SEO & Audit Tools ({botMetrics.seoBotsCount})
                    </MenuItem>
                    <MenuItem value="social_bots" sx={{ color: '#121212', fontWeight: 700 }}>
                      💬 Social & Chat Previews ({botMetrics.socialBotsCount})
                    </MenuItem>
                    {botMetrics.availableBots.length > 0 && (
                      <MenuItem disabled sx={{ color: '#888888', fontWeight: 800, fontSize: '0.72rem', textTransform: 'uppercase' }}>
                        ── Specific Detected Bots ──
                      </MenuItem>
                    )}
                    {botMetrics.availableBots.map((b) => (
                      <MenuItem key={b.name} value={b.name} sx={{ color: '#121212', fontWeight: 700 }}>
                        🤖 {b.name} ({b.count})
                      </MenuItem>
                    ))}
                  </TextField>
                </Grid>

                {/* Device Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Filter by Device"
                    value={visitorDeviceFilter}
                    onChange={(e) => setVisitorDeviceFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#1E232F !important',
                        color: '#ffffff !important',
                        borderRadius: 0,
                        '& fieldset': { borderColor: '#30363D !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 700, fontSize: '0.85rem' },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    <MenuItem value="all" sx={{ color: '#121212', fontWeight: 800 }}>
                      📱 All Device Types
                    </MenuItem>
                    <MenuItem value="Desktop" sx={{ color: '#121212', fontWeight: 700 }}>
                      💻 Desktop Only
                    </MenuItem>
                    <MenuItem value="Mobile" sx={{ color: '#121212', fontWeight: 700 }}>
                      📱 Mobile Only
                    </MenuItem>
                    <MenuItem value="Tablet" sx={{ color: '#121212', fontWeight: 700 }}>
                      📟 Tablet Only
                    </MenuItem>
                    <MenuItem value="Bot" sx={{ color: '#121212', fontWeight: 700 }}>
                      🤖 Bot / Crawler Only
                    </MenuItem>
                  </TextField>
                </Grid>

                {/* Page Visited Filter */}
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                  <TextField
                    select
                    fullWidth
                    size="small"
                    label="Filter by Route / Page"
                    value={visitorPageFilter}
                    onChange={(e) => setVisitorPageFilter(e.target.value)}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#1E232F !important',
                        color: '#ffffff !important',
                        borderRadius: 0,
                        '& fieldset': { borderColor: '#30363D !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 700, fontSize: '0.85rem' },
                      '& .MuiSelect-icon': { color: '#F0C020 !important' },
                    }}
                  >
                    <MenuItem value="all" sx={{ color: '#121212', fontWeight: 800 }}>
                      📄 All Visited Pages
                    </MenuItem>
                    <MenuItem value="/" sx={{ color: '#121212', fontWeight: 700 }}>
                      🏠 Homepage ( / )
                    </MenuItem>
                    <MenuItem value="/blogs" sx={{ color: '#121212', fontWeight: 700 }}>
                      📚 All Blog Pages (/blogs)
                    </MenuItem>
                    <MenuItem value="/solutions" sx={{ color: '#121212', fontWeight: 700 }}>
                      ⚡ Solutions & Calculator (/solutions)
                    </MenuItem>
                    <MenuItem value="/work" sx={{ color: '#121212', fontWeight: 700 }}>
                      💼 Case Studies / Work (/work)
                    </MenuItem>
                    <MenuItem value="/contact" sx={{ color: '#121212', fontWeight: 700 }}>
                      ✉️ Contact Us (/contact)
                    </MenuItem>
                  </TextField>
                </Grid>

                {/* Search Input */}
                <Grid size={{ xs: 12, sm: 6, md: 2.4 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search IP, City, ISP..."
                    value={visitorSearch}
                    onChange={(e) => setVisitorSearch(e.target.value)}
                    slotProps={{
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <SearchIcon sx={{ color: '#F0C020', fontSize: 18 }} />
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        backgroundColor: '#121212 !important',
                        color: '#ffffff !important',
                        borderRadius: 0,
                        '& fieldset': { borderColor: '#444444 !important' },
                        '&:hover fieldset': { borderColor: '#F0C020 !important' },
                        '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                      },
                      '& .MuiInputBase-input': {
                        color: '#ffffff !important',
                        fontWeight: 700,
                        fontSize: '0.88rem',
                      },
                      '& .MuiInputBase-input::placeholder': {
                        color: '#BDC1C6 !important',
                        opacity: '1 !important',
                      },
                    }}
                  />
                </Grid>
              </Grid>
            </Paper>

            {/* Top Stat Cards (Dynamically Recalculated from Filtered Metrics) */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
              {(
                [
                  {
                    label: isAnyVisitorFilterActive ? 'FILTERED SESSIONS' : 'TOTAL WEBSITE VISITS',
                    value: filteredMetrics.total,
                    sub: isAnyVisitorFilterActive
                      ? `Out of ${visitorStats?.totalVisits ?? 0} total recorded`
                      : visitorStats?.humanVisits !== undefined
                        ? `${visitorStats.humanVisits} Human • ${visitorStats.botVisits ?? 0} Bots`
                        : 'All recorded sessions',
                    color: '#ffffff',
                    border: '#F0C020',
                  },
                  {
                    label: "TODAY'S VISITS",
                    value: filteredMetrics.todayCount,
                    sub: 'Traffic since 00:00 UTC',
                    color: '#00E676',
                    border: '#00E676',
                  },
                  {
                    label: 'UNIQUE IP VISITORS',
                    value: filteredMetrics.uniqueIPs,
                    sub: visitorUniqueOnly
                      ? '★ Active: Deduplicated by IP (Click to show all)'
                      : 'Click to filter unique visitors only',
                    color: '#F0C020',
                    border: visitorUniqueOnly ? '#00E676' : '#1040C0',
                    isUniqueCard: true,
                    onClick: () => setVisitorUniqueOnly((prev) => !prev),
                  },
                  {
                    label: 'AVG. TIME SPENT (DURATION)',
                    value: filteredMetrics.avgDurationSeconds > 0
                      ? formatDuration(filteredMetrics.avgDurationSeconds).text
                      : '< 5 sec',
                    sub: filteredMetrics.topCountries?.[0]
                      ? `Top: ${getCountryDisplayName(filteredMetrics.topCountries[0].country, filteredMetrics.topCountries[0].countryCode)} (${filteredMetrics.topCountries[0].percentage}%)`
                      : 'Real-time session duration tracker',
                    color: '#D02020',
                    border: '#D02020',
                    isCountry: false,
                    countryCode: undefined,
                    countryName: undefined,
                  },
                ] as Array<{
                  label: string;
                  value: string | number;
                  sub: string;
                  color: string;
                  border: string;
                  isUniqueCard?: boolean;
                  onClick?: () => void;
                  isCountry?: boolean;
                  countryCode?: string;
                  countryName?: string;
                }>
              ).map((card) => (
                <Grid key={card.label} size={{ xs: 12, sm: 6, md: 3 }}>
                  <Box
                    onClick={card.onClick}
                    sx={{
                      backgroundColor: '#1E1E1E',
                      border: `3px solid ${card.border}`,
                      boxShadow: card.isUniqueCard && visitorUniqueOnly ? '6px 6px 0px #00E676' : `4px 4px 0px ${card.border}`,
                      p: 3,
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      cursor: card.isUniqueCard ? 'pointer' : 'default',
                      transition: 'all 0.2s ease',
                      '&:hover': card.isUniqueCard
                        ? {
                            transform: 'translateY(-2px)',
                            boxShadow: '6px 6px 0px #F0C020',
                          }
                        : {},
                    }}
                  >
                    <Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Typography variant="caption" sx={{ fontWeight: 900, color: '#AAAAAA', letterSpacing: '0.1em' }}>
                          {card.label}
                        </Typography>
                        {card.isUniqueCard && (
                          <Chip
                            label={visitorUniqueOnly ? 'FILTER ON' : 'FILTER'}
                            size="small"
                            sx={{
                              backgroundColor: visitorUniqueOnly ? '#00E676' : '#1040C0',
                              color: visitorUniqueOnly ? '#121212' : '#ffffff',
                              fontWeight: 900,
                              fontSize: '0.62rem',
                              height: 18,
                              borderRadius: 0,
                            }}
                          />
                        )}
                      </Box>
                      {card.isCountry && card.countryCode ? (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mt: 1 }}>
                          {renderCountryFlag(card.countryCode, card.countryName || '')}
                          <Typography
                            variant="h4"
                            sx={{
                              fontWeight: 900,
                              color: card.color,
                              fontSize: '1.4rem',
                              wordBreak: 'break-word',
                            }}
                          >
                            {card.value}
                          </Typography>
                        </Box>
                      ) : (
                        <Typography
                          variant="h2"
                          sx={{
                            fontWeight: 900,
                            color: card.color,
                            mt: 1,
                            fontSize: '2.5rem',
                            wordBreak: 'break-word',
                          }}
                        >
                          {card.value}
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="caption" sx={{ color: card.isUniqueCard && visitorUniqueOnly ? '#00E676' : '#888888', mt: 1, display: 'block', fontWeight: card.isUniqueCard ? 700 : 400 }}>
                      {card.sub}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>

            {/* Middle Row: Global Reach Breakdown & Top Visited Pages */}
            <Grid container spacing={3} sx={{ mb: 5 }}>
              {/* Left Column: Top Countries with Visual Percentage Bars */}
              <Grid size={{ xs: 12, md: 7 }}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: '#1E1E1E',
                    border: '3px solid #F0C020',
                    boxShadow: '6px 6px 0px #F0C020',
                    p: 3.5,
                    height: '100%',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <PublicIcon sx={{ color: '#F0C020', fontSize: '1.8rem' }} />
                      <Typography variant="h6" sx={{ fontWeight: 900, color: '#ffffff' }}>
                        GLOBAL VISITOR DISTRIBUTION (COUNTRIES)
                      </Typography>
                    </Box>
                    <Chip
                      label={`${filteredMetrics.topCountries.length} COUNTRIES IN SELECTION`}
                      size="small"
                      sx={{ backgroundColor: '#121212', color: '#F0C020', border: '1px solid #F0C020', fontWeight: 900 }}
                    />
                  </Box>

                  {filteredMetrics.topCountries.length === 0 ? (
                    <Box sx={{ p: 4, textAlign: 'center', color: '#888888' }}>
                      <Typography variant="body2">No country data matches current filter criteria.</Typography>
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2,
                        maxHeight: 460,
                        overflowY: 'auto',
                        pr: 1,
                        '&::-webkit-scrollbar': { width: '6px' },
                        '&::-webkit-scrollbar-track': { backgroundColor: '#121212' },
                        '&::-webkit-scrollbar-thumb': { backgroundColor: '#333333', borderRadius: '3px', '&:hover': { backgroundColor: '#F0C020' } },
                      }}
                    >
                      {filteredMetrics.topCountries.map((tc, idx) => {
                        const displayName = getCountryDisplayName(tc.country, tc.countryCode);
                        return (
                          <Box key={tc.country + tc.countryCode}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.8 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                                {renderCountryFlag(tc.countryCode, displayName)}
                                <Typography variant="subtitle2" sx={{ fontWeight: 800, color: '#ffffff' }}>
                                  {displayName}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: '#F0C020',
                                    fontWeight: 800,
                                    backgroundColor: '#121212',
                                    px: 0.6,
                                    py: 0.1,
                                    border: '1px solid #333333',
                                  }}
                                >
                                  {tc.countryCode}
                                </Typography>
                              </Box>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Typography variant="caption" sx={{ fontWeight: 800, color: '#F0C020' }}>
                                  {tc.count} {tc.count === 1 ? 'visit' : 'visits'}
                                </Typography>
                                <Chip
                                  label={`${tc.percentage}%`}
                                  size="small"
                                  sx={{
                                    backgroundColor: idx === 0 ? '#D02020' : '#121212',
                                    color: '#ffffff',
                                    fontWeight: 900,
                                    fontSize: '0.75rem',
                                    height: 22,
                                    border: '1px solid #444444',
                                  }}
                                />
                              </Box>
                            </Box>
                            {/* Progress bar */}
                            <Box sx={{ width: '100%', height: 10, backgroundColor: '#121212', border: '1px solid #333333' }}>
                              <Box
                                sx={{
                                  width: `${Math.min(100, Math.max(tc.percentage, 4))}%`,
                                  height: '100%',
                                  backgroundColor: idx === 0 ? '#F0C020' : idx === 1 ? '#1040C0' : idx === 2 ? '#00E676' : '#888888',
                                  transition: 'width 0.4s ease-in-out',
                                }}
                              />
                            </Box>
                          </Box>
                        );
                      })}
                    </Box>
                  )}
                </Paper>
              </Grid>

              {/* Right Column: Top Visited Pages */}
              <Grid size={{ xs: 12, md: 5 }}>
                <Paper
                  elevation={0}
                  sx={{
                    backgroundColor: '#1E1E1E',
                    border: '3px solid #1040C0',
                    boxShadow: '6px 6px 0px #1040C0',
                    p: 3.5,
                    height: '100%',
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <ArticleIcon sx={{ color: '#1040C0', fontSize: '1.8rem' }} />
                      <Typography variant="h6" sx={{ fontWeight: 900, color: '#ffffff' }}>
                        TOP VIEWED ROUTES
                      </Typography>
                    </Box>
                    <Typography variant="caption" sx={{ color: '#AAAAAA', fontWeight: 700 }}>
                      URL HITS
                    </Typography>
                  </Box>

                  {filteredMetrics.topPages.length === 0 ? (
                    <Box sx={{ p: 4, textAlign: 'center', color: '#888888' }}>
                      <Typography variant="body2">No page visits match current filters.</Typography>
                    </Box>
                  ) : (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                      {filteredMetrics.topPages.map((pg, idx) => (
                        <Box
                          key={pg.path}
                          sx={{
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            p: 1.5,
                            backgroundColor: '#121212',
                            border: '1px solid #333333',
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, overflow: 'hidden' }}>
                            <Typography variant="caption" sx={{ fontWeight: 900, color: '#F0C020', minWidth: 26 }}>
                              #{String(idx + 1).padStart(2, '0')}
                            </Typography>
                            <Typography
                              variant="body2"
                              sx={{
                                fontWeight: 700,
                                color: '#ffffff',
                                fontFamily: 'monospace',
                                textOverflow: 'ellipsis',
                                overflow: 'hidden',
                                whiteSpace: 'nowrap',
                              }}
                            >
                              {pg.path}
                            </Typography>
                          </Box>
                          <Chip
                            label={`${pg.count} views`}
                            size="small"
                            sx={{
                              backgroundColor: '#1E1E1E',
                              color: '#00E676',
                              fontWeight: 900,
                              border: '1px solid #00E676',
                              height: 24,
                            }}
                          />
                        </Box>
                      ))}
                    </Box>
                  )}
                </Paper>
              </Grid>
            </Grid>

            {/* Quick Segment Filter Chips for Instant One-Click Filtering & Bot Audit PDF */}
            <Box
              sx={{
                mb: 2.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 1.5,
                flexWrap: 'wrap',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: '#94A3B8',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    mr: 0.5,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.6,
                    fontSize: '0.72rem',
                  }}
                >
                  <SmartToyIcon sx={{ fontSize: 16, color: '#38BDF8' }} /> QUICK FILTER:
                </Typography>
                {[
                  { id: 'all', label: 'All Traffic', count: visitorStats?.recentVisitors?.length ?? 0, icon: '🌐', color: '#38BDF8' },
                  { id: 'human_only', label: 'Real Visitors', count: botMetrics.humansCount, icon: '👤', color: '#34D399' },
                  { id: 'all_bots', label: 'All Bots', count: botMetrics.totalBotsCount, icon: '🤖', color: '#F472B6' },
                  { id: 'ai_bots', label: 'AI Crawlers', count: botMetrics.aiBotsCount, icon: '🧠', color: '#C084FC' },
                  { id: 'search_bots', label: 'Search Engines', count: botMetrics.searchBotsCount, icon: '🔍', color: '#60A5FA' },
                  { id: 'seo_bots', label: 'SEO Audits', count: botMetrics.seoBotsCount, icon: '📊', color: '#FBBF24' },
                  { id: 'social_bots', label: 'Social Previews', count: botMetrics.socialBotsCount, icon: '💬', color: '#2DD4BF' },
                ].map((chip) => {
                  const isActive = visitorBotFilter === chip.id;
                  return (
                    <Chip
                      key={chip.id}
                      onClick={() => {
                        setVisitorBotFilter(chip.id);
                        setVisitorPage(0);
                      }}
                      label={
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                          <span>{chip.icon}</span>
                          <span>{chip.label}</span>
                          <Box
                            component="span"
                            sx={{
                              px: 0.8,
                              py: 0.1,
                              borderRadius: '10px',
                              fontSize: '0.7rem',
                              fontWeight: 800,
                              backgroundColor: isActive ? 'rgba(0,0,0,0.3)' : 'rgba(255,255,255,0.06)',
                              color: isActive ? '#0A0E17' : '#94A3B8',
                            }}
                          >
                            {chip.count}
                          </Box>
                        </Box>
                      }
                      sx={{
                        cursor: 'pointer',
                        fontWeight: 700,
                        fontSize: '0.76rem',
                        height: 32,
                        borderRadius: '20px',
                        backgroundColor: isActive ? chip.color : 'rgba(255, 255, 255, 0.03)',
                        color: isActive ? '#0A0E17' : '#94A3B8',
                        border: '1px solid',
                        borderColor: isActive ? chip.color : 'rgba(255, 255, 255, 0.08)',
                        boxShadow: isActive ? `0 0 12px ${chip.color}55` : 'none',
                        transition: 'all 0.18s ease',
                        '&:hover': {
                          backgroundColor: isActive ? chip.color : 'rgba(255, 255, 255, 0.06)',
                          borderColor: chip.color,
                          color: isActive ? '#0A0E17' : '#FFFFFF',
                          transform: 'translateY(-1px)',
                        },
                      }}
                    />
                  );
                })}
              </Box>

              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, flexWrap: 'wrap' }}>
                <Button
                  onClick={handleDownloadBotAuditPdf}
                  disabled={downloadingPdf}
                  size="small"
                  startIcon={
                    downloadingPdf ? (
                      <CircularProgress size={14} sx={{ color: '#ffffff' }} />
                    ) : (
                      <PictureAsPdfIcon sx={{ fontSize: 17 }} />
                    )
                  }
                  sx={{
                    background: 'linear-gradient(135deg, #0284C7 0%, #2563EB 100%)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.02em',
                    px: 2,
                    py: 0.7,
                    borderRadius: '20px',
                    border: '1px solid rgba(56, 189, 248, 0.4)',
                    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                    textTransform: 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #0369A1 0%, #1D4ED8 100%)',
                      boxShadow: '0 6px 20px rgba(37, 99, 235, 0.55)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  {downloadingPdf ? 'Generating PDF Audit...' : 'Download Bot Crawl Audit (PDF)'}
                </Button>

                <Button
                  onClick={() => setExternalAuditOpen(true)}
                  size="small"
                  startIcon={<LanguageIcon sx={{ fontSize: 17 }} />}
                  sx={{
                    background: 'linear-gradient(135deg, #059669 0%, #047857 100%)',
                    color: '#ffffff',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.02em',
                    px: 2,
                    py: 0.7,
                    borderRadius: '20px',
                    border: '1px solid rgba(52, 211, 153, 0.4)',
                    boxShadow: '0 4px 14px rgba(5, 150, 105, 0.35)',
                    textTransform: 'none',
                    transition: 'all 0.2s ease',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #047857 0%, #065F46 100%)',
                      boxShadow: '0 6px 20px rgba(5, 150, 105, 0.55)',
                      transform: 'translateY(-1px)',
                    },
                  }}
                >
                  Audit Any Website (PDF)
                </Button>
              </Box>
            </Box>

            {/* LIVE VISITOR LOGS TABLE */}
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{
                backgroundColor: '#0B0F19',
                border: '1px solid rgba(255, 255, 255, 0.08)',
                borderRadius: '12px',
                boxShadow: '0 20px 45px rgba(0, 0, 0, 0.55)',
                overflowX: 'auto',
                mb: 4,
              }}
            >
              {loadingVisitors ? (
                <Box sx={{ p: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
                  <CircularProgress sx={{ color: '#38BDF8' }} />
                  <Typography variant="body2" sx={{ color: '#94A3B8', fontWeight: 700, letterSpacing: '0.04em' }}>
                    RESOLVING IP GEOLOCATIONS & RECENT VISITOR RECORDS...
                  </Typography>
                </Box>
              ) : filteredVisitors.length === 0 ? (
                <Box sx={{ p: 8, textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ color: '#F8FAFC', fontWeight: 800, mb: 1 }}>
                    {isAnyVisitorFilterActive ? 'No Visitor Logs Match Active Filters' : 'No Visitor Traffic Recorded Yet'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#94A3B8', mb: 3 }}>
                    {isAnyVisitorFilterActive
                      ? 'Try selecting a different bot filter, date range, country, or clearing your search criteria.'
                      : 'Every time a user or crawler visits www.codeminerals.com, their details will appear here instantly.'}
                  </Typography>
                  {isAnyVisitorFilterActive ? (
                    <Button
                      onClick={handleResetVisitorFilters}
                      variant="contained"
                      startIcon={<RestartAltIcon />}
                      sx={{
                        backgroundColor: '#38BDF8',
                        color: '#0A0E17',
                        fontWeight: 800,
                        borderRadius: '6px',
                        '&:hover': { backgroundColor: '#7DD3FC' },
                      }}
                    >
                      RESET ALL FILTERS
                    </Button>
                  ) : (
                    <Button
                      onClick={fetchVisitorStats}
                      variant="contained"
                      startIcon={<RefreshIcon />}
                      sx={{
                        backgroundColor: '#38BDF8',
                        color: '#0A0E17',
                        fontWeight: 800,
                        borderRadius: '6px',
                        '&:hover': { backgroundColor: '#7DD3FC' },
                      }}
                    >
                      CHECK AGAIN
                    </Button>
                  )}
                </Box>
              ) : (
                <>
                  <Table sx={{ minWidth: 1200 }}>
                    <TableHead sx={{ backgroundColor: '#0F1623', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      <TableRow>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          VISITOR IP & ISP
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          LOCATION & COUNTRY
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          PAGE VISITED
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          DEVICE & BROWSER
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          TRAFFIC SOURCE
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          DURATION
                        </TableCell>
                        <TableCell sx={{ color: '#94A3B8', fontWeight: 700, py: 2, px: 2.5, fontSize: '0.72rem', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                          TIME LOGGED
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {paginatedVisitors.map((log) => {
                        const isDev = log.countryCode === 'DEV' || log.ip === '127.0.0.1' || log.ip === 'localhost';
                        const pageInfo = formatPagePath(log.path);
                        const refInfo = formatReferrerSource(log.referrer);
                        const timeInfo = getRelativeTime(log.createdAt);
                        const isCopied = copiedIp === log.id;

                        return (
                          <TableRow
                            key={log.id}
                            hover
                            sx={{
                              backgroundColor: '#0A0E17',
                              '&:nth-of-type(even)': { backgroundColor: '#0D121D' },
                              '&:hover': {
                                backgroundColor: 'rgba(56, 189, 248, 0.04) !important',
                              },
                              borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
                              transition: 'background-color 0.15s ease',
                            }}
                          >
                            {/* IP & ISP Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.8, flexWrap: 'wrap' }}>
                                <Typography
                                  variant="subtitle2"
                                  sx={{
                                    fontWeight: 700,
                                    color: '#F8FAFC',
                                    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
                                    fontSize: '0.9rem',
                                    letterSpacing: '0.02em',
                                  }}
                                >
                                  {log.ip}
                                </Typography>

                                <Tooltip title={isCopied ? 'Copied IP!' : 'Copy IP to clipboard'}>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleCopyIp(log.ip, log.id)}
                                    sx={{
                                      p: 0.4,
                                      color: isCopied ? '#10B981' : '#64748B',
                                      backgroundColor: isCopied ? 'rgba(16, 185, 129, 0.15)' : 'rgba(255,255,255,0.04)',
                                      borderRadius: '6px',
                                      '&:hover': { color: '#38BDF8', backgroundColor: 'rgba(56, 189, 248, 0.12)' },
                                    }}
                                  >
                                    {isCopied ? (
                                      <CheckCircleIcon sx={{ fontSize: 13, color: '#10B981' }} />
                                    ) : (
                                      <ContentCopyIcon sx={{ fontSize: 12 }} />
                                    )}
                                  </IconButton>
                                </Tooltip>

                                {isDev ? (
                                  <Chip
                                    label="DEV"
                                    size="small"
                                    sx={{
                                      backgroundColor: 'rgba(255,255,255,0.06)',
                                      color: '#94A3B8',
                                      fontWeight: 700,
                                      fontSize: '0.62rem',
                                      height: 20,
                                      borderRadius: '20px',
                                      border: '1px solid rgba(255,255,255,0.12)',
                                    }}
                                  />
                                ) : (
                                  <Box
                                    sx={{
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      gap: 0.6,
                                      backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                      border: '1px solid rgba(16, 185, 129, 0.3)',
                                      px: 0.8,
                                      py: 0.2,
                                      borderRadius: '20px',
                                    }}
                                  >
                                    <Box
                                      sx={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: '50%',
                                        backgroundColor: '#10B981',
                                        boxShadow: '0 0 6px #10B981',
                                      }}
                                    />
                                    <Typography variant="caption" sx={{ color: '#34D399', fontWeight: 800, fontSize: '0.62rem', letterSpacing: '0.05em' }}>
                                      LIVE
                                    </Typography>
                                  </Box>
                                )}

                                <Tooltip title={`This IP has visited ${ipVisitCounts[log.ip] || 1} session(s)`}>
                                  <Chip
                                    label={`${ipVisitCounts[log.ip] || 1} ${(ipVisitCounts[log.ip] || 1) === 1 ? 'visit' : 'visits'}`}
                                    size="small"
                                    sx={{
                                      backgroundColor: (ipVisitCounts[log.ip] || 1) > 1 ? 'rgba(56, 189, 248, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                                      color: (ipVisitCounts[log.ip] || 1) > 1 ? '#38BDF8' : '#94A3B8',
                                      fontWeight: 700,
                                      fontSize: '0.62rem',
                                      height: 20,
                                      border: (ipVisitCounts[log.ip] || 1) > 1 ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid rgba(255, 255, 255, 0.08)',
                                      borderRadius: '20px',
                                      cursor: 'default',
                                    }}
                                  />
                                </Tooltip>

                                {log.isProxy && (
                                  <Tooltip title="Proxy, VPN, or Tor anonymizer detected">
                                    <Chip
                                      label="VPN / PROXY"
                                      size="small"
                                      sx={{
                                        backgroundColor: 'rgba(249, 115, 22, 0.12)',
                                        color: '#FB923C',
                                        fontWeight: 700,
                                        fontSize: '0.6rem',
                                        height: 20,
                                        border: '1px solid rgba(249, 115, 22, 0.3)',
                                        borderRadius: '20px',
                                      }}
                                    />
                                  </Tooltip>
                                )}

                                {log.isHosting && (
                                  <Tooltip title="Data Center / Cloud Hosting IP address">
                                    <Chip
                                      label="CLOUD / DC"
                                      size="small"
                                      sx={{
                                        backgroundColor: 'rgba(168, 85, 247, 0.12)',
                                        color: '#C084FC',
                                        fontWeight: 700,
                                        fontSize: '0.6rem',
                                        height: 20,
                                        border: '1px solid rgba(168, 85, 247, 0.3)',
                                        borderRadius: '20px',
                                      }}
                                    />
                                  </Tooltip>
                                )}
                              </Box>

                              <Typography
                                variant="caption"
                                sx={{
                                  color: '#94A3B8',
                                  display: 'block',
                                  fontSize: '0.74rem',
                                  fontWeight: 500,
                                  lineHeight: 1.4,
                                }}
                              >
                                {log.isp && log.isp !== 'Unknown' && log.isp !== 'Cloud Edge' ? `ISP: ${log.isp}` : 'ISP: Direct Carrier Network'}
                                {log.asn ? ` • ${log.asn.split(' ')[0]}` : ''}
                              </Typography>
                            </TableCell>

                            {/* Geolocation Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                                {renderCountryFlag(log.countryCode, log.country)}
                                <Box>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#FFFFFF', fontSize: '0.88rem' }}>
                                      {log.country || 'Unknown'}
                                    </Typography>
                                    {log.countryCode && log.countryCode !== 'DEV' && log.countryCode !== 'UN' && (
                                      <Box
                                        component="span"
                                        sx={{
                                          fontSize: '0.62rem',
                                          fontWeight: 800,
                                          backgroundColor: 'rgba(255, 255, 255, 0.06)',
                                          border: '1px solid rgba(255, 255, 255, 0.12)',
                                          color: '#CBD5E1',
                                          px: 0.6,
                                          py: 0.1,
                                          borderRadius: '4px',
                                        }}
                                      >
                                        {log.countryCode}
                                      </Box>
                                    )}
                                  </Box>
                                  <Typography
                                    variant="caption"
                                    sx={{
                                      color: '#94A3B8',
                                      fontWeight: 500,
                                      display: 'flex',
                                      alignItems: 'center',
                                      gap: 0.4,
                                      mt: 0.3,
                                      fontSize: '0.74rem',
                                    }}
                                  >
                                    <LocationOnIcon sx={{ fontSize: 13, color: '#38BDF8' }} />
                                    {log.city !== 'Unknown' && log.city ? `${log.city}, ` : ''}
                                    {log.region !== 'Unknown' && log.region ? log.region : (log.city === 'Unknown' ? 'Metro Area' : '')}
                                    {log.postalCode ? ` (${log.postalCode})` : ''}
                                  </Typography>

                                  {log.exactAddress && (
                                    <Tooltip title={`Full Detailed Address: ${log.exactAddress}`}>
                                      <Typography
                                        variant="caption"
                                        sx={{
                                          color: '#38BDF8',
                                          display: '-webkit-box',
                                          WebkitLineClamp: 1,
                                          WebkitBoxOrient: 'vertical',
                                          overflow: 'hidden',
                                          fontSize: '0.7rem',
                                          fontWeight: 500,
                                          mt: 0.2,
                                          maxWidth: 220,
                                          cursor: 'help',
                                        }}
                                      >
                                        📍 {log.exactAddress}
                                      </Typography>
                                    </Tooltip>
                                  )}

                                  {((typeof log.lat === 'number' && typeof log.lon === 'number') || log.timezone) && (
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mt: 0.4, flexWrap: 'wrap' }}>
                                      {typeof log.lat === 'number' && typeof log.lon === 'number' && (
                                        <Tooltip title={`View coordinates on Google Maps (${log.lat.toFixed(4)}, ${log.lon.toFixed(4)})`}>
                                          <Box
                                            component="a"
                                            href={`https://www.google.com/maps?q=${log.lat},${log.lon}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            sx={{
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: 0.3,
                                              color: '#38BDF8',
                                              backgroundColor: 'rgba(56, 189, 248, 0.08)',
                                              border: '1px solid rgba(56, 189, 248, 0.2)',
                                              borderRadius: '4px',
                                              px: 0.6,
                                              py: 0.1,
                                              textDecoration: 'none',
                                              fontSize: '0.68rem',
                                              fontWeight: 600,
                                              '&:hover': { backgroundColor: 'rgba(56, 189, 248, 0.16)' },
                                            }}
                                          >
                                            <MapIcon sx={{ fontSize: 11 }} />
                                            {log.lat.toFixed(2)}, {log.lon.toFixed(2)}
                                          </Box>
                                        </Tooltip>
                                      )}
                                      {log.locSource === 'gps' && (
                                        <Chip
                                          label={log.accuracy ? `GPS ±${log.accuracy}m` : 'GPS'}
                                          size="small"
                                          sx={{
                                            backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                            color: '#34D399',
                                            fontWeight: 700,
                                            fontSize: '0.58rem',
                                            height: 16,
                                            border: '1px solid rgba(16, 185, 129, 0.3)',
                                            borderRadius: '20px',
                                          }}
                                        />
                                      )}
                                      {log.timezone && (
                                        <Typography variant="caption" sx={{ color: '#64748B', fontSize: '0.68rem', fontWeight: 500 }}>
                                          • {log.timezone}
                                        </Typography>
                                      )}
                                    </Box>
                                  )}
                                </Box>
                              </Box>
                            </TableCell>

                            {/* Page Visited Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                                <Tooltip title={`Raw URL Path: ${log.path}`}>
                                  <Chip
                                    label={
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                                        <span>{pageInfo.icon}</span>
                                        <span>{pageInfo.label}</span>
                                      </Box>
                                    }
                                    size="small"
                                    sx={{
                                      backgroundColor: pageInfo.bg,
                                      color: pageInfo.color,
                                      fontWeight: 700,
                                      fontSize: '0.74rem',
                                      height: 26,
                                      border: `1px solid ${pageInfo.border}`,
                                      borderRadius: '20px',
                                      maxWidth: 240,
                                      '& .MuiChip-label': {
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                      },
                                    }}
                                  />
                                </Tooltip>
                                <Tooltip title="Open page in new tab">
                                  <IconButton
                                    component="a"
                                    href={log.path}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    size="small"
                                    sx={{
                                      color: '#64748B',
                                      p: 0.4,
                                      borderRadius: '6px',
                                      '&:hover': { color: '#38BDF8', backgroundColor: 'rgba(56, 189, 248, 0.1)' },
                                    }}
                                  >
                                    <OpenInNewIcon sx={{ fontSize: 13 }} />
                                  </IconButton>
                                </Tooltip>
                              </Box>
                            </TableCell>

                            {/* Device & Browser / Crawler Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              {log.deviceType === 'Bot' ? (
                                (() => {
                                  const botInfo = getBotCategoryMeta(log.browser);
                                  return (
                                    <Box>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.5, flexWrap: 'wrap' }}>
                                        <Tooltip title={botInfo.tooltip} arrow>
                                          <Chip
                                            label={
                                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                                <span>{botInfo.icon}</span>
                                                <span>{botInfo.label}</span>
                                              </Box>
                                            }
                                            size="small"
                                            sx={{
                                              backgroundColor: botInfo.pillBg,
                                              color: botInfo.pillColor,
                                              fontWeight: 700,
                                              fontSize: '0.66rem',
                                              height: 22,
                                              border: `1px solid ${botInfo.borderColor}`,
                                              borderRadius: '20px',
                                            }}
                                          />
                                        </Tooltip>
                                        <Typography
                                          variant="body2"
                                          sx={{
                                            color: '#FFFFFF',
                                            fontWeight: 700,
                                            fontSize: '0.86rem',
                                            letterSpacing: '0.01em',
                                          }}
                                        >
                                          {log.browser}
                                        </Typography>
                                      </Box>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
                                        <Typography
                                          variant="caption"
                                          sx={{
                                            color: '#64748B',
                                            fontWeight: 500,
                                            fontSize: '0.72rem',
                                            display: 'inline-flex',
                                            alignItems: 'center',
                                            gap: 0.4,
                                          }}
                                        >
                                          <span>⚡</span> OS: {log.os}
                                        </Typography>
                                        {log.screenResolution && (
                                          <Typography
                                            variant="caption"
                                            sx={{
                                              color: '#64748B',
                                              display: 'inline-flex',
                                              alignItems: 'center',
                                              gap: 0.3,
                                              fontWeight: 500,
                                              fontSize: '0.7rem',
                                            }}
                                          >
                                            <AspectRatioIcon sx={{ fontSize: 11, color: '#38BDF8' }} />
                                            {log.screenResolution}
                                          </Typography>
                                        )}
                                      </Box>
                                    </Box>
                                  );
                                })()
                              ) : (
                                <Box>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.4 }}>
                                    <Chip
                                      icon={
                                        log.deviceType === 'Mobile' ? (
                                          <SmartphoneIcon sx={{ fontSize: '13px !important', color: '#93C5FD !important' }} />
                                        ) : log.deviceType === 'Tablet' ? (
                                          <TabletIcon sx={{ fontSize: '13px !important', color: '#C084FC !important' }} />
                                        ) : (
                                          <ComputerIcon sx={{ fontSize: '13px !important', color: '#38BDF8 !important' }} />
                                        )
                                      }
                                      label={log.deviceType}
                                      size="small"
                                      sx={{
                                        backgroundColor:
                                          log.deviceType === 'Mobile'
                                            ? 'rgba(59, 130, 246, 0.12)'
                                            : log.deviceType === 'Tablet'
                                            ? 'rgba(168, 85, 247, 0.12)'
                                            : 'rgba(56, 189, 248, 0.12)',
                                        color: '#FFFFFF',
                                        fontWeight: 700,
                                        fontSize: '0.66rem',
                                        height: 22,
                                        border: '1px solid',
                                        borderColor:
                                          log.deviceType === 'Mobile'
                                            ? 'rgba(59, 130, 246, 0.35)'
                                            : log.deviceType === 'Tablet'
                                            ? 'rgba(168, 85, 247, 0.35)'
                                            : 'rgba(56, 189, 248, 0.35)',
                                        borderRadius: '20px',
                                      }}
                                    />
                                    <Typography variant="caption" sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.82rem' }}>
                                      {log.browser}
                                    </Typography>
                                  </Box>
                                  <Typography variant="caption" sx={{ color: '#64748B', display: 'block', fontWeight: 500, fontSize: '0.72rem' }}>
                                    OS: {log.os}
                                  </Typography>
                                  {log.screenResolution && (
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: '#64748B',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 0.4,
                                        fontWeight: 500,
                                        fontSize: '0.7rem',
                                        mt: 0.2,
                                      }}
                                    >
                                      <AspectRatioIcon sx={{ fontSize: 11, color: '#38BDF8' }} />
                                      {log.screenResolution}
                                    </Typography>
                                  )}
                                </Box>
                              )}
                            </TableCell>

                            {/* Referrer / Traffic Source Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              <Tooltip title={log.referrer || 'Direct Visit (Typed URL, Bookmark, or App)'}>
                                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6 }}>
                                  <Chip
                                    label={refInfo.label}
                                    size="small"
                                    sx={{
                                      backgroundColor: refInfo.badgeBg,
                                      color: refInfo.badgeColor,
                                      fontWeight: 700,
                                      fontSize: '0.72rem',
                                      height: 24,
                                      border: `1px solid ${refInfo.border}`,
                                      borderRadius: '20px',
                                      maxWidth: 220,
                                      '& .MuiChip-label': {
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis',
                                        whiteSpace: 'nowrap',
                                      },
                                    }}
                                  />
                                  {refInfo.type === 'external' && refInfo.fullUrl && (
                                    <IconButton
                                      component="a"
                                      href={refInfo.fullUrl}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      size="small"
                                      sx={{ color: '#64748B', p: 0.4, borderRadius: '6px', '&:hover': { color: '#34D399', backgroundColor: 'rgba(52, 211, 153, 0.1)' } }}
                                    >
                                      <OpenInNewIcon sx={{ fontSize: 13 }} />
                                    </IconButton>
                                  )}
                                </Box>
                              </Tooltip>
                              {refInfo.type === 'internal' && refInfo.detail && (
                                <Typography variant="caption" sx={{ color: '#64748B', display: 'block', mt: 0.3, fontSize: '0.68rem', fontFamily: 'monospace' }}>
                                  from {refInfo.detail.length > 25 ? refInfo.detail.substring(0, 25) + '...' : refInfo.detail}
                                </Typography>
                              )}
                            </TableCell>

                            {/* Duration / Time Spent Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              {(() => {
                                const durInfo = formatDuration(log.duration);
                                const isLiveNow =
                                  log.updatedAt &&
                                  (Date.now() - new Date(log.updatedAt).getTime()) < 45000;

                                return (
                                  <Box>
                                    <Tooltip title={`Session time spent on page: ${durInfo.full}`}>
                                      <Chip
                                        icon={
                                          <ScheduleIcon
                                            sx={{
                                              fontSize: '13px !important',
                                              color: isLiveNow ? '#10B981 !important' : '#94A3B8 !important',
                                            }}
                                          />
                                        }
                                        label={durInfo.text}
                                        size="small"
                                        sx={{
                                          backgroundColor: isLiveNow ? 'rgba(16, 185, 129, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                                          color: isLiveNow ? '#34D399' : '#94A3B8',
                                          fontWeight: 700,
                                          fontSize: '0.74rem',
                                          height: 24,
                                          border: isLiveNow ? '1px solid rgba(16, 185, 129, 0.35)' : '1px solid rgba(255, 255, 255, 0.08)',
                                          borderRadius: '20px',
                                        }}
                                      />
                                    </Tooltip>
                                    {isLiveNow && (
                                      <Typography
                                        variant="caption"
                                        sx={{
                                          color: '#34D399',
                                          display: 'block',
                                          mt: 0.3,
                                          fontSize: '0.65rem',
                                          fontWeight: 700,
                                          letterSpacing: '0.02em',
                                        }}
                                      >
                                        ● Active now
                                      </Typography>
                                    )}
                                  </Box>
                                );
                              })()}
                            </TableCell>

                            {/* Timestamp Column */}
                            <TableCell sx={{ py: 2.2, px: 2.5, verticalAlign: 'middle' }}>
                              <Box>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mb: 0.3 }}>
                                  {timeInfo.isRecent ? (
                                    <Box
                                      sx={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 0.5,
                                        backgroundColor: 'rgba(16, 185, 129, 0.12)',
                                        border: '1px solid rgba(16, 185, 129, 0.3)',
                                        px: 0.8,
                                        py: 0.1,
                                        borderRadius: '20px',
                                      }}
                                    >
                                      <FiberManualRecordIcon sx={{ fontSize: 6, color: '#10B981' }} />
                                      <Typography variant="caption" sx={{ color: '#34D399', fontWeight: 700, fontSize: '0.7rem' }}>
                                        {timeInfo.text}
                                      </Typography>
                                    </Box>
                                  ) : (
                                    <Box
                                      sx={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: 0.5,
                                        backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                        border: '1px solid rgba(255, 255, 255, 0.08)',
                                        px: 0.8,
                                        py: 0.1,
                                        borderRadius: '20px',
                                      }}
                                    >
                                      <Typography variant="caption" sx={{ color: '#94A3B8', fontWeight: 600, fontSize: '0.7rem' }}>
                                        {timeInfo.text}
                                      </Typography>
                                    </Box>
                                  )}
                                </Box>
                                <Typography variant="caption" sx={{ color: '#64748B', display: 'block', fontSize: '0.7rem', fontFamily: 'monospace' }}>
                                  {new Date(log.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} •{' '}
                                  {new Date(log.createdAt).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                </Typography>
                              </Box>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>

                  {/* NUMBERED PAGINATION BAR (1 2 3 ... LIKE THAT) */}
                  <Box
                    sx={{
                      display: 'flex',
                      flexDirection: { xs: 'column', md: 'row' },
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: 2,
                      px: 3,
                      py: 2.2,
                      backgroundColor: '#0F1623',
                      borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                    }}
                  >
                    {/* Left: Summary and Rows Per Page Selector */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                      <Typography variant="body2" sx={{ color: '#94A3B8', fontSize: '0.84rem' }}>
                        Showing{' '}
                        <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 700 }}>
                          {filteredVisitors.length === 0 ? 0 : visitorPage * visitorRowsPerPage + 1}
                        </Box>{' '}
                        to{' '}
                        <Box component="span" sx={{ color: '#FFFFFF', fontWeight: 700 }}>
                          {Math.min((visitorPage + 1) * visitorRowsPerPage, filteredVisitors.length)}
                        </Box>{' '}
                        of{' '}
                        <Box component="span" sx={{ color: '#38BDF8', fontWeight: 800 }}>
                          {filteredVisitors.length}
                        </Box>{' '}
                        visitors
                        {isAnyVisitorFilterActive && (
                          <Box component="span" sx={{ color: '#64748B', ml: 1, fontSize: '0.76rem' }}>
                            (Filtered from {visitorStats?.recentVisitors?.length ?? 0} total)
                          </Box>
                        )}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Typography variant="caption" sx={{ color: '#64748B', fontWeight: 600 }}>
                          Per page:
                        </Typography>
                        <TextField
                          select
                          size="small"
                          value={visitorRowsPerPage}
                          onChange={(e) => {
                            setVisitorRowsPerPage(parseInt(e.target.value, 10));
                            setVisitorPage(0);
                          }}
                          sx={{
                            width: 85,
                            '& .MuiOutlinedInput-root': {
                              backgroundColor: '#0A0E17',
                              color: '#F8FAFC',
                              fontWeight: 700,
                              fontSize: '0.82rem',
                              height: 32,
                              borderRadius: '6px',
                              '& fieldset': { borderColor: 'rgba(255, 255, 255, 0.1)' },
                              '&:hover fieldset': { borderColor: '#38BDF8' },
                              '&.Mui-focused fieldset': { borderColor: '#38BDF8' },
                            },
                            '& .MuiSelect-icon': { color: '#94A3B8' },
                          }}
                        >
                          <MenuItem value={10}>10</MenuItem>
                          <MenuItem value={20}>20</MenuItem>
                          <MenuItem value={50}>50</MenuItem>
                          <MenuItem value={100}>100</MenuItem>
                        </TextField>
                      </Box>
                    </Box>

                    {/* Right: Numbered 1 2 3 ... Pagination Component */}
                    <Pagination
                      count={Math.ceil(filteredVisitors.length / visitorRowsPerPage) || 1}
                      page={visitorPage + 1}
                      onChange={(_, newPage) => {
                        setVisitorPage(newPage - 1);
                      }}
                      showFirstButton
                      showLastButton
                      siblingCount={1}
                      boundaryCount={1}
                      variant="outlined"
                      shape="rounded"
                      sx={{
                        '& .MuiPagination-ul': {
                          gap: '6px',
                        },
                        '& .MuiPaginationItem-root': {
                          color: '#94A3B8',
                          borderColor: 'rgba(255, 255, 255, 0.08)',
                          backgroundColor: 'rgba(255, 255, 255, 0.03)',
                          fontWeight: 700,
                          fontSize: '0.82rem',
                          minWidth: 32,
                          height: 32,
                          borderRadius: '6px',
                          transition: 'all 0.15s ease',
                          '&:hover': {
                            backgroundColor: 'rgba(56, 189, 248, 0.12)',
                            borderColor: '#38BDF8',
                            color: '#38BDF8',
                          },
                          '&.Mui-selected': {
                            backgroundColor: '#38BDF8 !important',
                            color: '#0A0E17 !important',
                            borderColor: '#38BDF8 !important',
                            fontWeight: 900,
                            boxShadow: '0 0 12px rgba(56, 189, 248, 0.35)',
                          },
                          '&.Mui-disabled': {
                            color: '#475569',
                            borderColor: 'rgba(255, 255, 255, 0.04)',
                            opacity: 0.35,
                          },
                        },
                      }}
                    />
                  </Box>
                </>
              )}
            </TableContainer>
          </>
        )}
      </Container>

      {/* RICH BLOG POST EDITOR MODAL */}
      <Dialog
        open={editorOpen}
        onClose={() => setEditorOpen(false)}
        maxWidth="lg"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: '#1E1E1E',
              color: '#ffffff',
              border: '4px solid #F0C020',
              boxShadow: '12px 12px 0px #D02020',
              borderRadius: 0,
            },
          },
        }}
      >
        <DialogTitle
          sx={{
            fontWeight: 900,
            fontSize: '1.3rem',
            color: '#F0C020',
            backgroundColor: '#121212',
            borderBottom: '3px solid #F0C020',
            px: { xs: 2.5, sm: 4 },
            py: 2.5,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Box sx={{ width: 12, height: 12, backgroundColor: '#D02020', border: '2px solid #ffffff' }} />
            <Typography variant="h6" sx={{ fontWeight: 900, color: '#F0C020', fontSize: '1.25rem', letterSpacing: '-0.01em' }}>
              {editingBlogId ? 'EDIT BLOG ARTICLE' : 'CREATE NEW BLOG ARTICLE'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.5 }}>
            <Button
              size="small"
              onClick={() => setEditorTab('write')}
              variant={editorTab === 'write' ? 'contained' : 'outlined'}
              sx={{
                backgroundColor: editorTab === 'write' ? '#F0C020' : 'transparent',
                color: editorTab === 'write' ? '#121212' : '#ffffff',
                border: '2px solid #F0C020',
                fontWeight: 900,
                fontSize: '0.8rem',
                px: 2,
                '&:hover': {
                  backgroundColor: '#F0C020',
                  color: '#121212',
                },
              }}
            >
              WRITE CONTENT
            </Button>
            <Button
              size="small"
              onClick={() => setEditorTab('preview')}
              variant={editorTab === 'preview' ? 'contained' : 'outlined'}
              sx={{
                backgroundColor: editorTab === 'preview' ? '#1040C0' : 'transparent',
                color: '#ffffff',
                border: '2px solid #1040C0',
                fontWeight: 900,
                fontSize: '0.8rem',
                px: 2,
                '&:hover': {
                  backgroundColor: '#1040C0',
                },
              }}
            >
              PREVIEW
            </Button>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ p: { xs: 2.5, sm: 4 }, pt: '36px !important', backgroundColor: '#1E1E1E' }}>
          {editorTab === 'write' ? (
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, md: 8 }}>
                <TextField
                  fullWidth
                  label="Article Title *"
                  value={blogFormData.title}
                  onChange={(e) => handleBlogTitleChange(e.target.value)}
                  placeholder="e.g. Building Scalable Web Apps with Next.js"
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 800 },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 4 }}>
                <TextField
                  fullWidth
                  label="URL Slug (auto-generated)"
                  value={blogFormData.slug}
                  onChange={(e) => setBlogFormData({ ...blogFormData, slug: e.target.value })}
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiInputBase-input': { color: '#F0C020 !important', fontWeight: 700 },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  select
                  fullWidth
                  label="Category *"
                  value={blogFormData.category}
                  onChange={(e) => setBlogFormData({ ...blogFormData, category: e.target.value })}
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                    '& .MuiSelect-icon': { color: '#F0C020 !important' },
                  }}
                >
                  {blogCategories.map((cat) => (
                    <MenuItem key={cat} value={cat} sx={{ color: '#121212', fontWeight: 700 }}>
                      {cat}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  fullWidth
                  label="Read Time"
                  value={blogFormData.readTime}
                  onChange={(e) => setBlogFormData({ ...blogFormData, readTime: e.target.value })}
                  placeholder="e.g. 5 min read"
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, sm: 4 }}>
                <TextField
                  select
                  fullWidth
                  label="Status"
                  value={blogFormData.status}
                  onChange={(e) => setBlogFormData({ ...blogFormData, status: e.target.value as 'Draft' | 'Published' })}
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                    '& .MuiSelect-icon': { color: '#F0C020 !important' },
                  }}
                >
                  <MenuItem value="Published" sx={{ color: '#121212', fontWeight: 800 }}>Published</MenuItem>
                  <MenuItem value="Draft" sx={{ color: '#121212', fontWeight: 800 }}>Draft</MenuItem>
                </TextField>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Cover Image URL"
                  value={blogFormData.coverImage}
                  onChange={(e) => setBlogFormData({ ...blogFormData, coverImage: e.target.value })}
                  placeholder="https://images.unsplash.com/..."
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12 }}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Article Excerpt (Summary for Cards) *"
                  value={blogFormData.excerpt}
                  onChange={(e) => setBlogFormData({ ...blogFormData, excerpt: e.target.value })}
                  placeholder="Brief 1-2 sentence summary of the article..."
                  sx={{
                    mb: 1,
                    '& .MuiInputLabel-root': {
                      color: '#F0C020 !important',
                      fontWeight: 800,
                      backgroundColor: '#1E1E1E',
                      px: 0.8,
                      py: 0.1,
                      borderRadius: '2px',
                    },
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important', borderWidth: '2px !important' },
                      '&:hover fieldset': { borderColor: '#F0C020 !important' },
                      '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                    },
                    '& .MuiInputBase-input': { color: '#ffffff !important' },
                  }}
                />
              </Grid>

              {/* SEO & META DATA CONFIGURATION SECTION (HEAD TAGS ONLY - HIDDEN IN UI) */}
              <Grid size={{ xs: 12 }}>
                <Box
                  sx={{
                    p: 2.5,
                    backgroundColor: '#161616',
                    border: '2px solid #F0C020',
                    boxShadow: '4px 4px 0px #121212',
                    mb: 1,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1.5 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Box sx={{ width: 10, height: 10, backgroundColor: '#00E676', border: '1px solid #ffffff' }} />
                      <Typography variant="subtitle1" sx={{ fontWeight: 900, color: '#F0C020', fontSize: '1rem' }}>
                        SEO & SEARCH ENGINE META DATA (GOOGLE HEAD TAGS)
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                      <Button
                        size="small"
                        onClick={handleGenerateSeo}
                        disabled={generatingSeo}
                        startIcon={generatingSeo ? <CircularProgress size={16} sx={{ color: '#121212' }} /> : <AutoAwesomeIcon />}
                        sx={{
                          backgroundColor: '#00E676',
                          color: '#121212',
                          fontWeight: 900,
                          fontSize: '0.75rem',
                          px: 2,
                          py: 0.6,
                          border: '2px solid #ffffff',
                          boxShadow: '3px 3px 0px #121212',
                          '&:hover': { backgroundColor: '#F0C020' },
                        }}
                      >
                        {generatingSeo ? 'GENERATING WITH AI...' : '✨ AUTO-GENERATE SEO WITH AI'}
                      </Button>
                      <Chip
                        label="HIDDEN FROM PUBLIC UI BODY"
                        size="small"
                        sx={{
                          backgroundColor: '#1E1E1E',
                          color: '#00E676',
                          border: '1px solid #00E676',
                          fontWeight: 900,
                          fontSize: '0.7rem',
                        }}
                      />
                    </Box>
                  </Box>

                  <Typography variant="caption" sx={{ color: '#AAAAAA', mb: 2.5, display: 'block', lineHeight: 1.5 }}>
                    💡 Yeh saara data (Keywords, Meta Title, Meta Description) direct HTML <code>&lt;head&gt;</code> meta tags me inject hoga Google search ranking ke liye. Yeh visitor ke samne blog ke visual design me <strong>nahi dikhega</strong>.
                  </Typography>

                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="SEO Keywords & Search Tags (Comma Separated)"
                        value={blogFormData.keywords}
                        onChange={(e) => setBlogFormData({ ...blogFormData, keywords: e.target.value })}
                        placeholder="e.g. web development, saas platform, custom software, nextjs agency, ai solutions"
                        helperText="Separate multiple keywords with commas. Injected into meta keywords tag & schema.org."
                        sx={{
                          '& .MuiInputLabel-root': { color: '#00E676 !important', fontWeight: 800 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: '#121212 !important',
                            color: '#ffffff !important',
                            '& fieldset': { borderColor: '#444444 !important' },
                            '&:hover fieldset': { borderColor: '#00E676 !important' },
                            '&.Mui-focused fieldset': { borderColor: '#00E676 !important' },
                          },
                          '& .MuiInputBase-input': { color: '#ffffff !important', fontWeight: 700 },
                          '& .MuiFormHelperText-root': { color: '#888888 !important' },
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                      <TextField
                        fullWidth
                        label="Custom SEO Meta Title (Optional)"
                        value={blogFormData.metaTitle}
                        onChange={(e) => setBlogFormData({ ...blogFormData, metaTitle: e.target.value })}
                        placeholder="Leave blank to automatically use Article Title"
                        helperText={blogFormData.metaTitle ? `${blogFormData.metaTitle.length}/60 characters` : 'Defaults to Article Title'}
                        sx={{
                          '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: '#121212 !important',
                            color: '#ffffff !important',
                            '& fieldset': { borderColor: '#444444 !important' },
                            '&:hover fieldset': { borderColor: '#F0C020 !important' },
                            '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                          },
                          '& .MuiInputBase-input': { color: '#ffffff !important' },
                          '& .MuiFormHelperText-root': { color: '#888888 !important' },
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                      <TextField
                        fullWidth
                        label="Canonical URL (Optional)"
                        value={blogFormData.canonicalUrl}
                        onChange={(e) => setBlogFormData({ ...blogFormData, canonicalUrl: e.target.value })}
                        placeholder="https://www.codeminerals.com/blogs/..."
                        helperText="Defaults to standard blog page URL"
                        sx={{
                          '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: '#121212 !important',
                            color: '#ffffff !important',
                            '& fieldset': { borderColor: '#444444 !important' },
                            '&:hover fieldset': { borderColor: '#F0C020 !important' },
                            '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                          },
                          '& .MuiInputBase-input': { color: '#ffffff !important' },
                          '& .MuiFormHelperText-root': { color: '#888888 !important' },
                        }}
                      />
                    </Grid>

                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        multiline
                        rows={2}
                        label="Custom SEO Meta Description (Optional)"
                        value={blogFormData.metaDescription}
                        onChange={(e) => setBlogFormData({ ...blogFormData, metaDescription: e.target.value })}
                        placeholder="Leave blank to automatically use Article Excerpt"
                        helperText={blogFormData.metaDescription ? `${blogFormData.metaDescription.length}/160 characters` : 'Defaults to Article Excerpt for search engine snippets'}
                        sx={{
                          '& .MuiInputLabel-root': { color: '#F0C020 !important', fontWeight: 800 },
                          '& .MuiOutlinedInput-root': {
                            backgroundColor: '#121212 !important',
                            color: '#ffffff !important',
                            '& fieldset': { borderColor: '#444444 !important' },
                            '&:hover fieldset': { borderColor: '#F0C020 !important' },
                            '&.Mui-focused fieldset': { borderColor: '#F0C020 !important' },
                          },
                          '& .MuiInputBase-input': { color: '#ffffff !important' },
                          '& .MuiFormHelperText-root': { color: '#888888 !important' },
                        }}
                      />
                    </Grid>
                  </Grid>

                  {/* Google Search Result Live Preview Box */}
                  <Box
                    sx={{
                      mt: 3,
                      p: 2.5,
                      backgroundColor: '#121212',
                      border: '2px solid #333333',
                      boxShadow: '3px 3px 0px #000000',
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                      <Typography variant="caption" sx={{ color: '#00E676', fontWeight: 900, letterSpacing: '0.05em' }}>
                        GOOGLE SEARCH SNIPPET (LIVE SERP PREVIEW)
                      </Typography>
                      <Chip
                        label="REAL-TIME GOOGLE PREVIEW"
                        size="small"
                        sx={{ height: 20, fontSize: '0.65rem', backgroundColor: '#1E1E1E', color: '#BDC1C6', border: '1px solid #444444' }}
                      />
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.6 }}>
                      <Box
                        sx={{
                          width: 20,
                          height: 20,
                          borderRadius: '50%',
                          backgroundColor: '#F0C020',
                          color: '#121212',
                          fontWeight: 900,
                          fontSize: '0.65rem',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        CM
                      </Box>
                      <Typography variant="caption" sx={{ color: '#BDC1C6', fontFamily: 'monospace', fontSize: '0.8rem' }}>
                        https://www.codeminerals.com › blogs › {blogFormData.slug || 'article-slug'}
                      </Typography>
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        color: '#8AB4F8',
                        fontWeight: 600,
                        fontSize: '1.1rem',
                        lineHeight: 1.3,
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline' },
                      }}
                    >
                      {blogFormData.metaTitle || blogFormData.title || 'Your Article Title'} | Code Minerals
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#BDC1C6',
                        fontSize: '0.88rem',
                        mt: 0.6,
                        lineHeight: 1.45,
                      }}
                    >
                      {blogFormData.metaDescription || blogFormData.excerpt || 'Article summary description that appears in Google search engine snippets for visitors...'}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              <Grid size={{ xs: 12 }}>
                <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, mb: 1, display: 'block' }}>
                  ARTICLE CONTENT (WYSIWYG RICH TEXT EDITOR) *
                </Typography>
                <RichTextEditor
                  value={blogFormData.content}
                  onChange={(contentHtml) => setBlogFormData({ ...blogFormData, content: contentHtml })}
                  placeholder="Compose your epic..."
                  minHeight={360}
                />
              </Grid>
            </Grid>
          ) : (
            <Paper elevation={0} sx={{ backgroundColor: '#121212', p: 4, border: '2px solid #333333', color: '#ffffff', minHeight: 400 }}>
              <Chip label={blogFormData.category} sx={{ backgroundColor: '#F0C020', color: '#121212', fontWeight: 900, mb: 2 }} />
              <Typography variant="h3" sx={{ fontWeight: 900, color: '#ffffff', mb: 2 }}>
                {blogFormData.title || 'Untitled Article'}
              </Typography>
              <Typography variant="body1" sx={{ color: '#AAAAAA', mb: 4, fontStyle: 'italic' }}>
                {blogFormData.excerpt}
              </Typography>
              <Paper elevation={0} sx={{ p: 3, backgroundColor: '#1E1E1E', border: '1px solid #333333', color: '#EEEEEE', lineHeight: 1.7 }}>
                <div dangerouslySetInnerHTML={{ __html: blogFormData.content || 'No content written yet...' }} />
              </Paper>
            </Paper>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 3, borderTop: '2px solid #333333', justifyContent: 'space-between' }}>
          <Button onClick={() => setEditorOpen(false)} variant="outlined" sx={{ color: '#ffffff', borderColor: '#666666' }}>
            CANCEL
          </Button>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              onClick={() => handleSaveBlog('Draft')}
              disabled={savingBlog}
              variant="outlined"
              sx={{ color: '#FF9800', borderColor: '#FF9800', fontWeight: 800, '&:hover': { borderColor: '#FFB74D', backgroundColor: 'rgba(255,152,0,0.1)' } }}
            >
              SAVE AS DRAFT
            </Button>

            <Button
              onClick={() => handleSaveBlog('Published')}
              disabled={savingBlog}
              variant="contained"
              startIcon={<PublishIcon />}
              sx={{
                backgroundColor: '#00E676',
                color: '#121212',
                fontWeight: 900,
                border: '2px solid #ffffff',
                boxShadow: '4px 4px 0px #121212',
                '&:hover': { backgroundColor: '#00c853' },
              }}
            >
              {savingBlog ? 'SAVING...' : editingBlogId ? (blogFormData.status === 'Published' ? 'UPDATE ARTICLE' : 'PUBLISH NOW') : 'PUBLISH ARTICLE'}
            </Button>
          </Box>
        </DialogActions>
      </Dialog>

      {/* Inquiry Detail Modal */}
      {selectedInquiry && (
        <Dialog
          open={Boolean(selectedInquiry)}
          onClose={() => setSelectedInquiry(null)}
          maxWidth="md"
          fullWidth
          slotProps={{
            paper: {
              sx: {
                backgroundColor: '#1E1E1E',
                color: '#ffffff',
                border: '4px solid #F0C020',
                boxShadow: '10px 10px 0px #D02020',
                borderRadius: 0,
              },
            },
          }}
        >
          <DialogTitle sx={{ fontWeight: 900, fontSize: '1.4rem', color: '#F0C020', borderBottom: '2px solid #333333' }}>
            INQUIRY DETAILS — {selectedInquiry.name.toUpperCase()}
          </DialogTitle>
          <DialogContent sx={{ pt: 3 }}>
            <Grid container spacing={3} sx={{ mb: 3 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  CLIENT EMAIL
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#ffffff' }}>
                  {selectedInquiry.email}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  PHONE NUMBER
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#ffffff' }}>
                  {selectedInquiry.phone || 'N/A'}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  COMPANY
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#ffffff' }}>
                  {selectedInquiry.company || 'Individual / N/A'}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  PROJECT TYPE
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#00E676' }}>
                  {selectedInquiry.projectType}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 800, mb: 0.5, display: 'block' }}>
                  INQUIRY STATUS
                </Typography>
                <TextField
                  select
                  size="small"
                  fullWidth
                  value={modalStatusInput}
                  onChange={(e) => setModalStatusInput(e.target.value as Inquiry['status'])}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      backgroundColor: '#121212 !important',
                      color: '#ffffff !important',
                      '& fieldset': { borderColor: '#444444 !important' },
                    },
                    '& .MuiSelect-select': { color: '#ffffff !important', fontWeight: 800 },
                    '& .MuiSelect-icon': { color: '#F0C020 !important' },
                  }}
                >
                  {(['New', 'In Progress', 'Contacted', 'Closed'] as const).map((st) => (
                    <MenuItem key={st} value={st} sx={{ fontWeight: 800, fontSize: '0.85rem', color: '#121212' }}>
                      {st}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  CLIENT IP ADDRESS
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#F0C020', fontFamily: 'monospace' }}>
                  {selectedInquiry.ip && selectedInquiry.ip !== 'Unknown' ? selectedInquiry.ip : 'Logged via Traffic Session'}
                </Typography>
              </Grid>

              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" sx={{ color: '#888888', fontWeight: 800 }}>
                  CLIENT LOCATION
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 800, color: '#00E676' }}>
                  {selectedInquiry.location && selectedInquiry.location !== 'Unknown' ? selectedInquiry.location : 'Resolved via ISP'}
                </Typography>
              </Grid>
            </Grid>

            <Box sx={{ mb: 4 }}>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, mb: 1, display: 'block' }}>
                FULL PROJECT DESCRIPTION & GOALS:
              </Typography>
              <Paper
                elevation={0}
                sx={{
                  backgroundColor: '#121212',
                  border: '2px solid #333333',
                  p: 2.5,
                  color: '#EEEEEE',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  whiteSpace: 'pre-wrap',
                }}
              >
                {selectedInquiry.message}
              </Paper>
            </Box>

            <Box>
              <Typography variant="caption" sx={{ color: '#F0C020', fontWeight: 900, mb: 1, display: 'block' }}>
                INTERNAL ADMIN NOTES:
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={3}
                placeholder="Add internal notes..."
                value={adminNotesInput}
                onChange={(e) => setAdminNotesInput(e.target.value)}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    backgroundColor: '#121212 !important',
                    color: '#ffffff !important',
                    '& fieldset': { borderColor: '#444444 !important' },
                  },
                  '& .MuiInputBase-input': { color: '#ffffff !important' },
                }}
              />
            </Box>
          </DialogContent>

          <DialogActions sx={{ p: 3, borderTop: '2px solid #333333', justifyContent: 'space-between' }}>
            <Button
              component="a"
              href={`mailto:${selectedInquiry.email}?subject=Re: ${encodeURIComponent(selectedInquiry.projectType)} - Code Minerals`}
              variant="outlined"
              startIcon={<EmailIcon />}
              sx={{ color: '#F0C020', borderColor: '#F0C020', fontWeight: 800 }}
            >
              REPLY VIA EMAIL
            </Button>

            <Box sx={{ display: 'flex', gap: 2 }}>
              <Button onClick={() => setSelectedInquiry(null)} variant="outlined" sx={{ color: '#ffffff', borderColor: '#666666' }}>
                CLOSE
              </Button>
              <Button
                onClick={handleSaveNotes}
                disabled={savingNotes}
                variant="contained"
                startIcon={<SaveIcon />}
                sx={{
                  backgroundColor: '#D02020',
                  color: '#ffffff',
                  fontWeight: 900,
                  border: '2px solid #ffffff',
                  boxShadow: '3px 3px 0px #F0C020',
                  '&:hover': { backgroundColor: '#1040C0' },
                }}
              >
                {savingNotes ? 'SAVING...' : 'SAVE NOTES'}
              </Button>
            </Box>
          </DialogActions>
        </Dialog>
      )}

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        slotProps={{
          paper: {
            sx: { backgroundColor: '#1E1E1E', color: '#ffffff', border: '3px solid #D02020', p: 1 },
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#D02020' }}>CONFIRM DELETION</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#DDDDDD' }}>
            Are you sure you want to permanently delete this {deleteTarget?.type === 'blog' ? 'blog post' : 'client query'}? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setDeleteTarget(null)} sx={{ color: '#ffffff' }}>
            CANCEL
          </Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error" sx={{ fontWeight: 900 }}>
            DELETE PERMANENTLY
          </Button>
        </DialogActions>
      </Dialog>

      {/* Clear Visitor Logs Confirmation Dialog */}
      <Dialog
        open={clearVisitorsModal}
        onClose={() => setClearVisitorsModal(false)}
        slotProps={{
          paper: {
            sx: { backgroundColor: '#1E1E1E', color: '#ffffff', border: '3px solid #D02020', p: 1 },
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, color: '#D02020' }}>CLEAR VISITOR TRAFFIC LOGS</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ color: '#DDDDDD' }}>
            Are you sure you want to erase all recorded visitor IP and geolocation logs? New visitor sessions will continue being tracked automatically.
          </Typography>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setClearVisitorsModal(false)} sx={{ color: '#ffffff' }}>
            CANCEL
          </Button>
          <Button onClick={handleClearVisitorLogs} variant="contained" color="error" sx={{ fontWeight: 900 }}>
            YES, CLEAR ALL LOGS
          </Button>
        </DialogActions>
      </Dialog>

      {/* Universal External Website Audit Dialog */}
      <Dialog
        open={externalAuditOpen}
        onClose={() => !externalAuditLoading && setExternalAuditOpen(false)}
        maxWidth="md"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              backgroundColor: '#0B0F19',
              color: '#ffffff',
              border: '2px solid rgba(56, 189, 248, 0.4)',
              borderRadius: '16px',
              boxShadow: '0 25px 60px rgba(0, 0, 0, 0.85)',
              p: { xs: 1.5, sm: 2.5 },
            },
          },
        }}
      >
        <DialogTitle sx={{ pb: 1, display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: '12px',
              background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.25) 0%, rgba(56, 189, 248, 0.15) 100%)',
              border: '1px solid rgba(56, 189, 248, 0.4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <LanguageIcon sx={{ color: '#38BDF8', fontSize: 26 }} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 900, color: '#FFFFFF', letterSpacing: '-0.02em', fontSize: '1.15rem' }}>
              UNIVERSAL 360° SEO & CRAWLER AUDIT
            </Typography>
            <Typography variant="caption" sx={{ color: '#94A3B8', fontSize: '0.78rem' }}>
              Audit any client or competitor website live across 30 enterprise spider criteria & download an executive PDF report.
            </Typography>
          </Box>
        </DialogTitle>

        <DialogContent sx={{ py: 2 }}>
          {/* Target URL Input Box */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="caption" sx={{ color: '#38BDF8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em', mb: 1, display: 'block' }}>
              ENTER TARGET WEBSITE URL:
            </Typography>
            <TextField
              fullWidth
              disabled={externalAuditLoading}
              placeholder="e.g. clientwebsite.com or https://example.com"
              value={externalAuditUrl}
              onChange={(e) => setExternalAuditUrl(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !externalAuditLoading && externalAuditUrl.trim()) {
                  handleRunExternalAudit();
                }
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <LinkIcon sx={{ color: '#38BDF8' }} />
                    </InputAdornment>
                  ),
                },
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  backgroundColor: '#111827 !important',
                  color: '#ffffff !important',
                  borderRadius: '10px',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  '& fieldset': { borderColor: 'rgba(56, 189, 248, 0.3) !important' },
                  '&:hover fieldset': { borderColor: '#38BDF8 !important' },
                  '&.Mui-focused fieldset': { borderColor: '#38BDF8 !important', borderWidth: '2px !important' },
                },
                '& .MuiInputBase-input': { color: '#ffffff !important' },
              }}
            />

            {/* Quick Suggestions / Sample URLs */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1.5, flexWrap: 'wrap' }}>
              <Typography variant="caption" sx={{ color: '#64748B', fontSize: '0.72rem' }}>
                Quick Test:
              </Typography>
              {['https://www.codeminerals.com', 'https://github.com', 'https://stripe.com'].map((sample) => (
                <Chip
                  key={sample}
                  size="small"
                  label={sample.replace('https://', '')}
                  onClick={() => {
                    setExternalAuditUrl(sample);
                    if (!externalAuditLoading) handleRunExternalAudit(sample);
                  }}
                  sx={{
                    fontSize: '0.72rem',
                    cursor: 'pointer',
                    backgroundColor: 'rgba(255, 255, 255, 0.05)',
                    color: '#94A3B8',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    '&:hover': {
                      backgroundColor: 'rgba(56, 189, 248, 0.15)',
                      color: '#38BDF8',
                      borderColor: '#38BDF8',
                    },
                  }}
                />
              ))}
            </Box>
          </Box>

          {/* Loading Progress State */}
          {externalAuditLoading && (
            <Box
              sx={{
                p: 3,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(2, 132, 199, 0.1) 0%, rgba(15, 23, 42, 0.6) 100%)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                textAlign: 'center',
                my: 2,
              }}
            >
              <CircularProgress size={42} sx={{ color: '#38BDF8', mb: 2 }} />
              <Typography variant="body2" sx={{ fontWeight: 800, color: '#F1F5F9', mb: 0.5 }}>
                {externalAuditStep || 'Running 360° Technical Audit...'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#94A3B8' }}>
                Inspecting DOM, server TTFB, meta directives, robots.txt, XML sitemap, and 30 crawler benchmarks...
              </Typography>
            </Box>
          )}

          {/* Results Summary Card */}
          {externalAuditResult && !externalAuditLoading && (
            <Box
              sx={{
                p: 2.5,
                borderRadius: '12px',
                background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(15, 23, 42, 0.8) 100%)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                my: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                <Box>
                  <Typography variant="caption" sx={{ color: '#10B981', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    AUDIT COMPLETED SUCCESSFULLY
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 900, color: '#FFFFFF', fontSize: '1.1rem' }}>
                    {externalAuditResult.domain}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      px: 2,
                      py: 0.6,
                      borderRadius: '8px',
                      backgroundColor:
                        externalAuditResult.healthScore >= 80
                          ? '#059669'
                          : externalAuditResult.healthScore >= 60
                          ? '#2563EB'
                          : '#E11D48',
                      color: '#ffffff',
                      fontWeight: 900,
                      fontSize: '0.9rem',
                    }}
                  >
                    SCORE: {externalAuditResult.healthScore}/100 ({externalAuditResult.grade})
                  </Box>
                </Box>
              </Box>

              {/* Quick Metrics Grid */}
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr 1fr 1fr' },
                  gap: 1.5,
                  mb: 2,
                }}
              >
                <Box sx={{ p: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontSize: '0.7rem' }}>
                    SERVER LATENCY
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: '#38BDF8' }}>
                    {externalAuditResult.metrics.ttfbMs} ms
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontSize: '0.7rem' }}>
                    HTTP STATUS
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: externalAuditResult.metrics.status === 200 ? '#10B981' : '#E11D48' }}>
                    {externalAuditResult.metrics.status} {externalAuditResult.metrics.statusText}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontSize: '0.7rem' }}>
                    WHATSAPP OG IMAGE
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: externalAuditResult.metrics.hasOgImage ? '#10B981' : '#E11D48' }}>
                    {externalAuditResult.metrics.hasOgImage ? 'Ready (Active)' : 'Missing og:image'}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, backgroundColor: 'rgba(255, 255, 255, 0.03)', borderRadius: '8px', border: '1px solid rgba(255, 255, 255, 0.06)' }}>
                  <Typography variant="caption" sx={{ color: '#94A3B8', display: 'block', fontSize: '0.7rem' }}>
                    ISSUES FOUND
                  </Typography>
                  <Typography variant="body2" sx={{ fontWeight: 800, color: externalAuditResult.detectedIssues.length > 0 ? '#F59E0B' : '#10B981' }}>
                    {externalAuditResult.detectedIssues.length} Finding(s)
                  </Typography>
                </Box>
              </Box>

              {/* Crawled Internal Pages Breakdown */}
              {externalAuditResult.crawledPages && externalAuditResult.crawledPages.length > 0 && (
                <Box
                  sx={{
                    p: 1.5,
                    backgroundColor: 'rgba(255, 255, 255, 0.02)',
                    borderRadius: '8px',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    mb: 2,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" sx={{ color: '#38BDF8', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                      CRAWLED PAGES INVENTORY ({externalAuditResult.crawledPages.length} ROUTES DISCOVERED):
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#94A3B8', fontSize: '0.72rem' }}>
                      {externalAuditResult.crawledPages.filter((p) => p.status === 200).length} OK • {externalAuditResult.crawledPages.filter((p) => p.status >= 400).length} Broken
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.8, maxHeight: 90, overflowY: 'auto' }}>
                    {externalAuditResult.crawledPages.map((cp, cIdx) => (
                      <Chip
                        key={cIdx}
                        size="small"
                        label={`${cp.path} (${cp.status})`}
                        sx={{
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          backgroundColor: cp.status === 200 ? 'rgba(16, 185, 129, 0.15)' : 'rgba(225, 29, 72, 0.15)',
                          color: cp.status === 200 ? '#34D399' : '#FB7185',
                          border: `1px solid ${cp.status === 200 ? 'rgba(16, 185, 129, 0.3)' : 'rgba(225, 29, 72, 0.3)'}`,
                        }}
                      />
                    ))}
                  </Box>
                </Box>
              )}

              {/* Action Buttons */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  onClick={() => generateExternalWebsiteAuditPdf(externalAuditResult)}
                  variant="contained"
                  startIcon={<PictureAsPdfIcon />}
                  sx={{
                    background: 'linear-gradient(135deg, #E11D48 0%, #BE123C 100%)',
                    color: '#ffffff',
                    fontWeight: 900,
                    fontSize: '0.82rem',
                    border: '1px solid #FB7185',
                    boxShadow: '0 4px 14px rgba(225, 29, 72, 0.35)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #BE123C 0%, #9F1239 100%)',
                    },
                  }}
                >
                  DOWNLOAD 8-PAGE CLIENT AUDIT PDF
                </Button>
                <Button
                  onClick={() => {
                    setExternalAuditResult(null);
                    setExternalAuditUrl('');
                  }}
                  variant="outlined"
                  sx={{
                    color: '#94A3B8',
                    borderColor: 'rgba(255, 255, 255, 0.2)',
                    fontWeight: 700,
                    fontSize: '0.82rem',
                    '&:hover': {
                      borderColor: '#ffffff',
                      color: '#ffffff',
                    },
                  }}
                >
                  AUDIT ANOTHER WEBSITE
                </Button>
              </Box>
            </Box>
          )}
        </DialogContent>

        <DialogActions sx={{ p: 2.5, borderTop: '1px solid rgba(255, 255, 255, 0.08)', justifyContent: 'space-between' }}>
          <Button
            onClick={() => setExternalAuditOpen(false)}
            disabled={externalAuditLoading}
            sx={{ color: '#94A3B8', fontWeight: 700 }}
          >
            CLOSE
          </Button>
          <Button
            onClick={() => handleRunExternalAudit()}
            disabled={externalAuditLoading || !externalAuditUrl.trim()}
            variant="contained"
            startIcon={
              externalAuditLoading ? (
                <CircularProgress size={16} sx={{ color: '#ffffff' }} />
              ) : (
                <LanguageIcon />
              )
            }
            sx={{
              background: 'linear-gradient(135deg, #0284C7 0%, #0369A1 100%)',
              color: '#ffffff',
              fontWeight: 900,
              px: 3,
              border: '1px solid #38BDF8',
              boxShadow: '0 4px 15px rgba(2, 132, 199, 0.4)',
              '&:hover': {
                background: 'linear-gradient(135deg, #0369A1 0%, #075985 100%)',
              },
            }}
          >
            {externalAuditLoading ? 'CRAWLING & AUDITING...' : 'RUN 360° AUDIT & DOWNLOAD PDF'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Instagram Reel Generator Modal */}
      <InstagramReelModal blog={reelTargetBlog} onClose={() => setReelTargetBlog(null)} />

      {/* Toast Alert */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          icon={<CheckCircleIcon />}
          sx={{ border: '3px solid #121212', borderRadius: 0, fontWeight: 700 }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}
