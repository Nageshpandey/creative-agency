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
  client: string;
  year: string;
  color: 'red' | 'blue' | 'yellow';
}

export const workData: WorkProject[] = [
  {
    id: '1',
    slug: 'ai-document-intelligence-platform',
    category: 'AI Solution',
    title: 'Enterprise AI Document Intelligence Engine',
    shortDescription: 'Custom LLM-powered platform automating document processing, classification, and data extraction for financial workflows.',
    fullDescription: 'Designed and engineered an automated AI document engine capable of parsing unstructured PDFs, contracts, and financial statements with 99.2% extraction accuracy.',
    technologies: ['Next.js', 'Python', 'OpenAI API', 'Vector DB', 'Material UI'],
    challenge: 'Manual processing of over 10,000 monthly compliance documents caused severe operational bottlenecks and human error.',
    solution: 'Engineered an asynchronous pipeline combining optical character recognition (OCR) and custom RAG embeddings to automatically parse and index documents in real-time.',
    results: [
      '85% reduction in manual document processing time',
      'Instant search capability across 50,000+ indexed pages',
      '$180,000 annual operational cost savings',
    ],
    client: 'FinTech Enterprise Partner',
    year: '2025',
    color: 'blue',
  },
  {
    id: '2',
    slug: 'scalable-saas-subscription-portal',
    category: 'SaaS',
    title: 'Multi-Tenant SaaS Resource Management System',
    shortDescription: 'Full-stack cloud subscription platform featuring automated user onboarding, team RBAC permissions, and tier billing.',
    fullDescription: 'Built from zero to launch, this SaaS platform enables mid-market enterprises to manage distributed field assets with live telemetry and automated maintenance alerts.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Stripe Billing', 'MUI'],
    challenge: 'Legacy desktop tools lacked remote syncing, resulting in data fragmentation across regional offices.',
    solution: 'Architected a multi-tenant cloud application with role-based access controls (RBAC), real-time WebSockets, and seamless automated Stripe billing.',
    results: [
      'Scaled to 12,000 active daily business users within 4 months',
      '99.98% cloud service uptime across regions',
      '3.2x growth in monthly recurring revenue (MRR)',
    ],
    client: 'Global Logistics Tech',
    year: '2025',
    color: 'red',
  },
  {
    id: '3',
    slug: 'b2b-executive-analytics-dashboard',
    category: 'Dashboard',
    title: 'Real-Time Operational Analytics & Admin Suite',
    shortDescription: 'High-performance admin dashboard consolidating multi-region sales, inventory telemetry, and performance metrics.',
    fullDescription: 'A unified Bauhaus-inspired executive command center built for rapid data comprehension, complex filtering, and automated CSV/PDF export workflows.',
    technologies: ['Next.js App Router', 'TypeScript', 'Recharts', 'Material UI', 'REST APIs'],
    challenge: 'Executives struggled with delayed weekly spreadsheet reports that obscured critical supply chain bottlenecks.',
    solution: 'Deployed a real-time web portal that streams telemetry metrics from 4 distinct ERP systems into an interactive single-page dashboard.',
    results: [
      'Sub-second query performance on 5M+ database rows',
      'Real-time automated alerting for inventory anomalies',
      '100% executive adoption rate across 6 regional offices',
    ],
    client: 'Supply Chain Solutions Inc',
    year: '2024',
    color: 'yellow',
  },
  {
    id: '4',
    slug: 'cross-platform-healthcare-app',
    category: 'Mobile App',
    title: 'Patient Telemedicine & Appointment Suite',
    shortDescription: 'HIPAA-compliant mobile application offering encrypted video consultation, digital prescriptions, and vital tracking.',
    fullDescription: 'Created a cross-platform mobile experience that seamlessly connects patients with specialized care providers via automated scheduling and secure messaging.',
    technologies: ['React Native', 'Node.js', 'WebRTC', 'PostgreSQL', 'AWS'],
    challenge: 'High patient drop-off rates due to complicated booking systems and lack of mobile prescription tracking.',
    solution: 'Designed an intuitive mobile app workflow with 1-click appointment booking, push notifications, and automated prescription renewal.',
    results: [
      '4.8/5 app store rating across iOS and Android',
      '45% increase in completed telehealth visits',
      'Zero security or compliance audit flags',
    ],
    client: 'CarePlus Digital Health',
    year: '2024',
    color: 'blue',
  },
];
