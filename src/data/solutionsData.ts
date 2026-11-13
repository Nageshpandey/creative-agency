export interface SolutionItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  color: 'red' | 'blue' | 'yellow' | 'white';
}

export const solutionsData: SolutionItem[] = [
  {
    id: '1',
    title: 'Next.js Performance & 95+ PageSpeed Sprint',
    subtitle: 'Sub-second load times & Core Web Vitals in 48 Hours',
    description:
      'Stop losing 40% of potential buyers to slow loading speeds. We eliminate render-blocking CSS, optimize hydration bottlenecks, implement Edge ISR caching, and push your web app to 95+ Mobile & Desktop PageSpeed guaranteed.',
    features: [
      'Guaranteed 95+ PageSpeed Score',
      'Sub-Second LCP (< 1.5s) & 0 CLS Shift',
      'Edge CDN & ISR Static Caching',
      '48-Hour Rapid Engineering Sprint',
    ],
    color: 'red',
  },
  {
    id: '2',
    title: 'SaaS MVP Launchpad (3 Weeks - Fixed Price)',
    subtitle: 'Production-ready SaaS with Auth, Stripe & DB in 21 Days',
    description:
      'Founders waste 6+ months and thousands with bloated dev agencies. We ship a battle-tested Next.js + MongoDB/PostgreSQL SaaS platform with multi-tenant auth, Stripe recurring subscriptions, team roles, and clean UI in 3 weeks flat.',
    features: [
      'Production Launch in 21 Days',
      'Multi-Tenant Auth & RBAC Permissions',
      'Stripe Recurring Billing & Webhook Suite',
      'Fixed Timeline, Scope & Zero Tech Debt',
    ],
    color: 'blue',
  },
  {
    id: '3',
    title: 'Custom AI Agents & Workflow Automation',
    subtitle: 'Cut 80% of manual ops with private LLMs, Chatbots & RAG',
    description:
      'Eliminate repetitive customer tickets, manual PDF extraction, and fragmented data entry. We build custom private LLM agents, 24/7 intelligent customer chatbots, and automated vector RAG document processing pipelines.',
    features: [
      '24/7 Intelligent WhatsApp & Web Bots',
      'Custom RAG Vector Document Search',
      'Automated Lead Qualification & CRM Routing',
      'Private & Secure LLM Integrations',
    ],
    color: 'yellow',
  },
  {
    id: '4',
    title: 'Cross-Platform Mobile Apps (Capacitor / Android / iOS)',
    subtitle: 'Single high-performance codebase for iOS, Android & Web',
    description:
      'Avoid the 2x cost of maintaining separate iOS and Android native codebases. We build high-throughput apps powered by Next.js & Capacitor with native device sensors, push notifications, offline sync, and app store deployment.',
    features: [
      'Single Codebase for Web + Android + iOS',
      'Push Notifications & Offline Local Sync',
      'Native Camera, Biometrics & Location',
      'App Store & Google Play Publishing',
    ],
    color: 'white',
  },
];
