const fs = require('fs');
const path = require('path');
const { jsPDF } = require('jspdf');

function generateDocumentationPdf() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();     // 210mm
  const pageHeight = doc.internal.pageSize.getHeight();   // 297mm
  const leftMargin = 16;
  const rightMargin = 16;
  const contentWidth = pageWidth - leftMargin - rightMargin; // 178mm
  const topMargin = 22;
  const bottomMargin = 20;

  let cursorY = topMargin;

  // Premium Corporate Color Palette
  const primaryColor = [18, 24, 38];       // #121826 Deep Navy
  const accentColor = [224, 32, 32];       // #E02020 Crimson Red
  const secondaryColor = [30, 41, 59];     // #1E293B Slate Dark
  const textDark = [15, 23, 42];           // #0F172A Near Black
  const textMuted = [100, 116, 139];       // #64748B Slate Muted
  const bgCard = [248, 250, 252];          // #F8FAFC Card BG
  const borderLight = [226, 232, 240];     // #E2E8F0 Border
  const highlightBg = [254, 242, 242];     // Light red tint
  const badgeGreenBg = [220, 252, 231];
  const badgeGreenText = [22, 101, 52];

  const chapterPages = {};

  function checkPageBreak(requiredHeight) {
    if (cursorY + requiredHeight > pageHeight - bottomMargin) {
      doc.addPage();
      drawRunningHeader();
      cursorY = topMargin;
    }
  }

  function startNewChapterPage(chapterNum, chapterTitle) {
    doc.addPage();
    drawRunningHeader();
    cursorY = topMargin;
    chapterPages[chapterNum] = doc.internal.getNumberOfPages();
    renderChapterHeader(chapterNum, chapterTitle);
  }

  function drawRunningHeader() {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...textMuted);
    doc.text('Code Minerals / Traffic SEO | Complete System & Feature Specification', leftMargin, 12);
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.3);
    doc.line(leftMargin, 14, pageWidth - rightMargin, 14);
  }

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  // Top Banner
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, pageWidth, 90, 'F');

  // Decorative Accent bar
  doc.setFillColor(...accentColor);
  doc.rect(0, 87, pageWidth, 3, 'F');

  // Small Badge
  doc.setFillColor(38, 48, 70);
  doc.roundedRect(leftMargin, 20, 48, 7, 2, 2, 'F');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(255, 255, 255);
  doc.text('SYSTEM SPECIFICATION', leftMargin + 4, 24.8);

  // Main Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  doc.setTextColor(255, 255, 255);
  doc.text('Traffic SEO & Analytics Engine', leftMargin, 40);

  // Subtitle
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(190, 200, 220);
  doc.text('Comprehensive Implementation & Feature Guide', leftMargin, 48);

  doc.setFontSize(9);
  doc.setTextColor(150, 165, 190);
  doc.text('Full-Stack Web App, Real-Time Visitor Telemetry, Bot Crawler Detection, CRM & CMS', leftMargin, 55);

  // Metadata Card on Cover (Perfect 2-column key-value with no overflow)
  const metaY = 104;
  const metaHeight = 50;
  doc.setFillColor(...bgCard);
  doc.roundedRect(leftMargin, metaY, contentWidth, metaHeight, 3, 3, 'F');
  doc.setDrawColor(...borderLight);
  doc.setLineWidth(0.4);
  doc.roundedRect(leftMargin, metaY, contentWidth, metaHeight, 3, 3, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...primaryColor);
  doc.text('DOCUMENT SPECIFICATION OVERVIEW', leftMargin + 8, metaY + 9);

  const col1X = leftMargin + 8;
  const col2X = leftMargin + 94;
  let cardRowY = metaY + 18;

  const metaRows = [
    { l1: 'Platform:', v1: 'Code Minerals Web Engine', l2: 'Architecture:', v2: 'Next.js 16 + React 19 SSR' },
    { l1: 'Production:', v1: 'Release v1.0.0 (App Router)', l2: 'Database:', v2: 'MongoDB + Local JSON Fallback' },
    { l1: 'Security:', v1: 'Admin Protected Console', l2: 'Scope Status:', v2: 'All internal features included' },
    { l1: 'Date:', v1: 'October 2026 (Verified)', l2: 'Exclusion:', v2: 'External URL PDF audit excluded' },
  ];

  metaRows.forEach((row) => {
    // Column 1
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...textMuted);
    doc.text(row.l1, col1X, cardRowY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...textDark);
    doc.text(row.v1, col1X + 22, cardRowY);

    // Column 2
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...textMuted);
    doc.text(row.l2, col2X, cardRowY);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...textDark);
    doc.text(row.v2, col2X + 24, cardRowY);

    cardRowY += 7.2;
  });

  // Table of Contents Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...primaryColor);
  doc.text('TABLE OF CONTENTS', leftMargin, 168);

  doc.setDrawColor(...accentColor);
  doc.setLineWidth(0.8);
  doc.line(leftMargin, 171, leftMargin + 25, 171);

  // Note Box at bottom of Page 1
  doc.setFillColor(...highlightBg);
  doc.roundedRect(leftMargin, 263, contentWidth, 19, 2, 2, 'F');
  doc.setDrawColor(252, 165, 165);
  doc.setLineWidth(0.4);
  doc.roundedRect(leftMargin, 263, contentWidth, 19, 2, 2, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...accentColor);
  doc.text('DOCUMENT SCOPE DIRECTIVE:', leftMargin + 5, 269);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(...textDark);
  doc.text(
    'Per user instruction, this document covers 100% of implemented features across Traffic SEO, excluding only the',
    leftMargin + 5,
    274
  );
  doc.text(
    'external URL audit PDF generator feature. All internal bot audits, analytics, CRM, CMS & SEO engines are detailed.',
    leftMargin + 5,
    278.5
  );

  // ==========================================
  // HELPER RENDERING FUNCTIONS
  // ==========================================
  function renderChapterHeader(num, title) {
    doc.setFillColor(...bgCard);
    doc.roundedRect(leftMargin, cursorY, contentWidth, 13, 2, 2, 'F');
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.3);
    doc.roundedRect(leftMargin, cursorY, contentWidth, 13, 2, 2, 'S');

    doc.setFillColor(...accentColor);
    doc.roundedRect(leftMargin, cursorY, 3, 13, 1, 1, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(...accentColor);
    doc.text(`CHAPTER ${num}`, leftMargin + 6, cursorY + 5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...primaryColor);
    doc.text(title, leftMargin + 6, cursorY + 9.8);

    cursorY += 16;
  }

  function renderSectionTitle(title) {
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...secondaryColor);
    doc.text(title, leftMargin, cursorY);
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.3);
    doc.line(leftMargin, cursorY + 1.5, leftMargin + 45, cursorY + 1.5);
    cursorY += 5.5;
  }

  function renderParagraph(text) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...textDark);
    const lines = doc.splitTextToSize(text, contentWidth);
    checkPageBreak(lines.length * 3.8 + 2);
    doc.text(lines, leftMargin, cursorY);
    cursorY += lines.length * 3.8 + 2;
  }

  // BULLET POINT ENGINE (100% CLEAN - TITLE ON LINE 1, DESCRIPTION INDENTED ON NEXT LINES)
  function renderBullet(title, desc) {
    const textX = leftMargin + 6;
    const availableWidth = contentWidth - 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const descLines = doc.splitTextToSize(desc, availableWidth);
    const neededHeight = 4.5 + descLines.length * 3.8 + 2;

    checkPageBreak(neededHeight);

    // Bullet dot
    doc.setFillColor(...accentColor);
    doc.circle(leftMargin + 2, cursorY - 0.8, 0.9, 'F');

    // Title in bold
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...primaryColor);
    doc.text(title, textX, cursorY);
    cursorY += 4.2;

    // Description text (clean, indented, never overlapping)
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...textDark);
    doc.text(descLines, textX, cursorY);
    cursorY += descLines.length * 3.8 + 2;
  }

  function renderCallout(title, text, badgeText = 'IMPLEMENTED') {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    const textLines = doc.splitTextToSize(text, contentWidth - 14);
    const boxHeight = textLines.length * 3.8 + 12;

    checkPageBreak(boxHeight + 2);

    // Card background
    doc.setFillColor(...bgCard);
    doc.roundedRect(leftMargin, cursorY, contentWidth, boxHeight, 2, 2, 'F');
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.4);
    doc.roundedRect(leftMargin, cursorY, contentWidth, boxHeight, 2, 2, 'S');

    // Accent vertical stripe
    doc.setFillColor(...primaryColor);
    doc.rect(leftMargin, cursorY, 2.5, boxHeight, 'F');

    // Header Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.3);
    doc.setTextColor(...primaryColor);
    doc.text(title, leftMargin + 6, cursorY + 5.5);

    // Badge
    const badgeWidth = doc.getTextWidth(badgeText) + 8;
    const badgeX = pageWidth - rightMargin - badgeWidth - 4;
    doc.setFillColor(...badgeGreenBg);
    doc.roundedRect(badgeX, cursorY + 2.5, badgeWidth, 4.8, 1, 1, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(6.5);
    doc.setTextColor(...badgeGreenText);
    doc.text(badgeText, badgeX + 4, cursorY + 6.0);

    // Body text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...textDark);
    doc.text(textLines, leftMargin + 6, cursorY + 10.5);

    cursorY += boxHeight + 3;
  }

  // TABLE RENDERING ENGINE WITH CELL-BY-CELL MULTI-LINE WRAPPING
  function renderTable(headers, rows, colWidths) {
    checkPageBreak(18);

    // Table Header
    doc.setFillColor(...primaryColor);
    doc.rect(leftMargin, cursorY, contentWidth, 6.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(255, 255, 255);

    let curX = leftMargin + 3;
    headers.forEach((h, idx) => {
      doc.text(h, curX, cursorY + 4.5);
      curX += colWidths[idx];
    });

    cursorY += 6.5;

    // Table Rows
    rows.forEach((row, rIdx) => {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);

      let maxLines = 1;
      const cellLines = row.map((cell, cIdx) => {
        const padding = 5;
        const w = colWidths[cIdx] - padding;
        const lines = doc.splitTextToSize(String(cell), w);
        if (lines.length > maxLines) maxLines = lines.length;
        return lines;
      });

      const rowHeight = Math.max(6, maxLines * 3.4 + 2.8);
      checkPageBreak(rowHeight + 2);

      doc.setFillColor(rIdx % 2 === 0 ? 255 : 249, rIdx % 2 === 0 ? 255 : 250, rIdx % 2 === 0 ? 255 : 252);
      doc.rect(leftMargin, cursorY, contentWidth, rowHeight, 'F');
      doc.setDrawColor(...borderLight);
      doc.setLineWidth(0.2);
      doc.line(leftMargin, cursorY + rowHeight, leftMargin + contentWidth, cursorY + rowHeight);

      doc.setTextColor(...textDark);
      let cellX = leftMargin + 3;
      cellLines.forEach((lines, cIdx) => {
        doc.text(lines, cellX, cursorY + 3.8);
        cellX += colWidths[cIdx];
      });

      cursorY += rowHeight;
    });

    cursorY += 3.5;
  }

  // ==========================================
  // CHAPTER 01
  // ==========================================
  startNewChapterPage('01', 'Core Technology Stack & System Architecture');
  renderParagraph(
    'Traffic SEO is an enterprise-grade full-stack web application designed for high-performance creative agency operations, search engine dominance, real-time client traffic telemetry, and administrative lead/content management.'
  );

  renderSectionTitle('Key Architectural Components');
  renderBullet('Next.js 16 (App Router)', 'High-speed React 19 server-side rendering (SSR), edge routing, streaming, and metadata API.');
  renderBullet('Material UI (MUI v9) & Tailwind v4', 'Dual styling system combining emotion theme registry with utilitarian layout control.');
  renderBullet('Dual-Layer Database Engine', 'MongoDB Mongoose ODM as primary store with synchronous failover to local JSON stores in src/data/.');
  renderBullet('Animation & 3D Interactive Graphics', 'GSAP 3.15, @gsap/react, and Three.js 3D integration canvas hubs for interactive presentations.');
  renderBullet('Enterprise Export Pipelines', 'SheetJS (xlsx) for instant spreadsheet exports and jsPDF for automated client and internal audit PDF generation.');

  renderCallout(
    'Architecture Resiliency & Zero Downtime Guarantee',
    'The system implements a dual-store paradigm (MongoDB Atlas + src/data/visitors.json / inquiries.json / blogs.json). If database connectivity is degraded or unconfigured, the application continues to capture visitors, store inquiries, and serve blog articles without throwing 500 crashes.'
  );

  // ==========================================
  // CHAPTER 02
  // ==========================================
  startNewChapterPage('02', 'Real-Time Visitor Tracking & Telemetry System');
  renderParagraph(
    'The visitor intelligence engine provides sub-second monitoring of real humans browsing the site, extracting geolocation, hardware capabilities, and exact reading engagement duration without relying on third-party tracking scripts.'
  );

  renderSectionTitle('Telemetry Lifecycle & Data Collection');
  renderBullet('Automatic Client Tracking (VisitorTracker.tsx)', 'Invisible client component mounted in root layout capturing initial page loads without render blocking.');
  renderBullet('Route Exclusion Safeguards', 'Automatically ignores administrative paths (/codemineralbase) and background API loops (/api) to preserve metric purity.');
  renderBullet('Precision Session Engine', 'Generates unique session IDs (vis_{timestamp}_{entropy}) per page visit and tracks active focus time.');
  renderBullet('Heartbeat Engagement Ping (10s)', 'Sends background duration updates every 10 seconds only while document.visibilityState is "visible".');
  renderBullet('Graceful Exit Flush', 'Listens to visibilitychange, beforeunload, and pagehide events using navigator.sendBeacon with fetch keepalive fallback.');
  renderBullet('Client Hints & Device Detection', 'Extracts User-Agent Client Hints (brands, platform, mobile), screen dimensions, Brave browser detection, and iPadOS multi-touch detection.');
  renderBullet('Reverse Geocoding to Street Address', 'Integrates OpenStreetMap Nominatim and BigDataCloud APIs with in-memory caching to translate GPS/IP coordinates into postal street addresses.');

  renderTable(
    ['Telemetry Attribute', 'Extraction Method', 'Database Storage Field', 'Purpose & Value'],
    [
      ['Session ID', 'vis_{Date.now()}_{random}', 'sessionId', 'Differentiates multi-page journeys by same user'],
      ['IP Address', 'cf-connecting-ip / x-forwarded-for', 'ip', 'Visitor identification & network operator lookup'],
      ['Country & City', 'IP Geolocation API', 'country, city, region', 'Global geographic visitor mapping'],
      ['Street Address', 'Reverse Geocoding Cache', 'exactAddress', 'Hyper-local business lead attribution'],
      ['Device / OS', 'UA Client Hints & MaxTouchPoints', 'deviceType, os, browser', 'Responsive UX optimization & bot segregation'],
      ['Duration Spent', 'Heartbeat Beacon (10s intervals)', 'duration (seconds)', 'True content engagement & bounce rate measurement'],
    ],
    [32, 45, 45, 56]
  );

  // ==========================================
  // CHAPTER 03
  // ==========================================
  startNewChapterPage('03', 'Bot, Crawler & AI Search Engine Detection Engine');
  renderParagraph(
    'Unlike conventional analytics that lump bots into human traffic or miss them entirely, Traffic SEO operates an edge-level crawler interception pipeline that categorizes every automated request in real time.'
  );

  renderSectionTitle('Middleware Interception Architecture (src/middleware.ts)');
  renderParagraph(
    'Every incoming HTTP request passing through Next.js Edge Middleware is evaluated against a comprehensive regex (BOT_REGEX). If a bot user-agent is recognized, the request is served its page instantly while an asynchronous non-blocking POST telemetry call is dispatched to /api/track.'
  );

  renderSectionTitle('Bot Categorization Hierarchy');
  renderBullet('AI Crawlers & Answer Engines', 'Detects GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Anthropic-AI, PerplexityBot, ByteSpider, DeepSeek, Amazonbot, Cohere-AI, Diffbot, CCBot, YouBot.');
  renderBullet('Major Search Engines', 'Identifies Googlebot (Smartphone & Desktop), Bingbot, BingPreview, YandexBot, Baiduspider, DuckDuckBot, Applebot, Petalbot, Sogou, Seznam.');
  renderBullet('SEO Auditing Tools', 'Monitors AhrefsSiteAudit, SEMrushBot, MozBot, Rogerbot, DotBot, Screaming Frog, Sitebulb, UptimeRobot, Pingdom.');
  renderBullet('Social Preview & Link Unfurlers', 'Recognizes WhatsApp Link Preview, FacebookExternalHit, Twitterbot, LinkedInBot, TelegramBot, Slackbot, Discordbot, Pinterest, RedditBot, Skype.');

  renderCallout(
    'AI Search Readiness & SEO Crawl Health',
    'As search shifts from traditional SERPs to AI Search Engines (ChatGPT, Claude, Perplexity), the system tracks how frequently LLM models ingest the website. robots.txt is actively configured to grant indexing rights to AI models while protecting admin endpoints.',
    'AI COMPATIBLE'
  );

  renderSectionTitle('Internal Crawler Audit Report Engine (generateBotAuditPdf)');
  renderParagraph(
    'Built directly into the admin console, the system provides a one-click technical crawler audit generator that compiles live crawling logs into a professional, multi-page diagnostic PDF covering:'
  );
  renderBullet('Crawl Budget Optimization', 'Visual breakdown of search engine crawl frequencies and frequency of visits to top pages.');
  renderBullet('AI Agent Visibility Score', 'Indexability status of content across ChatGPT, Claude, and Perplexity bots.');
  renderBullet('HTTP Response Distribution', 'Validation of 200 OK responses versus 404s and redirect chains.');
  renderBullet('Technical Crawler Checklist', 'Evaluation of robots.txt, dynamic XML sitemaps, semantic HTML5, and Schema.org markup.');

  renderTable(
    ['Bot Category', 'Representative User-Agents', 'Detection Mode', 'Action Taken'],
    [
      ['AI Crawlers', 'GPTBot, ClaudeBot, PerplexityBot', 'User-Agent Regex', 'Logged to telemetry; Allowed full page access'],
      ['Search Engines', 'Googlebot, Bingbot, YandexBot', 'Edge Middleware', 'Crawl rate recorded; Verified self-canonical'],
      ['SEO Auditors', 'Ahrefs, SEMrush, Screaming Frog', 'Edge Middleware', 'Audit depth tracked; Internal link health tested'],
      ['Social Preview', 'WhatsApp, Meta, Twitter, LinkedIn', 'User-Agent Regex', 'OG card delivery validated (<300KB constraint)'],
      ['Malicious Probes', 'wp-login, .env, .git scanners', 'Route Firewall', 'Instantly dropped with 404/403 isolation'],
    ],
    [30, 48, 38, 62]
  );

  // ==========================================
  // CHAPTER 04
  // ==========================================
  startNewChapterPage('04', 'Traffic Analytics & Geo-Intelligence Admin Console');
  renderParagraph(
    'Accessible via the protected admin console (/codemineralbase) under the "Visitors & Geo Traffic" tab, this interface equips stakeholders with high-density intelligence for traffic validation, client attribution, and security inspection.'
  );

  renderSectionTitle('Real-Time KPI Metric Cards');
  renderBullet('Total Visits', 'Cumulative count of all recorded page hits across all time.');
  renderBullet("Today's Visits", 'Number of sessions initiated since midnight local time.');
  renderBullet('Unique Visitors', 'Deduplicated visitor count based on unique client IP addresses.');
  renderBullet('Human vs. Bot Distribution', 'Live percentage breakdown separating real user browsing from automated crawlers.');
  renderBullet('Bot Classification Breakdown', 'Instant counters for AI Crawlers, Search Engines, SEO Tools, and Social Previews.');

  renderSectionTitle('Multi-Dimensional Filtering & Search Suite');
  renderBullet('Date Range Presets', 'Fast toggle between All Time, Today, Yesterday, Last 7 Days, Last 30 Days, or Custom Date Picker.');
  renderBullet('Dynamic Country Filter', 'Auto-populated dropdown listing every country with traffic and visitor counts.');
  renderBullet('Device & Bot Filters', 'Filter by Mobile, Desktop, Tablet, or isolate specific crawlers (e.g., only Googlebot or GPTBot).');
  renderBullet('Unique Visitors Toggle', 'Instantly collapses repeat views to show unique individual users.');
  renderBullet('Global Text Search', 'Instant search matching IP address, exact street address, city, country, ISP, path, or user-agent.');

  renderSectionTitle('High-Density Visitor Log Table Columns');
  renderBullet('Country & Flag', 'ISO country code mapped to clean SVG flag preview and regional display name.');
  renderBullet('City & Street Address', 'Full reverse-geocoded physical location for local client attribution.');
  renderBullet('IP Address & Copy Utility', 'Client IP with one-click copy button and repeat visit counter badge.');
  renderBullet('ISP & ASN', 'Network provider and ASN classification (detects commercial broadband vs server hosts).');
  renderBullet('Hardware & Environment', 'Device icon, OS version, browser version, and screen resolution (e.g., 1920x1080).');
  renderBullet('Proxy / Hosting Flag', 'Automated security badge flagging data center IPs, proxies, or VPN tunnels.');
  renderBullet('Visited Route & Referrer', 'Target page with path badge and source breakdown (Google, Internal, Direct).');
  renderBullet('Time Spent (Duration)', 'Color-coded duration badge (<5s bounce, seconds, minutes, hours).');
  renderBullet('Timestamp', 'Formatted date and time with relative recency indicator.');

  renderCallout(
    'Data Export & Management Controls',
    'Administrators can export the filtered visitor dataset to Microsoft Excel (.xlsx) with one click via SheetJS. A secure "Clear Visitor Logs" action with confirmation modal allows resetting analytics when necessary.',
    'EXPORT READY'
  );

  // ==========================================
  // CHAPTER 05
  // ==========================================
  startNewChapterPage('05', 'Lead Management & Customer Relationship Management (CRM)');
  renderParagraph(
    'Traffic SEO features an embedded Customer Relationship Management (CRM) platform designed to capture, organize, and accelerate commercial client inquiries from multiple conversion funnels.'
  );

  renderSectionTitle('Lead Capture Ingestion Channels');
  renderBullet('Contact Us Page (/contact)', 'Standard comprehensive inquiry form with client name, email, phone, company, and message.');
  renderBullet('Floating Consultation Modal (BookingModal.tsx)', 'Direct consultation scheduling popup with date/time preference and project scope.');
  renderBullet('Project Cost Estimator (ProjectCostEstimator.tsx)', 'Real-time project cost calculator with embedded scope submission.');
  renderBullet('Lead Magnet Brochure Popup (LeadMagnetModal.tsx)', 'High-converting lead capture form for strategy guides and service brochures.');

  renderSectionTitle('CRM Dashboard Workflow (/codemineralbase -> Inquiries Tab)');
  renderBullet('Visual Status Pipeline', 'Color-coded progression: New (Red), In Progress (Yellow), Contacted (Blue), Closed (Green).');
  renderBullet('Project Type Categorization', 'Tags leads by UI/UX, Web Dev, Mobile App, SaaS, SEO, AI Studio, Graphic Design.');
  renderBullet('One-Click Communication', 'Direct phone launcher (tel:) and email composer (mailto:) with pre-filled subject.');
  renderBullet('Administrative Internal Notes', 'Private editable notes field per lead for tracking follow-up calls, quotes, and proposals.');
  renderBullet('Search & Status Filters', 'Instant filtering by lead status, project category, and full-text keyword search.');
  renderBullet('Excel Spreadsheet Export', 'Full export of inquiry database to .xlsx with client contact details, budget, and notes.');

  renderTable(
    ['Inquiry Field', 'Validation & Source', 'CRM Capability', 'Commercial Impact'],
    [
      ['Full Name & Email', 'Required; Email Regex', 'Searchable & Click-to-Email', 'Direct outreach to decision makers'],
      ['Company & Phone', 'Optional; Phone Sanitized', 'Click-to-Call launcher', 'Immediate mobile consultation capability'],
      ['Project Type', 'Dropdown Selection', 'Category filter & routing', 'Direct assignment to specialized teams'],
      ['Estimated Budget', 'Selected in Scope/Modal', 'Included in lead record', 'Enables qualification & custom pricing'],
      ['Internal Notes', 'Admin Textarea', 'Inline editing & autosave', 'Keeps sales team aligned across discussions'],
      ['Status Lifecycle', 'New -> Closed', 'Status badge & filter', 'Prevents missed leads and tracks conversion'],
    ],
    [32, 42, 45, 59]
  );

  // ==========================================
  // CHAPTER 06
  // ==========================================
  startNewChapterPage('06', 'Blog Content Management System (CMS) & SEO Publishing Suite');
  renderParagraph(
    'Content marketing drives organic traffic. Traffic SEO includes a built-in editorial CMS that enables administrators to draft, optimize, publish, and track high-ranking articles without external tools like WordPress.'
  );

  renderSectionTitle('Editorial Authoring & WYSIWYG Editor (RichTextEditor.tsx)');
  renderBullet('Semantic Typography Tools', 'Headings (H1, H2, H3, H4), paragraph body formatting, bold, italic, underline, strike-through.');
  renderBullet('Structural Content Elements', 'Bulleted lists, numbered lists, blockquotes, horizontal dividers, and code blocks.');
  renderBullet('Rich Media Embedding', 'One-click hyperlink insertion, external image embedding, and alignment controls (left, center, right).');
  renderBullet('Edit History & Recovery', 'Integrated Undo / Redo controls preventing accidental content loss during authoring.');

  renderSectionTitle('Search Engine Optimization (SEO) Meta Controls');
  renderBullet('Custom URL Slug Generator', 'Auto-generates clean, hyphenated URLs from title with manual override capability.');
  renderBullet('Meta Title & Pixel Width Preview', 'Enforces 50-60 character standard to prevent title truncation on Google SERP displays.');
  renderBullet('Meta Description Optimizer', 'Configures 120-160 character snippet with search preview card.');
  renderBullet('Target Focus Keywords', 'Stores comma-separated keywords injected into metadata tags and JSON-LD structured data.');
  renderBullet('Canonical URL Control', 'Explicit canonical link declaration preventing duplicate content penalties.');
  renderBullet('OpenGraph & Cover Images', 'Custom social share card preview URL and in-article hero image configuration.');
  renderBullet('Standardized Categories', 'Categorization system based on industry verticals (UI/UX, Web Dev, SaaS, AI, SEO).');

  renderSectionTitle('Public Blog Experience (/blogs & /blogs/[slug])');
  renderBullet('Directory Grid', 'Search bar, category tabs, featured article cards, reading time estimation, and view counters.');
  renderBullet('Article Detail Layout', 'Table of Contents, author attribution, reading progress, social sharing, and related articles.');
  renderBullet('Schema.org BlogPosting Markup', 'Automated JSON-LD structured data injected into page head for Google News & Rich Snippets.');

  // ==========================================
  // CHAPTER 07
  // ==========================================
  startNewChapterPage('07', 'Interactive Client-Facing Conversion Modules');
  renderParagraph(
    'To maximize visitor-to-lead conversion rates, Traffic SEO integrates high-converting interactive tools that allow prospects to calculate scopes, schedule calls, and connect instantly.'
  );

  renderSectionTitle('Interactive Project Cost Estimator (ProjectCostEstimator.tsx)');
  renderBullet('Project Type Selection', 'Select between Web Application, SaaS Platform, Mobile App, AI & Automation Studio, UI/UX.');
  renderBullet('Modular Feature Add-Ons', 'Selectable modules: User Auth & RBAC, Stripe/Razorpay Payments, Admin CMS, AI Chatbot, REST/GraphQL APIs, Advanced SEO & Telemetry.');
  renderBullet('Timeline Urgency Multiplier', 'Toggle between Standard Delivery and Rush Timeline (+25% expedited delivery calculation).');
  renderBullet('Live Dynamic Calculation', 'Real-time calculation of total investment ($) and estimated completion timeline (weeks).');
  renderBullet('One-Click Scope Booking', 'Opens direct intake form pre-populated with chosen modules for frictionless conversion.');

  renderSectionTitle('Consultation Scheduling Modal (BookingModal.tsx)');
  renderBullet('Appointment Selection', 'Calendar date and preferred time slot picker for prospective client discovery calls.');
  renderBullet('Scope & Budget Profiling', 'Captures client objectives, company size, timeline, and estimated budget range.');
  renderBullet('Direct CRM Ingestion', 'Pushes booking requests directly to /api/booking and notifies sales administrators.');

  renderSectionTitle('Instant WhatsApp Chat Widget (WhatsAppWidget.tsx)');
  renderBullet('Floating Quick Action', 'Non-intrusive floating button anchored to bottom-right of all public pages.');
  renderBullet('Pre-Filled Consultation Message', 'Launches WhatsApp Web/Mobile with pre-configured introductory text for rapid responses.');

  renderSectionTitle('Interactive Integration Hub Graphic (IntegrationHubGraphic.tsx)');
  renderBullet('Interactive Architectural Canvas', 'Visual tech stack ecosystem showcasing API, database, and cloud integrations.');
  renderBullet('Brutalist Bauhaus Accordion', 'Clean collapsible accordion for FAQs and technical breakdowns with smooth GSAP animations.');

  // ==========================================
  // CHAPTER 08
  // ==========================================
  startNewChapterPage('08', 'Technical SEO Infrastructure, Schemas & Security Protocols');
  renderParagraph(
    'Search engine dominance requires rigorous technical compliance. Traffic SEO implements full automation across indexing, crawling protocols, social unfurling, and route security.'
  );

  renderSectionTitle('Dynamic XML Sitemap (src/app/sitemap.ts)');
  renderParagraph(
    'Dynamically generated at /sitemap.xml. It queries all static pages, active service offerings, portfolio case studies, and published blog posts. Each entry includes priority weighting (0.5 to 1.0), changeFrequency, and lastModified date.'
  );

  renderSectionTitle('Dynamic Robots.txt Configuration (src/app/robots.ts)');
  renderParagraph(
    'Served at /robots.txt. Configured to allow complete crawling for major search engines and modern AI crawlers (GPTBot, ClaudeBot, PerplexityBot) while strictly disallowing private administrative paths (/codemineralbase, /api/).'
  );

  renderSectionTitle('Dynamic RSS Feed Syndication (src/app/feed.xml/route.ts)');
  renderParagraph(
    'Automatically compiles published articles into valid RSS 2.0 XML format for feed aggregators, newsletter automation, and syndication networks.'
  );

  renderSectionTitle('Automated Dynamic OpenGraph Cards (src/app/opengraph-image.tsx)');
  renderParagraph(
    'Uses Next.js ImageResponse edge rendering to generate 1200x630 pixel PNG social preview cards dynamically, featuring branded typography, badges, and titles for crisp unfurling on WhatsApp, LinkedIn, X, and Facebook.'
  );

  renderSectionTitle('JSON-LD Structured Data Suite (StructuredData.tsx)');
  renderBullet('Organization Schema', 'Defines Code Minerals corporate identity, logo, social profiles, and contact points.');
  renderBullet('WebSite & SearchAction Schema', 'Enables Google Sitelinks Search Box capability in search results.');
  renderBullet('Service Schema', 'Microdata definitions for software engineering, SaaS, AI, and SEO service lines.');
  renderBullet('FAQPage Schema', 'Enables rich expandable FAQ accordions directly within Google search result pages.');
  renderBullet('BreadcrumbList Schema', 'Hierarchical navigation trail assisting search engines in mapping site structure.');

  renderSectionTitle('Security & Route Isolation');
  renderBullet('Route Protection', 'Protects admin dashboard (/codemineralbase) with credential verification and session lock.');
  renderBullet('Vulnerability Filtering', 'Silently drops unauthorized scanner probes seeking wp-login, .env, or .git.');
  renderBullet('Sanitized Database Inputs', 'Strict Mongoose schema validation preventing NoSQL injection and malformed payloads.');

  // ==========================================
  // CHAPTER 09
  // ==========================================
  startNewChapterPage('09', 'Complete Feature Reference & Verification Matrix');
  renderParagraph(
    'The following matrix provides an executive summary of all features implemented across Traffic SEO, verifying their implementation status, location in code, and operational capabilities.'
  );

  renderTable(
    ['Feature Module', 'Source Component / Path', 'Status', 'Core Functionality'],
    [
      ['Client Visitor Tracker', 'src/components/VisitorTracker.tsx', 'ACTIVE', 'Beacon telemetry, client hints, duration ping'],
      ['Bot Interceptor', 'src/middleware.ts', 'ACTIVE', 'Edge regex catching Google, Bing, AI & Social bots'],
      ['IP Geolocation Engine', 'src/lib/visitorStore.ts', 'ACTIVE', 'Dual IP lookup + reverse geocoding to address'],
      ['Visitor Analytics UI', 'AdminDashboardClient.tsx (Tab 3)', 'ACTIVE', 'Live KPIs, flags, address, duration, XLSX export'],
      ['Bot Analytics Console', 'AdminDashboardClient.tsx (Tab 3)', 'ACTIVE', 'AI vs Search vs SEO bot classification & metrics'],
      ['Internal Bot Audit PDF', 'src/lib/botAuditPdfGenerator.ts', 'ACTIVE', 'One-click multi-page crawler diagnostic PDF'],
      ['Inquiries CRM Dashboard', 'AdminDashboardClient.tsx (Tab 1)', 'ACTIVE', 'Pipeline status, notes, click-to-call, XLSX export'],
      ['Blog Editorial CMS', 'AdminDashboardClient.tsx (Tab 2)', 'ACTIVE', 'Full CRUD, WYSIWYG editor, draft/publish toggle'],
      ['SEO Meta Management', 'AdminDashboardClient.tsx (Tab 2)', 'ACTIVE', 'Slug, meta title/desc, canonical, OG image, keywords'],
      ['Cost Estimator Tool', 'src/components/ProjectCostEstimator.tsx', 'ACTIVE', 'Real-time project pricing, modules & lead capture'],
      ['Consultation Modal', 'src/components/BookingModal.tsx', 'ACTIVE', 'Appointment calendar & scope intake modal'],
      ['WhatsApp Live Chat', 'src/components/WhatsAppWidget.tsx', 'ACTIVE', 'Floating launcher with prefilled conversation'],
      ['Dynamic XML Sitemap', 'src/app/sitemap.ts', 'ACTIVE', 'Dynamic /sitemap.xml for blogs, services & routes'],
      ['Dynamic Robots.txt', 'src/app/robots.ts', 'ACTIVE', 'Indexation rules + AI crawler allow directives'],
      ['JSON-LD Structured Data', 'src/components/StructuredData.tsx', 'ACTIVE', 'Organization, WebSite, FAQ & Service schemas'],
      ['Dynamic OpenGraph Card', 'src/app/opengraph-image.tsx', 'ACTIVE', 'Edge-rendered 1200x630 branded social share cards'],
    ],
    [36, 48, 18, 76]
  );

  cursorY += 2;
  renderCallout(
    'Final Implementation Verification Note',
    'All features listed in this document are fully implemented, verified, and active in the codebase. As specifically requested by the user, the external URL audit PDF generator feature was excluded from this documentation, leaving a comprehensive operational guide for Traffic SEO.',
    'VERIFIED COMPLETE'
  );

  // ==========================================
  // BACK-PROPAGATE DYNAMIC TOC ONTO PAGE 1
  // ==========================================
  doc.setPage(1);
  const tocTitles = [
    { num: '01', title: 'Core Technology Stack & System Architecture' },
    { num: '02', title: 'Real-Time Visitor Tracking & Telemetry System' },
    { num: '03', title: 'Bot, Crawler & AI Search Engine Detection Engine' },
    { num: '04', title: 'Traffic Analytics & Geo-Intelligence Admin Console' },
    { num: '05', title: 'Lead Management & Customer Relationship Management (CRM)' },
    { num: '06', title: 'Blog Content Management System (CMS) & SEO Publishing Suite' },
    { num: '07', title: 'Interactive Client-Facing Conversion Modules' },
    { num: '08', title: 'Technical SEO Infrastructure, Schemas & Security Protocols' },
    { num: '09', title: 'Complete Feature Reference & Verification Matrix' },
  ];

  let dynamicTocY = 179;
  tocTitles.forEach((item, idx) => {
    const pageNum = chapterPages[item.num] || (idx + 2);
    doc.setFillColor(idx % 2 === 0 ? 255 : 249, idx % 2 === 0 ? 255 : 250, idx % 2 === 0 ? 255 : 252);
    doc.rect(leftMargin, dynamicTocY - 4, contentWidth, 7.2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(...accentColor);
    doc.text(item.num, leftMargin + 3, dynamicTocY + 1.2);

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(...textDark);
    doc.text(item.title, leftMargin + 13, dynamicTocY + 1.2);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(...textMuted);
    doc.text(`Page ${pageNum}`, pageWidth - rightMargin - 16, dynamicTocY + 1.2);

    dynamicTocY += 7.8;
  });

  // Footer on all pages
  const totalPages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...textMuted);

    // Left footer
    doc.text('Code Minerals | Traffic SEO Engine — Confidential System Specification', leftMargin, pageHeight - 10);

    // Right footer (Page X of Y)
    const pageStr = `Page ${i} of ${totalPages}`;
    doc.text(pageStr, pageWidth - rightMargin - doc.getTextWidth(pageStr), pageHeight - 10);

    // Footer line
    doc.setDrawColor(...borderLight);
    doc.setLineWidth(0.3);
    doc.line(leftMargin, pageHeight - 13, pageWidth - rightMargin, pageHeight - 13);
  }

  const outputPath = path.join(process.cwd(), 'Traffic_SEO_Complete_Features_Documentation.pdf');
  const pdfBytes = doc.output('arraybuffer');
  fs.writeFileSync(outputPath, Buffer.from(pdfBytes));

  console.log('PDF re-generated cleanly at:', outputPath);
  console.log('Total pages:', totalPages);
  console.log('Chapter pages map:', chapterPages);
}

generateDocumentationPdf();
