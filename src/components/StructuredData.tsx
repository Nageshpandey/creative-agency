import React from 'react';

interface StructuredDataProps {
  type?: 'Organization' | 'WebSite' | 'FAQPage' | 'Article' | 'Service';
  data?: Record<string, unknown>;
}

export default function StructuredData({ type, data }: StructuredDataProps) {
  const organizationSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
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
      caption: 'Code Minerals - Custom Software Development & Design Agency',
    },
    description:
      'Code Minerals is a premier software development, SaaS engineering, AI integration, and graphic design agency. We engineer scalable web applications, mobile apps, and business automation systems.',
    email: 'hello@codeminerals.com',
    datePublished: '2026-08-01T00:00:00.000Z',
    dateModified: '2026-08-26T21:00:00.000Z',
    citation: [
      'https://nextjs.org/docs',
      'https://react.dev',
      'https://www.typescriptlang.org',
      'https://developers.google.com/search',
      'https://www.w3.org/TR/WCAG21/',
      'https://aws.amazon.com/architecture/',
    ],
    sameAs: [
      'https://www.linkedin.com/company/code-minerals/',
      'https://github.com/codeminerals',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'hello@codeminerals.com',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    knowsAbout: [
      'Software Engineering',
      'Full Stack Development',
      'Next.js & React Frameworks',
      'AI & Machine Learning Solutions',
      'SaaS Platform Engineering',
      'Android App Development',
      'Graphic Design Systems',
      'Search Engine Optimization (SEO)',
      'Answer Engine Optimization (AEO)',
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
    dateModified: '2026-08-26T21:00:00.000Z',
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
    mainEntity: [
      {
        '@type': 'Question',
        name: 'What services does Code Minerals provide?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Code Minerals provides end-to-end full-stack software development, custom web applications (Next.js/React), SaaS platform engineering, mobile application development (Android/Kotlin), AI integrations, graphic design systems, and Search Engine Optimization (SEO).',
        },
      },
      {
        '@type': 'Question',
        name: 'How long does custom web or SaaS software development take?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Depending on complexity, an MVP or standard web project takes 4 to 6 weeks. Enterprise-scale SaaS applications with custom AI pipelines typically range from 8 to 12 weeks with continuous agile deployments.',
        },
      },
      {
        '@type': 'Question',
        name: 'What technologies does Code Minerals specialize in?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Code Minerals specializes in modern technologies including Next.js, React.js, TypeScript, Node.js, Python, Kotlin for Android, Material UI, MongoDB, AWS, Docker, and AI/LLM integration APIs (OpenAI, Anthropic, Vector DBs).',
        },
      },
      {
        '@type': 'Question',
        name: 'How can I start a project with Code Minerals?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'You can submit a project inquiry via our contact form at https://www.codeminerals.com/contact or email us directly at hello@codeminerals.com. Our team responds within 24 business hours.',
        },
      },
    ],
  };

  const defaultGraphSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema,
      websiteSchema,
    ],
  };

  const schemaToRender =
    data ||
    (type === 'FAQPage'
      ? faqSchema
      : type === 'WebSite'
      ? websiteSchema
      : type === 'Organization'
      ? organizationSchema
      : defaultGraphSchema);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaToRender) }}
    />
  );
}
