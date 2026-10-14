import type { Metadata } from 'next';
import TermsPageClient from '@/components/views/TermsPageClient';

export const metadata: Metadata = {
  title: 'Master Terms of Service & Digital SLA',
  description: 'Code Minerals Master Terms of Service: Learn about our software licensing agreements, IP ownership transfer protocols, SLAs, and development contracts.',
  alternates: {
    canonical: 'https://www.codeminerals.com/terms',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/terms',
    siteName: 'Code Minerals',
    title: 'Terms of Service & Digital Contracting | Code Minerals',
    description: 'Master Services Agreement, IP transfer protocols, SLAs, and contracting terms for Code Minerals.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Code Minerals',
    description: 'Master Services Agreement and digital contracting terms.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
 };

export default function TermsPage() {
  return <TermsPageClient />;
}
