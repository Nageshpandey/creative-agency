import React from 'react';
import type { Metadata } from 'next';
import PricingPageClient from '@/components/views/PricingPageClient';

export const metadata: Metadata = {
  title: 'How Our Pricing Works • Code Minerals',
  description:
    'Transparent fixed-price proposals, milestone payments, and zero guesswork. Learn how Code Minerals scopes web development, SaaS MVPs, and AI automations.',
  alternates: {
    canonical: 'https://www.codeminerals.com/pricing',
  },
  openGraph: {
    title: 'How Our Pricing Works • Code Minerals',
    description:
      'Fixed-price proposals and milestone payments. Discover how Code Minerals delivers high-performance software with zero runaway hourly billing.',
    url: 'https://www.codeminerals.com/pricing',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
