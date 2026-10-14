import type { Metadata } from 'next';
import PrivacyPageClient from '@/components/views/PrivacyPageClient';

export const metadata: Metadata = {
  title: 'Privacy Policy & Global Data Protection',
  description: 'Read the Code Minerals Privacy Policy detailing our strict standards for global data protection, client confidentiality, GDPR compliance, and encryption.',
  alternates: {
    canonical: 'https://www.codeminerals.com/privacy',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.codeminerals.com/privacy',
    siteName: 'Code Minerals',
    title: 'Privacy Policy | Code Minerals',
    description: 'Comprehensive global data protection, security controls, and privacy charter from Code Minerals.',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80',
        width: 1200,
        height: 630,
        alt: 'Code Minerals Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Code Minerals',
    description: 'Comprehensive global data protection and privacy charter.',
    images: ['https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&h=630&q=80'],
  },
};

export default function PrivacyPage() {
  return <PrivacyPageClient />;
}
