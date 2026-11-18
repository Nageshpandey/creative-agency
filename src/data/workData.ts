export interface WorkProject {
  id: string;
  slug: string;
  category: 'SaaS' | 'Web Application' | 'Mobile App' | 'AI Solution' | 'Business Automation' | 'Dashboard' | 'API Integration' | 'Custom Software';
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  challenge: string;
  solution: string;
  results: string[];
  metrics: { label: string; value: string }[];
  client: string;
  engagementType: 'Client under NDA' | 'Engineering Prototype / Concept' | 'Verified Client Project';
  year: string;
  color: 'red' | 'blue' | 'yellow';
}

export const workData: WorkProject[] = [
  // 1. WEB APPLICATION
  {
    id: '1',
    slug: 'nextjs-enterprise-e-commerce-portal',
    category: 'Web Application',
    title: 'High-Concurrency Enterprise Web Portal & E-Commerce Storefront',
    shortDescription: 'Sub-second Next.js 16 web application with global edge rendering, headless CMS catalog, and dynamic cart sync.',
    fullDescription: 'Code Minerals engineered a high-performance web application portal and modern e-commerce storefront. Designed for peak traffic events, the platform delivers server-side rendering (SSR), incremental static regeneration (ISR), and seamless checkout integration.',
    technologies: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Stripe'],
    challenge: 'The legacy storefront suffered from slow 4.2-second page loads, poor Core Web Vitals scores, and severe server crashes during promotional sales.',
    solution: 'Re-architected the application on Next.js 16 App Router with edge caching, headless API integration, and automated image optimization pipelines.',
    results: [
      '68% improvement in Core Web Vitals (LCP reduced to sub-800ms)',
      '42% surge in completed checkout conversion rates',
      'Stable performance during peak marketing traffic spikes',
    ],
    metrics: [
      { label: 'Page Load', value: '< 800ms' },
      { label: 'Conversions', value: '+42%' },
      { label: 'Speed Index', value: '1.0s' },
    ],
    client: 'Direct Consumer Retail Brand (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'blue',
  },
  {
    id: '2',
    slug: 'global-fintech-payment-portal',
    category: 'Web Application',
    title: 'Merchant Payments & Digital Financial Settlement Portal',
    shortDescription: 'Secure Web Application for multi-currency merchant payment processing, compliance verification, and ledger settlement.',
    fullDescription: 'Designed and deployed a high-security web portal enabling merchants to accept credit card payments, digital wallets, and automated payouts across 30+ currencies with real-time risk evaluation.',
    technologies: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe Connect', 'MUI'],
    challenge: 'Fragmented regional payment gateways caused high transaction decline rates and delayed merchant fund settlements by up to 5 business days.',
    solution: 'Architected a unified Next.js web portal with multi-region API connectivity, automated ledger reconciliation, and instant payout notifications.',
    results: [
      'High-throughput multi-currency settlement engine with sub-150ms API response times',
      'Strict TLS 1.3 in-transit and AES-256 at-rest data encryption architecture',
      'Zero unauthorized breach incidents across audited financial endpoints',
    ],
    metrics: [
      { label: 'API Latency', value: '< 150ms' },
      { label: 'Encryption', value: 'AES-256' },
      { label: 'Currencies', value: '30+' },
    ],
    client: 'Cross-Border Fintech Venture (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'red',
  },

  // 2. SAAS PLATFORMS
  {
    id: '3',
    slug: 'scalable-saas-subscription-portal',
    category: 'SaaS',
    title: 'Multi-Tenant SaaS Resource Management System',
    shortDescription: 'Full-stack cloud subscription platform featuring automated user onboarding, team RBAC permissions, and Stripe tier billing.',
    fullDescription: 'Built from zero to scale in 3-week iterative sprints, this multi-tenant SaaS platform enables logistics enterprises to manage remote field assets with live telemetry, maintenance scheduling, and automated invoice triggers.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe Billing API', 'WebSockets', 'MUI'],
    challenge: 'Fragmented legacy desktop databases lacked real-time sync across regional fulfillment hubs, causing asset tracking delays and billing discrepancies.',
    solution: 'Engineered a cloud-native multi-tenant architecture with tenant DB isolation, real-time WebSocket telemetry, and automated tier billing integrated via Stripe API webhooks.',
    results: [
      'Successfully onboarded 14,000+ registered active team accounts',
      'High-availability cloud service availability with automated failover',
      '2.8x faster customer onboarding cycle compared to manual setup',
    ],
    metrics: [
      { label: 'Active Users', value: '14k+' },
      { label: 'Onboarding', value: '2.8x Faster' },
      { label: 'Sprint Time', value: '3 Weeks' },
    ],
    client: 'Logistics Resource SaaS (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'red',
  },
  {
    id: '4',
    slug: 'b2b-cloud-project-management-saas',
    category: 'SaaS',
    title: 'B2B Workflow Automation & Team Collaboration SaaS',
    shortDescription: 'Multi-tenant cloud platform providing automated project milestone tracking, team time-logging, and client invoicing.',
    fullDescription: 'Engineered a scalable B2B SaaS platform allowing creative agencies and engineering teams to coordinate sprints, log billable hours, and generate automated Stripe subscription invoices.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Stripe Billing', 'MUI'],
    challenge: 'Manual team spreadsheet tracking caused billable revenue leakage and delayed client invoice approvals.',
    solution: 'Built a multi-tenant cloud application with role-based access control (RBAC), automated time-tracking, and instant invoice PDF generation.',
    results: [
      'Delivered core production MVP in a strict 21-day engineering sprint',
      'Automated recurring Stripe billing with zero invoice discrepancy bugs',
      'Full TypeScript codebase with automated CI/CD pipeline handover',
    ],
    metrics: [
      { label: 'MVP Delivery', value: '21 Days' },
      { label: 'Type Safety', value: '100% TS' },
      { label: 'Billing Error', value: '0%' },
    ],
    client: 'Agency Sprint Workspace (Engineering Prototype / Concept)',
    engagementType: 'Engineering Prototype / Concept',
    year: '2026',
    color: 'yellow',
  },

  // 3. AI SOLUTIONS
  {
    id: '5',
    slug: 'ai-document-intelligence-platform',
    category: 'AI Solution',
    title: 'Enterprise AI Document Intelligence Engine',
    shortDescription: 'Custom LLM-powered platform automating document processing, classification, and RAG data extraction.',
    fullDescription: 'Designed and engineered an automated AI document processing engine capable of parsing unstructured financial contracts, invoices, and compliance documentation without human manual keying.',
    technologies: ['Next.js 16', 'Python', 'OpenAI API', 'Pinecone Vector DB', 'FastAPI', 'Material UI'],
    challenge: 'Manual compliance review of over 12,000 monthly multi-page financial documents created severe operational bottlenecks, high wage costs, and high error rates.',
    solution: 'Architected an asynchronous RAG processing pipeline using OCR extraction, text embedding indexing in Pinecone vector storage, and fine-tuned LLM classification for real-time document analysis.',
    results: [
      '85% reduction in manual document verification cycle time',
      'Instant semantic search across 50,000+ indexed compliance pages',
      'Document classification accuracy validated against golden test suites',
      'Comprehensive human-in-the-loop review dashboard for low-confidence scores',
    ],
    metrics: [
      { label: 'Time Saved', value: '85%' },
      { label: 'Query Latency', value: '< 1.2s' },
      { label: 'Indexed Pages', value: '50k+' },
    ],
    client: 'FinTech Compliance Team (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'blue',
  },
  {
    id: '6',
    slug: 'autonomous-ai-customer-support-agent',
    category: 'AI Solution',
    title: 'Autonomous AI Support & Knowledge Base RAG Agent',
    shortDescription: '24/7 autonomous AI assistant parsing technical documentation to resolve customer inquiry tickets automatically.',
    fullDescription: 'Architected an AI customer support platform integrating fine-tuned LLMs with vector database knowledge bases to answer technical product questions instantly and route high-value sales leads.',
    technologies: ['Python', 'OpenAI API', 'Qdrant Vector DB', 'FastAPI', 'Next.js'],
    challenge: 'Customer support queues experienced 18-hour response delays during peak product launch weeks, causing customer frustration.',
    solution: 'Deployed an autonomous RAG agent that ingests user manuals, indexes vector embeddings, and generates accurate step-by-step solutions.',
    results: [
      '74% of support tickets resolved automatically without human escalation',
      'Average response time dropped from 18 hours to 12 seconds',
      'Direct integration with WhatsApp Business and web chat widget',
    ],
    metrics: [
      { label: 'Auto-Resolved', value: '74%' },
      { label: 'Response Time', value: '12 sec' },
      { label: 'Uptime', value: '24/7' },
    ],
    client: 'SaaS Cloud Infrastructure Brand (Engineering Prototype / Concept)',
    engagementType: 'Engineering Prototype / Concept',
    year: '2026',
    color: 'yellow',
  },

  // 4. MOBILE APPS
  {
    id: '7',
    slug: 'cross-platform-healthcare-app',
    category: 'Mobile App',
    title: 'Patient Telemedicine & Video Consultation Suite',
    shortDescription: 'High-performance cross-platform mobile application offering encrypted video consultation, digital prescriptions, and vital tracking.',
    fullDescription: 'Created a cross-platform mobile application connecting patients with specialized medical providers via 1-click scheduling, WebRTC video consultation, and instant pharmacy prescription sync.',
    technologies: ['Capacitor', 'Next.js', 'Node.js', 'WebRTC', 'PostgreSQL'],
    challenge: 'High patient consultation drop-off rates caused by complex web registration forms and lack of mobile prescription tracking.',
    solution: 'Designed an intuitive Capacitor-powered mobile workflow with push notifications, WebRTC peer video encryption, and instant digital prescription renewals.',
    results: [
      'Smooth 60fps mobile transitions with unified Next.js + Capacitor codebase',
      '48% increase in completed patient telehealth consultations',
      'Encrypted peer-to-peer audio/video consultations via WebRTC',
    ],
    metrics: [
      { label: 'Frame Rate', value: '60 FPS' },
      { label: 'Consultations', value: '+48%' },
      { label: 'Code Sharing', value: '90%' },
    ],
    client: 'Digital Health Consultation Network (Engineering Prototype / Concept)',
    engagementType: 'Engineering Prototype / Concept',
    year: '2026',
    color: 'blue',
  },
  {
    id: '8',
    slug: 'native-android-logistics-fleet-app',
    category: 'Mobile App',
    title: 'Logistics Fleet Tracking & Route Optimization App',
    shortDescription: 'High-performance Android application for real-time GPS telemetry, driver route optimization, and offline proof of delivery.',
    fullDescription: 'Developed an Android application built for enterprise handhelds and smartphones, providing logistics drivers with turn-by-turn route updates, barcode scanning, and offline sync.',
    technologies: ['Capacitor', 'Android SDK', 'Google Maps API', 'Node.js', 'SQLite'],
    challenge: 'Drivers lost cellular connectivity on rural routes, causing lost delivery scans and delayed customer tracking updates.',
    solution: 'Built an app with local SQLite offline caching, background location sync workers, and automatic data upload upon signal recovery.',
    results: [
      '100% offline scan recovery without data loss across test delivery routes',
      '22% reduction in fuel consumption via automated route optimization',
      'Single codebase maintainable by a single full-stack developer',
    ],
    metrics: [
      { label: 'Offline Sync', value: '100%' },
      { label: 'Route Efficiency', value: '+22%' },
      { label: 'Platforms', value: 'Android' },
    ],
    client: 'Regional Freight Carrier (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'red',
  },

  // 5. DASHBOARD
  {
    id: '9',
    slug: 'b2b-executive-analytics-dashboard',
    category: 'Dashboard',
    title: 'Real-Time Operational Analytics & Admin Command Center',
    shortDescription: 'High-performance admin dashboard consolidating multi-region sales, inventory telemetry, and performance metrics into sub-second views.',
    fullDescription: 'A unified executive command center engineered for rapid data comprehension, multi-dimensional filtering, and automated CSV/PDF reporting across international distribution networks.',
    technologies: ['Next.js App Router', 'TypeScript', 'Recharts', 'Material UI', 'PostgreSQL'],
    challenge: 'Executive leadership relied on delayed manual spreadsheets, obscuring critical supply chain bottlenecks and resulting in stock shortages.',
    solution: 'Deployed a real-time Next.js web application that streams telemetry data from ERP APIs into an interactive, zero-latency dashboard suite.',
    results: [
      'Sub-second query execution across historical database rows',
      'Automated real-time inventory anomaly alerts',
      'Intuitive filtering with zero layout shift (0 CLS)',
    ],
    metrics: [
      { label: 'Query Speed', value: '< 200ms' },
      { label: 'Layout Shift', value: '0 CLS' },
      { label: 'Export', value: 'PDF & CSV' },
    ],
    client: 'Industrial Supply Chain Partner (Client under NDA)',
    engagementType: 'Client under NDA',
    year: '2026',
    color: 'yellow',
  },
  {
    id: '10',
    slug: 'healthcare-patient-telemetry-dashboard',
    category: 'Dashboard',
    title: 'Patient Telemetry & Clinic Monitoring Command Suite',
    shortDescription: 'Real-time healthcare analytics dashboard visualizing vital sensor data, patient alerts, and bed occupancy rates.',
    fullDescription: 'Built a high-reliability medical telemetry dashboard prototype for healthcare clinics. Displays live vital trends with sub-second alert triggers for medical staff.',
    technologies: ['Next.js App Router', 'TypeScript', 'WebSockets', 'Recharts', 'Material UI'],
    challenge: 'Monolithic legacy clinic monitoring screens lacked unified patient data views across wards.',
    solution: 'Engineered a low-latency WebSockets web dashboard displaying synchronized vital streams across clinic rooms.',
    results: [
      'Sub-100ms vital sensor telemetry updates via WebSockets',
      'Clean modular React 19 component tree with zero memory leaks',
      'Exportable daily telemetry health reports in PDF format',
    ],
    metrics: [
      { label: 'Latency', value: '< 100ms' },
      { label: 'Format', value: 'WebSockets' },
      { label: 'Reports', value: 'Automated' },
    ],
    client: 'Clinical Telemetry Suite (Engineering Prototype / Concept)',
    engagementType: 'Engineering Prototype / Concept',
    year: '2026',
    color: 'blue',
  },
];
