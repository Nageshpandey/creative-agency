import type { Metadata } from 'next';
import HomePageClient from '@/components/views/HomePageClient';

export const metadata: Metadata = {
  title: 'Code Minerals | Software Engineering, SaaS & AI Development Agency',
  description:
    'Code Minerals is a premier full-stack software agency building scalable web applications, SaaS platforms, AI automation systems, mobile apps, and graphic design systems.',
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
};

export default function HomePage() {
  return <HomePageClient />;
}
