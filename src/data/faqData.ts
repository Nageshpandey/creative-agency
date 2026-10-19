export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'design' | 'ai' | 'mobile' | 'pricing' | 'support';
  tags: string[];
}

export interface FAQCategory {
  id: 'all' | 'general' | 'services' | 'design' | 'ai' | 'mobile' | 'pricing' | 'support';
  label: string;
  iconName: string;
  description: string;
}

export const faqCategories: FAQCategory[] = [
  { id: 'all', label: 'All Questions', iconName: 'AllInclusive', description: 'Browse all questions across engineering, agency services, AI, and pricing.' },
  { id: 'general', label: 'General & Studio', iconName: 'Business', description: 'Our agency workflow, team, and digital engineering process.' },
  { id: 'services', label: 'Web & SaaS Engineering', iconName: 'Code', description: 'Next.js, React, full-stack web applications, performance, and scalability.' },
  { id: 'design', label: 'UI/UX & Design', iconName: 'Brush', description: 'Figma prototyping, atomic design systems, wireframing, and user experience.' },
  { id: 'ai', label: 'AI & Automation', iconName: 'Psychology', description: 'LLM integration, autonomous AI agents, RAG, and business workflows.' },
  { id: 'mobile', label: 'Mobile & Android Apps', iconName: 'PhoneIphone', description: 'Native Kotlin Android development, cross-platform apps, and store deployments.' },
  { id: 'pricing', label: 'Pricing & Contracts', iconName: 'Payments', description: 'Milestone payments, IP ownership transfer, SOW contracts, and estimates.' },
  { id: 'support', label: 'Support & Maintenance', iconName: 'SupportAgent', description: 'Post-launch warranty, retainers, cloud infrastructure, and SLA management.' },
];

export const faqItems: FAQItem[] = [
  // General & Studio
  {
    id: 'faq-gen-1',
    question: 'What is Code Minerals and what services do you offer?',
    answer: 'Code Minerals is a software engineering agency and digital product studio. We specialize in custom web application development, SaaS platform architecture, custom AI agent integrations, native Android (Kotlin) development, graphic design systems, and technical SEO/AEO/GEO optimization.',
    category: 'general',
    tags: ['agency', 'overview', 'services'],
  },
  {
    id: 'faq-gen-2',
    question: 'Where is Code Minerals based and how do you work with clients?',
    answer: 'Code Minerals is headquartered in Delhi, India, operating as a premier software engineering and IT services agency. We serve clients across Delhi NCR, India, the United States, Europe, and globally via Slack, Teams, GitHub, Linear, and daily video syncs with flexible timezone overlap.',
    category: 'general',
    tags: ['delhi', 'it-services', 'location', 'remote', 'global'],
  },
  {
    id: 'faq-gen-3',
    question: 'Can Code Minerals build a complete digital product from scratch?',
    answer: 'Yes. We handle end-to-end product development: product strategy, UI/UX prototyping in Figma, system architecture design, frontend & backend engineering, database sharding, DevOps deployment, and post-launch scaling.',
    category: 'general',
    tags: ['full-stack', 'end-to-end', 'product'],
  },
  {
    id: 'faq-gen-4',
    question: 'What is your typical software development process?',
    answer: 'Our process follows 5 core phases: 1) Discovery & Architecture Specification, 2) Figma UI/UX Design System, 3) Agile Sprint Development (2-week iterations), 4) Rigorous QA & Security Testing, and 5) Cloud Deployment & 30-Day Post-Launch Warranty.',
    category: 'general',
    tags: ['agile', 'sprints', 'process'],
  },

  // UI/UX & Design
  {
    id: 'faq-ux-1',
    question: 'What is included in your UI/UX Design process?',
    answer: 'Our UI/UX design process includes user research, persona creation, user journey mapping, wireframing, high-fidelity Figma interactive prototyping, atomic design systems, and WCAG accessibility compliance.',
    category: 'design',
    tags: ['ui/ux', 'figma', 'design system', 'prototyping'],
  },
  {
    id: 'faq-ux-2',
    question: 'Do you create interactive Figma prototypes before coding?',
    answer: 'Yes. We deliver fully clickable Figma prototypes so you can review user flows, micro-interactions, and visual layouts before engineering work begins.',
    category: 'design',
    tags: ['figma', 'prototyping', 'user flows'],
  },

  // Web & SaaS Engineering
  {
    id: 'faq-web-1',
    question: 'What tech stack do you recommend for high-performance web applications?',
    answer: 'We primarily build modern web platforms using Next.js (App Router), React, TypeScript, Node.js, Python, MongoDB, PostgreSQL, and Material UI/Tailwind CSS, deployed on AWS, Vercel, or Docker container clusters for sub-second page loads and maximum SEO performance.',
    category: 'services',
    tags: ['nextjs', 'react', 'typescript', 'tech stack'],
  },
  {
    id: 'faq-web-2',
    question: 'Do you develop multi-tenant SaaS platforms?',
    answer: 'Yes. SaaS engineering is one of our flagship capabilities. We build secure multi-tenant architectures, custom subscription engines (Stripe / Razorpay integration), role-based access controls (RBAC), tenant database isolation, and real-time analytical dashboards.',
    category: 'services',
    tags: ['saas', 'multi-tenant', 'stripe', 'dashboards'],
  },
  {
    id: 'faq-web-3',
    question: 'Can you modernize or rebuild an existing legacy website or app?',
    answer: 'Absolutely. We regularly migrate legacy monoliths (PHP, WordPress, old React builds) to modern Next.js TypeScript architectures, improving core web vitals, mobile responsiveness, accessibility (WCAG 2.1), and security standards.',
    category: 'services',
    tags: ['migration', 'legacy', 'refactoring', 'performance'],
  },
  {
    id: 'faq-web-4',
    question: 'How do you ensure web performance and Core Web Vitals compliance?',
    answer: 'We engineer with strict performance budgets: server-side rendering (SSR), image optimization pipelines, dynamic component code-splitting, minimal bundle sizes, edge caching, and zero layout shift (CLS < 0.1).',
    category: 'services',
    tags: ['seo', 'performance', 'core web vitals'],
  },

  // AI & Automation
  {
    id: 'faq-ai-1',
    question: 'How can Code Minerals integrate custom AI into our existing business app?',
    answer: 'We build custom AI layers including OpenAI/Anthropic model fine-tuning, Retrieval-Augmented Generation (RAG) with vector databases (Pinecone/Weaviate/Qdrant), automated document processing, and custom AI chat assistants integrated directly into your existing software.',
    category: 'ai',
    tags: ['ai', 'rag', 'llm', 'vector db'],
  },
  {
    id: 'faq-ai-2',
    question: 'What are Autonomous AI Business Agents?',
    answer: 'AI Agents are goal-driven software programs capable of executing multi-step workflows autonomously—such as automatically classifying incoming customer inquiries, parsing invoices, triggering database updates, or generating customized reports with minimal human intervention.',
    category: 'ai',
    tags: ['ai agents', 'automation', 'workflow'],
  },
  {
    id: 'faq-ai-3',
    question: 'Is our proprietary business data safe when using your AI solutions?',
    answer: 'Yes. We prioritize strict enterprise data privacy. We deploy self-hosted or private endpoint models where your data is never used to train public models. All vector databases and API integrations are encrypted end-to-end (AES-256 / TLS 1.3).',
    category: 'ai',
    tags: ['security', 'privacy', 'data protection'],
  },

  // Mobile & Android
  {
    id: 'faq-mob-1',
    question: 'Do you develop native Android apps in Kotlin?',
    answer: 'Yes. We engineer high-performance native Android applications using Jetpack Compose, Kotlin Coroutines, Room DB, Retrofit, and Clean Architecture standards for Android Phones, Tablets, and Android TV.',
    category: 'mobile',
    tags: ['android', 'kotlin', 'jetpack compose', 'mobile'],
  },
  {
    id: 'faq-mob-2',
    question: 'Do you support cross-platform mobile development for iOS and Android?',
    answer: 'Yes. For clients requiring simultaneous iOS and Android releases within tighter budgets, we build React Native apps with native bridge performance, unified codebases, and shared backend APIs.',
    category: 'mobile',
    tags: ['react native', 'cross platform', 'ios'],
  },
  {
    id: 'faq-mob-3',
    question: 'Do you handle Google Play Store and Apple App Store submissions?',
    answer: 'Yes. We manage the entire store lifecycle: developer account configuration, app bundle signing, store listing design, privacy policy declarations, content rating questionnaires, and resolving review compliance feedback.',
    category: 'mobile',
    tags: ['play store', 'app store', 'publishing'],
  },

  // Pricing & Contracts
  {
    id: 'faq-price-1',
    question: 'How are project costs and fee structures determined?',
    answer: 'We offer two flexible engagement models: 1) Fixed-Price Milestone Contracts for projects with clearly defined Statements of Work (SOW), and 2) Dedicated Developer/Squad Retainers billed weekly or monthly for evolving agile projects.',
    category: 'pricing',
    tags: ['pricing', 'cost', 'contracts', 'retainers'],
  },
  {
    id: 'faq-price-2',
    question: 'What is the standard deposit and payment schedule?',
    answer: 'For standard fixed-scope engagements, we require a 50% upfront project deposit prior to sprint commencement, with remaining balances tied to verified milestone deliverables (e.g., 25% mid-sprint sign-off, 25% final staging sign-off).',
    category: 'pricing',
    tags: ['deposit', 'milestones', 'payment terms'],
  },
  {
    id: 'faq-price-3',
    question: 'Who owns the intellectual property (IP) and source code after delivery?',
    answer: 'You do. Upon full and final payment of invoice balances, 100% of custom source code, design assets, database schemas, and intellectual property (Foreground IP) created for your project are fully assigned and transferred to your company.',
    category: 'pricing',
    tags: ['ip ownership', 'code rights', 'legal'],
  },
  {
    id: 'faq-price-4',
    question: 'What happens if we want to change or add features during development?',
    answer: 'We utilize a formal Change Request Protocol (CRP). If you request new features outside the initial SOW scope, we evaluate the impact on cost and timeline, present a clear change estimate, and begin execution once approved by you.',
    category: 'pricing',
    tags: ['scope creep', 'change requests', 'sow'],
  },

  // Support & Maintenance
  {
    id: 'faq-sup-1',
    question: 'Do you offer a post-launch bug warranty?',
    answer: 'Yes. Every completed project includes a complimentary 30-day post-launch warranty. During this period, any confirmed bug attributable to agency code is resolved free of charge.',
    category: 'support',
    tags: ['warranty', 'bug fixes', 'post-launch'],
  },
  {
    id: 'faq-sup-2',
    question: 'What ongoing maintenance and support plans do you provide?',
    answer: 'We offer flexible Monthly SLA Retainers starting at 10 to 40 hours per month. Maintenance covers security patches, dependency updates, server monitoring, database backups, performance audits, and priority feature requests.',
    category: 'support',
    tags: ['maintenance', 'retainer', 'sla', 'support'],
  },
  {
    id: 'faq-sup-3',
    question: 'How quickly do you respond to urgent production server issues?',
    answer: 'For clients on active SLA Maintenance Retainers, we provide guaranteed emergency response times: critical P1 incidents (outages/downtime) are responded to within 1 to 2 hours, 24/7/365.',
    category: 'support',
    tags: ['sla', 'emergency', 'uptime', 'response time'],
  },
];
