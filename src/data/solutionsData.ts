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
    title: 'SaaS Platforms',
    subtitle: 'Scalable subscription digital products',
    description: 'Scalable subscription-based digital products and business platforms built with multi-tenant cloud architecture, automated payment gateways, and recurring subscription systems.',
    features: ['Multi-Tenant Architecture', 'Stripe Billing & Subscriptions', 'RBAC User Management', 'Automated Cloud Scaling'],
    color: 'blue',
  },
  {
    id: '2',
    title: 'Business Web Applications',
    subtitle: 'Custom applications for specific workflows',
    description: 'Custom web applications designed around specific business workflows to digitize complex operations, eliminate spreadsheets, and boost operational velocity.',
    features: ['Custom Workflow Engines', 'Real-Time Data Sync', 'High-Speed Next.js Architecture', 'Granular Security Controls'],
    color: 'white',
  },
  {
    id: '3',
    title: 'AI-Powered Applications',
    subtitle: 'Intelligent automation & generative AI',
    description: 'Intelligent applications using modern AI APIs, custom LLM agents, vector databases, and machine learning models to solve business challenges.',
    features: ['Custom RAG Pipelines', 'Generative Text & Image AI', 'Intelligent Document Search', 'Automated AI Agents'],
    color: 'yellow',
  },
  {
    id: '4',
    title: 'Automation Systems',
    subtitle: 'Connecting business operations',
    description: 'Automate repetitive business operations and connect disconnected business workflows to minimize human error and accelerate throughput.',
    features: ['Process & API Automation', 'Webhooks & Event Triggers', 'Data Transformation Pipelines', 'Automated Alerts & Reports'],
    color: 'red',
  },
  {
    id: '5',
    title: 'Admin Dashboards',
    subtitle: 'Executive command centers',
    description: 'Powerful internal dashboards for managing digital products, users, operational data, revenue streams, and real-time business telemetry.',
    features: ['Interactive Data Grids', 'Custom Recharts & Analytics', 'Exportable PDF/CSV Reports', 'Single-Sign-On (SSO) Support'],
    color: 'white',
  },
  {
    id: '6',
    title: 'API & Integration Solutions',
    subtitle: 'Unifying software ecosystems',
    description: 'Connect existing legacy software systems, third-party microservices, payment gateways, and CRMs with secure, high-speed RESTful APIs.',
    features: ['REST & GraphQL APIs', 'Third-Party CRM/ERP Sync', 'Secure OAuth Authentication', 'Rate-Limited API Gateways'],
    color: 'blue',
  },
  {
    id: '7',
    title: 'Enterprise Software',
    subtitle: 'Custom software for complex demands',
    description: 'Custom software solutions for complex business requirements requiring high availability, strict data compliance, and enterprise engineering.',
    features: ['Microservices Architecture', 'SOC2 / GDPR Readiness', 'Legacy Migration Pathways', 'High-Concurrency Support'],
    color: 'yellow',
  },
  {
    id: '8',
    title: 'Digital Transformation',
    subtitle: 'Modernizing legacy digital systems',
    description: 'Modernize legacy systems, workflows, cloud infrastructure, and user experiences to prepare your organization for sustainable future growth.',
    features: ['Legacy Code Refactoring', 'Cloud-Native Migration', 'UX/UI System Overhaul', 'DevOps & Pipeline Automation'],
    color: 'red',
  },
];
