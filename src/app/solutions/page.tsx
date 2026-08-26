import type { Metadata } from 'next';
import SolutionsPageClient from '@/components/views/SolutionsPageClient';

export const metadata: Metadata = {
  title: 'Digital Architectural Solutions | Code Minerals',
  description:
    'Custom workflow engines, real-time data sync, AI automation platforms, enterprise security controls, and high-speed web architecture.',
  alternates: {
    canonical: 'https://www.codeminerals.com/solutions',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/solutions',
    siteName: 'Code Minerals',
    title: 'Digital Architectural Solutions | Code Minerals',
    description:
      'Enterprise workflow engines, multi-tenant SaaS architecture, AI processing pipelines, and resilient cloud infrastructure.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals Digital Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Digital Architectural Solutions | Code Minerals',
    description: 'Enterprise workflow engines, SaaS architecture, and AI processing pipelines.',
    images: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function SolutionsPage() {
  return <SolutionsPageClient />;
}
