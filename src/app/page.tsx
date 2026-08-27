import type { Metadata } from 'next';
import HomePageClient from '@/components/views/HomePageClient';

export const metadata: Metadata = {
  title: 'SaaS Development Agency | Next.js 16 + Node.js + AI Solutions | Code Minerals',
  description:
    'Code Minerals is a premier full-stack software development agency engineering scalable Next.js 16 web applications, multi-tenant SaaS platforms, custom AI systems, and native mobile apps.',
  keywords: [
    'SaaS Development Agency',
    'Next.js 16 Agency',
    'Custom AI Development',
    'Node.js Fullstack Engineering',
    'Stripe SaaS Billing Integration',
    'Android App Development Kotlin',
    'Code Minerals',
    'Generative Engine Optimization GEO',
  ],
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com',
    siteName: 'Code Minerals',
    title: 'SaaS Development Agency | Next.js 16 + Node.js + AI Solutions | Code Minerals',
    description:
      'We craft high-performance digital products, Next.js web applications, SaaS platforms, AI automation systems, and graphic design collateral.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals - SaaS & Software Engineering Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Minerals | SaaS Engineering & Custom AI Solutions',
    description:
      'Engineered for performance: Full-stack web apps, multi-tenant SaaS platforms, custom AI engines, and brutalist design systems.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
