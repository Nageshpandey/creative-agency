import React from 'react';
import { faqItems } from '@/data/faqData';
import { servicesData } from '@/data/servicesData';

interface StructuredDataProps {
  type?: 'Organization' | 'WebSite' | 'FAQPage' | 'Article' | 'Service' | 'ProfessionalService';
  data?: Record<string, unknown>;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'Corporation', 'ProfessionalService'],
    '@id': 'https://www.codeminerals.com/#organization',
    legalName: 'Code Minerals',
    alternateName: ['CodeMinerals', 'codeminerals', 'codeminerals.com', 'Code Minerals Agency', 'Code Minerals Studio', 'Code Minerals Technologies'],
    name: 'Code Minerals',
    url: 'https://www.codeminerals.com',
    foundingDate: '2024',
    disambiguatingDescription:
      'Code Minerals is a proprietary software engineering agency, full-stack web development firm, multi-tenant SaaS architecture studio, and enterprise AI systems creator. It is a corporate technology company, completely distinct and independent from geological mineral codes, mining industry standards, or raw commodity classifications.',
    brand: {
      '@type': 'Brand',
      name: 'Code Minerals',
      alternateName: 'CodeMinerals',
      url: 'https://www.codeminerals.com',
      logo: 'https://www.codeminerals.com/icon.png',
      slogan: 'Architecting Scalable Software & High-Impact Digital Products',
      description: 'Official corporate technology brand of Code Minerals full-stack software and AI engineering studio.',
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
      caption: 'Code Minerals - Custom Software Engineering, SaaS & AI Agency',
    },
    description:
      'Code Minerals is a premier full-stack software development agency engineering scalable Next.js web applications, multi-tenant SaaS platforms, custom AI systems, and mobile apps.',
    slogan: 'Architecting Scalable Software & High-Impact Digital Products',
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
    areaServed: ['Worldwide', 'United States', 'India', 'Europe', 'United Kingdom'],
    datePublished: '2024-01-01T00:00:00.000Z',
    dateModified: '2026-10-16T00:00:00.000Z',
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
      '@type': 'Person',
      name: 'Nikita Pandey',
      jobTitle: 'Founder',
      url: 'https://www.codeminerals.com/about',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Software Engineering Services',
      itemListElement: servicesData.map((s, idx) => ({
        '@type': 'Offer',
        position: idx + 1,
        itemOffered: {
          '@type': 'Service',
          name: s.title,
          description: s.shortDescription,
          url: `https://www.codeminerals.com/services/${s.slug}`,
        },
      })),
    },
    knowsAbout: [
      'https://www.wikidata.org/wiki/Q80993', // Software engineering
      'https://www.wikidata.org/wiki/Q11660', // Artificial intelligence
      'https://www.wikidata.org/wiki/Q4671277', // SaaS
      'Full Stack Development',
      'Next.js & React Frameworks',
      'AI & Machine Learning Systems',
      'Mobile App Development',
      'Search Engine Optimization (SEO)',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.codeminerals.com/#website',
    url: 'https://www.codeminerals.com',
    name: 'Code Minerals',
    alternateName: ['CodeMinerals', 'codeminerals', 'codeminerals.com'],
    disambiguatingDescription:
      'Official web portal and engineering agency platform for Code Minerals, specializing in custom SaaS development, Next.js architecture, and AI automation systems.',
    datePublished: '2026-08-01T00:00:00.000Z',
    dateModified: '2026-10-16T00:00:00.000Z',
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
    hasPart: [
      {
        '@type': 'WebPage',
        name: 'Our Latest Blog & Engineering Insights',
        url: 'https://www.codeminerals.com/blogs',
        description: 'Read the newest published engineering articles, SaaS architecture deep-dives, and AI automation guides from Code Minerals.',
      },
    ],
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

  const defaultGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [organizationSchema, websiteSchema, siteNavigationSchema, faqSchema],
  };

  const schemaToRender =
    data ||
    (type === 'FAQPage'
      ? faqSchema
      : type === 'WebSite'
      ? websiteSchema
      : type === 'Organization' || type === 'ProfessionalService'
      ? organizationSchema
      : defaultGraphSchema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaToRender).replace(/</g, '\\u003c') }}
    />
  );
}
