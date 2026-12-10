import React from 'react';
import { faqItems } from '@/data/faqData';
import { servicesData } from '@/data/servicesData';

interface StructuredDataProps {
  type?: 'Organization' | 'WebSite' | 'FAQPage' | 'Article' | 'Service' | 'ProfessionalService';
  data?: Record<string, unknown>;
}

const BRAND_ALIASES = [
  'Code Minerals',
  'CodeMinerals',
  'Code Minerals Studio',
  'Code Minerals Technologies',
];

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'Corporation', 'ProfessionalService'],
  '@id': 'https://www.codeminerals.com/#organization',
  legalName: 'Code Minerals',
  alternateName: BRAND_ALIASES,
  name: 'Code Minerals',
  url: 'https://www.codeminerals.com',
  foundingDate: '2024',
  disambiguatingDescription:
    'Code Minerals is a premier high-performance software engineering firm specializing in guaranteed Next.js 16 speed optimization, 3-week SaaS MVP delivery, and enterprise AI workflow automation.',
  brand: {
    '@type': 'Brand',
    name: 'Code Minerals',
    alternateName: BRAND_ALIASES,
    url: 'https://www.codeminerals.com',
    logo: 'https://www.codeminerals.com/icon.png',
    slogan: 'Guaranteed Next.js Speed, 3-Week SaaS MVPs & Enterprise AI.',
    description: 'Official corporate technology brand of Code Minerals full-stack software, IT services and AI engineering studio.',
  },
  logo: {
    '@type': 'ImageObject',
    url: 'https://www.codeminerals.com/icon.png',
    width: '512',
    height: '512',
    caption: 'Code Minerals Official Logo',
  },
  image: {
    '@type': 'ImageObject',
    '@id': 'https://www.codeminerals.com/#organizationImage',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    width: '1200',
    height: '630',
    caption: 'Code Minerals - Next.js Speed, SaaS MVP & AI Studio',
  },
  description:
    'Code Minerals is a specialized software engineering studio delivering guaranteed 95+ Next.js performance sprints in 48h, production-ready SaaS MVPs in 3 weeks, and custom enterprise AI automation pipelines.',
  slogan: 'The Core of Modern Software.',
  email: 'hello@codeminerals.com',
  priceRange: '$$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '287, New Ashok Nagar Rd, Block B, Ashok Nagar Extension, New Ashok Nagar',
    addressLocality: 'Delhi',
    addressRegion: 'Delhi',
    postalCode: '110096',
    addressCountry: 'IN',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 28.5901,
    longitude: 77.3079,
  },
  areaServed: [
    { '@type': 'City', name: 'Delhi', sameAs: 'https://www.wikidata.org/wiki/Q1353' },
    { '@type': 'AdministrativeArea', name: 'Delhi NCR' },
    { '@type': 'Country', name: 'India', sameAs: 'https://www.wikidata.org/wiki/Q668' },
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'AdministrativeArea', name: 'Worldwide' },
  ],
  sameAs: [
    'https://www.wikidata.org/wiki/Q141663979',
    'https://www.linkedin.com/company/code-minerals/',
    'https://www.linkedin.com/company/code-minerals/services/',
    'https://www.instagram.com/code.minerals',
    'https://github.com/codeminerals',
    'https://www.crunchbase.com/organization/code-minerals',
    'https://clutch.co/profile/code-minerals',
  ],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      contactType: 'customer support & sales',
      email: 'hello@codeminerals.com',
      availableLanguage: ['English', 'Hindi'],
    },
  ],
  founder: {
    '@id': 'https://www.codeminerals.com/#founder',
  },
  publishingPrinciples: 'https://www.codeminerals.com/about',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '19:00',
    },
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Software Engineering & IT Services',
    itemListElement: servicesData.map((s) => ({
      '@type': 'Service',
      name: s.title,
      description: s.shortDescription,
      url: `https://www.codeminerals.com/services/${s.slug}`,
      provider: {
        '@id': 'https://www.codeminerals.com/#organization',
      },
    })),
  },
  knowsAbout: [
    'https://www.wikidata.org/wiki/Q80993',
    'https://www.wikidata.org/wiki/Q11660',
    'https://www.wikidata.org/wiki/Q4671277',
    'https://www.wikidata.org/wiki/Q1353',
    'Best IT Services in Delhi',
    'Software Development Company in Delhi',
    'Best Web Development Company Delhi NCR',
    'Top IT Company in Delhi NCR',
    'SaaS Development Agency Delhi',
    'Full Stack Development',
    'Next.js & React Frameworks',
    'AI & Machine Learning Systems',
    'Mobile App Development Delhi',
    'Search Engine Optimization (SEO)',
  ],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': 'https://www.codeminerals.com/#website',
  url: 'https://www.codeminerals.com',
  name: 'Code Minerals',
  alternateName: BRAND_ALIASES,
  disambiguatingDescription:
    'Official web portal and engineering agency platform for Code Minerals (also known as Code Mineral, CodeMinerals, codemineral), specializing in custom SaaS development, Next.js architecture, and AI automation systems.',
  datePublished: '2026-08-01T00:00:00.000Z',
  dateModified: '2026-12-10T00:00:00.000Z',
  image: {
    '@type': 'ImageObject',
    '@id': 'https://www.codeminerals.com/#websiteImage',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
    width: '1200',
    height: '630',
    caption: 'Code Minerals - Premier Software Development, SaaS & AI Engineering Agency',
  },
  publisher: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  inLanguage: 'en-US',
};

const siteNavigationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  '@id': 'https://www.codeminerals.com/#sitenavigation',
  name: 'Primary Site Navigation',
  description: 'Code Minerals official site sections and technical resources',
  itemListElement: [
    {
      '@type': 'SiteNavigationElement',
      position: 1,
      name: 'Our Latest Blog & Engineering Insights',
      description: 'Read our latest published technical articles, SaaS architecture guides, and AI automation insights.',
      url: 'https://www.codeminerals.com/blogs',
    },
    {
      '@type': 'SiteNavigationElement',
      position: 2,
      name: 'Engineering & Design Services',
      description: 'Explore Code Minerals core engineering services: Next.js, SaaS, AI, and Mobile.',
      url: 'https://www.codeminerals.com/services',
    },
    {
      '@type': 'SiteNavigationElement',
      position: 3,
      name: 'Digital Architectural Solutions',
      description: 'Modernize systems, develop MVPs, and estimate project pricing with our interactive calculator.',
      url: 'https://www.codeminerals.com/solutions',
    },
    {
      '@type': 'SiteNavigationElement',
      position: 4,
      name: 'Selected Work & Case Studies',
      description: 'Featured digital products, SaaS applications, and enterprise systems built by Code Minerals.',
      url: 'https://www.codeminerals.com/work',
    },
    {
      '@type': 'SiteNavigationElement',
      position: 5,
      name: 'About Our Software & Design Studio',
      description: 'Discover Code Minerals engineering standards, mission, and leadership.',
      url: 'https://www.codeminerals.com/about',
    },
    {
      '@type': 'SiteNavigationElement',
      position: 6,
      name: 'Start a Project & Contact',
      description: 'Connect with Code Minerals engineers to launch scalable software products.',
      url: 'https://www.codeminerals.com/contact',
    },
  ],
};

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
};

const founderPersonSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  '@id': 'https://www.codeminerals.com/#founder',
  name: 'Nikita Pandey',
  jobTitle: 'Founder',
  description:
    'Founder of Code Minerals, a full-stack Next.js, SaaS, and AI engineering studio based in Delhi NCR, India.',
  url: 'https://www.codeminerals.com/about',
  image: 'https://www.codeminerals.com/icon.png',
  worksFor: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  affiliation: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  knowsAbout: [
    'Next.js',
    'React',
    'TypeScript',
    'SaaS Architecture',
    'AI Workflow Automation',
    'Technical SEO',
  ],
  sameAs: [
    'https://www.linkedin.com/company/code-minerals/',
    'https://github.com/codeminerals',
  ],
};

const webPageSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://www.codeminerals.com/#webpage',
  url: 'https://www.codeminerals.com/',
  name: 'Web, Mobile & AI Software Engineering | Code Minerals',
  description:
    'Code Minerals builds fast web platforms, SaaS products, mobile apps, and AI automations with clean architecture and transparent delivery.',
  datePublished: '2026-08-01T00:00:00.000Z',
  dateModified: '2026-12-10T00:00:00.000Z',
  author: {
    '@id': 'https://www.codeminerals.com/#founder',
  },
  isPartOf: {
    '@id': 'https://www.codeminerals.com/#website',
  },
  about: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  mainEntity: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  publisher: {
    '@id': 'https://www.codeminerals.com/#organization',
  },
  primaryImageOfPage: {
    '@id': 'https://www.codeminerals.com/#websiteImage',
  },
  inLanguage: 'en-US',
};

const stripContext = ({ '@context': _ctx, ...rest }: Record<string, unknown>) => rest;

const defaultGraphSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    stripContext(organizationSchema),
    stripContext(founderPersonSchema),
    stripContext(websiteSchema),
    stripContext(webPageSchema),
    stripContext(siteNavigationSchema),
  ],
};

const schemaMap: Record<string, Record<string, unknown>> = {
  FAQPage: faqSchema,
  WebSite: websiteSchema,
  Organization: organizationSchema,
  ProfessionalService: organizationSchema,
};

export default function StructuredData({ type, data }: StructuredDataProps) {
  const schemaToRender = data ?? (type ? schemaMap[type] : defaultGraphSchema) ?? defaultGraphSchema;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaToRender).replace(/</g, '\\u003c') }}
    />
  );
}
