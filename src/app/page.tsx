import type { Metadata } from 'next';
import HomePageClient from '@/components/views/HomePageClient';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: {
    absolute: 'Web, Mobile & AI Software Engineering | Code Minerals',
  },
  description:
    'Code Minerals builds fast web platforms, SaaS products, mobile apps, and AI automations with clean architecture and transparent delivery.',
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com',
    siteName: 'Code Minerals',
    title: 'Web, Mobile & AI Software Engineering | Code Minerals',
    description:
      'Code Minerals builds fast web platforms, SaaS products, mobile apps, and AI automations with clean architecture and transparent delivery.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals - Web, Mobile & AI Software Engineering Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web, Mobile & AI Software Engineering | Code Minerals',
    description:
      'Code Minerals builds fast web platforms, SaaS products, mobile apps, and AI automations with clean architecture and transparent delivery.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

import { getBlogsFromStore } from '@/lib/blogStore';

export const revalidate = 3600;

export default async function HomePage() {
  let latestBlogs: any[] = [];
  try {
    const all = await getBlogsFromStore({ includeDrafts: false });
    latestBlogs = all.slice(0, 3);
  } catch (err) {
    console.error('[HomePage] Error loading latest blogs:', err);
  }

  return (
    <>
      <StructuredData type="FAQPage" />
      <HomePageClient latestBlogs={latestBlogs} />
    </>
  );
}
