import type { Metadata } from 'next';
import FaqPageClient from '@/components/views/FaqPageClient';
import StructuredData from '@/components/StructuredData';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions, Sprints & SLAs',
  description:
    'Answers to questions about Code Minerals software engineering, Next.js web development, custom AI solutions, Kotlin Android apps, technical sprints, and SLAs.',
  alternates: {
    canonical: 'https://www.codeminerals.com/faq',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/faq',
    siteName: 'Code Minerals',
    title: 'Frequently Asked Questions (FAQ) | Code Minerals Studio',
    description:
      'Explore answers on software engineering, SaaS platform architecture, AI agent integration, technical scoping, and source code ownership.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals FAQ & Knowledge Base',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Frequently Asked Questions (FAQ) | Code Minerals',
    description:
      'Got questions about software engineering, custom AI, scoping, or SLAs? Explore our FAQ knowledge base.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function FaqPage() {
  return (
    <>
      <StructuredData type="FAQPage" />
      <FaqPageClient />
    </>
  );
}
