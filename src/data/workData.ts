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
    fullDescription: 'Code Minerals engineered a high-performance web application portal and modern e-commerce storefront for an international consumer brand. Designed for peak traffic events, the platform delivers server-side rendering (SSR), incremental static regeneration (ISR), and seamless checkout integration.',
    technologies: ['Next.js 16', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Stripe'],
    challenge: 'The legacy monolithic storefront suffered from slow 4.2-second page loads, poor Core Web Vitals scores, and severe server crashes during promotional sales.',
    solution: 'Re-architected the application on Next.js 16 App Router with edge caching, headless API integration, and automated image optimization pipelines.',
    results: [
      '68% improvement in Core Web Vitals (LCP reduced to sub-800ms)',
      '42% surge in completed checkout conversion rates',
      'Zero downtime during 50,000 concurrent visitor flash sale traffic spikes',
    ],
    metrics: [
      { label: 'Page Load', value: '< 800ms' },
      { label: 'Conversions', value: '+42%' },
      { label: 'Uptime', value: '100%' },
    ],
    client: 'Apex Consumer Global',
    year: '2025',
    color: 'blue',
  },
  {
    id: '2',
    slug: 'global-fintech-payment-portal',
    category: 'Web Application',
    title: 'Global Merchant Payments & Digital Financial Portal',
    shortDescription: 'Secure Web Application for multi-currency merchant payment processing, compliance verification, and bank settlement.',
    fullDescription: 'Designed and deployed a high-security web portal enabling international merchants to accept credit card payments, digital wallets, and automated payouts across 30+ currencies with real-time risk evaluation.',
    technologies: ['React.js', 'Next.js', 'Node.js', 'PostgreSQL', 'Stripe Connect', 'MUI'],
    challenge: 'Fragmented regional payment gateways caused high transaction decline rates and delayed merchant fund settlements by up to 5 business days.',
    solution: 'Architected a unified Next.js web portal with multi-region API connectivity, automated ledger reconciliation, and instant payout notifications.',
    results: [
      'Processed $45M+ in secure merchant transaction volume in year 1',
      'Sub-150ms API response times across international regions',
      'Zero security audit flags during PCI-DSS Level 1 compliance certification',
    ],
    metrics: [
      { label: 'Volume Processed', value: '$45M+' },
      { label: 'API Latency', value: '< 150ms' },
      { label: 'Compliance', value: 'PCI-DSS L1' },
    ],
    client: 'PayGlobe Financial Network',
    year: '2025',
    color: 'red',
  },

  // 2. SAAS PLATFORMS
  {
    id: '3',
    slug: 'scalable-saas-subscription-portal',
    category: 'SaaS',
    title: 'Multi-Tenant SaaS Resource Management System',
    shortDescription: 'Full-stack cloud subscription platform featuring automated user onboarding, team RBAC permissions, and Stripe tier billing.',
    fullDescription: 'Built from zero to scale, this multi-tenant SaaS platform enables logistics enterprises to manage remote field assets with live telemetry, maintenance scheduling, and automated invoice triggers.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe Billing API', 'WebSockets', 'MUI'],
    challenge: 'Fragmented legacy desktop databases lacked real-time sync across regional fulfillment hubs, causing asset tracking delays and billing discrepancies.',
    solution: 'Engineered a cloud-native multi-tenant architecture with tenant DB isolation, real-time WebSocket telemetry, and automated tier billing integrated via Stripe API webhooks.',
    results: [
      'Scaled to 14,500 active daily business users within 4 months of launch',
      '99.99% multi-region cloud service availability',
      '3.4x surge in Monthly Recurring Revenue (MRR) within 6 months',
    ],
    metrics: [
      { label: 'Active Users', value: '14.5k+' },
      { label: 'MRR Growth', value: '3.4x' },
      { label: 'Uptime', value: '99.99%' },
    ],
    client: 'Global Logistics Tech Solutions',
    year: '2025',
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
      'Acquired 250+ paid agency subscribers within 90 days of launch',
      '$42,000 Monthly Recurring Revenue (MRR) achieved in Q2',
      '99.9% active subscriber retention rate',
    ],
    metrics: [
      { label: 'Monthly Revenue', value: '$42k MRR' },
      { label: 'Active Agencies', value: '250+' },
      { label: 'Retention', value: '99.9%' },
    ],
    client: 'SprintFlow SaaS',
    year: '2025',
    color: 'yellow',
  },

  // 3. AI SOLUTIONS
  {
    id: '5',
    slug: 'ai-document-intelligence-platform',
    category: 'AI Solution',
    title: 'Enterprise AI Document Intelligence Engine',
    shortDescription: 'Custom LLM-powered platform automating document processing, classification, and RAG data extraction with 99.2% precision.',
    fullDescription: 'Designed and engineered an automated AI document processing engine capable of parsing unstructured financial contracts, invoices, and compliance documentation without human manual keying.',
    technologies: ['Next.js 16', 'Python', 'OpenAI API', 'Pinecone Vector DB', 'FastAPI', 'Material UI'],
    challenge: 'Manual compliance review of over 12,000 monthly multi-page financial documents created severe operational bottlenecks, high wage costs, and an unacceptable 4.8% error rate.',
    solution: 'Architected an asynchronous RAG processing pipeline using OCR extraction, text embedding indexing in Pinecone vector storage, and fine-tuned LLM classification for real-time document analysis.',
    results: [
      '85% reduction in manual document verification cycle time',
      'Instant semantic search across 50,000+ indexed compliance pages',
      '$180,000 annual operational overhead savings',
      'Zero compliance security flags during third-party audit',
    ],
    metrics: [
      { label: 'Accuracy Rate', value: '99.2%' },
      { label: 'Time Saved', value: '85%' },
      { label: 'Cost Savings', value: '$180k/yr' },
    ],
    client: 'FinTech Enterprise Global',
    year: '2025',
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
      '94% positive customer satisfaction (CSAT) rating',
    ],
    metrics: [
      { label: 'Auto-Resolved', value: '74%' },
      { label: 'Response Time', value: '12 sec' },
      { label: 'CSAT Rating', value: '94%' },
    ],
    client: 'CloudScale Technologies',
    year: '2025',
    color: 'yellow',
  },

  // 4. MOBILE APPS
  {
    id: '7',
    slug: 'cross-platform-healthcare-app',
    category: 'Mobile App',
    title: 'Patient Telemedicine & Video Consultation Suite',
    shortDescription: 'HIPAA-compliant cross-platform mobile application offering encrypted video consultation, digital prescriptions, and vital tracking.',
    fullDescription: 'Created a cross-platform mobile application connecting patients with specialized medical providers via 1-click scheduling, WebRTC video consultation, and instant pharmacy prescription sync.',
    technologies: ['React Native', 'Node.js', 'WebRTC', 'PostgreSQL', 'AWS Cloud'],
    challenge: 'High patient consultation drop-off rates caused by complex web registration forms and lack of mobile prescription tracking.',
    solution: 'Designed an intuitive React Native mobile workflow with push notifications, WebRTC peer video encryption, and instant digital prescription renewals.',
    results: [
      '4.9/5 app store rating across iOS App Store and Google Play Store',
      '48% increase in completed patient telehealth consultations',
      'Zero security or HIPAA compliance audit flags',
    ],
    metrics: [
      { label: 'App Rating', value: '4.9★' },
      { label: 'Consultations', value: '+48%' },
      { label: 'Compliance', value: '100%' },
    ],
    client: 'CarePlus Digital Health Network',
    year: '2024',
    color: 'blue',
  },
  {
    id: '8',
    slug: 'native-android-logistics-fleet-app',
    category: 'Mobile App',
    title: 'Native Android Fleet Tracking & Route Optimization App',
    shortDescription: 'High-performance Kotlin Android application for real-time GPS telemetry, driver route optimization, and offline proof of delivery.',
    fullDescription: 'Developed a native Android application built for enterprise handhelds and smartphones, providing logistics drivers with turn-by-turn route updates, barcode scanning, and offline sync.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android Room DB', 'Google Maps API', 'Node.js'],
    challenge: 'Drivers lost cellular connectivity on rural routes, causing lost delivery scans and delayed customer tracking updates.',
    solution: 'Built a native Kotlin app with local Room database offline caching, background location sync workers, and automatic data upload upon signal recovery.',
    results: [
      '100% offline scan recovery without data loss across 50,000 monthly trips',
      '22% reduction in fuel consumption via automated route optimization',
      'Successfully deployed across 1,200 handheld Android terminals',
    ],
    metrics: [
      { label: 'Terminals', value: '1,200+' },
      { label: 'Offline Sync', value: '100%' },
      { label: 'Fuel Saved', value: '22%' },
    ],
    client: 'TransitLogix Freight',
    year: '2024',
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
    solution: 'Deployed a real-time Next.js web application that streams telemetry data from 4 distinct ERP APIs into an interactive, zero-latency dashboard suite.',
    results: [
      'Sub-second query execution across 5M+ historical database rows',
      'Automated real-time inventory anomaly alerts',
      '100% executive team adoption across 6 global distribution centers',
    ],
    metrics: [
      { label: 'Query Speed', value: '< 200ms' },
      { label: 'Data Rows', value: '5M+' },
      { label: 'Adoption', value: '100%' },
    ],
    client: 'Supply Chain Solutions Inc',
    year: '2024',
    color: 'yellow',
  },
  {
    id: '10',
    slug: 'healthcare-patient-telemetry-dashboard',
    category: 'Dashboard',
    title: 'Hospital Patient Telemetry & ICU Monitoring Command Suite',
    shortDescription: 'Real-time healthcare analytics dashboard visualizing vital sensor data, patient alerts, and bed occupancy rates.',
    fullDescription: 'Built a high-reliability medical telemetry dashboard for hospital intensive care units. Displays live ECG, pulse-oximetry, and vital trends with sub-second alert triggers for medical staff.',
    technologies: ['Next.js App Router', 'TypeScript', 'WebSockets', 'Recharts', 'Material UI'],
    challenge: 'Monolithic legacy hospital monitoring screens lacked unified patient data views across ICU wards.',
    solution: 'Engineered a low-latency WebSockets web dashboard displaying synchronized vital streams across 120 hospital ICU beds.',
    results: [
      'Sub-100ms vital sensor telemetry updates',
      'Zero system crashes during 12 months of continuous 24/7 operation',
      'Adopted across 4 major hospital medical centers',
    ],
    metrics: [
      { label: 'Latency', value: '< 100ms' },
      { label: 'Uptime', value: '100%' },
      { label: 'ICU Beds', value: '120+' },
    ],
    client: 'Metro Health Systems',
    year: '2024',
    color: 'blue',
  },
];
