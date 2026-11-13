import type { Metadata } from 'next';
import HomePageClient from '@/components/views/HomePageClient';

export const metadata: Metadata = {
  title: {
    absolute: 'Guaranteed 95+ Next.js Speed, SaaS MVPs in 3 Weeks & AI Automation | Code Minerals',
  },
  description:
    'Stop losing clients to slow web apps and delayed 6-month agency cycles. We guarantee 95+ PageSpeed in 48 hours, launch production-ready SaaS MVPs in 3 weeks, and deploy custom enterprise AI workflows.',
  alternates: {
    canonical: 'https://www.codeminerals.com',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com',
    siteName: 'Code Minerals',
    title: 'Guaranteed 95+ Next.js Speed, SaaS MVPs in 3 Weeks & AI Automation | Code Minerals',
    description:
      'We solve slow web apps, eliminate dev bottlenecks, and build production-ready SaaS & AI systems with guaranteed timelines and zero tech debt.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals - Next.js Speed, SaaS MVP & AI Engineering Studio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Guaranteed 95+ Next.js Speed, SaaS MVPs in 3 Weeks & AI Automation | Code Minerals',
    description:
      'Stop losing clients to slow web apps and delayed 6-month agency cycles. Guaranteed 95+ PageSpeed in 48h and 3-Week SaaS MVPs.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

import { getBlogsFromStore } from '@/lib/blogStore';

export const revalidate = 60;

export default async function HomePage() {
  let latestBlogs: any[] = [];
  try {
    const all = await getBlogsFromStore({ includeDrafts: false });
    latestBlogs = all.slice(0, 3);
  } catch (err) {
    console.error('[HomePage] Error loading latest blogs:', err);
  }

  return <HomePageClient latestBlogs={latestBlogs} />;
}
