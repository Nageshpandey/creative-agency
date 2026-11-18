import React from 'react';
import type { Metadata } from 'next';
import PricingPageClient from '@/components/views/PricingPageClient';

export const metadata: Metadata = {
  title: 'Sprint Pricing & 3-Week MVP Packages • Code Minerals',
  description:
    'Transparent fixed-price sprint pricing for Next.js 95+ PageSpeed optimization, 3-week SaaS MVP launchpad, AI automation pilots, and cross-platform mobile apps.',
  alternates: {
    canonical: 'https://www.codeminerals.com/pricing',
  },
  openGraph: {
    title: 'Sprint Pricing & 3-Week MVP Packages • Code Minerals',
    description:
      'Fixed-price engineering sprints with written guarantees. 48-Hour Speed Sprints, 3-Week SaaS MVPs, and Custom AI Automations.',
    url: 'https://www.codeminerals.com/pricing',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function PricingPage() {
  return <PricingPageClient />;
}
