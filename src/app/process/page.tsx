import React from 'react';
import type { Metadata } from 'next';
import ProcessPageClient from '@/components/views/ProcessPageClient';

export const metadata: Metadata = {
  title: 'Our 5-Step Engineering Process • Code Minerals',
  description:
    'Explore our 5-step engineering process: Discover, Design, Build, Launch, and Support. From technical architecture to production deployment with complete code ownership.',
  alternates: {
    canonical: 'https://www.codeminerals.com/process',
  },
  openGraph: {
    title: 'Our 5-Step Engineering Process • Code Minerals',
    description:
      'Discover, Design, Build, Launch, and Support. Transparent software engineering with weekly live demos, fixed-price proposals, and 30-day bug warranty.',
    url: 'https://www.codeminerals.com/process',
    siteName: 'Code Minerals',
    type: 'website',
  },
};

export default function ProcessPage() {
  return <ProcessPageClient />;
}
