import type { Metadata } from 'next';
import HomePageClient from '@/components/views/HomePageClient';

export const metadata: Metadata = {
  title: 'Code Minerals | Software Engineering, SaaS & AI Development Agency',
  description:
    'Code Minerals is a premier full-stack software agency building scalable web applications, SaaS platforms, AI automation systems, mobile apps, and graphic design systems.',
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com',
    siteName: 'Code Minerals',
    title: 'Code Minerals | Software Engineering, SaaS & AI Development Agency',
    description:
      'We craft high-performance digital products, Next.js web applications, SaaS platforms, AI automation systems, and graphic design collateral.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals - Software Engineering & Digital Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Code Minerals | Software Engineering & AI Solutions',
    description:
      'Engineered for performance: Full-stack web apps, SaaS portals, custom AI engines, and brutalist design systems.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
