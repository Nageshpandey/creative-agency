import type { Metadata } from 'next';
import AboutPageClient from '@/components/views/AboutPageClient';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'About Our Software & Design Studio | Code Minerals',
  description:
    'Discover Code Minerals — a elite software guild bridging bold brutalist UI/UX design with high-concurrency cloud engineering, AI automation, and web applications.',
  alternates: {
    canonical: 'https://www.codeminerals.com/about',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/about',
    siteName: 'Code Minerals',
    title: 'About Code Minerals | Software Engineering & Design Studio',
    description:
      'Bridging bold design aesthetics with ultra-scalable software engineering. Discover our agency culture, core values, product delivery methodology, and tech stack.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'About Code Minerals Software & Design Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Code Minerals | Software Engineering & Design Studio',
    description: 'Bridging bold design aesthetics with ultra-scalable software engineering.',
    images: ['https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About Code Minerals Studio',
    url: 'https://www.codeminerals.com/about',
    description:
      'Code Minerals is a full-stack software development and AI automation studio engineering scalable digital products and custom cloud platforms.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Code Minerals',
      url: 'https://www.codeminerals.com',
      logo: 'https://www.codeminerals.com/icon.png',
      slogan: 'Architecting Scalable Software & High-Impact Digital Products',
      founder: {
        '@type': 'Person',
        name: 'Nikita Pandey',
        jobTitle: 'Founder',
      },
      sameAs: [
        'https://www.wikidata.org/wiki/Q141663979',
        'https://www.linkedin.com/company/code-minerals/',
        'https://www.instagram.com/code.minerals',
      ],
      knowsAbout: [
        'Full-Stack Web Development',
        'Mobile Application Engineering (iOS & Android)',
        'AI & Workflow Automation',
        'UI/UX Design Systems',
        'SaaS Product Architecture',
        'Cloud Infrastructure & DevOps',
        'Search Engine Optimization (SEO)',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer support',
        email: 'contact@codeminerals.com',
        availableLanguage: ['English', 'Hindi'],
      },
    },
  };

  return (
    <>
      <StructuredData data={aboutSchema} />
      <AboutPageClient />
    </>
  );
}
