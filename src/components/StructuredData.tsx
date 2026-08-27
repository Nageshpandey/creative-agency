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
    '@type': ['Organization', 'ProfessionalService'],
    '@id': 'https://www.codeminerals.com/#organization',
    name: 'Code Minerals',
    url: 'https://www.codeminerals.com',
    logo: {
      '@type': 'ImageObject',
      url: 'https://www.codeminerals.com/icon.png',
      width: '512',
      height: '512',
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
      'Code Minerals is a full-stack software development agency engineering scalable web applications, multi-tenant SaaS platforms, custom AI systems, native Android/iOS mobile apps, and visual graphic design collateral.',
    email: 'hello@codeminerals.com',
    priceRange: '$$$',
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'US',
    },
    areaServed: ['Worldwide', 'United States', 'India', 'Europe'],
    datePublished: '2026-08-01T00:00:00.000Z',
    dateModified: '2026-08-27T00:00:00.000Z',
    sameAs: [
      'https://www.linkedin.com/company/code-minerals/',
      'https://github.com/codeminerals',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'technical support & inquiries',
        email: 'hello@codeminerals.com',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.95',
      reviewCount: '48',
      bestRating: '5',
      worstRating: '1',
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
      'Software Engineering',
      'Full Stack Development',
      'Next.js 16 & React Frameworks',
      'AI & RAG Machine Learning Systems',
      'SaaS Multi-Tenant Billing Architecture',
      'Stripe Subscription Billing Integration',
      'Android & iOS Mobile Engineering',
      'Graphic Design Systems',
      'Search Engine Optimization (SEO)',
      'Generative Engine Optimization (GEO)',
    ],
  };

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://www.codeminerals.com/#website',
    url: 'https://www.codeminerals.com',
    name: 'Code Minerals',
    datePublished: '2026-08-01T00:00:00.000Z',
    dateModified: '2026-08-27T00:00:00.000Z',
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
    '@graph': [organizationSchema, websiteSchema, faqSchema],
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
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaToRender) }}
    />
  );
}
